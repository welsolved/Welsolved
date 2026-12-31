#!/usr/bin/env node
/**
 * Builds /sitemap.xml (a sitemap index) and the child sitemaps in /sitemaps/.
 *
 *   node tools/build-sitemaps.mjs
 *
 * - <lastmod> is the date of the last git commit that changed the page's own content,
 *   meaning anything inside <main> (or today, if that has uncommitted changes).
 *   Header, footer and nav edits and deploys never change any date, because search
 *   engines stop trusting <lastmod> when it moves without a real change.
 * - Every URL is checked: the source file must exist, carry a self-referencing
 *   canonical and not be marked noindex. The build stops if any check fails.
 * - Google ignores <priority> and <changefreq>, so they are not written.
 * - Only groups that contain pages are written. To add a group (blog, industries,
 *   case studies...), add an entry to GROUPS in tools/pages.mjs when those pages exist.
 */
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync, readdirSync, unlinkSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { GROUPS, SITE } from "./pages.mjs";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");

const git = (...args) => {
  try {
    return execFileSync("git", args, { cwd: ROOT, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
  } catch {
    return "";
  }
};

const today = new Date().toISOString().slice(0, 10);

const mainOf = (html) => (html.replace(/\r\n/g, "\n").match(/<main[\s\S]*<\/main>/) || [""])[0].trim();

const lastmod = (file) => {
  const committed = git("show", `HEAD:${file}`);
  if (mainOf(committed) !== mainOf(readFileSync(join(ROOT, file), "utf8"))) return today;
  const iso = git("log", "-s", "--format=%cI", "-L", `/<main/,/<\\/main>/:${file}`).split("\n")[0];
  return iso ? iso.slice(0, 10) : today;
};

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const problems = [];

const check = (page) => {
  const full = join(ROOT, page.file);
  if (!existsSync(full)) { problems.push(`${page.path}: source file ${page.file} not found`); return; }
  const html = readFileSync(full, "utf8");
  const canon = html.match(/<link[^>]+rel=["']canonical["'][^>]*>/i);
  const href = canon && canon[0].match(/href=["']([^"']+)["']/i);
  const expected = SITE + page.path;
  if (!href) problems.push(`${page.path}: no canonical tag`);
  else if (href[1] !== expected) problems.push(`${page.path}: canonical is ${href[1]}, expected ${expected}`);
  const robots = html.match(/<meta[^>]+name=["']robots["'][^>]*>/i);
  if (robots && /noindex/i.test(robots[0])) problems.push(`${page.path}: page is noindex`);
};

for (const pages of Object.values(GROUPS)) pages.forEach(check);

if (problems.length) {
  console.error("Sitemap build stopped:\n - " + problems.join("\n - "));
  process.exit(1);
}

const outDir = join(ROOT, "sitemaps");
mkdirSync(outDir, { recursive: true });

// remove child sitemaps for groups that no longer exist
for (const f of readdirSync(outDir)) {
  if (f.endsWith(".xml") && !(f.slice(0, -4) in GROUPS)) unlinkSync(join(outDir, f));
}

const indexEntries = [];

for (const [name, pages] of Object.entries(GROUPS)) {
  if (!pages.length) continue;
  const hasImages = pages.some((p) => p.images && p.images.length);
  const urls = pages.map((p) => {
    const mod = lastmod(p.file);
    const imgs = (p.images || [])
      .map((i) => `    <image:image>\n      <image:loc>${esc(SITE + i.path)}</image:loc>${i.title ? `\n      <image:title>${esc(i.title)}</image:title>` : ""}\n    </image:image>`)
      .join("\n");
    return { mod, xml: `  <url>\n    <loc>${esc(SITE + p.path)}</loc>\n    <lastmod>${mod}</lastmod>${imgs ? "\n" + imgs : ""}\n  </url>` };
  });
  const xml =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"${hasImages ? ` xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"` : ""}>\n` +
    urls.map((u) => u.xml).join("\n") +
    `\n</urlset>\n`;
  writeFileSync(join(outDir, `${name}.xml`), xml);
  indexEntries.push({ loc: `${SITE}/sitemaps/${name}.xml`, mod: urls.map((u) => u.mod).sort().pop() });
  console.log(`sitemaps/${name}.xml  ${pages.length} URL(s)`);
}

const index =
  `<?xml version="1.0" encoding="UTF-8"?>\n` +
  `<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  indexEntries.map((e) => `  <sitemap>\n    <loc>${esc(e.loc)}</loc>\n    <lastmod>${e.mod}</lastmod>\n  </sitemap>`).join("\n") +
  `\n</sitemapindex>\n`;
writeFileSync(join(ROOT, "sitemap.xml"), index);
console.log(`sitemap.xml  index of ${indexEntries.length} sitemap(s)`);
