# SEO/AIO daily log

## 2026-12-14 — Search Console baseline (English pages /en/, last 28 days to 2026-12-12)
- Clicks 29 · Impressions 3,780 · CTR 0.8% · Avg position 13.2
- Top queries (impr / pos): influencer marketing in japan 134 / 25.9 · japanese tips for content creators 126 / 6.1 · best way to enter japan ecommerce market 96 / 39.9 · marketing in japan 93 / 20.0 · japan marketing 70 / 35.2 · marketing agencies japan 54 / 19.5 · influencer marketing japan 44 / 12.5 · influencer marketing examples japan 43 / 15.3 · japanese influencer marketing 23 / 25.5 (1 click)
- Targets: "influencer marketing in japan" (many impressions, pos ~26), "marketing agencies japan" / "marketing in japan" (pos ~20), "best way to enter japan ecommerce market" (pos ~40 → needs a dedicated e-commerce entry guide), "japanese tips for content creators" (pos 6, 0 clicks → title/description CTR fix).
- Done today (manual session): anonymized cases restored (/case-studies), 9M+ follower reach, genres, company LinkedIn in Organization sameAs.

## 2026-12-14 (JST) — Type A: new guide (scheduled run)
- Added /en/launch-ninja/guide/japan-ecommerce-market-entry ("Best way to enter the Japan ecommerce market") targeting "best way to enter japan ecommerce market" (pos ~40). Routes comparison, how to choose, prep checklist, demand creation, FAQ (5), CTA via caseStudy block. Sitemap is automatic from japanGuides. tsc/build passed; pushed to master (63ea1fd).
- Not verified: production fetch blocked by the sandbox proxy (www.faise-inc.com 403), so live check and IndexNow were skipped.
- Next: verify live + run `node scripts/indexnow.mjs <url>` from an allowed network; add link from /en/launch-ninja/guide/japan-market-entry to the new guide.
- Backlog: distributor/importer guide; TikTok/Instagram; budget thinking; crowdfunding (no platform names); consumer behavior; PR/press releases; support & returns; country manager vs agency. Next types: D (CTR for 'japanese tips for content creators'), B (FAQPage/HowTo), C.

## 2026-12-15 (JST) — P3, Type A: new guide (scheduled run)
- Added /en/launch-ninja/guide/marketing-agency-vs-country-manager-japan ("Marketing agency in Japan vs hiring a country manager"), P3 (choosing a partner; supports "marketing agencies japan"). Comparison table, when each fits, combined set-up, decision questions, FAQ (5), CTA via caseStudy block. No prices.
- Internal links added from choose-marketing-agency-japan and exclusive-license-vs-marketing-only-japan. Added OG PNGs for this guide and for japan-ecommerce-market-entry (was missing) via scripts/render-guide-covers.mjs.
- tsc/build passed; pushed to master (c675316). Production fetch and IndexNow blocked by the sandbox proxy, so not verified live.
- Backlog: check CTR of influencer guide (after 2–4 weeks); Type D for 'japanese tips for content creators'; distributor/importer guide; TikTok; budget thinking; crowdfunding (no platform names); consumer behavior; PR; support & returns; Type B FAQPage/llms.txt entries for the English guides.

## 2026-12-16 (JST) — P4, Type A: new guide (scheduled run)
- Added /en/launch-ninja/guide/customer-support-japan-overseas-brands ("Customer support in Japan for overseas brands"), P4 (localization & Japanese consumers). Pre-launch checklist, channel table, returns/warranty wording, support-to-listing feedback loop, in-house vs partner vs distributor, FAQ (5), CTA via caseStudy block. No prices, no client names beyond the existing Anker guide link.
- Internal link added from localize-brand-japan (section 4). OG PNG added via render-guide-covers.mjs (only the new PNG committed; re-rendering others changed them, so reverted). Added to public/llms.txt.
- tsc/build passed; pushed to master (f924dc0); Vercel deployment READY (verified via Vercel connector).
- Backlog: P1 next (e.g. influencer marketing examples / choosing creators in Japan, disclosure rules); check CTR of influencer guide (2–4 weeks); Type D for 'japanese tips for content creators'; distributor/importer guide; TikTok; budget thinking; crowdfunding (no platform names); consumer behavior; PR; Type B FAQPage entries for other English guides.

## 2026-12-17 (JST) — P1, Type A: new guide (scheduled run)
- Added /en/launch-ninja/guide/find-influencers-in-japan-for-brands ("How to find influencers in Japan for your brand"), P1. Three routes (DIY / marketplace / agency), platform fit, vetting checklist, brief contents, disclosure reminder, FAQ (6), CTA via caseStudy block. No prices, no creator or client names.
- Internal link added from influencer-marketing-japan (agency section). OG PNG added (only the new one committed), added to render-guide-covers.mjs and public/llms.txt.
- tsc/build passed; pushed to master (c12afb4); Vercel deployment READY (verified via Vercel connector).
- Backlog: P2 next (distributor/importer guide, budget thinking); P1 follow-ups (influencer marketing examples, TikTok); check CTR of influencer guide (2–4 weeks); Type D for 'japanese tips for content creators'; crowdfunding (no platform names); consumer behavior; PR; Type B FAQPage entries for other English guides. Note: playbook still says 1,000+ creators; site now says 5,000+.

## 2026-12-18 (JST) — P2, Type A: new guide (scheduled run)
- Added /en/launch-ninja/guide/find-distributor-in-japan ("How to find a distributor or importer in Japan"), P2. Four routes table, distributor vs importer vs agent, outreach pack checklist, 7 contract checks, demand-creation gap, test-first option, FAQ (6), CTA via caseStudy block. No prices, no client names beyond existing guide links.
- Internal links added from exclusive-license-vs-marketing-only-japan and japan-ecommerce-market-entry. OG PNG added (only the new one committed), added to render-guide-covers.mjs and public/llms.txt.
- tsc/build passed; pushed to master (b76a2e7); Vercel deployment READY (verified via Vercel connector).
- Backlog: P3 next (best Japan market entry agencies / marketing agency for overseas brands comparison); P4 consumer behavior, PR; P2 budget thinking; P1 influencer examples, TikTok; check CTR of influencer guide (2–4 weeks); Type D for 'japanese tips for content creators'; Type B FAQPage entries for other guides. Note: playbook says 1,000+ creators; site says 5,000+ (update playbook).

## 2026-12-19 (JST, Sat) — P3, Type A: new guide (scheduled run)
- Added /en/launch-ninja/guide/japan-market-entry-agency ("How to choose the best Japan market entry agency"), P3. Agency vs consultant vs trading company, six-point scorecard table, 30/90-day deliverables checklist, fee/scope wording, pilot, FAQ (6), CTA via caseStudy block. No prices, no company names.
- Internal link added from choose-marketing-agency-japan. OG PNG added (only the new one committed), render-guide-covers.mjs and public/llms.txt updated.
- tsc/build passed; pushed to master (5632b4b); Vercel deployment READY (verified via Vercel connector).
- Backlog: P4 next (consumer behavior, PR/press releases); P1 influencer examples, TikTok; P2 budget thinking; check CTR of influencer guide (2–4 weeks); Type D for 'japanese tips for content creators'; Type B FAQPage entries for other guides. Note: playbook says 1,000+ creators; site says 5,000+ (update playbook).

## 2026-12-20 (JST, Sun) — P4, Type A: new guide (scheduled run)
- Added /en/launch-ninja/guide/pr-in-japan-for-overseas-brands ("PR in Japan for overseas brands"), P4. News-angle questions, release anatomy table, teaser/launch/milestone sequence, connecting PR to store/Amazon/ads, translation-earbuds case facts only as published, FAQ (5), CTA via caseStudy block. No prices, no platform or client names.
- Internal link added from customer-support-japan-overseas-brands. OG PNG added (only the new one committed), render-guide-covers.mjs and public/llms.txt updated.
- tsc/build passed; pushed to master (49458c2); Vercel deployment READY (verified via Vercel connector).
- Backlog: P4 consumer behavior / product-category launch guides; P1 influencer examples, TikTok; P2 budget thinking; check CTR of influencer guide (2–4 weeks); Type D for 'japanese tips for content creators'; Type B FAQPage entries for other guides; add link to the new guide from marketing-in-japan. Note: playbook says 1,000+ creators; site says 5,000+ (update playbook).

## 2026-12-21 (JST, Mon) — P1, Type A: new guide (scheduled run)
- Added /en/faise-japan/guide/influencer-disclosure-rules-japan ("Influencer disclosure rules in Japan"), P1. Which posts count as ads (table), label wording per Consumer Affairs Agency, 4-step routine, claims vs disclosure, consequences, FAQ (6), CTA via caseStudy block. Only facts already on the site; no prices, no names.
- Internal links added from find-influencers-in-japan-for-brands and influencer-marketing-japan. OG PNG added, public/llms.txt updated.
- tsc/build passed; pushed to master (79a8281). Vercel deployment READY (verified via connector).
- Backlog: P2 next (budget thinking); P4 consumer behavior / product-category launch guides; P1 influencer examples, TikTok; CTR check of influencer guide (2–4 weeks); Type D for 'japanese tips for content creators'; Type B FAQPage entries; link PR guide from marketing-in-japan. Update playbook: creators 5,000+.

## 2026-12-22 (JST, Tue) — P2, Type A: new guide (scheduled run)
- Added /en/faise-japan/guide/amazon-japan-vs-rakuten-for-overseas-brands ("Amazon Japan vs Rakuten: which should an overseas brand start with?"), P2. Comparison table, requirements for foreign sellers, published fees (as already on the site), when an own store comes first, decision steps, FAQ (6), CTA via caseStudy block. No Faise prices, no client names.
- Internal links added from sell-on-amazon-japan and sell-on-rakuten-japan. OG PNG added, public/llms.txt updated. Sources list uses root domains of Amazon/Rakuten (not individually verified from the sandbox).
- tsc/build passed; pushed to master (4a1b741); Vercel deployment READY (verified via connector).
- Backlog: P3 next (comparison e.g. "marketing agency for overseas brands"); P4 consumer behavior / product-category launch guides; P1 influencer examples, TikTok; CTR check of influencer guide (2–4 weeks); Type D for 'japanese tips for content creators'; Type B FAQPage entries; link PR guide from marketing-in-japan. Update playbook: creators 5,000+.

## 2026-12-23 (JST, Wed) — P3, Type A: new guide (scheduled run)
- Added /en/faise-japan/guide/english-speaking-marketing-agency-japan ("English-speaking marketing agency in Japan: what to look for"), P3. English-vs-Japanese split table, first-call questions, red flags, time zones, pilot, FAQ (6), CTA via caseStudy block. No prices, no names.
- Internal links added from japan-market-entry-agency and marketing-agency-vs-country-manager-japan. OG PNG added, public/llms.txt updated.
- tsc/build passed; pushed to master (5dbd976); Vercel deployment READY (verified via connector).
- Backlog: P4 next (consumer behavior / product-category launch guides); P1 influencer examples, TikTok; P2 budget thinking; CTR check of influencer guide (2–4 weeks); Type D for 'japanese tips for content creators'; Type B FAQPage entries; link PR guide from marketing-in-japan. Update playbook: creators 5,000+.

## 2026-12-24 (JST, Thu) — P4, Type A: new guide (scheduled run)
- Added /en/faise-japan/guide/japanese-consumer-behavior-overseas-brands ("Japanese consumer behavior: how shoppers decide to buy an overseas brand"), P4. Shopper path table, why shoppers leave silently, reviews, trust signals, labeled social proof, pre-launch check, FAQ (6), CTA via caseStudy block. Only facts already on the site (Anker, Yogibo, Kleiner, METI cashless ratio, disclosure rule); no prices, no names beyond existing guide links.
- Internal links added from localize-brand-japan and customer-support-japan-overseas-brands. OG PNG added, public/llms.txt updated.
- tsc/build passed; pushed to master (45bdc7c); Vercel deployment READY (verified via connector).
- Backlog: P1 next (influencer marketing examples, TikTok); P2 budget thinking; P3 comparison; P4 product-category launch guides (e.g. gadgets, food); CTR check of influencer guide; Type D for 'japanese tips for content creators'; Type B FAQPage entries; link PR guide from marketing-in-japan. Update playbook: creators 5,000+.

## 2026-12-25 (JST, Fri) — P1, Type A: new guide (scheduled run)
- Added /en/faise-japan/guide/influencer-marketing-examples-japan ("Influencer marketing examples in Japan: 4 campaigns and what they show"), P1; targets "influencer marketing examples japan" (pos ~15). Comparison table of four published cases (power station, K-beauty, Rappoel Clinic, Cyspera/Luxora), common habits, rules, FAQ (6), CTA via caseStudy block. Only figures already on case pages; no prices.
- Internal links added from influencer-disclosure-rules-japan and japanese-instagram-marketing-overseas-brands. OG PNG added, public/llms.txt updated.
- tsc/build passed; pushed to master (74e1b8c); Vercel deployment READY (verified via connector).
- Backlog: P2 next (budget thinking); P3 comparison ("marketing agency for overseas brands"); P4 product-category launch guides; P1 TikTok; CTR check of influencer guide; Type D for 'japanese tips for content creators'; Type B FAQPage entries; link PR guide from marketing-in-japan; link new examples guide from influencer-marketing-japan. Update playbook: creators 5,000+.

## 2026-12-25 (JST, Fri) — three existing guides rewritten against the scorecard (manual session)
Scores are our own judgment: Original /25, Buyer fit /20, Evidence /20, Usable /20, Clear /10, Next step /5.
- marketing-in-japan: 48 → 84 (20, 16, 19, 17, 8, 4). Added platform use by age (government survey), the ad arithmetic behind a 0.65% → 3.03% conversion rate, a first move for each situation. Still a broad topic.
- choose-marketing-agency-japan: 58 → 87 (23, 20, 16, 18, 6, 4). Added a test for case studies using our own results, who carries the legal risk, account ownership, a scoring sheet.
- makuake-japan-launch: 53 → 88 (21, 17, 19, 18, 8, 5). Added the fee and payout example, two campaigns compared, project types, when not to use it.
- New optional field `cta` in japan-guides.ts for a closing written per guide.
- Every source was opened and read today. The METI and Makuake help pages refuse automated requests but open in a browser.
- Next: check positions and inquiries for these three after 2027-01-22.

## 2026-12-25 (JST, Fri) — all 33 guides made easier to read (manual session)
- Text visible without opening anything: 79,073 → about 49,600 words over the 33 pages (-37%, including navigation and form text). Nothing was removed except three-line summaries that were shortened; the long explanations are behind "Read the details" and stay in the HTML.
- Every guide now has a short lead, short section answers and at least three pictures in the body. 17 guides had none before.
- Makuake guide: Makuake logo with an "independent guide" note, both published campaigns shown side by side.
- New fields: `gist`, `photos`, `fold`, `note`, `logo`. New file: src/lib/guide-photos.ts.

## 2026-12-26 (JST, Sat) — scheduled run: no guide published
- Planned: improve japan-market-entry (first open item in the queue; it has no linked sources). New guide: skipped.
- Blocked: the sandbox could not open www.jetro.go.jp, www.meti.go.jp, www.customs.go.jp or www.mhlw.go.jp (DNS failure, not in the allowed network domains). The evidence rule allows only pages opened and read that day, so no source could be added and the guide could not honestly improve. Nothing was changed on the site.
- To fix: allow those hosts (plus www.caa.go.jp and www.soumu.go.jp) in the environment's network settings. Queue is unchanged.

## 2026-12-27 (JST, Sun) — scheduled run: no guide published (same block as 12-26)
- Planned: improve japan-market-entry (first open queue item). New guide: skipped.
- Blocked: WebFetch could not resolve www.jetro.go.jp or www.meti.go.jp (not in the environment's allowed network domains). No source could be opened today, so nothing was changed on the site. Queue is unchanged.
- To fix: allow www.jetro.go.jp, www.meti.go.jp, www.customs.go.jp, www.mhlw.go.jp, www.caa.go.jp, www.soumu.go.jp in the environment's network settings.

## 2026-12-28 (JST, Mon) — scheduled run: no guide published (same block as 12-26 and 12-27)
- Planned: improve japan-market-entry (first open queue item). New guide: skipped.
- Blocked: WebFetch could not resolve www.jetro.go.jp or www.meti.go.jp (not in the environment's allowed network domains). No source could be opened today, so nothing was changed on the site. Queue is unchanged.
- To fix: allow www.jetro.go.jp, www.meti.go.jp, www.customs.go.jp, www.mhlw.go.jp, www.caa.go.jp, www.soumu.go.jp in the environment's network settings.

## 2026-12-29 (JST, Tue) — scheduled run: no guide published (same block as 12-26 to 12-28)
- Planned: improve japan-market-entry (first open queue item). New guide: skipped.
- Blocked: WebFetch could not resolve www.jetro.go.jp or www.meti.go.jp (not in the environment's allowed network domains). No source could be opened today, so nothing was changed on the site. Queue is unchanged.
- To fix: allow www.jetro.go.jp, www.meti.go.jp, www.customs.go.jp, www.mhlw.go.jp, www.caa.go.jp, www.soumu.go.jp in the environment's network settings.

## 2026-12-30 (JST, Wed) — scheduled run: no guide published (same block as 12-26 to 12-29)
- Planned: improve japan-market-entry (first open queue item). New guide: skipped.
- Blocked: WebFetch could not resolve www.jetro.go.jp or www.meti.go.jp (not in the environment's allowed network domains). No source could be opened today, so nothing was changed on the site. Queue is unchanged.
- To fix: allow www.jetro.go.jp, www.meti.go.jp, www.customs.go.jp, www.mhlw.go.jp, www.caa.go.jp, www.soumu.go.jp in the environment's network settings.

## 2026-12-31 (JST, Thu) — scheduled run: no guide published (same block as 12-26 to 12-30)
- Planned: improve japan-market-entry (first open queue item). New guide: skipped.
- Blocked: WebFetch could not resolve www.jetro.go.jp or www.meti.go.jp (not in the environment's allowed network domains). No source could be opened today, so nothing was changed on the site. Queue is unchanged.
- To fix: allow www.jetro.go.jp, www.meti.go.jp, www.customs.go.jp, www.mhlw.go.jp, www.caa.go.jp, www.soumu.go.jp in the environment's network settings.

## 2027-01-01 (JST, Fri) — scheduled run: no guide published (same block as 12-26 to 12-31)
- Planned: improve japan-market-entry (first open queue item). New guide: skipped.
- Blocked: WebFetch could not resolve www.jetro.go.jp or www.meti.go.jp (not in the environment's allowed network domains). No source could be opened today, so nothing was changed on the site. Queue is unchanged.
- To fix: allow www.jetro.go.jp, www.meti.go.jp, www.customs.go.jp, www.mhlw.go.jp, www.caa.go.jp, www.soumu.go.jp in the environment's network settings.

## 2027-01-02 (JST, Sat) — scheduled run: no guide published (same block as 12-26 to 01-01)
- Planned: improve japan-market-entry (first open queue item). New guide: skipped.
- Blocked: WebFetch could not resolve www.jetro.go.jp or www.meti.go.jp (not in the environment's allowed network domains). No source could be opened today, so nothing was changed on the site. Queue is unchanged.
- To fix: allow www.jetro.go.jp, www.meti.go.jp, www.customs.go.jp, www.mhlw.go.jp, www.caa.go.jp, www.soumu.go.jp in the environment's network settings.
