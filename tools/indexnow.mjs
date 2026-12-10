#!/usr/bin/env node
/**
 * Tells IndexNow-enabled search engines (Bing, Yandex, Seznam, Naver...) about
 * new, changed or removed URLs. Google does not use IndexNow.
 *
 *   node tools/indexnow.mjs            # submit every URL found in the sitemaps
 *   node tools/indexnow.mjs /about     # submit specific paths
 *
 * A 200/202 reply means "received", not "indexed".
 */
import { readFileSync, readdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const HOST = "welsolved.com";

const keyFile = readdirSync(ROOT).find((f) => /^[0-9a-f]{32}\.txt$/.test(f));
if (!keyFile) { console.error("No IndexNow key file (<32 hex>.txt) in the site root."); process.exit(1); }
const key = readFileSync(join(ROOT, keyFile), "utf8").trim();

let urls = process.argv.slice(2).map((p) => `https://${HOST}${p.startsWith("/") ? p : "/" + p}`);
if (!urls.length) {
  const dir = join(ROOT, "sitemaps");
  for (const f of readdirSync(dir).filter((f) => f.endsWith(".xml"))) {
    const xml = readFileSync(join(dir, f), "utf8");
    urls.push(...[...xml.matchAll(/<url>\s*<loc>([^<]+)<\/loc>/g)].map((m) => m[1]));
  }
}
urls = [...new Set(urls)];

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key, keyLocation: `https://${HOST}/${keyFile}`, urlList: urls }),
});
console.log(`IndexNow: ${res.status} ${res.statusText} for ${urls.length} URL(s)`);
urls.forEach((u) => console.log("  " + u));
