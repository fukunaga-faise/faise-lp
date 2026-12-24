# SEO/AIO playbook — Faise Japan (English pages)

**Brand and URL change (2026-12-20): the service is now called Faise Japan and lives under /en/faise-japan.** /en/launch-ninja and /en/japan-launch are 301 redirects; never link to them. Never write "LAUNCH NINJA", "Faise Tokyo", "Japan Scan", "Exclusive License" (as our offer) or "Marketing Only" (as our offer) in new text.
- Positioning: Japan growth partner for global consumer brands. The brand keeps the product, inventory and sales channels; we run the marketing. We don't buy stock or act as a distributor.
- Copy, numbers, prices and cases live in src/lib/faise-tokyo.ts and src/lib/tokyo-pages.ts. Use them exactly.

Read this before every daily run. It holds the method, the rules and the targets. docs/seo-daily-log.md holds what has been done.

## Goal
At least one inquiry from an overseas brand every two days, through the contact form at /en/faise-japan#book.

## Method (adopted 2026-12-14; based on Google's official guidance)
1. **Answer the questions of people who don't know Faise yet.** Searches containing "Faise" are already won. Growth comes from non-brand questions such as "influencer marketing in japan", "how to enter the japan ecommerce market" and "marketing agencies japan".
2. **Keep 4 fixed theme pillars and rotate through them.** Don't switch themes because one week or month dips:
   - P1 Influencer marketing in Japan (costs, platforms, creator selection, disclosure, examples)
   - P2 Japan market entry & ecommerce (Amazon/Rakuten/own store, distributors, importers, compliance, budgets as a way of thinking)
   - P3 Choosing a marketing agency / partner in Japan (agency vs country manager, what to ask, how fees work)
   - P4 Localization & Japanese consumers (consumer behavior, PR, customer support, product-category launch guides)
3. **Put the exact search phrase in the title and h1.** The first sentence of the body, and of each FAQ answer, gives the answer directly. Use h2 sections.
4. **Add something other sites don't have.** Use Faise's own published experience: Luxora, the anonymized cases, 5,000+ creators, 9M+ combined followers, the genres. Never invent anything.
5. **Every article ends by pointing to the next step**: the contact form ("contact us", /en/faise-japan#book; do not offer a 15-minute call or a free growth review, both were retired on 2026-12-24) or /en/faise-japan/services.
6. **No thin mass content.** One genuinely useful page beats several thin ones (Google's scaled-content-abuse policy).
7. **Be transparent about who, how and why.** The guide footer says AI-assisted, checked against official sources and our own work, written for overseas brands.
8. **Monthly CTR review.** When a page has many impressions and a low CTR, rewrite the title and description to match the queries it actually gets. Look at those queries in Search Console, filtered by page.
9. **When numbers drop:**
   - Compare with the same period last year and check Google Trends before changing anything.
   - Seasonal drops and core updates are not a reason to change course.
   - Rewrite only pages that are out of date or thinner than competitors.
10. **Measure what matters.** Count form inquiries (the target), not just impressions. AI-answer traffic is counted inside Search Console's web numbers.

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
  - /en/faise-japan/case-studies/{luxora, translation-earbuds, power-station, k-beauty-viral-reels, makeup-creator-collaboration, seoul-clinic-japanese-patients, skincare-launch, ergonomic-chair, gaming-power-bank}
  - Add a new case only when the user provides the facts.
- People and trust pages:
  - /en/faise-japan/founder, for searches like "Haruto Fukunaga" and "Faise CEO".
  - /en/faise-japan/reviews, for searches like "Faise reviews". It holds verifiable facts only, with no ratings or testimonials.
- Two entry points:
  - Contact form (contact).
  - Agencies: /en/agency-partners (custom quotes, no price table).
  - 3-minute overview: /en/faise-japan/overview, plus the PDF at public/downloads/faise-japan-overview.pdf.
  - The PDF is a print of the /en/faise-japan/overview page (Chrome, A4, backgrounds on). Print it again when that page changes.
  - Overview requests arrive as form_name=overview_pdf; follow up on each one personally.
- Backlog from the article:
  - Comparison pages such as "best Japan market entry agencies" and "Japan marketing agency for overseas brands" (P3).
  - Turn founder videos or posts into articles, once the user shares them.

## Rules (always)
- Only facts already published on the site. Never invent numbers, case studies, logos or testimonials.
- No client company names, product brand names, logos or creator handles.
  - Makuake may be named (the user approved it on 2026-12-24). Never name the earbuds product, its brand, its Instagram handle or its store.
  - Luxora and Rappoel Clinic are the only client or product brands that may be named on the English site (user decision, 2026-12-24). Describe every other case by category and country. Never link to a page or post that reveals the brand.
  - The anonymized cases already on the site (category, country, what Faise did, results) may be reused exactly as published.
- Usable facts: 5,000+ Japanese influencers in the network; 9M+ combined followers; genres beauty, gadgets, travel, fashion, cooking, food, lifestyle, parenting, sports; 40+ product launches in Japan.
- Prices are public now. Use only the ones in src/lib/faise-tokyo.ts, with "Media spend and creator fees are quoted separately." Never offer a revenue share.
- Don't change designs, hero images, or the original copy and layout of existing pages. Add things, and improve meta, structured data, CTAs and internal links.
- Keep SHOW_CREATOR_CONTENT = false in src/lib/japan-launch.ts. The creator posts and ad images in src/lib/faise-tokyo.ts were cleared for production by the user on 2026-12-19. Do not add any other influencer posts or images without permission, and never publish creator handles.
- Don't change the body text of the Japanese /japan-launch page. Don't change the contact form's fields or how it sends.
- Write natural native English and self-check before publishing.
- After adding a guide, run `node scripts/render-guide-covers.mjs` (it makes only missing covers and reads the h1 from the data).
- No new dependencies. Never print secrets. Never post to or register on external sites.

**Prices (2026-12-24):** never publish an amount for our own services, not even in a "how much" FAQ. Say that the scope and cost are confirmed in a written proposal. Link "ways to work" to /en/faise-japan#how-we-work. The two ways are the "3-Month Japan Growth Plan" and "Project-based requests" (since 2026-12-24); do not use the old names Japan Growth Sprint, Japan Growth Team or Strategic Partnership.
