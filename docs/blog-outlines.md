# Welsolved blog: eight post outlines (draft for review)

Status: outlines only. Nothing here is published, and `docs/` is kept off the live site by `.vercelignore`.
Written 2026-12-10. Edit anything. Delete, reorder or replace topics freely.

## How to use this file

Each outline gives the reader's question, the keyword the post targets, a heading skeleton, and a **"Only you can add"** box. That box is the point of the post. Google and AI answer engines already have thousands of generic articles on these subjects. A post only earns a place if it contains something a generic article cannot: what you actually saw building real software.

## Ground rules (these keep the site safe and useful)

1. **No invented facts.** No made-up clients, prices, percentages, survey results or "studies show". If a number appears, it has a named, linked source, or it comes from your own real project and you are happy to stand behind it.
2. **One post, one question.** Each post answers one question completely, with a short direct answer in the first two sentences, then the detail. This is what answer engines quote.
3. **No overlap with service pages.** The service pages explain *what we do*. Posts explain *how to decide* or *how it works*. Each post links to the matching service page and to `/contact`, and nothing more salesy than that.
4. **A real author.** Each post carries a real person's name and a short bio (needs your team details). Anonymous posts are weaker for trust.
5. **Illustrations are labelled "Illustration".** Diagrams we draw are not client work.
6. **No mass production.** One or two good posts a month beats ten thin ones. Google's spam policy targets large volumes of unhelpful content, and it would hurt the whole domain.
7. **Dates.** Show a published date and an "Updated" date. Re-read each post every six months.
8. **Length.** 1,200 to 1,800 words each. Shorter is fine if the question is answered fully.

## Suggested order

Start with the three where you have the most real experience to add. My guess is 4, 1, 2, but you know best.

| # | Working title | Targets | Matching service page |
|---|---|---|---|
| 1 | Custom software vs off-the-shelf: how to decide | custom software vs off-the-shelf | `/services/custom-software-development` |
| 2 | Flutter vs React Native vs native: which should you build your app with? | Flutter vs React Native, cross-platform vs native | `/services/mobile-app-development` |
| 3 | What decides the cost and timeline of a software project | software project cost factors | `/contact` and all services |
| 4 | How to scope an MVP: what to build first and what to leave out | MVP development for startups | `/services/mvp-development` |
| 5 | Business process automation: where small teams should start | business process automation, AI workflow automation | `/services/ai-automation` |
| 6 | WhatsApp automation for business: what is possible and what to check first | WhatsApp automation | `/services/ai-automation` |
| 7 | Why design comes before development: what a UI/UX stage delivers | SaaS UI UX design, product design | `/services/ui-ux-design` |
| 8 | What software maintenance and cloud support actually include | application maintenance, cloud application support | `/services/cloud-support` |

---

## 1. Custom software vs off-the-shelf: how to decide

- **Slug:** `/blog/custom-software-vs-off-the-shelf`
- **Reader:** an owner or manager choosing between buying a ready-made tool and having something built.
- **Primary keyword:** custom software vs off-the-shelf software
- **Draft meta description:** Not sure whether to build custom software or buy a ready-made tool? A plain-language guide to the trade-offs, with questions to ask before you decide.
- **Direct answer (first paragraph):** Buy off-the-shelf when your process is standard and the tool fits without bending your business. Build custom when the software is part of how you win, when no tool fits, or when you are paying to work around one.

**Outline**
1. The short answer, in two sentences
2. What "off-the-shelf" and "custom" actually mean (including the middle option: configuring or extending an existing platform)
3. When off-the-shelf is the better choice
4. When custom is the better choice
5. The hidden costs on both sides: workarounds, licences that scale per user, migration, maintenance
6. A simple decision checklist (8 to 10 yes/no questions the reader can answer in five minutes)
7. A middle path: start with a tool, build only the part that does not fit
8. How to talk to a development partner about it (what to bring to a first call)
9. FAQ (see below)

**Only you can add:** a real situation where a client was better off buying a tool, and one where building won. Say what the deciding factor was. Do not name a client unless they agree. "A clinic" is fine; an invented clinic is not.

**Sources to cite (verify when writing):** none required. If you mention a market statistic, link it.

**FAQ:** Is custom software always more expensive? / Can I start with off-the-shelf and move to custom later? / Who owns the code?

**Internal links:** `/services/custom-software-development`, `/services/mvp-development`, `/contact`

---

## 2. Flutter vs React Native vs native: which should you build your app with?

- **Slug:** `/blog/flutter-vs-react-native-vs-native`
- **Reader:** a founder or product owner about to commission a mobile app.
- **Primary keyword:** Flutter vs React Native
- **Draft meta description:** Comparing Flutter, React Native and native iOS/Android development: what each is good at, where each struggles, and how to choose for your app.
- **Direct answer:** For most business apps that need to run on both iOS and Android, a cross-platform framework (Flutter or React Native) gets you to market faster from one codebase. Choose native when you depend heavily on device-specific features, top performance, or the newest platform capabilities on day one.

**Outline**
1. The short answer
2. The three options in plain language (Flutter, React Native, fully native with Swift/Kotlin)
3. Comparison table: one codebase vs two, speed to build, look and feel, access to device features, hiring and long-term maintenance
4. Where each one is the right pick (by app type, not by hype)
5. What does not matter as much as people think
6. How the choice affects cost and timeline (link to post 3, no numbers)
7. How to choose: five questions to ask before deciding
8. What we choose and why (see the box below)
9. FAQ

**Only you can add:** which framework you actually use day to day and why, and one honest limitation you hit. This is the section readers (and AI summaries) will value most. Keep it to things you really did.

**Sources to cite (verify when writing):** the official documentation of Flutter, React Native, Apple and Android for any capability claim. Framework features change quickly, so link the docs and date the post.

**FAQ:** Can one codebase really serve iOS and Android? / Will a cross-platform app feel less polished? / Can I switch later?

**Internal links:** `/services/mobile-app-development`, `/services/ui-ux-design`, `/contact`

---

## 3. What decides the cost and timeline of a software project

- **Slug:** `/blog/software-project-cost-and-timeline-factors`
- **Reader:** someone who has asked for quotes and got wildly different answers.
- **Primary keyword:** software project cost factors (and the people-also-ask style "how long does it take to build an app")
- **Draft meta description:** What really drives the cost and timeline of a software project: scope, design, integrations, team and more, plus how to get an estimate you can trust.
- **Direct answer:** Cost and time are driven mainly by scope (what it must do), how much is new versus standard, integrations with other systems, design depth, and how clear the requirements are. A trustworthy estimate comes from a written scope, not a number given in a first call.

**Outline**
1. The short answer
2. Why two quotes can differ by a lot (different scope, different assumptions)
3. The factors, one short section each: scope and features, platforms, design depth, integrations, data and security needs, team seniority, clarity of requirements, how fast you need it
4. What makes a project cheaper or faster without cutting quality (smaller first release, fewer platforms at launch, reuse of standard parts)
5. How to compare quotes fairly (checklist of what each quote should state)
6. How we estimate (the written plan first: scope, timeline and cost, as on the site)
7. What to bring to an estimate conversation
8. FAQ

**Only you can add:** how you actually estimate, what you ask in the first conversation, and one real example of scope that grew or shrank and why. Prices and day rates stay out unless you choose to publish them.

**Sources to cite:** none needed unless you quote industry data. If you do, link the report.

**FAQ:** Why won't you give a price on the first call? / Is fixed price or time-and-materials better? / What if my budget is small?

**Internal links:** `/contact`, `/services/mvp-development`, `/services/custom-software-development`

---

## 4. How to scope an MVP: what to build first and what to leave out

- **Slug:** `/blog/how-to-scope-an-mvp`
- **Reader:** a startup founder with an idea and a limited budget.
- **Primary keyword:** MVP development for startups
- **Draft meta description:** A practical guide to scoping an MVP for your startup: pick one problem, cut features ruthlessly, and launch something real users can test.
- **Direct answer:** An MVP is the smallest product that lets real users complete the one thing your idea promises, so you can learn whether it works. Scope it by choosing one user, one problem and one core flow, then cutting everything else.

**Outline**
1. The short answer
2. What an MVP is and is not (not a prototype, not a cheap full product)
3. Step 1: who is the first user, and what is the one problem
4. Step 2: write the core flow in five or six steps
5. Step 3: sort features into must have, nice to have, later
6. Step 4: decide how you will know it worked (what to measure)
7. Common mistakes: building for everyone, adding "just one more" feature, skipping the test with real users
8. What to launch with, and what happens right after launch
9. A one-page MVP scope template the reader can copy (illustration)
10. FAQ

**Only you can add:** an MVP you helped scope: what was cut, what surprised the founder, what happened after launch. If you have no shippable example yet, say so and describe how you would run it instead. Honesty here builds more trust than a made-up case study.

**Sources to cite:** if you mention the "lean startup" idea of an MVP, link the original source rather than paraphrasing from memory.

**FAQ:** How long does an MVP take? (answer with factors, link post 3) / MVP vs prototype vs proof of concept? / Do I need a technical co-founder?

**Internal links:** `/services/mvp-development`, `/services/ui-ux-design`, `/contact`

---

## 5. Business process automation: where small teams should start

- **Slug:** `/blog/business-process-automation-where-to-start`
- **Reader:** an owner of a small or growing business drowning in manual, repetitive work.
- **Primary keyword:** business process automation (secondary: AI workflow automation)
- **Draft meta description:** Which repetitive tasks to automate first, when AI helps and when plain rules are enough, and how to start small without breaking your process.
- **Direct answer:** Start with a task that is frequent, rule-based and annoying, such as copying data between tools, sending reminders or routing requests. Automate that one first, measure the time saved, then move to the next. Use AI only where the task needs judgement or language, not where simple rules would do.

**Outline**
1. The short answer
2. What counts as a good first candidate (a four-point test: frequent, rule-based, error-prone, painful)
3. Plain automation vs AI: when each one fits
4. Seven common workflows small teams automate (lead capture and follow-up, invoicing and reminders, report generation, support triage, onboarding, data entry between tools, scheduling)
5. How to map your current process before you automate it
6. Keep a human in the loop: what to review and why (link `/ai-use-policy` for how we think about AI)
7. How to measure whether it worked
8. Risks: bad data in, silent failures, over-automating customer contact
9. FAQ

**Only you can add:** one real workflow you automated (described generally) and the honest result, including something that did not work. No percentages unless they are your real measured numbers.

**Sources to cite:** vendor documentation only for specific tool capabilities, linked.

**FAQ:** Do I need AI to automate? / Will automation replace my staff? / What if the automation makes a mistake?

**Internal links:** `/services/ai-automation`, `/ai-use-policy`, `/contact`

---

## 6. WhatsApp automation for business: what is possible and what to check first

- **Slug:** `/blog/whatsapp-automation-for-business`
- **Reader:** a business that already talks to customers on WhatsApp and wants to reduce the manual work.
- **Primary keyword:** WhatsApp automation
- **Draft meta description:** What WhatsApp automation can do for a business, how the official Business Platform works, and what to check before you build.
- **Direct answer:** WhatsApp automation can answer common questions, send confirmations and reminders, and collect details before a person takes over. Done properly it uses the official WhatsApp Business Platform, which has rules about consent and message types that you must follow.

**Outline**
1. The short answer
2. What is realistic: FAQs, bookings and reminders, order updates, lead qualification, handing over to a person
3. The official route (WhatsApp Business Platform) vs unofficial tools, and why the difference matters for account safety
4. What to check before building: consent, message templates, costs, the rules for starting conversations. **Every one of these must be checked against Meta's current documentation on the day you write, then linked. Do not state any rule from memory.**
5. Design tips: keep it short, always offer a human, handle "I did not understand"
6. Integrating with your other tools (CRM, calendar, spreadsheet)
7. Privacy and data handling (link `/privacy`)
8. FAQ

**Only you can add:** a real WhatsApp flow you built or would build, described generally, and a mistake to avoid that you have actually seen.

**Sources to cite:** Meta's WhatsApp Business Platform documentation and policies (required for every rule or limit mentioned). Date-stamp the post, because these rules change.

**FAQ:** Do I need the official API? / Can customers opt out? / Can it work alongside a person replying?

**Internal links:** `/services/ai-automation`, `/privacy`, `/contact`

---

## 7. Why design comes before development: what a UI/UX stage delivers

- **Slug:** `/blog/why-design-before-development`
- **Reader:** a founder who thinks design is "making it look nice" and wants to skip straight to code.
- **Primary keyword:** SaaS UI UX design (secondary: product design)
- **Draft meta description:** What a UI/UX design stage produces (research, flows, wireframes, prototypes) and how it prevents expensive rework once development starts.
- **Direct answer:** A design stage turns an idea into something you can click and test before any code is written, so wrong assumptions are fixed on screens instead of in software. It is usually cheaper to change a design than to change a built product.

**Outline**
1. The short answer
2. UX vs UI in one paragraph
3. What a design stage delivers, step by step: understanding users, user flows, wireframes, interactive prototype, visual design, design system and hand-off files
4. How a prototype is tested with real people before development
5. What it prevents: rework, scope creep, features nobody uses
6. How design and development work together in a small team
7. How much design you need at each stage (idea, MVP, growing product)
8. FAQ

**Only you can add:** a real moment when a prototype changed a decision, described generally, and what your hand-off to developers looks like (the tools and files you actually use).

**Sources to cite:** link usability guidance only from named, reputable sources if you quote any. Otherwise none needed.

**FAQ:** Can I skip design for an MVP? / How many screens does a design stage cover? / Do I own the design files?

**Internal links:** `/services/ui-ux-design`, `/services/mvp-development`, `/contact`

---

## 8. What software maintenance and cloud support actually include

- **Slug:** `/blog/what-software-maintenance-includes`
- **Reader:** an owner whose app is live (or about to be) and who wonders what happens next.
- **Primary keyword:** application maintenance (secondary: cloud application support)
- **Draft meta description:** After launch, software still needs care. Here is what maintenance and cloud support cover: fixes, updates, monitoring, backups and small improvements.
- **Direct answer:** Software maintenance is the ongoing work that keeps a live product secure, working and useful: fixing bugs, applying updates, watching for problems, backing up data, and making small improvements. Without it, even a well-built app slowly breaks as the world around it changes.

**Outline**
1. The short answer
2. Why software needs maintenance after launch (updates to platforms, libraries, security issues, changing business needs)
3. The four kinds: corrective (fixes), preventive (updates and security), adaptive (keeping up with platform changes), improving (small enhancements)
4. What cloud support covers: hosting, monitoring, backups, scaling, costs
5. What a maintenance agreement usually states (response times, scope, how requests are raised, what is extra)
6. How to tell if your current setup is healthy (a short self-check)
7. What happens if you do not maintain it
8. How our Partner model works (link to the homepage section, only what the site already states)
9. FAQ

**Only you can add:** what you actually monitor and how you handle an urgent bug, in your own words. Keep to what you really offer.

**Sources to cite:** platform or security guidance (for example, an app store policy about keeping apps updated) only when linked to the official page.

**FAQ:** Is maintenance a fixed monthly fee? / Do I need it if the app is small? / Can you maintain software you did not build?

**Internal links:** `/services/cloud-support`, `/#models`, `/contact`

---

## Other ideas for later (only when you have real material)

- "How to brief a software agency" with a downloadable one-page brief template (links straight to `/contact`).
- Build notes from Welsolved Labs, written by the person who built it. These are the most original posts you can publish.
- A short post on how you work remotely with clients across time zones.
- Real case studies on `/work`, only after a client agrees, with their real outcomes.

## What I would build on the site when the first post is ready

This is for later and needs your first finished post. It is small, and it follows the existing page pattern.

1. `/blog` index page and a post template (same header and footer as the other pages).
2. `Article` structured data on each post, with the real author, `datePublished` and `dateModified`, plus `FAQPage` when the post has a visible FAQ.
3. A `blog.xml` group in the sitemap (the sitemap builder already supports adding a group), a `feed.xml` for the posts, and a "Blog" entry in `llms.txt`.
4. A "Blog" link in the footer and the human-readable site map.
5. IndexNow and a Search Console indexing request for each new post.

## Before writing post 1

- [ ] Choose which three posts come first.
- [ ] Decide the author names and short bios (the `/about` page also needs these).
- [ ] Pick one real example per post for the "Only you can add" box.
- [ ] Decide whether to name any client (only with their permission).
