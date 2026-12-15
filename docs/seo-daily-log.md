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
