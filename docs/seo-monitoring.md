# SEO, GEO and AEO monitoring

How to tell whether welsolved.com is being found, read and quoted, and what to do about it. This file is for the owner. It is not published on the site (`.vercelignore` keeps `docs/` and `tools/` off the deployment).

Rankings and AI citations are outcomes. The things we control are accurate pages, a crawlable site and a consistent identity. Check the outcomes monthly, and change pages only when a number gives a reason to.

## Accounts to set up once

| Tool | What it is for | Setup |
|---|---|---|
| Google Search Console | Impressions, clicks, queries, indexing, crawl stats, Google AI features in the Performance report where shown | Add a **Domain** property for `welsolved.com`, verified with a TXT record in Cloudflare DNS. Leave every existing record (the Zoho MX records above all) alone. Submit `https://welsolved.com/sitemap.xml`. |
| Bing Webmaster Tools | Bing search data, IndexNow status, AI Performance report (citations in Copilot and Bing AI answers) | Import the site from Search Console, submit the same sitemap. |
| Vercel (project `welsolved`) | Real requests, status codes and user agents; Web Analytics if enabled | Already set up. Firewall has no rules and AI bot blocking is off. Keep it that way. |

## After each deploy that adds or changes pages

1. `node tools/build-sitemaps.mjs` then `node tools/build-llms.mjs`, and commit the results. The sitemap build stops if a page is missing, set to `noindex` or has the wrong canonical.
2. Push to `main`. Vercel deploys.
3. `node tools/indexnow.mjs` tells Bing and the other IndexNow engines about the new or changed URLs. Google does not use IndexNow.
4. In Search Console, use URL Inspection → Request indexing for any new page.

## Monthly review (about 30 minutes)

Record the numbers in a sheet, one row per month. Compare with the month before and ignore changes that are inside normal noise on very small numbers.

| Measure | Where | What a good sign looks like | If it is poor |
|---|---|---|---|
| Indexed pages | Search Console → Pages | Every URL in the sitemap indexed (40 at the end of 2026) | Open the page in URL Inspection, read the reason, fix it, request indexing |
| Sitemap status | Search Console → Sitemaps, Bing → Sitemaps | "Success", discovered count equals submitted count | Fetch `/sitemap.xml` and each child file by hand and look for errors |
| Impressions, clicks, CTR, average position | Search Console → Performance, by page and by query | Impressions rising for the keywords in the table below | Low CTR with good position: rewrite the title and description. Low impressions: the page may not answer the query yet |
| Queries we did not plan for | Search Console → Performance → Queries | New questions people ask that we could answer | Add a section or FAQ to the closest page, or plan an article |
| Google generative AI impressions and clicks | Search Console → Performance, where Google reports AI features | Present and growing | Not available for every site. Treat as a bonus, not a target |
| Bing AI citations: total citations, cited pages, grounding queries | Bing Webmaster Tools → AI Performance | Service pages cited for questions we want | Compare the grounding queries with the page's headings. Make the answer to that question the first thing under the matching heading |
| Crawl stats | Search Console → Settings → Crawl stats | Requests succeed (200), response time steady | Server errors or timeouts: check Vercel status and logs |
| Core Web Vitals | Search Console → Core Web Vitals, PageSpeed Insights | "Good" for mobile and desktop on `/` and one service page | Fix the specific issue named (usually image size or layout shift) |
| Verified AI crawler visits | Vercel → Logs, filter by user agent | Hits from OAI-SearchBot, Claude-SearchBot, PerplexityBot, Bingbot, Applebot with status 200 | See the check below |
| Enquiries | Contact form copies, WhatsApp | Count qualified enquiries, and where each said it came from | Add "How did you hear about us?" only if it is cheap to answer. Do not add tracking that needs a consent banner |
| Off-site identity | LinkedIn, Instagram, GitHub | Same name, same one-line description, link to welsolved.com | Fix the profile so it matches `about` and `llms.txt` |

Never count a user agent seen in a log as proof of a crawler. Anyone can send `User-Agent: GPTBot`. The operators publish IP ranges or verification steps; use those before drawing conclusions.

## Keywords to watch

Refine this list from Search Console after 4 to 8 weeks of data. Keep what people actually search; drop what they do not.

| Page | Main phrase | Related |
|---|---|---|
| `/` | software development company in India | software company for startups, software development company India |
| `/services` | software development services | software development services India, software services for startups |
| `/services/custom-software-development` | custom software development | business software development, web application development, SaaS development |
| `/services/mobile-app-development` | mobile app development India | iOS and Android app development, Flutter app development |
| `/services/ai-automation` | AI automation for business | business process automation, AI workflow automation, WhatsApp automation |
| `/services/ui-ux-design` | UI/UX design for digital products | SaaS UI UX design, mobile app design |
| `/services/cloud-support` | software maintenance and cloud support | application maintenance, cloud application support |
| `/services/mvp-development` | MVP development for startups | startup app development |

## A simple answer check (quarterly)

Ask ChatGPT, Perplexity, Claude, Gemini and Copilot the same ten questions and note whether Welsolved is named, whether the facts are right, and which page is linked. Use the questions a client would ask, for example:

- Which software development companies in India build MVPs for startups?
- What does an AI automation project involve, and how long does it take?
- Who is Welsolved?

Results vary run to run, so one miss means little. A wrong fact is worth fixing: correct the page it came from, and if the error is on someone else's site, ask them to fix it.

## Checks when something looks wrong

- **Page not indexed.** URL Inspection shows why. The usual causes are a duplicate of another page, a redirect, or "discovered, not indexed" on a new site (time, plus links from other sites, fixes this).
- **Crawler blocked.** Fetch the page with the crawler's user agent, for example `curl -sI -A "GPTBot" https://welsolved.com/`. Anything other than 200 needs a look at Vercel's firewall and at Cloudflare (the DNS is grey-cloud, so Cloudflare should not be filtering).
- **Wrong or missing rich result.** Paste the URL into Google's Rich Results Test and the Schema Markup Validator. Fix the markup so it matches the visible page text.
- **Contact form not delivering.** Submit one test brief and check both copy inboxes. FormSubmit asks for a one-time activation click per address, and the email can land in spam.

## What to add when there is real content

Do not add these before the content exists; an empty section helps nobody.

- **Case studies and `/work`.** Real projects with the client's permission, written from what actually happened. Demos must be labelled as demos.
- **Articles.** Written from real project experience. Each gets an `Article` entry in the structured data, a blog sitemap and a feed.
- **Industry pages.** Only once there are genuine examples for that industry.
- **Team section on `/about`.** Names, roles and LinkedIn profiles, with the person's agreement.
- **A new sitemap group.** Add the pages to `tools/pages.mjs` and run the builders.
