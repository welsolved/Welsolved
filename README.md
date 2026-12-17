# Welsolved

**Welsolved is a small software development company based in India.** We plan, design and build custom business software, web and mobile apps and AI automation for startups and growing businesses, working with clients remotely worldwide.

- Website: [welsolved.com](https://welsolved.com)
- Email: welsolved@gmail.com
- LinkedIn: [linkedin.com/company/welsolved](https://www.linkedin.com/company/welsolved/)
- Facebook: [Welsolved on Facebook](https://www.facebook.com/p/Welsolved-Welsolved-61595551656682/)
- Instagram: [@welsolved](https://www.instagram.com/welsolved/)

## What we do

- [Custom software development](https://welsolved.com/services/custom-software-development)
- [Mobile app development](https://welsolved.com/services/mobile-app-development)
- [AI and business automation](https://welsolved.com/services/ai-automation)
- [UI/UX design](https://welsolved.com/services/ui-ux-design)
- [Software maintenance and cloud support](https://welsolved.com/services/cloud-support)
- [MVP development for startups](https://welsolved.com/services/mvp-development)

We also publish plain-language [guides to planning and building software](https://welsolved.com/blog).

## About this repository

This repository holds the source of [welsolved.com](https://welsolved.com): static HTML, CSS and JavaScript with no build step on deploy. The site is hosted on Vercel, and a push to `main` deploys it.

The sitemaps, `llms.txt`, `llms-full.txt` and the blog feed are generated from the pages by small Node scripts in `tools/`. Run them after you add or change a page:

```
node tools/build-sitemaps.mjs
node tools/build-llms.mjs
node tools/build-feed.mjs
```

The list of pages lives in `tools/pages.mjs`.
