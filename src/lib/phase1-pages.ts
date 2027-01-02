// Phase 1 専用ページの文言。数字・事例・経歴は faise-tokyo.ts / cases.ts / llms.txt に既にある事実だけを使う。
import { AGENCY_PATH, CASES_PATH, GUIDES_PATH, INFLUENCER_PATH, LP_PATH, SERVICES_PATH, casePath } from './faise-tokyo'
import type { PageMeta } from './tokyo-pages'

export type DedicatedPage = PageMeta & {
  answer: string
  serviceType: string | string[]
  forWho: string[]
  does: string[]
  doesNot: string[]
  steps: { title: string; body: string }[]
  notes?: string[]
  mapping?: { symptom: string; action: string; related: string; href: string }[]
  proofs: { text: string; href: string }[]
  faq: { q: string; a: string }[]
  related: { title: string; body?: string; href: string }[]
  cta?: { h2: string; body: string }
}

const svc = (slug: string) => `${SERVICES_PATH}/${slug}`
const guide = (slug: string) => `${GUIDES_PATH}/${slug}`

export const MARKET_ENTRY_PATH = svc('japan-market-entry-strategy')
export const SOCIAL_PATH = svc('social-media-marketing-japan')
export const KBEAUTY_PATH = `${LP_PATH}/industries/k-beauty-cosmetics-marketing`
export const GROW_SALES_PATH = `${LP_PATH}/grow-sales-in-japan`

export const marketEntryPage: DedicatedPage = {
  path: MARKET_ENTRY_PATH,
  parent: { name: 'Services', path: SERVICES_PATH },
  crumb: 'Market entry strategy',
  title: 'Japan Market Entry Strategy for Overseas Brands | Faise Japan',
  description: 'Japan market entry strategy from a Tokyo marketing team: market and competitor research, positioning, channel selection, a go-to-market plan and KPIs. You keep the product, inventory and pricing.',
  h1: 'Japan market entry strategy for overseas brands',
  answer:
    'Faise Japan builds a Japan market entry strategy for overseas consumer brands. We research the market, competitors and Japanese buyers, then recommend positioning, channels, a go-to-market plan and the numbers to watch. You keep the product, inventory and pricing. We run the marketing.',
  serviceType: ['Japan market entry strategy', 'Japan market entry marketing agency', 'Japan marketing agency'],
  forWho: [
    'Overseas brands preparing a first launch in Japan',
    'Brands that need a written plan before spending on creators, ads or a store',
    'Teams that want a Tokyo partner to execute the plan after the research',
  ],
  does: [
    'Market and competitor research for your category in Japan',
    'Consumer insights: what Japanese buyers look for before they purchase',
    'Positioning and the first message the brand should lead with',
    'Channel selection: own store, Amazon Japan, Rakuten, Qoo10, creators, ads or Makuake when it fits',
    'A go-to-market plan and KPI design for the first 90 days',
  ],
  doesNot: [
    'We do not buy inventory or act as a distributor or reseller',
    'We do not take exclusive sales rights. You keep control of products, inventory and pricing',
    'Import, certification and logistics stay with specialist partners. We can introduce them and plan the marketing around their timeline',
  ],
  steps: [
    { title: 'Brief', body: 'You share the product, current markets and what you want from Japan. We reply within 2 business days.' },
    { title: 'Research', body: 'We study competitors, price bands and how Japanese buyers decide in your category.' },
    { title: 'Plan', body: 'We recommend positioning, channels, a launch sequence and the KPIs to review.' },
    { title: 'Execute', body: 'The same Tokyo team can run localization, creators, ads, social and e-commerce against that plan.' },
  ],
  notes: [
    'This work can be the first month of the 3-Month Japan Growth Plan, or a single project.',
    'You can start before you have sales in Japan. Demand, message and channel come before the first order.',
  ],
  proofs: [{ text: 'Cyspera: 10,000+ units sold in Japan within six months of launch', href: casePath('skincare-launch') }],
  faq: [
    { q: 'Can we hire you without a Japanese company?', a: 'Yes. We work with your team in English. How you import and sell depends on the product. We can work alongside partners you already have, or introduce specialists in Japan for import, certification and logistics.' },
    { q: 'We have no sales in Japan yet. Can we still talk?', a: 'Yes. Whether there is demand, what to say and where to sell are the questions this work answers. You can book the strategy as a single project or start the 3-Month Japan Growth Plan.' },
    { q: 'How is the fee decided?', a: 'Scope and cost are confirmed in a written proposal. There is no public price list. Media spend, creator fees and other external costs are quoted separately.' },
    { q: 'Do you buy stock or become our exclusive distributor?', a: 'No. Faise Japan is a marketing execution partner. You keep the product, inventory and pricing.' },
  ],
  related: [
    { title: 'Japan marketing services', body: 'The full list of work a Tokyo team can run after the plan.', href: SERVICES_PATH },
    { title: 'Social media marketing in Japan', body: 'Japanese accounts planned and run for overseas brands.', href: SOCIAL_PATH },
    { title: 'K-beauty and cosmetics marketing', body: 'How we support beauty brands in Japan.', href: KBEAUTY_PATH },
    { title: 'Guide: how to enter the Japanese market', body: 'The eight-step sequence, written for overseas brands.', href: guide('japan-market-entry') },
    { title: 'Guide: choosing a Japan market entry agency', body: 'How to compare partners before you sign.', href: guide('japan-market-entry-agency') },
    { title: 'Case: Cyspera launch in Japan', body: 'Positioning, store, ads and creators for a Swiss skincare brand.', href: casePath('skincare-launch') },
  ],
  cta: {
    h2: 'Need a Japan market entry plan you can execute?',
    body: 'Tell us about your product and where you sell today. Our Tokyo team will reply by email with the next steps.',
  },
}

export const socialPage: DedicatedPage = {
  path: SOCIAL_PATH,
  parent: { name: 'Services', path: SERVICES_PATH },
  crumb: 'Social media marketing',
  title: 'Social Media Marketing in Japan: Instagram, TikTok & Account Management | Faise Japan',
  description: 'Social media marketing in Japan for overseas brands: strategy, Japanese copy, content production, posting and reporting for Instagram, TikTok and related accounts. Rappoel Clinic grew Japanese patients from 5–6 to 21.',
  h1: 'Social media marketing in Japan for overseas brands',
  answer:
    'Faise Japan plans and runs Japanese social accounts for overseas brands. We set the direction, write in Japanese, produce posts and short videos, publish, and report in English. The aim is bookings and purchases, not follower count alone.',
  serviceType: ['Social media marketing in Japan', 'Instagram marketing Japan', 'TikTok marketing in Japan'],
  forWho: [
    'Brands that need a Japanese Instagram or TikTok account run from Tokyo',
    'Teams whose global posts are not written for Japanese buyers',
    'Brands that want social, creators and ads planned together',
  ],
  does: [
    'Account strategy and concept for Japan',
    'Content planning, Japanese copy and production',
    'Publishing and day-to-day account management',
    'Coordination with creator campaigns when they fit',
    'Monthly review of saves, profile visits, clicks and sales signals',
  ],
  doesNot: [
    'We do not treat follower count as the only result',
    'Sponsored or gifted posts are disclosed under Japan’s stealth marketing rules',
    'We do not make cosmetic efficacy claims beyond what Japanese rules allow',
  ],
  steps: [
    { title: 'Direction', body: 'We decide who the Japanese account is for and what they need to know before they buy.' },
    { title: 'Plan and produce', body: 'We write Japanese captions and produce posts and short videos for that audience.' },
    { title: 'Publish', body: 'We run the account and keep the tone consistent with your store and ads.' },
    { title: 'Review', body: 'We report in English and adjust the next month’s plan from the numbers.' },
  ],
  notes: ['Social media can be part of the 3-Month Japan Growth Plan, or booked as a single project.'],
  proofs: [
    { text: 'Rappoel Clinic: Japanese Instagram at 20K followers, Japanese patients from 5–6 to 21', href: casePath('seoul-clinic-japanese-patients') },
  ],
  faq: [
    { q: 'Do you run Instagram and TikTok in Japanese?', a: 'Yes. Captions, briefs and community work are done in Japanese. Calls and reports with your team are in English.' },
    { q: 'Can social media work with influencer marketing?', a: 'Yes. We often plan the brand account and creator posts together, so the same story appears in both places. Sponsored posts are labeled.' },
    { q: 'Is this the same as influencer marketing?', a: 'No. Social media management is your own account. Influencer marketing is work with creators in our network of 5,000+ Japanese creators. Many brands use both.' },
  ],
  related: [
    { title: 'Influencer marketing in Japan', body: '5,000+ Japanese creators, briefed and checked in Japanese.', href: INFLUENCER_PATH },
    { title: 'Japan market entry strategy', body: 'Decide the message and channels before you scale posting.', href: MARKET_ENTRY_PATH },
    { title: 'Guide: Instagram marketing in Japan', body: 'How overseas brands set up a Japanese account.', href: guide('japanese-instagram-marketing-overseas-brands') },
    { title: 'Case: Rappoel Clinic', body: 'Japanese Instagram and creator visits for a Seoul clinic.', href: casePath('seoul-clinic-japanese-patients') },
    { title: 'All services', href: SERVICES_PATH },
  ],
  cta: {
    h2: 'Need a Japanese social account that supports sales?',
    body: 'Tell us which platforms you use and what you sell in Japan. We will reply within 2 business days.',
  },
}

export const kbeautyPage: DedicatedPage = {
  path: KBEAUTY_PATH,
  parent: { name: 'Faise Japan', path: LP_PATH },
  crumb: 'K-beauty & cosmetics',
  title: 'K-Beauty & Cosmetics Marketing Agency in Japan | Faise Japan',
  description: 'K-beauty and cosmetics marketing in Japan: Japanese messaging within cosmetics advertising rules, creators, social, ads and e-commerce. Published results include 100M+ views on 7 Reels and #3 on Qoo10 Japan.',
  h1: 'K-beauty and cosmetics marketing in Japan',
  answer:
    'Faise Japan is a Tokyo marketing partner for overseas beauty and cosmetics brands, including K-beauty. Japanese shoppers read ingredients, how-to and reviews before they buy. We write within Japan’s cosmetics advertising rules, then run creators, social, ads and e-commerce. We do not claim unapproved product effects.',
  serviceType: ['K-beauty marketing agency Japan', 'Beauty marketing agency Japan', 'Cosmetics marketing in Japan'],
  forWho: [
    'Korean beauty and cosmetics manufacturers entering or growing in Japan',
    'Overseas skincare brands that need Japanese pages, creators and reviews',
    'Beauty teams that want one Tokyo partner across social, ads and marketplaces',
  ],
  does: [
    'Japanese positioning that leads with texture, routine, ingredients and reviews — not unapproved efficacy claims',
    'Creator campaigns with ad disclosure and claim checks',
    'Japanese social accounts, ad creatives and paid media',
    'Product pages and marketplace marketing on channels such as Qoo10, Amazon Japan and Rakuten',
    'E-commerce conversion work on your own store',
  ],
  doesNot: [
    'We do not invent before-and-after claims or medical results for cosmetics',
    'A licensed cosmetics marketing authorization holder in Japan remains responsible for the product. We are the marketing team',
    'We do not buy inventory or act as a distributor',
  ],
  steps: [
    { title: 'Category read', body: 'We look at how Japanese buyers compare products in your line: ingredients, use, reviews and price.' },
    { title: 'Message', body: 'We rewrite the story for Japan and keep claims inside the permitted cosmetic range.' },
    { title: 'Proof', body: 'Creators, social and early reviews give Japanese shoppers something to check.' },
    { title: 'Sell-through', body: 'Ads, product pages and the store turn that interest into purchases, then we review the numbers.' },
  ],
  notes: [
    'Clinic acquisition for Japanese beauty clinics is a separate Japanese service (Buzzkuru). This page is for beauty and cosmetics brands.',
  ],
  proofs: [
    { text: 'K-beauty brand: 100M+ views on 7 Instagram Reels, #3 overall on Qoo10 Japan', href: casePath('k-beauty-viral-reels') },
    { text: 'Cyspera: 10,000+ units sold in Japan within six months', href: casePath('skincare-launch') },
    { text: 'Luxora: monthly e-commerce revenue from ¥3M to ¥30M in 12 months', href: casePath('luxora') },
  ],
  faq: [
    { q: 'Do you work with K-beauty brands that are unknown in Japan?', a: 'Yes. One published case is a Korean beauty brand that had no awareness in Japan. We appointed an ambassador and planned seven Instagram Reels as one launch. The Reels reached 100M+ views, and the brand ranked #3 overall on Qoo10 Japan.' },
    { q: 'How do you handle cosmetics claims?', a: 'We write with Japan’s PMD Act and advertising rules in mind. Cosmetics may use only the permitted claim range. When a claim or product classification needs formal review, we work with a qualified specialist.' },
    { q: 'Which channels do you use for beauty in Japan?', a: 'It depends on the brand. Typical work combines Japanese creators and Instagram with a store, Qoo10, Amazon Japan or Rakuten, and ads on content that already works.' },
  ],
  related: [
    { title: 'Case: K-beauty viral Reels', href: casePath('k-beauty-viral-reels') },
    { title: 'Case: Cyspera launch', href: casePath('skincare-launch') },
    { title: 'Case: Luxora e-commerce', href: casePath('luxora') },
    { title: 'Japanese localization', href: svc('japanese-localization') },
    { title: 'Influencer marketing in Japan', href: INFLUENCER_PATH },
    { title: 'Guide: launch a beauty brand in Japan', href: guide('launch-beauty-brand-japan') },
  ],
  cta: {
    h2: 'Planning K-beauty or cosmetics marketing in Japan?',
    body: 'Share your line, current channels and what Japanese buyers should understand first. We reply in English within 2 business days.',
  },
}

export const growSalesPage: DedicatedPage = {
  path: GROW_SALES_PATH,
  parent: { name: 'Faise Japan', path: LP_PATH },
  crumb: 'Grow sales in Japan',
  title: 'Grow Sales in Japan: E-commerce, Ads & Conversion for Overseas Brands | Faise Japan',
  description: 'Already selling in Japan but growth is flat? Faise Japan reviews traffic, conversion, ads and reviews, then runs the marketing. Published results include Luxora’s 10× monthly sales and 28% lower CPA on a portable power station.',
  h1: 'Already selling in Japan, but sales are not growing?',
  answer:
    'Faise Japan helps overseas brands that already sell in Japan and want faster growth. We start from the store, listings and ads you have, find where buyers drop off, and run the marketing. You keep inventory, pricing and sales channels.',
  serviceType: ['Japan ecommerce marketing agency', 'Amazon Japan marketing', 'Rakuten marketing strategy'],
  forWho: [
    'Brands whose Japanese site or marketplace gets traffic but few purchases',
    'Brands whose ads in Japan cost more than they return',
    'Brands with few reviews, weak Japanese pages, or social accounts that do not lead to sales',
  ],
  does: [
    'A review of traffic, product pages, conversion, ads and reviews',
    'Japanese page and store improvements',
    'Paid media and creator-led ads',
    'Marketplace marketing on Amazon Japan, Rakuten or Qoo10 when those are your channels',
    'A short list of what to fix before spending more on acquisition',
  ],
  doesNot: [
    'We do not take over your inventory or marketplace account ownership',
    'We do not promise a sales multiple. Published cases are past results, not a guarantee',
  ],
  steps: [
    { title: 'Diagnose', body: 'We look at the pages, ads and channels you already run in Japan.' },
    { title: 'Prioritize', body: 'We agree what to fix first: conversion, creative, targeting, reviews or the offer.' },
    { title: 'Execute', body: 'The Tokyo team runs the agreed work in Japanese and reports in English.' },
    { title: 'Scale what works', body: 'Budget and creative move toward the ads, pages and creators that earn it.' },
  ],
  notes: [
    'Common stalls we see on the current site: traffic without purchases, overseas ads that underperform in Japan, social that does not drive sales, and influencer views without measurable revenue.',
  ],
  mapping: [
    { symptom: 'Your Japanese site gets traffic, but few purchases.', action: 'Review the store, product pages and conversion before spending more on acquisition.', related: 'Luxora: conversion from 0.65% to 3.03%', href: casePath('luxora') },
    { symptom: 'Your overseas ads underperform in Japan.', action: 'Test Japanese creatives and creator-led ads against the ads you already run.', related: 'Portable power station: 28% lower CPA', href: casePath('power-station') },
    { symptom: 'You already sell on Amazon Japan or Rakuten and sales are flat.', action: 'Review listings, ads and Japanese pages, then improve them. You keep the account and the inventory.', related: 'Amazon Japan and Rakuten marketing', href: svc('amazon-japan-rakuten') },
    { symptom: 'Your local social accounts or influencer campaigns are not driving sales.', action: 'Rewrite Japanese pages and connect creators, social and ads to a page that can convert.', related: 'Japanese localization and conversion', href: svc('japanese-localization') },
  ],
  proofs: [
    { text: 'Luxora: monthly e-commerce revenue from ¥3M to ¥30M in 12 months; conversion rate from 0.65% to 3.03%', href: casePath('luxora') },
    { text: 'Portable power station: 28% lower CPA with creator-led ads', href: casePath('power-station') },
  ],
  faq: [
    { q: 'We already sell on Amazon Japan. Can you help?', a: 'Yes. We review listings, ads and price position first, then improve Japanese pages, creatives and ads alongside any partners you already have. You keep the account and the inventory.' },
    { q: 'Do you only work on Amazon and Rakuten?', a: 'No. Many brands also sell on their own store or on Qoo10. Amazon Japan and Rakuten have a dedicated service page; this page is the starting point when sales in Japan are already live but growth is slow.' },
    { q: 'Can you work with our existing distributor?', a: 'Yes. Your distributor can keep sales and logistics while we run the marketing. We agree who approves messaging and pricing at the start.' },
  ],
  related: [
    { title: 'Amazon Japan and Rakuten marketing', href: svc('amazon-japan-rakuten') },
    { title: 'Japanese localization and conversion', href: svc('japanese-localization') },
    { title: 'Ad creatives and ad management', href: svc('japan-ads-management') },
    { title: 'Case: Luxora', href: casePath('luxora') },
    { title: 'Case: portable power station', href: casePath('power-station') },
    { title: 'All case studies', href: CASES_PATH },
  ],
  cta: {
    h2: 'Want a clear next step for sales you already have in Japan?',
    body: 'Send your store or marketplace URL and what is not moving. Our Tokyo team will reply within 2 business days.',
  },
}

export const dedicatedEnPages = [marketEntryPage, socialPage, kbeautyPage, growSalesPage]

// トップの Services：10のコアサービス。写真は Home.tsx の visuals（id で対応）。result は faise-tokyo.ts の capabilities にある公開済みの実績だけ
export type CoreService = { id: string; title: string; body: string; href: string; result?: { text: string; href: string } }
export const coreServices: CoreService[] = [
  { id: 'strategy', title: 'Market Research & Entry Strategy', body: 'Market and competitor research, channel selection and a go-to-market plan for Japan.', href: MARKET_ENTRY_PATH },
  { id: 'brand', title: 'Brand Marketing', body: 'Positioning and messaging that give Japanese buyers a reason to choose you.', href: MARKET_ENTRY_PATH },
  { id: 'localization', title: 'Localization', body: 'Stores, product pages and landing pages written for Japanese shoppers.', href: svc('japanese-localization') },
  { id: 'creators', title: 'Influencer Marketing', body: 'Creator casting, gifting, ambassadors, campaign management and content licensing.', href: INFLUENCER_PATH, result: { text: '50M+ views', href: casePath('power-station') } },
  { id: 'social', title: 'Social Media Marketing', body: 'Content planning, production, publishing and reporting for your Japanese accounts.', href: SOCIAL_PATH, result: { text: 'About 4× the Japanese patients', href: casePath('seoul-clinic-japanese-patients') } },
  { id: 'creative', title: 'Creative & Ad Production', body: 'Japanese-first concepts, short-form video, UGC, photography and ad creatives.', href: `${SERVICES_PATH}#creative`, result: { text: '100M+ views on 7 Reels', href: casePath('k-beauty-viral-reels') } },
  { id: 'paid-media', title: 'Digital Ads Management', body: 'Meta, Google and TikTok campaigns, tested and optimized for CPA and ROAS.', href: svc('japan-ads-management'), result: { text: '28% lower CPA', href: casePath('power-station') } },
  { id: 'ecommerce', title: 'E-commerce & CVR Optimization', body: 'Your own store, Amazon Japan and Rakuten, improved to turn more visits into sales.', href: svc('amazon-japan-rakuten'), result: { text: '10× monthly sales', href: casePath('luxora') } },
  { id: 'launch', title: 'Makuake & Crowdfunding', body: 'Makuake campaigns, press releases and the marketing that follows the launch.', href: svc('japan-pr-crowdfunding'), result: { text: '¥32.4M raised on Makuake', href: casePath('translation-earbuds') } },
  { id: 'white-label', title: 'White-Label for Agencies', body: 'Japan execution under your agency’s name, for your own clients.', href: AGENCY_PATH },
]

// トップの Who we help。industries は写真つき、stages は文字だけ
export const whoWeHelp = {
  h2: 'Who we help',
  lead: 'Overseas consumer brands at any stage in Japan, and the agencies and trading companies that work with them.',
  industries: [
    { id: 'kbeauty', title: 'K-beauty & cosmetics', body: 'Korean beauty and cosmetics manufacturers', href: KBEAUTY_PATH },
    { id: 'd2c', title: 'Western D2C brands', body: 'Brands from the US and Europe that sell direct to consumers', href: svc('japanese-localization') },
    { id: 'gadgets', title: 'Gadgets & electronics', body: 'Overseas gadget and consumer electronics manufacturers', href: svc('japan-pr-crowdfunding') },
  ],
  stages: [
    { id: 'entering', title: 'Entering Japan', body: 'Overseas brands preparing a first launch, and trading companies and distributors evaluating Japan expansion.', cta: 'Plan your market entry', href: MARKET_ENTRY_PATH },
    { id: 'selling', title: 'Already selling in Japan', body: 'Overseas brands whose sales in Japan have slowed, or that want to grow revenue faster.', cta: 'Grow your sales in Japan', href: GROW_SALES_PATH },
    { id: 'agencies', title: 'Overseas agencies', body: 'Marketing agencies that need a white-label execution partner in Japan for their clients.', cta: 'Partner with us', href: AGENCY_PATH },
  ],
}

// 立ち位置。「在庫を持つ販売代理店ではない」「インフルエンサー専業ではない」は検索と AI の誤認を防ぐために必ず残す
export const whoWeAre = {
  h3: 'A full-funnel marketing partner in Japan.',
  not: [
    { title: 'Not a distributor or reseller', body: 'We do not buy or hold inventory. You keep your products, stock and pricing.' },
    { title: 'Not an influencer-only agency', body: 'Creators are one part of a full Japan marketing program, from strategy and localization to ads and e-commerce.' },
  ],
}
