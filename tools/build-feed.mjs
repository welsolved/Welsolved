#!/usr/bin/env node
/**
 * Builds /feed.xml (RSS 2.0) from the blog posts listed in tools/pages.mjs.
 *
 *   node tools/build-feed.mjs
 *
 * Titles, descriptions and dates are read from each post's own BlogPosting
 * structured data, so the feed always matches the page. Newest first.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { GROUPS, SITE } from "./pages.mjs";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const items = [];
for (const page of GROUPS.blog || []) {
  if (page.path === "/blog") continue; // the index is not a post
  const html = readFileSync(join(ROOT, page.file), "utf8");
  const ld = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  const post = ld["@graph"].find((n) => n["@type"] === "BlogPosting");
  if (!post) throw new Error(`${page.file}: no BlogPosting structured data`);
  items.push({
    title: post.headline,
    link: SITE + page.path,
    description: post.description,
    published: new Date(`${post.datePublished}T00:00:00+05:30`),
    modified: new Date(`${post.dateModified || post.datePublished}T00:00:00+05:30`),
  });
}
items.sort((a, b) => b.published - a.published || a.title.localeCompare(b.title));

const last = items.reduce((m, i) => (i.modified > m ? i.modified : m), new Date(0));
const xml =
  `<?xml version="1.0" encoding="UTF-8"?>\n` +
  `<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">\n` +
  `<channel>\n` +
  `  <title>Welsolved blog</title>\n` +
  `  <link>${SITE}/blog</link>\n` +
  `  <description>Plain-language guides from Welsolved on choosing, scoping, designing, building and maintaining software.</description>\n` +
  `  <language>en</language>\n` +
  `  <lastBuildDate>${last.toUTCString()}</lastBuildDate>\n` +
  `  <atom:link href="${SITE}/feed.xml" rel="self" type="application/rss+xml"/>\n` +
  items
    .map(
      (i) =>
        `  <item>\n    <title>${esc(i.title)}</title>\n    <link>${i.link}</link>\n    <guid isPermaLink="true">${i.link}</guid>\n` +
        `    <pubDate>${i.published.toUTCString()}</pubDate>\n    <description>${esc(i.description)}</description>\n  </item>`
    )
    .join("\n") +
  `\n</channel>\n</rss>\n`;

writeFileSync(join(ROOT, "feed.xml"), xml, "utf8");
console.log(`feed.xml  ${items.length} item(s)`);
