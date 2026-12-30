# SEO/AIO playbook — Faise Japan (English pages)

**Brand and URL change (2026-12-20): the service is now called Faise Japan and lives under /en/faise-japan.** /en/launch-ninja and /en/japan-launch are 301 redirects; never link to them. Never write "LAUNCH NINJA", "Faise Tokyo", "Japan Scan", "Exclusive License" (as our offer) or "Marketing Only" (as our offer) in new text.
- Positioning: Japan growth partner for global consumer brands: strategy, brand marketing, localization, creative, social, influencers, paid media, e-commerce and Makuake. Never describe Faise as an influencer agency; influencers are one of several channels. The brand keeps the product, inventory and sales channels; we run the marketing. We don't buy stock or act as a distributor.
- Copy, numbers, prices and cases live in src/lib/faise-tokyo.ts and src/lib/tokyo-pages.ts. Use them exactly.

Read this before every daily run. It holds the method, the rules and the targets. docs/seo-daily-log.md holds what has been done.

## Goal
At least one inquiry from an overseas brand every two days, through the contact form at /en/faise-japan#book.

## Method (adopted 2026-12-14; based on Google's official guidance)
1. **Answer the questions of people who don't know Faise yet.** Searches containing "Faise" are already won. Growth comes from non-brand questions such as "influencer marketing in japan", "how to enter the japan ecommerce market" and "marketing agencies japan".
2. **Plan by reader goal and keep the mix balanced** (since 2026-12-25; replaces the old pillars P1-P4). Over the last 20 guides, aim for roughly:
   - 25% entering Japan and marketing strategy (`entry`)
   - 20% e-commerce, Makuake and sales growth (`sell`)
   - 20% paid ads, social media, influencers and PR (`promote`). Do not let influencer topics crowd out ads, LINE, TikTok and brand marketing.
   - 15% industries, beauty and K-beauty first, then gadgets and consumer goods (`industry`)
   - 10% choosing an agency, comparisons, how fees work, white label for overseas agencies (`partner`)
   - 10% consumer behavior and current trends in Japan (`customers`)
   - Brand case studies (`cases`) count towards the topic they teach.
   Before choosing a topic, count the guides per `goal` in src/lib/japan-guides.ts and pick one that is behind.
3. **Put the exact search phrase in the title and h1.** The first sentence of the body, and of each FAQ answer, gives the answer directly. Use h2 sections.
4. **Add something other sites don't have.** Use Faise's own published experience: Luxora, the anonymized cases, 5,000+ creators, 90M+ combined followers, the genres. Never invent anything.
5. **Every article ends by pointing to the next step**: the contact form (button: "Get in Touch"; the first reply is by email, so never write "book a call" or "book a consultation"; /en/faise-japan#book; do not offer a 15-minute call or a free growth review, both were retired on 2026-12-24) or /en/faise-japan/services.
6. **No thin mass content.** One genuinely useful page beats several thin ones (Google's scaled-content-abuse policy).
7. **Be transparent about who, how and why.** The guide footer says AI-assisted, checked against official sources and our own work, written for overseas brands.
8. **Monthly CTR review.** When a page has many impressions and a low CTR, rewrite the title and description to match the queries it actually gets. Look at those queries in Search Console, filtered by page.
9. **When numbers drop:**
   - Compare with the same period last year and check Google Trends before changing anything.
   - Seasonal drops and core updates are not a reason to change course.
   - Rewrite only pages that are out of date or thinner than competitors.
10. **Measure what matters.** Count form inquiries (the target), not just impressions. AI-answer traffic is counted inside Search Console's web numbers.

## What a good guide is (scorecard, since 2026-12-25)
A guide is good when an overseas brand can make a decision with it and has a reason to contact us. Page views alone don't make a guide good. Score every guide before publishing it and before and after improving it. Write the score in docs/seo-daily-log.md with one line of reasons per row.

**Must pass first (one "no" means do not publish):**
- Every fact, number and rule is true, and the page it came from was opened and read, not only seen in a search result.
- It answers one search intent that no other guide on the site answers.
- The reader is a buyer (overseas brand, agency or trading company), not a creator, job seeker or shopper.
- It follows the rules on client names, prices and confidential data below.

| Points | Question | Full marks | Zero |
|---|---|---|---|
| 25 | **Original**: what is here that the current top results don't have? | Two or more things only we can say: a published case explained step by step, our reading of public data, a decision rule from real work | A summary of what other pages say |
| 20 | **Buyer fit**: how close is the reader to choosing a partner, channel or budget? | Choice, cost, comparison, "how do I do this in Japan" | General knowledge about Japan |
| 20 | **Evidence** | Three or more linked sources, official ones first, each with its year; the key claims carry a number | No external source link |
| 20 | **Usable for a decision** | A comparison table with real values, conditions for and against, steps, the usual mistakes | Advice that fits any country or product |
| 10 | **Fast and clear** | The answer is in the first two sentences; headings can be scanned; plain sentences; every guide it mentions is linked | A long introduction; names of guides without links |
| 5 | **Next step** | Links to the matching service or case, and a closing written for this topic | The same closing as everywhere |

- **80 or more**: publish. **60 to 79**: improve before publishing. **Under 60**: rewrite, or merge it into another guide.
- A guide with 0 for Original or Evidence can't be published, whatever the total is.
- If no new topic can reach 80 today, improve an existing guide instead of publishing a weak one.

**Before writing**, open the pages that rank for the phrase now. Note what kind of page they are (official guide, directory, agency article), what they all cover, and what none of them answers. Write for the gap. Do not copy their structure or text. Other companies' page views can't be seen from outside, and traffic estimates for small sites are unreliable, so judge them by ranking, freshness and content.

**After publishing**, judge by results in this order. Wait at least four weeks, because small numbers move by chance.
1. Inquiries from the guide, and visits from the guide to service, case or contact pages.
2. Clicks and position for buyer phrases in Search Console.
3. Impressions. More impressions without clicks means the title or the intent is wrong.

| What we see | What to do |
|---|---|
| Many impressions, few clicks | Match the title and description to the real queries |
| Position 10 to 30 | Add original material, evidence and a better table |
| Clicks, but nobody moves on | Fix the links, the closing and the buyer fit |
| Two guides show for the same query | Merge them and redirect the weaker one |
| Doing well | Update facts only |

Never change `updated` without a real change to the content, and never add words to reach a length. Google's guidance names both as warning signs.

Why these rows: Google's helpful-content questions (originality, sourcing, value compared with other results, first-hand expertise): https://developers.google.com/search/docs/fundamentals/creating-helpful-content . The GEO paper (KDD 2024) found that adding statistics, quotations and cited sources raised visibility in AI answers, while keyword stuffing did not: https://arxiv.org/abs/2311.09735 . The point weights are our own judgment. Review them once we have inquiry data by guide.

## Easy to read (since 2026-12-25): short text, real pictures
Readers told us the guides had too much text. A guide that is hard to scan fails, whatever its score.
- `lead`: two or three short sentences, 45 words at most. No "This guide from Faise Japan, a Tokyo-based marketing agency...". Disclaimers go in `note`.
- `summary`: three points, 22 words each at most.
- Every section has a `gist` of 45 words at most: the answer in plain words. The long explanation goes in `body`, which the page puts behind "Read the details". Never put something the reader must know (a legal limit, a condition) only in `body`.
- The page shows at most two blocks per section (facts, flow, steps, lessons, checklist, list, table). The others move into "Read the details". So don't write "the table below" about a block that may be folded, and prefer one good table to three blocks.
- Pictures: at least three `photos` per guide, spread out, never the same one twice and never the same as the thumbnail. Keys are in `src/lib/guide-photos.ts`. Choose in this order: (1) our own published results and campaign images (`case...`), (2) real photos with a `credit`, (3) our prepared images. In a case study about another company, use only credited photos for the parts about that company. Never caption a stock or prepared image as our work.
- New photos: only with a license that allows it, with credit, source and license in `guide-photos.ts`.
- Logos: only the service the guide is about, unchanged, in `logo`, with the "independent guide" note, after checking the owner's rules. Makuake has one. Don't add Amazon, Rakuten or other logos without checking their brand rules.

## Improve one existing guide on every run (since 2026-12-25)
Every daily run does two things: one new guide (only if it can reach 80 on the scorecard) and one improvement of an existing guide. If there is time for only one, improve.

Take the first guide in the queue that has not been done, unless fresh Search Console data clearly points to another one. Then:
1. Score it as it is now, row by row.
2. Open the pages that rank for its main phrase and note what none of them answers.
3. Rewrite the weak rows. Usually this means linked official sources (opened and read today), a table with real values, one or two of our published cases read critically, and links to every guide it mentions.
4. Keep the slug and `published`. Set `updated` to today. Add `cta: { title, body }` written for this reader. Remove em dashes and long introductions.
5. If the h1 changed, delete its PNG in public/images/guide/en and run `node scripts/render-guide-covers.mjs`.
6. Score it again, write both scores in the log, and tick it off here.

Models to follow: `marketing-in-japan`, `choose-marketing-agency-japan` and `makuake-japan-launch` (rewritten 2026-12-25).

Queue (guides without any external source first, closest to a buying decision first):
- [ ] japan-market-entry
- [ ] japan-market-entry-cost
- [ ] sell-on-rakuten-japan
- [ ] amazon-japan-vs-rakuten-for-overseas-brands
- [ ] launch-beauty-brand-japan
- [ ] influencer-disclosure-rules-japan
- [ ] japan-market-entry-agency (check for overlap with choose-marketing-agency-japan and english-speaking-marketing-agency-japan)
- [ ] marketing-agency-vs-country-manager-japan
- [ ] find-distributor-in-japan
- [ ] exclusive-license-vs-marketing-only-japan (neutral comparison; exclusive license is not our offer)
- [ ] japan-ecommerce-market-entry (check for overlap with japan-ecommerce-channels-comparison)
- [ ] influencer-marketing-examples-japan
- [ ] find-influencers-in-japan-for-brands
- [ ] japanese-consumer-behavior-overseas-brands
- [ ] pr-in-japan-for-overseas-brands
- [ ] customer-support-japan-overseas-brands
- [ ] english-speaking-marketing-agency-japan
- [ ] influencer-marketing-japan (has sources; improve clicks first)

## Every guide must have (since 2026-12-25)
1. **`goal`** in src/lib/japan-guides.ts, one of: `entry` `sell` `promote` `customers` `industry` `partner` `cases`. The Insights page groups guides by it. Meanings are in src/lib/guide-goals.ts.
2. **A photo** (`thumbnail`, 1600x900 jpg at public/images/guide/en/thumbs/<slug>.jpg). Two ways:
   - A free-licence photo (Pexels, Wikimedia Commons) with `credit`, `sourceLabel` and `sourceUrl`. Always use this way for guides about a real brand.
   - `PROMPT="..." node scripts/generate-guide-photos.mjs <slug>` when OPENAI_API_KEY is available. Then write only `src` and `alt`. Never describe it as a photo of a real client, product or event.
   - If neither is possible, leave `thumbnail` out: the page shows a spare photo for that goal. Say so in the log so that it can be replaced.
3. **No duplicates.** Read the list of existing guides first, including guides added the same day by another writer. If one already answers the same search intent, improve that guide and set `updated` instead of adding a new one.
4. **Evidence.** Current data with the source named and linked, official sources first. Costs of third parties (platform fees, media prices) need a source. Never publish Faise's own prices.
5. **Useful for a decision**: a direct answer in the first paragraph, steps, a comparison table, common mistakes, FAQ.
6. **Links**: 2 or more related guides, one matching service page or case page, and a closing paragraph written for that topic that links to /en/faise-japan#book. Do not paste the same closing text into every guide.

Readers: founders, marketing heads and international business heads of overseas brands entering or already selling in Japan, K-beauty makers, Western D2C brands, gadget makers, overseas agencies looking for a local partner, trading companies and distributors.

## Search Console snapshot 2026-12-14 (28 days, pages under /en/)
| Page | Impressions | CTR | Position | Notes |
|---|---|---|---|---|
| guide/influencer-marketing-japan (old /en/japan-launch URL) | 972 | 0.8% | 8.4 | |
| guide/influencer-marketing-japan (new URL) | 486 | 0% | 8.7 | |
| guide/marketing-in-japan | 465 | 0.6% | 24 | P1/P3 target, needs depth |
| japan-launch/guide/japan-market-entry | 378 | | 19 | |
| guide/choose-marketing-agency-japan | 275 | | 15 | |
| launch-beauty-brand-japan | 213 | | 6 | |
| LP /en/faise-japan | 131 | | 33 | |

- The influencer guide's queries were "japanese tips for content creators", "influencer marketing in japan", "influencer marketing examples japan", "japan influencer marketing" and "japanese influencer marketing agency".
  - On 2026-12-14 its title was broadened from "Costs for Brands" to "Costs, Platforms & How It Works (2026)".
  - Next: check its CTR after 2–4 weeks.
- "japanese tips for content creators" is creator-side intent, not buyers. Don't chase it.

## Site structure: one topic per page (rebuilt 2026-12-15)
Based on an X article on AI-search site structure (a 3-page site rebuilt into ~20 pages; the case was a company helping overseas brands enter Japan, as we do).
- Services, one page each:
  - /en/faise-japan/influencer-marketing
  - /en/faise-japan/services/{japanese-localization, japan-pr-crowdfunding, japan-ads-management, amazon-japan-rakuten}
  - Data lives in src/lib/tokyo-pages.ts. exclusive-distribution-japan was retired and redirects (301) to /services.
- Cases, one page each:
  - /en/faise-japan/case-studies/{luxora, translation-earbuds, power-station, k-beauty-viral-reels, seoul-clinic-japanese-patients, skincare-launch, gaming-power-bank}
  - Add a new case only when the user provides the facts.
- People and trust pages:
  - /en/faise-japan/founder, for searches like "Haruto Fukunaga" and "Faise CEO".
  - /en/faise-japan/reviews, for searches like "Faise reviews". It holds verifiable facts only, with no ratings or testimonials.
- Two entry points:
  - Contact form (contact).
  - Agencies: /en/agency-partners (custom quotes, no price table).
  - 3-minute overview: /en/faise-japan/overview, plus the PDF at public/downloads/faise-japan-overview.pdf.
  - The PDF is the owner-provided 17-page company overview deck. Replace that file directly when a new deck is supplied; do not regenerate it by printing the HTML overview page.
  - Overview requests arrive as form_name=overview_pdf; follow up on each one personally.
- Backlog from the article:
  - Comparison pages such as "best Japan market entry agencies" and "Japan marketing agency for overseas brands" (P3).
  - Turn founder videos or posts into articles, once the user shares them.

## Rules (always)
- Only facts already published on the site. Never invent numbers, case studies, logos or testimonials.
- No client company names, product brand names, logos or creator handles, except those listed below.
  - Makuake may be named (the user approved it on 2026-12-24). Never name the earbuds product, its brand, its Instagram handle or its store.
  - Luxora, Rappoel Clinic and Cyspera are the only client brands that may be named in guides (user decision, 2026-12-24). Describe every other case by category and country. Never link to a page or post that reveals the brand.
  - The anonymized cases already on the site (category, country, what Faise did, results) may be reused exactly as published.
- Shipping: Faise does not do it. For Cyspera, the brand handled shipping itself, so never list shipping, delivery or fulfillment as our work.
- Usable facts: 5,000+ Japanese influencers in the network; 90M+ combined followers; genres beauty, gadgets, travel, fashion, cooking, food, lifestyle, parenting, sports; 40+ product launches in Japan.
- Describe the network as "5,000+ Japanese creators".
- Don't change designs, hero images, or the original copy and layout of existing pages. Add things, and improve meta, structured data, CTAs and internal links.
- Keep SHOW_CREATOR_CONTENT = false in src/lib/japan-launch.ts. The creator posts and ad images in src/lib/faise-tokyo.ts were cleared for production by the user on 2026-12-19. Do not add any other influencer posts or images without permission, and never publish creator handles.
- Don't change the body text of the Japanese /japan-launch page. Don't change the contact form's fields or how it sends.
- Write natural native English and self-check before publishing.
- After adding a guide, run `node scripts/render-guide-covers.mjs` (it makes only missing covers and reads the h1 from the data).
- No new dependencies. Never print secrets. Never post to or register on external sites.

**Prices (2026-12-24):** never publish an amount for our own services, not even in a "how much" FAQ. Say that the scope and cost are confirmed in a written proposal. Link "ways to work" to /en/faise-japan#how-we-work. The two ways are the "3-Month Japan Growth Plan" and "Project-based requests" (since 2026-12-24); do not use the old names Japan Growth Sprint, Japan Growth Team or Strategic Partnership.
