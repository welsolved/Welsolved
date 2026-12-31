#!/usr/bin/env node
/**
 * Builds /llms.txt (a short directory of the site) and /llms-full.txt (the text of
 * the main pages as Markdown) from the site's own HTML.
 *
 *   node tools/build-llms.mjs
 *
 * Both files are optional conveniences for AI tools. Search engines do not need them
 * to index the site, and nothing here is used for ranking. They are regenerated from
 * the pages listed in tools/pages.mjs, so they always match the live content.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { GROUPS, SITE } from "./pages.mjs";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const read = (f) => readFileSync(join(ROOT, f), "utf8");

const SUMMARY =
  "Welsolved is a software development company based in Chennai, India. It designs and builds custom business software, " +
  "web and mobile apps, AI automation and digital products for startups and growing businesses in India and around the world.";

// ---------- facts read from the homepage's structured data, so they never drift ----------
const home = read("index.html");
const ld = JSON.parse(home.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
const org = ld["@graph"].find((n) => n["@type"] === "Organization");
const profiles = org.sameAs;

// ---------- small HTML -> Markdown converter (the site's HTML is simple and well-formed) ----------
const SKIP = new Set(["script", "style", "svg", "form", "button", "input", "select", "textarea", "noscript", "nav", "iframe"]);
const VOID = new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "param", "source", "track", "wbr"]);

const decode = (s) =>
  s
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)));

const attr = (attrs, name) => {
  const m = attrs.match(new RegExp(`\\b${name}\\s*=\\s*("([^"]*)"|'([^']*)')`, "i"));
  return m ? decode(m[2] ?? m[3]) : null;
};
const absolute = (href) => (href.startsWith("/") ? SITE + href : href);

function toMarkdown(html) {
  let out = "";
  const stack = [];
  let skipDepth = 0;
  const lists = [];
  let table = null; // { rows: [], row: [], cellStart: 0, header: false }

  const block = () => { out = out.replace(/[ \t]+$/g, ""); if (out && !out.endsWith("\n\n")) out += out.endsWith("\n") ? "\n" : "\n\n"; };
  const lineBreak = () => { if (out && !out.endsWith("\n")) out += "\n"; };

  const tokens = html.matchAll(/<!--[\s\S]*?-->|<(\/?)([a-zA-Z][\w-]*)((?:[^>"']|"[^"]*"|'[^']*')*)>|([^<]+)/g);
  for (const m of tokens) {
    if (m[4] !== undefined) { // text
      if (skipDepth > 0) continue;
      let t = decode(m[4]).replace(/\s+/g, " ");
      if (out.endsWith("\n") || out === "") t = t.replace(/^ /, "");
      out += t;
      continue;
    }
    if (m[2] === undefined) continue; // comment
    const closing = m[1] === "/";
    const tag = m[2].toLowerCase();
    const attrs = m[3] || "";

    if (!closing) {
      const void_ = VOID.has(tag) || /\/\s*$/.test(attrs);
      const skip = skipDepth > 0 || SKIP.has(tag) || attr(attrs, "aria-hidden") === "true" || attr(attrs, "hidden") !== null;
      if (tag === "img" && !skip) {
        const alt = attr(attrs, "alt");
        if (alt) { block(); out += `*Diagram: ${alt}*`; block(); }
        continue;
      }
      if (tag === "br" && !skip) { out += "\n"; continue; }
      if (void_) continue;
      const entry = { tag, skip, href: null, btn: tag === "a" && /\bbtn\b/.test(attr(attrs, "class") || "") };
      stack.push(entry);
      if (skip) { skipDepth++; continue; }
      if (/^h[1-6]$/.test(tag)) { block(); out += "#".repeat(Math.min(6, Number(tag[1]) + 1)) + " "; }
      else if (tag === "ul" || tag === "ol") { block(); lists.push({ type: tag, n: 0 }); }
      else if (tag === "li") { lineBreak(); const l = lists[lists.length - 1] || { type: "ul", n: 0 }; l.n++; out += "  ".repeat(Math.max(0, lists.length - 1)) + (l.type === "ol" ? `${l.n}. ` : "- "); }
      else if (["p", "div", "section", "article", "main", "figure", "figcaption", "details", "blockquote", "header"].includes(tag)) block();
      else if (tag === "summary") { block(); out += "**"; }
      else if (tag === "strong" || tag === "b") out += "**";
      else if (tag === "em" || tag === "i") out += "*";
      else if (tag === "code") out += "`";
      else if (tag === "a") {
        const href = attr(attrs, "href");
        if (/\bbtn\b/.test(attr(attrs, "class") || "")) lineBreak(); // buttons stand on their own line
        if (href && !href.startsWith("#") && !href.startsWith("javascript:")) { entry.href = absolute(href); out += "["; }
      } else if (tag === "table") { block(); table = { rows: [], row: null, cellStart: 0, header: false }; }
      else if (tag === "caption") { block(); out += "*"; }
      else if (tag === "tr") { if (table) table.row = []; }
      else if (tag === "th" || tag === "td") { if (table) { table.cellStart = out.length; if (tag === "th" && table.rows.length === 0) table.header = true; } }
      continue;
    }

    // closing tag: pop to the matching open tag
    let i = stack.length - 1;
    while (i >= 0 && stack[i].tag !== tag) i--;
    if (i < 0) continue;
    const popped = stack.splice(i);
    for (let k = popped.length - 1; k >= 0; k--) {
      const e = popped[k];
      if (e.skip) { skipDepth--; continue; }
      if (skipDepth > 0) continue;
      const t = e.tag;
      if (/^h[1-6]$/.test(t)) block();
      else if (t === "p" || t === "div" || t === "section" || t === "article" || t === "figure" || t === "figcaption" || t === "details" || t === "blockquote" || t === "header") block();
      else if (t === "summary") { out = out.replace(/[ \t]+$/, "") + "**"; block(); }
      else if (t === "ul" || t === "ol") { lists.pop(); block(); }
      else if (t === "strong" || t === "b") out = out.replace(/\s+$/, (s) => "") + "**" + (/\s$/.test(out) ? " " : "");
      else if (t === "em" || t === "i") out += "*";
      else if (t === "code") out += "`";
      else if (t === "a" && e.href) { out = out.replace(/\s+$/, "") + `](${e.href})`; if (e.btn) lineBreak(); }
      else if (t === "caption") { out = out.replace(/[ \t]+$/, "") + "*"; block(); }
      else if ((t === "th" || t === "td") && table) {
        const cell = out.slice(table.cellStart).replace(/\s+/g, " ").trim().replace(/\|/g, "\\|");
        out = out.slice(0, table.cellStart);
        table.row.push(cell);
      } else if (t === "tr" && table && table.row) { table.rows.push(table.row); table.row = null; }
      else if (t === "table" && table) {
        const rows = table.rows;
        if (rows.length) {
          const width = Math.max(...rows.map((r) => r.length));
          const line = (r) => "| " + Array.from({ length: width }, (_, c) => r[c] ?? "").join(" | ") + " |";
          const head = table.header ? rows[0] : Array.from({ length: width }, () => "");
          out += line(head) + "\n| " + Array.from({ length: width }, () => "---").join(" | ") + " |\n";
          for (const r of table.header ? rows.slice(1) : rows) out += line(r) + "\n";
        }
        table = null; block();
      }
    }
  }
  return out
    .replace(/\*\* +\*\*/g, " ")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .replace(/^\s+|\s+$/g, "");
}

// ---------- page metadata ----------
const clean = (t) => decode(t).replace(/\s*[|—-]\s*Welsolved\s*$/i, "").trim();
const meta = (file) => {
  const html = read(file);
  return {
    html,
    title: clean(html.match(/<title>([\s\S]*?)<\/title>/)[1]),
    description: decode(html.match(/<meta name="description" content="([^"]*)"/)[1]),
    main: (html.match(/<main[^>]*>([\s\S]*?)<\/main>/) || [, ""])[1],
  };
};

const all = Object.entries(GROUPS).flatMap(([group, pages]) => pages.map((p) => ({ group, ...p, ...meta(p.file) })));
const byPath = (path) => all.find((p) => p.path === path);

// ---------- llms.txt ----------
const link = (p) => `- [${p.title}](${SITE}${p.path}): ${p.description}`;
const company = ["/", "/about", "/contact", "/privacy", "/ai-use-policy"].map(byPath).filter(Boolean);
const llms = `# Welsolved

> ${SUMMARY}

Welsolved is a small team: the designers and engineers you talk to are the people building your product. Work is planned first, with scope, timeline and cost agreed in writing, then built with regular demos. Clients own the code, designs and accounts. Contact: ${org.email}, WhatsApp or phone ${org.telephone}, or ${SITE}/contact. Profiles: ${profiles.join(", ")}.

## Services

${all.filter((p) => p.group === "services").map(link).join("\n")}

## Company

${company.map(link).join("\n")}

## Blog

${all.filter((p) => p.group === "blog").map(link).join("\n")}

## Optional

- [Full text of the main pages and blog posts](${SITE}/llms-full.txt): the same information in one Markdown file
- [Blog feed](${SITE}/feed.xml): RSS feed of new posts
- [Site map](${SITE}/site-map): every page, for people
- [XML sitemap](${SITE}/sitemap.xml): every page, for search engines
`;
writeFileSync(join(ROOT, "llms.txt"), llms, "utf8");

// ---------- llms-full.txt ----------
const fullOrder = ["/", ...all.filter((p) => p.group === "services").map((p) => p.path), "/about", "/contact", "/ai-use-policy", "/privacy", ...all.filter((p) => p.group === "blog").map((p) => p.path)];
const sections = fullOrder.map(byPath).filter(Boolean).map((p) =>
  `# ${p.title}\n\nSource: ${SITE}${p.path}\n\n${toMarkdown(p.main)}`);
const full = `# Welsolved: full text of the main pages and blog posts

> ${SUMMARY}

This file collects the text of the main pages and blog posts of ${SITE} in one place, as Markdown. The pages themselves are the source of truth. Contact: ${org.email}, ${org.telephone}.

---

${sections.join("\n\n---\n\n")}
`;
writeFileSync(join(ROOT, "llms-full.txt"), full, "utf8");

console.log(`llms.txt       ${llms.length} chars`);
console.log(`llms-full.txt  ${full.length} chars, ${fullOrder.length} pages`);
