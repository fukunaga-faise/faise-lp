// FAISE JAPAN（英語サイト /en/faise-japan 以下）の文言・実績・料金・FAQ をここで一元管理する。
// 方針：公開済みの事実と代表から提供された数字だけを書く（創作しない）。未確認の情報は OPEN_ITEMS に書き、画面には出さない。
// 前職（Sony・Katana）の実績は founderExperience だけに置き、Faise の実績（results / cases）とは混ぜない。

import { PREVIEW } from './preview'

export const BRAND = 'Faise Japan'
export const BRAND_LINE = 'Japan Growth Partner for Global Consumer Brands'
export const LEGAL_NAME = 'Faise Inc.'
export const LP_PATH = '/en/faise-japan'
export const AGENCY_PATH = '/en/agency-partners'
export const CASES_PATH = `${LP_PATH}/case-studies`
export const SERVICES_PATH = `${LP_PATH}/services`
export const INFLUENCER_PATH = `${LP_PATH}/influencer-marketing`
export const GUIDES_PATH = `${LP_PATH}/guide`

// 問い合わせの行き先。#scan と #video-review は、以前のリンクを壊さないために残している別名（同じフォームが開く）
export const BOOK_HREF = `${LP_PATH}#book`
export const WAYS_HREF = `${LP_PATH}#how-we-work` // #pricing は以前のリンク用の別名として残す

export const CTA = {
  book: 'Contact us',
  bookShort: 'Contact us',
  bookHero: 'Talk to our Japan team',
  explore: 'Explore our work',
}

export const IMG = (name: string) => `/images/tokyo/${name}.webp`

// 掲載許可を確認中の制作物（広告・クリエイター投稿）は、公開版では出さない（判定は preview.ts）。
// 許可が取れたら、各項目の cleared を true にする。
export const SHOW_UNCLEARED = PREVIEW

export const lpMeta = {
  title: 'Japan Marketing & Growth Partner for Global Brands | Faise Japan',
  description:
    'Grow your sales in Japan with a Tokyo-based team specializing in Japanese creators, paid media, and e-commerce optimization for global consumer brands.',
  definition:
    'Faise Japan is a Tokyo-based, founder-led marketing team for overseas consumer brands. It grows sales in Japan through local creators, paid media and e-commerce optimization, and works with clients in English. The brand keeps its product, inventory and sales channels; Faise runs the marketing.',
}

export const nav = [
  { label: 'Work', href: `${LP_PATH}#work` },
  { label: 'Services', href: SERVICES_PATH },
  { label: 'About', href: `${LP_PATH}/about` },
  { label: 'How we work', href: WAYS_HREF },
  { label: 'Insights', href: GUIDES_PATH },
]

// ヒーロー直下のメッセージと3ステップ（代表の指定文、2026-12-24）。ヒーローの見出しは Home.tsx の HeroSection
export const partner = {
  eyebrow: 'Your local partner in Japan',
  h2: ['Global brands.', 'Local expertise.', 'Real growth.'],
  body: 'We help global brands enter, grow and win in Japan. From market strategy and localization to influencer marketing, creative production, paid media and e-commerce, we turn local insights into measurable business results.',
  steps: [
    { id: 'understand', title: 'Understand Japan', body: 'Market research & growth strategy' },
    { id: 'connect', title: 'Connect Locally', body: 'Creators, content & localization' },
    { id: 'scale', title: 'Scale Your Business', body: 'Paid media, e-commerce & optimization' },
  ],
}

// 動画は用意できたら入れるだけで表示される（null の間は何も出さない）
export type Video = { src: string; poster: string; captions?: string; label: string }
export const showreel = null as Video | null
export const founderVideo = null as Video | null

// ---- 実績（数字の元データ）
export type Result = { value: string; title: string; detail: string; caseSlug: string }
export const results: Result[] = [
  { value: '10×', title: 'Monthly e-commerce revenue', detail: 'From ¥3M to ¥30M per month in 12 months.', caseSlug: 'luxora' },
  { value: '¥32.4M', title: 'Raised on Makuake', detail: 'AI translation earbuds. 108× the funding goal, about $210K.', caseSlug: 'translation-earbuds' },
  { value: '100M+', title: 'Views on 7 Instagram Reels', detail: 'K-beauty brand. #3 overall on Qoo10 Japan.', caseSlug: 'k-beauty-viral-reels' },
  { value: '28%', title: 'Lower cost per acquisition', detail: 'Portable power station. Creator videos run as paid ads.', caseSlug: 'power-station' },
]

// 英語トップの最初に出す3つの数字
export const keyResults = [
  { id: 'sales', value: '10×', title: 'Monthly sales growth in one year', href: `${LP_PATH}#luxora` },
  { id: 'makuake', value: '¥32.4M', title: 'Raised on Makuake, 108× the goal', href: `${LP_PATH}#makuake` },
  { id: 'views', value: '100M+', title: 'Views on 7 Instagram Reels', href: `${LP_PATH}#k-beauty-viral-reels` },
]

// ---- Luxora（主役の事例）。10倍は代表提供の丸め値。数字だけを出し、推移は描かない
const EV = '/images/evidence/'
export const luxora = {
  eyebrow: 'E-commerce growth / Beauty',
  headline: 'From ¥3M to ¥30M in monthly sales in one year.',
  sub: 'We rebuilt the store and its path to purchase, ran Meta ads and influencer casting, and brought buyers back with segmented LINE and email campaigns.',
  kpis: [
    { value: '10×', label: 'Monthly sales growth', before: '¥3M', after: '¥30M', ratio: 3 / 30, note: 'In 12 months. Rounded figures.' },
    { value: '4.66×', label: 'Online store conversion rate', before: '0.65%', after: '3.03%', ratio: 0.65 / 3.03, note: 'Share of visits that end in a purchase, up 2.38 points.' },
  ],
}

// ---- Makuake の主役：AI 翻訳イヤホン（代表提供の資料の数字）。商品名・ブランド名・アカウント名・リンクは出さない（代表の指示）
export const crowdfunding = {
  eyebrow: 'AI hardware launch / AI translation earbuds',
  headline: '¥32.4M raised on Makuake: 108×\u00a0the funding goal.',
  sub: 'Makuake is Japan’s leading crowdfunding platform for new products.',
  kpis: [
    { value: '¥32.4M', label: 'raised on Makuake (about $210K)' },
    { value: '108×', label: 'the funding goal' },
    { value: '630', label: 'backers' },
  ],
  ran: [
    { title: 'Makuake launch', body: 'Japan pre-sale campaign, end to end.' },
    { title: 'Japanese Instagram', body: '400+ posts, 5,100+ followers.' },
    { title: 'Localized store', body: 'The brand’s online store in Japanese.' },
  ],
}

// ---- もう1件の Makuake：ゲーム機型モバイルバッテリー。上とは別の案件。担当範囲と URL は未確認なので書かない
export const makuake = {
  eyebrow: 'Japan market entry / Consumer electronics',
  headline: '¥3.32M in pre-orders on Makuake.',
  kpis: [
    { label: 'Supporters', value: '361' },
    { label: 'Share of goal reached', value: '3,319%' },
    { label: 'Funding goal', value: '¥100,000' },
  ],
  shot: { src: `${EV}makuake-gaming-power-bank.webp`, w: 1500, h: 583 },
  caption: 'Actual Makuake campaign result for a gaming power bank. Completed campaign.',
  evidence: {
    id: 'makuake', title: 'Gaming power bank: Makuake campaign', src: `${EV}makuake-gaming-power-bank-full.webp`, w: 1533, h: 700,
    alt: 'Completed Makuake campaign page in Japanese for a gaming power bank: ¥3,319,800 raised from 361 supporters, 3,319% of the goal',
    labels: [
      { k: '応援購入総額: total pre-orders', v: '¥3,319,800' },
      { k: 'サポーター: supporters', v: '361' },
      { k: '目標金額: funding goal', v: '¥100,000' },
      { k: '3319%: share of the goal reached', v: '3,319%' },
      { k: '終了しました: status', v: 'Completed' },
    ],
  },
}

// ---- 制作物（すべて元の色のまま見せる）。動画ファイルがあれば video に入れると、ギャラリーで画面内にある間だけ消音で再生される
export type Work = { key: string; title: string; category: string; img: string; w: number; h: number; alt: string; cleared: boolean; href?: string; video?: string; placeholder?: boolean }
const reel = (n: number, w: number, h: number, href: string | undefined, alt: string): Work => ({
  key: `reel-${n}`, title: 'Japanese creator campaign', category: 'Beauty & Skincare', img: `/images/japan-ninja/web/reel-${n}.webp`, w, h, alt, cleared: true, href,
})
export const work: Work[] = [
  // ブランド名が写っている画像は使わない（Luxora と Rappoel Clinic だけ可。2026-12-25 代表の指示）
  { key: 'ads', title: 'Japanese video ads', category: 'Paid social ads', img: IMG('ads-in-house'), w: 1249, h: 510, alt: 'Japanese video ads for a personal gym, career services, a ramen shop, a beauty clinic and a dance school', cleared: true },
  { key: 'ads-crop', title: 'Japanese video ads', category: 'Paid social ads', img: IMG('ads-in-house-crop'), w: 752, h: 470, alt: 'Japanese video ads for a personal gym, career services, a ramen shop and a beauty clinic', cleared: true },
  { key: 'store-list', title: 'Online store', category: 'E-commerce', img: IMG('luxora-store-home'), w: 1673, h: 940, alt: 'Luxora online store design with the headline Doctor-Developed Skincare above a row of skincare products', cleared: true },
  // reel-1 と reel-3 は元の投稿（DNFf_7izDul / DPe9jWiD1Tf）が見られなくなっているため、リンクも再生も付けない（2026-12-20 確認）。reel-2 は投稿先でブランド名が分かるため、リンクを付けない
  reel(2, 487, 781, undefined, 'A Japanese creator talking about a skincare product in an Instagram Reel with Japanese captions'),
  reel(1, 327, 531, undefined, 'A Japanese creator showing how to apply a skincare product in an Instagram Reel'),
  reel(3, 495, 805, undefined, 'A Japanese creator speaking to camera outdoors in an Instagram Reel'),
]
export const visibleWork = work.filter((w) => w.cleared || SHOW_UNCLEARED)
export const workItem = (key: string) => visibleWork.find((w) => w.key === key)

// ---- 課題
export const challenges = {
  h2: 'Already selling in Japan, but not seeing the growth you expected?',
  items: [
    'Your Japanese website gets traffic, but few purchases.',
    'Your overseas ads underperform in Japan.',
    'Your local social accounts aren’t driving sales.',
    'Influencer campaigns generate views, but little measurable revenue.',
    'Your global team needs someone who can execute locally.',
  ],
  close: 'We bring strategy, creative, and execution together in one Tokyo-based team.',
  firstLaunch: { text: 'Planning your first launch in Japan?', link: 'See our 3-Month Japan Growth Plan', href: `${LP_PATH}#growth-plan` },
}

// ---- 事例（LP・一覧・詳細ページで共通）
export type Visual = 'revenue' | 'goal' | 'figures' | 'none'
export type CaseStudy = {
  slug: string
  num?: string // LP に出す番号。なければ一覧ページだけ
  compare?: { label: string; pct: number }[] // 数字の横に置く比較の棒（長いほうを100とした割合）
  name: string
  category: string
  origin?: string
  headline: string
  stats: { value: string; label: string }[]
  summary: string
  meta: { title: string; description: string }
  context: string
  challenge: string
  strategy: string
  executed: { title: string; body: string }[]
  role: string
  related?: string // 事例どうしの関係
  services: { label: string; href: string }[]
  visual: Visual
  workKeys: string[]
  links?: { label: string; href: string }[]
}
const S = {
  ecom: { label: 'Localization & conversion', href: `${SERVICES_PATH}/japanese-localization` },
  paid: { label: 'Paid media', href: `${SERVICES_PATH}/japan-ads-management` },
  creators: { label: 'Creator & influencer marketing', href: INFLUENCER_PATH },
  social: { label: 'Social media management', href: `${SERVICES_PATH}#social` },
  launch: { label: 'Press, PR & crowdfunding', href: `${SERVICES_PATH}/japan-pr-crowdfunding` },
}
export const cases: CaseStudy[] = [
  {
    slug: 'luxora', num: '01',
    name: 'Luxora', category: 'E-commerce / Beauty',
    headline: 'From ¥3M to ¥30M in monthly e-commerce revenue.',
    stats: [{ value: '10×', label: 'monthly sales, ¥3M to ¥30M in 12 months' }, { value: '4.66×', label: 'conversion rate, 0.65% to 3.03%' }],
    summary: 'We changed how a Japanese beauty store turns visitors into repeat customers: purchase flow, messaging, advertising and retention.',
    meta: { title: 'Case Study: Luxora, 10× Monthly E-commerce Revenue in 12 Months | Faise Japan', description: 'How a Japanese beauty and skincare store grew monthly e-commerce revenue from ¥3M to ¥30M in 12 months: purchase flow, brand messaging, ads and repeat-purchase work by Faise in Tokyo.' },
    context: 'Luxora is a Japanese online store for skincare and cosmetics, built on Shopify.',
    challenge: 'Monthly revenue stood at ¥3M. The store needed a clearer path from first visit to purchase, and from the first purchase to the next.',
    strategy: 'Work on the whole path from acquisition to purchase instead of one channel at a time, then raise the value of each customer with upsell, cross-sell and repeat-purchase programs.',
    executed: [
      { title: 'Meta advertising', body: 'Ran the store’s ad campaigns on Meta.' },
      { title: 'Influencer casting', body: 'Cast Japanese influencers to introduce products from the store.' },
      { title: 'Website and purchase flow', body: 'Built the store on Shopify, reworked the branding and key messages, and redesigned the path to purchase.' },
      { title: 'Product strategy', body: 'Planned the product side of the store together with its marketing.' },
      { title: 'Upsell and cross-sell', body: 'Added Shopify offers that increase order value.' },
      { title: 'LINE and email', body: 'Sent campaigns by customer segment to bring buyers back.' },
    ],
    role: 'Faise worked on the store, messaging, advertising and retention together, from acquisition through purchase.',
    related: 'Some sales are counted in more than one of our case studies, so the results should not be added together.',
    services: [S.ecom, S.paid, S.creators], visual: 'revenue', workKeys: [],
    links: [{ label: 'Visit luxora.shop', href: 'https://www.luxora.shop/' }],
  },
  {
    slug: 'power-station', num: '03',
    name: 'Portable power station', category: 'Consumer Electronics', origin: 'Mainland China',
    headline: '28% lower CPA with creator-led ads.',
    stats: [{ value: '−28%', label: 'cost per acquisition (CPA)' }, { value: '50M+', label: 'total views' }, { value: '38.1M', label: 'views on a single Reel' }, { value: '100+', label: 'Japanese creators cast' }],
    compare: [{ label: 'Previous ads', pct: 100 }, { label: 'Creator-led ads', pct: 72 }],
    summary: 'We cast Japanese creators who showed the product in everyday life, then turned their strongest videos into paid social ads.',
    meta: { title: 'Case Study: 28% Lower CPA in Japan with Creator-Led Ads, Portable Power Station | Faise Japan', description: 'How a portable power station brand cut CPA by 28% in Japan: 100+ Japanese creators, 50M+ total views, a 38.1M-view Reel, and the best creator videos run as paid social ads.' },
    context: 'A portable power station brand from mainland China, advertising in Japan. The client is confidential.',
    challenge: 'Show a technical product in everyday Japanese life, and improve on the brand’s existing ads.',
    strategy: 'Let creators show the product in use first. Then put media behind the best of those videos.',
    executed: [
      { title: 'Creator casting', body: 'Cast 100+ creators who showed the power station in real situations, from car camping to home backup. One Reel reached 38.1M views.' },
      { title: 'Creator-led ads', body: 'Ran the best creator videos as paid social ads. CPA came in 28% below the brand’s previous ads.' },
    ],
    role: 'Faise handled creator casting and ad operations in Japan.',
    services: [S.creators, S.paid], visual: 'figures', workKeys: [],
  },
  {
    slug: 'translation-earbuds', num: '02',
    name: 'AI translation earbuds', category: 'AI Hardware', origin: 'Mainland China',
    headline: '¥32.4M raised on Makuake: 108×\u00a0the funding goal.',
    stats: [{ value: '108×', label: 'the funding goal' }, { value: '630', label: 'backers' }, { value: '$210K', label: 'approx. in USD' }],
    summary: 'We ran the Japan launch across three channels at once: a Makuake pre-sale, a Japanese Instagram account and a localized store.',
    meta: { title: 'Makuake Case Study: AI Translation Earbuds Raised ¥32.4M, 108× the Goal | Faise Japan', description: 'How a gadget brand from mainland China launched AI translation earbuds in Japan: a Makuake crowdfunding pre-sale that raised ¥32.4M from 630 backers (108× the goal), a Japanese Instagram account and a localized store.' },
    context: 'A hardware brand from mainland China launching AI translation earbuds in Japan. The client is confidential.',
    challenge: 'Introduce a new kind of product to Japanese buyers, across several channels at the same time.',
    strategy: 'Open with a pre-sale on Makuake, Japan’s leading crowdfunding platform for new products, supported by a Japanese Instagram account and a localized store.',
    executed: [
      { title: 'Makuake launch', body: 'Ran the Japan pre-sale campaign end to end. It drew 630 backers.' },
      { title: 'Instagram', body: 'Ran the brand’s Japanese account, with 400+ posts and 5,100+ followers.' },
      { title: 'Store localization', body: 'Localized the brand’s Japanese online store.' },
    ],
    role: 'Faise ran the Makuake pre-sale end to end, ran the Japanese Instagram account and localized the store.',
    services: [S.launch, S.ecom], visual: 'goal', workKeys: [],
  },
  {
    slug: 'k-beauty-viral-reels', num: '04',
    name: 'K-beauty brand', category: 'Beauty / Viral marketing', origin: 'South Korea',
    headline: '100M+ views. #3 overall on Qoo10 Japan.',
    stats: [{ value: '100M+', label: 'total views across 7 Instagram Reels' }, { value: '#3', label: 'overall ranking on Qoo10 Japan' }, { value: '22.8M', label: 'views on a single Reel' }, { value: '7', label: 'Reels by one ambassador creator' }],
    summary: 'We cast an entertainment creator, not a beauty specialist, as the brand’s ambassador in Japan, and planned a series of seven Instagram Reels.',
    meta: { title: 'Case Study: K-Beauty Brand, 100M+ Views in Japan from 7 Instagram Reels | Faise Japan', description: 'How a K-beauty brand reached 100M+ views in Japan with one ambassador creator and 7 Instagram Reels, and ranked #3 overall on Qoo10 Japan. Casting and content planning by Faise Japan.' },
    context: 'A Korean beauty brand selling in Japan, including on the marketplace Qoo10. The client is confidential.',
    challenge: 'Get Japanese viewers to notice a beauty product without a standard review.',
    strategy: 'Lead with entertainment. Pick a creator people already watch for fun, and let the product be learned while the story is being enjoyed.',
    executed: [
      { title: 'Creator selection', body: 'We cast an entertainment creator, not a beauty specialist, as the ambassador.' },
      { title: 'Attention-grabbing hook', body: 'The first second pairs an odd visual with a cliffhanger line, so viewers keep watching.' },
      { title: 'Unexpected demonstration', body: 'Not a standard review: the Reel talks about using the product on body skin, a use viewers didn’t expect.' },
      { title: 'Entertainment-led communication', body: 'The creator’s humor carries the message.' },
      { title: 'Repeated exposure', body: 'One creator across 7 Reels gave the audience many chances to meet the product.' },
    ],
    role: 'Faise handled ambassador casting and content planning.',
    services: [S.creators], visual: 'figures', workKeys: [],
  },
  {
    slug: 'makeup-creator-collaboration', num: '05',
    name: 'Korean makeup brand', category: 'Beauty / Brand building', origin: 'South Korea',
    headline: 'Beyond influencer marketing: a Japanese creator advised on a new lip line.',
    stats: [{ value: '38K', label: 'followers on the Japanese Instagram account we manage' }, { value: '13K', label: 'likes on the creator collaboration Reel' }],
    summary: 'We brought a Japanese creator into the brand and product conversation, and we run the brand’s official Japanese Instagram account.',
    meta: { title: 'Case Study: Korean Makeup Brand, Creator-Led Product Collaboration in Japan | Faise Japan', description: 'How a Korean makeup brand worked with a Japanese creator as an advisor on a new lip line, with influencer casting and a 38K-follower Japanese Instagram account managed by Faise Japan.' },
    context: 'A Korean makeup brand building its presence in Japan. The client is confidential.',
    challenge: 'Go beyond influencer marketing, and bring Japanese creators into the brand and product conversation.',
    strategy: 'Involve a Japanese creator in a new product as an advisor, and run the brand’s official Instagram account in Japan.',
    executed: [
      { title: 'Influencer casting', body: 'Selected Japanese creators for the brand’s promotions.' },
      { title: 'Creator-led product collaboration', body: 'A Japanese creator gave input on a new lip line as an advisor. The brand developed the product; we brought the creator into the conversation.' },
      { title: 'Japanese Instagram management', body: 'We run the brand’s official Instagram account in Japan.' },
    ],
    role: 'Faise handled creator casting, connected the creator with the brand, and runs the Japanese Instagram account.',
    services: [S.creators, S.social], visual: 'figures', workKeys: [],
  },
  {
    slug: 'seoul-clinic-japanese-patients', num: '06',
    name: 'Rappoel Clinic, Seoul', category: 'Beauty / Customer acquisition', origin: 'South Korea',
    headline: 'Japanese patients up about 4×.',
    compare: [{ label: 'Before: 5–6 patients', pct: 26 }, { label: 'After: 21 patients', pct: 100 }],
    stats: [{ value: '~4×', label: 'Japanese patients' }, { value: '20K', label: 'followers on the clinic’s Japanese Instagram account' }, { value: '5–7', label: 'creator visits per month' }],
    summary: 'We combine Japanese social media management with ongoing creator partnerships to bring Japanese patients to Rappoel Clinic in Seoul.',
    meta: { title: 'Case Study: Rappoel Clinic, Seoul, About 4× the Japanese Patients | Faise Japan', description: 'How Rappoel Clinic, a beauty clinic in Seoul, grew from 5–6 to 21 Japanese patients with a Japanese Instagram account and 5–7 Japanese creator visits every month, run by Faise Japan.' },
    context: 'Rappoel Clinic is a beauty clinic in Seoul that treats visitors from Japan.',
    challenge: 'Bring more patients from Japan to a clinic in another country.',
    strategy: 'Combine a Japanese Instagram account with ongoing creator partnerships, so people in Japan hear about the clinic in their own language.',
    executed: [
      { title: 'Japanese Instagram', body: 'We run the clinic’s Japanese account.' },
      { title: 'Monthly creator casting', body: '5–7 Japanese creators visit the clinic every month.' },
      { title: 'Treatment stories', body: 'Creators share their own experience in Japanese.' },
    ],
    role: 'Faise runs the Japanese Instagram account and casts the creators every month.',
    services: [S.creators, S.social], visual: 'figures', workKeys: [],
  },
  {
    slug: 'skincare-launch', name: 'Swiss skincare brand', category: 'Skincare', origin: 'Switzerland',
    headline: '10,000+ skincare units sold in Japan within three months.',
    stats: [{ value: '10,000+', label: 'units sold' }, { value: '3', label: 'months from launch' }],
    summary: 'We led the Japan launch of a Swiss skincare brand, from positioning and product pages to ads, creators and shipping.',
    meta: { title: 'Case Study: Swiss Skincare Brand Sold 10,000+ Units in Japan in Three Months | Faise Japan', description: 'How Faise led the Japan launch of a Swiss skincare brand: localization, a Japanese online store, in-house ads, Japanese influencers and fulfillment. 10,000+ units sold within three months.' },
    context: 'A skincare brand from Switzerland launching in Japan. The client is confidential.',
    challenge: 'Bring a Swiss skincare brand to Japanese consumers, with a message and product information written for them.',
    strategy: 'Run positioning, store, advertising and creators as one launch, with one team.',
    executed: [
      { title: 'Localization and positioning', body: 'Adapted the brand message and product information for Japanese consumers.' },
      { title: 'E-commerce', body: 'Built and ran the Japanese online store.' },
      { title: 'Advertising', body: 'Produced the ad creatives in-house and ran the paid campaigns.' },
      { title: 'Creators', body: 'Cast Japanese creators, and planned and managed their content.' },
      { title: 'Fulfillment', body: 'Managed shipping to customers in Japan for this launch.' },
    ],
    role: 'Faise led the launch in Japan across positioning, store, advertising, creators and shipping.',
    related: 'Some sales are counted in more than one of our case studies, so the results should not be added together.',
    services: [S.ecom, S.creators, S.paid], visual: 'figures', workKeys: ['reel-2', 'reel-1', 'reel-3'],
  },
  {
    slug: 'ergonomic-chair', name: 'Ergonomic chair', category: 'Lifestyle', origin: 'Hong Kong',
    headline: 'One team for the store, social, creators and ads.',
    stats: [{ value: '5', label: 'areas, one team' }, { value: '100+', label: 'creators' }, { value: '400+', label: 'Instagram posts' }],
    summary: 'We supported a lifestyle brand’s Japan launch across five areas, from its Japanese store to ads.',
    meta: { title: 'Case Study: Launching an Ergonomic Chair in Japan, from Store to Ads | Faise Japan', description: 'How a lifestyle brand from Hong Kong launched an ergonomic chair in Japan with one team: a Japanese online store, Instagram, X and LINE, 100+ creators, and Meta and Google ads.' },
    context: 'A lifestyle brand from Hong Kong launching an ergonomic chair in Japan. The client is confidential.',
    challenge: 'Open every customer-facing channel in Japan for one launch.',
    strategy: 'Run the store, social accounts, creators and ads from one team.',
    executed: [
      { title: 'Japanese online store', body: 'Launched the brand’s Japanese store.' },
      { title: 'Instagram', body: 'Ran the Japanese account, publishing 400+ posts.' },
      { title: 'X and LINE', body: 'Ran both accounts in Japan.' },
      { title: 'Creators', body: 'Cast 100+ Japanese creators to introduce the chair.' },
      { title: 'Ads', body: 'Planned and ran Meta and Google ads.' },
    ],
    role: 'Faise ran all five areas.',
    services: [S.ecom, S.creators, S.paid], visual: 'figures', workKeys: [],
  },
  // 担当は Makuake での売り方など（2026-12-24 確認）。商品の企画はしていないので、そう読める書き方をしない
  {
    slug: 'gaming-power-bank', name: 'Gaming power bank', category: 'Consumer Electronics',
    headline: '¥3.32M in pre-orders on Makuake: 3,319% of the goal.',
    stats: [{ value: '¥3.32M', label: 'in pre-orders on Makuake' }, { value: '361', label: 'supporters' }, { value: '3,319%', label: 'of the ¥100,000 goal' }],
    summary: 'A power bank that is also a retro game console found 361 paying supporters in Japan before general sale. We worked on how to sell it on Makuake.',
    meta: { title: 'Makuake Case Study: Gaming Power Bank, ¥3.32M in Pre-Orders | Faise Japan', description: 'What a completed Makuake campaign for a gaming power bank shows: ¥3,319,800 from 361 supporters, 3,319% of the goal, and lessons for overseas gadget brands launching in Japan.' },
    context: 'A power bank with a built-in screen, buttons and 100 retro games, launched in Japan on Makuake. The campaign is completed.',
    challenge: 'Stand out in a category where almost every product looks the same and competes on price.',
    strategy: 'Launch where people look for new things, and lead with the one idea that sets the product apart.',
    executed: [{ title: 'Selling on Makuake', body: 'Worked on how to present and sell the product to Makuake’s audience.' }],
    role: 'Faise worked on how the product was sold on Makuake. We did not plan the product itself.',
    services: [S.launch, S.paid], visual: 'figures', workKeys: [],
  },
]
export const caseBySlug = (slug: string) => cases.find((c) => c.slug === slug)
export const casePath = (slug: string) => `${CASES_PATH}/${slug}`
// 事例一覧の順番：LP に出す6件（番号順、営業資料と同じ並び）→ ほか
export const orderedCases = () => [...lpCases, ...cases.filter((c) => !c.num)]
export const lpCases = cases.filter((c) => c.num).sort((a, b) => a.num!.localeCompare(b.num!))

// ---- LP の実績欄（Luxora の下に並べる8件）。数字と内容は上の事例データと同じもの。image は写真の種類：
// 'posts' は実際のクリエイター投稿、指定なしは CasePhoto（Rappoel と Makuake の画面は実物、ほかはイメージ。トップでは注記なし）
export type WorkTile = { slug: string; id: string; name: string; headline: string; body: string; kpi: { value: string; label: string }; image?: 'posts' }
export const workTiles: WorkTile[] = [
  { slug: 'translation-earbuds', id: 'makuake', name: 'AI translation earbuds', headline: '108×\u00a0the funding goal on Makuake.', body: 'An unknown gadget brand needs proof before Japan will buy. We opened with a Makuake pre-sale, ran a Japanese Instagram account beside it, and localized the store so demand had somewhere to go after the campaign.', kpi: { value: '¥32.4M', label: 'raised from 630 backers' } },
  { slug: 'power-station', id: 'power-station', name: 'Portable power station', headline: '28% lower CPA with creator-led ads.', body: 'Watt-hours don’t sell to first-time buyers. Real situations do. We cast 100+ creators to show the product from car camping to home backup, then put ad budget only behind the videos that performed best.', kpi: { value: '−28%', label: 'CPA compared with previous ads' } },
  { slug: 'k-beauty-viral-reels', id: 'k-beauty-viral-reels', name: 'K-beauty brand', headline: '#3 overall on Qoo10 Japan.', body: 'Beauty feeds are full of the same review. We cast an entertainer instead of a beauty specialist and planned seven Reels around humor and suspense, so viewers met the product while enjoying a story.', kpi: { value: '100M+', label: 'views on 7 Instagram Reels' } },
  { slug: 'makeup-creator-collaboration', id: 'makeup-creator-collaboration', name: 'Korean makeup brand', headline: 'A Japanese creator advised on a new lip line.', body: 'We brought a Japanese creator into the conversation while the product could still change. The creator advised on the new lip line, and the story continues on the brand’s Japanese account, which we run.', kpi: { value: '38K', label: 'followers on the Japanese account we manage' } },
  { slug: 'seoul-clinic-japanese-patients', id: 'seoul-clinic-japanese-patients', name: 'Rappoel Clinic, Seoul', headline: 'From 5–6 to 21 Japanese patients.', body: 'Patients from Japan often worry about language and aftercare before they book. We run the clinic’s Japanese Instagram and send 5–7 creators every month, so there is always a recent first-hand visit to read.', kpi: { value: '~4×', label: 'Japanese patients' } },
  { slug: 'skincare-launch', id: 'skincare-launch', name: 'Swiss skincare brand', headline: 'A full Japan launch, run by one team.', body: 'European skincare has a good image in Japan, but shoppers still need it explained. We handled positioning, store, ads, creators and shipping together, so every touchpoint told the same story.', kpi: { value: '10,000+', label: 'units sold within three months' }, image: 'posts' },
  { slug: 'gaming-power-bank', id: 'gaming-power-bank', name: 'Gaming power bank', headline: '3,319% of the funding goal on Makuake.', body: 'Power banks compete on price. This one is also a retro game console, an idea people understand at a glance. We worked on how to sell it on Makuake, where being new is the reason people look.', kpi: { value: '¥3.32M', label: 'in pre-orders from 361 supporters' } },
  { slug: 'ergonomic-chair', id: 'ergonomic-chair', name: 'Ergonomic chair', headline: 'Store, social, creators and ads from one team.', body: 'Nobody can sit in a chair online, so buyers research for weeks. We opened the store, Instagram, X, LINE, creators and ads as one plan, so the brand had an answer wherever people looked.', kpi: { value: '100+', label: 'Japanese creators cast' } },
]

// ---- 創業者
export const founder = {
  name: 'Haruto Fukunaga',
  title: 'Founder & CEO, Faise Inc.',
  h2: 'Meet your Japan growth lead.',
  body: [
    'I spent seven years growing up in the US before building my marketing career in Japan at Sony and Katana.',
    'Today, I work directly with international founders and marketing teams to help them understand Japanese consumers, make better growth decisions, and execute locally.',
    'When you work with Faise, you have a direct line to me and a dedicated team in Tokyo.',
  ],
  facts: ['Former Sony', 'Former Katana', 'Seven years living in the United States', 'Founder & CEO of Faise Inc.', '40+ brands supported'],
  career: [
    { period: '2025 – now', org: 'Faise Inc.', role: 'Founder & CEO' },
    { period: '2023 – 2025', org: 'Katana Inc.', role: 'Executive Director of Marketing. Led the launch of Immersive Fort Tokyo' },
    { period: '2021 – 2023', org: 'Sony', role: 'New business marketing, sales and retail marketing' },
  ],
}
// 前職の実績。Faise のクライアント実績ではないことを必ず併記する
export const founderExperience = {
  title: 'Immersive Fort Tokyo',
  label: 'Previous experience at Katana',
  note: 'Haruto’s work while employed at Katana Inc., not a Faise client result.',
  stats: [
    { value: '500,000+', label: 'annual visitors' },
    { value: '800+', label: 'influencers' },
    { value: '100M+', label: 'video views' },
  ],
  media: 'Covered by Bloomberg, South China Morning Post and The Japan Times.',
}

// ---- 提供内容
export type Capability = { num: string; id: string; title: string; body: string; href: string; result?: { text: string; href: string } }
export const capabilities: Capability[] = [
  { num: '01', id: 'strategy', title: 'Japan Growth Strategy', body: 'Market positioning, competitor research, channel selection, and growth planning.', href: `${SERVICES_PATH}#strategy` },
  { num: '02', id: 'creators', title: 'Creator & Influencer Marketing', body: 'Creator sourcing, casting, negotiation, campaign management, and content licensing coordination.', href: INFLUENCER_PATH, result: { text: '50M+ views', href: casePath('power-station') } },
  { num: '03', id: 'paid-media', title: 'Paid Media', body: 'Meta, Google, TikTok, and performance optimization based on the agreed channel scope.', href: `${SERVICES_PATH}/japan-ads-management`, result: { text: '28% lower CPA', href: casePath('power-station') } },
  { num: '04', id: 'creative', title: 'Creative Production', body: 'Japanese-first concepts, short-form video, UGC, photography, and advertising creatives.', href: `${SERVICES_PATH}/japan-ads-management`, result: { text: '100M+ views on 7 Reels', href: casePath('k-beauty-viral-reels') } },
  { num: '05', id: 'ecommerce', title: 'Localization & Conversion', body: 'Product pages, landing pages, localization, and conversion rate optimization.', href: `${SERVICES_PATH}/japanese-localization`, result: { text: '10× monthly sales, 4.66× conversion', href: casePath('luxora') } },
  { num: '06', id: 'social', title: 'Social Media Management', body: 'Content strategy, production, publishing, and performance reporting.', href: `${SERVICES_PATH}#social`, result: { text: '38K followers for a Korean makeup brand', href: casePath('makeup-creator-collaboration') } },
]

export const model = {
  h2: 'Keep control of your brand in Japan.',
  body: 'You own the product, inventory, and sales channels. We manage the marketing work that drives growth.',
  yours: ['Product development', 'Inventory', 'Pricing approval', 'Brand ownership', 'Sales channel ownership', 'Fulfillment and customer support'],
  ours: ['Japan marketing strategy', 'Local creator partnerships', 'Creative production', 'Paid media optimization', 'E-commerce improvement', 'English-language reporting'],
  note: 'Need help with logistics, import or certification? We can discuss external partners.',
}

// ---- 日本進出の流れ。成果は保証しない。物流・認証・小売は請け負うと書かない
export const entry = {
  h2: 'From first test to steady sales.',
  steps: [
    { title: 'Validate', body: 'Check demand before you commit stock, with market research, small ad tests or a pre-sale on Makuake, a Japanese crowdfunding platform.', link: { label: 'PR and crowdfunding', href: `${SERVICES_PATH}/japan-pr-crowdfunding` } },
    { title: 'Launch', body: 'Enter with Japanese positioning, product pages and creative, and with creators who show the product in use.', link: { label: 'Localization', href: `${SERVICES_PATH}/japanese-localization` } },
    { title: 'Sell', body: 'Bring in buyers with paid media, and improve the store so more of them purchase.', link: { label: 'Paid media', href: `${SERVICES_PATH}/japan-ads-management` } },
    { title: 'Scale', body: 'Put budget behind what works, and win repeat orders with LINE, email, upsell and cross-sell.', link: { label: 'See the Luxora case', href: casePath('luxora') } },
  ],
  note: 'A pre-sale tests demand. It doesn’t guarantee later sales. Import, certification and logistics stay with you or a specialist partner.',
}

// ---- 契約の形。金額はサイトのどこにも書かない（2026-12-24 に FAQ の目安も削除）
// aliases は以前のプラン名のリンク（#sprint など）を壊さないための別名
export type Plan = { id: string; name: string; badge?: string; forWho: string; services?: string[]; includes: { label?: string; title: string; body: string }[]; cta: string; aliases: string[] }
export const plans: Plan[] = [
  {
    id: 'growth-plan', aliases: ['growth-team', 'growth-lead', 'partnership'], name: '3-Month Japan Growth Plan', badge: 'Recommended',
    forWho: 'One team runs your Japan launch end to end: creators, localization, PR and ads, planned together over three months.',
    services: ['Influencer & Creators', 'Localization', 'Press & PR', 'Performance'],
    includes: [
      { label: 'Month 1', title: 'Set up', body: 'Market and competitor research. Japanese site and social accounts localized. Creators selected.' },
      { label: 'Month 2', title: 'Launch', body: 'Creator posts go live. Social media running. Press release out.' },
      { label: 'Month 3', title: 'Scale', body: 'Best creator content turned into ads. Weekly optimization and a full report.' },
    ],
    cta: 'Discuss the 3-month plan',
  },
  {
    id: 'projects', aliases: ['sprint'], name: 'Project-based requests',
    forWho: 'Need one thing done? Book a single service, scoped and quoted per project.',
    includes: [
      { title: 'Influencer & Creators', body: 'A casting campaign for one launch or season' },
      { title: 'Localization', body: 'A Japanese website, product page or social account' },
      { title: 'Press & PR', body: 'A press release or a crowdfunding launch' },
      { title: 'Performance', body: 'Ad creatives shot in-house, or ad management' },
    ],
    cta: 'Request a project',
  },
]
export const ways = { h2: 'Ways to work with us.', note: 'We confirm the scope and cost in a written proposal before you commit.' }

export const agency = {
  h2: 'Need a local team for your clients in Japan?',
  body: 'We partner with international agencies to deliver Japanese creator campaigns, localized creative, and paid media execution under their own brand.',
  items: ['White-label execution', 'English communication and reporting', 'Local creator sourcing', 'Flexible project support', 'Client relationship protection'],
  cta: 'Explore Agency Partnerships',
}

export const faq = [
  { q: 'Can we work with you from overseas, without a Japanese subsidiary?', a: 'Yes. We work with your team directly, in English, wherever you are based. How you import and sell in Japan depends on your product and channels, so confirm those requirements with a specialist. We can discuss external partners if you need one.' },
  { q: 'Can you work with our existing Japanese distributor?', a: 'Yes. Your distributor keeps sales and logistics, and we run the marketing alongside them. We agree at the start who approves what, so messaging and pricing stay consistent.' },
  { q: 'Do you buy or hold inventory?', a: 'No. You own the product, the inventory and the sales channels. You pay us for marketing work, not for reselling your product.' },
  { q: 'Can you work with our existing Shopify or Amazon Japan store?', a: 'Yes. We can start with the store you already have. We review its traffic, pages and ads first, then decide with you what to fix before spending more on acquisition.' },
  { q: 'Do we need to speak Japanese?', a: 'No. Calls, messages and reports are in English. The work itself, from creator briefs to product pages, is done in Japanese.' },
  { q: 'Who will manage our account?', a: 'Haruto Fukunaga, our founder, leads your strategy and is your direct contact. A team in Tokyo handles creators, creative, media and e-commerce.' },
  { q: 'How much does it cost to work with Faise?', a: 'Our pricing depends on your goals, market readiness, and the scope of work. We offer a 3-Month Japan Growth Plan and project-based requests. We confirm the scope and cost in a written proposal before you commit. Media spend, creator fees and other external costs are quoted separately.' },
  { q: 'Are creator fees and advertising costs included?', a: 'No. They are quoted separately, along with product samples, shipping and substantial production costs, so you can see what goes to us and what goes into the market.' },
  { q: 'Can we start with a one-time project?', a: 'Yes. You can book a single service, such as a creator campaign, a Japanese product page, a press release or ad management. Each project is scoped and quoted on its own.' },
  { q: 'How soon can we launch our first campaign?', a: 'We plan the first tests within the first 30 days. Timing depends on account access, product samples, approvals and any product claims that need checking.' },
  { q: 'Do you support beauty and skincare brands?', a: 'Yes, it is one of our main categories. We write with Japanese advertising rules in mind, but we are not a law firm. Product classification and claims should be confirmed with a qualified specialist.' },
  { q: 'Can you work as a white-label partner?', a: 'Yes. We work behind international agencies on creator campaigns, localized creative and paid media in Japan. Agency work is quoted per project.' },
  { q: 'How do you measure performance?', a: 'We set KPIs with you in the first month, such as revenue, cost per acquisition, conversion rate and return on ad spend. We report views and followers too, as supporting numbers.' },
  { q: 'What happens after the first three months?', a: 'We review the results together and plan the next 90 days. You can continue or change the scope. Renewal terms are written in your proposal.' },
  { q: 'We have no sales in Japan yet. Can we still talk?', a: 'Yes. Is there demand, what should we say, where should we sell: those questions come before the first sale. The 3-Month Japan Growth Plan starts with that research, or you can begin with a single project.' },
  { q: 'Can you help with a Makuake campaign only?', a: 'Yes, we can discuss it as a one-time project. We’ll look at your product and timing first, then agree the scope in writing. No one can guarantee a funding result.' },
  { q: 'What do you handle, and what stays with us?', a: 'We handle strategy, localization, creators, ad creative, paid media, e-commerce improvement and social media in Japan. Inventory, pricing decisions, import, certification and customer support stay with you. If you need help there, we can discuss external partners.' },
]

export const final = {
  h2: 'Let’s talk about your growth in Japan.',
  body: 'Tell us where you are today, and we’ll discuss what we’d prioritize in your first 90 days.',
}

export const company = [
  { k: 'Company', v: 'Faise Inc. (株式会社Faise)' },
  { k: 'Brand', v: 'Faise Japan' },
  { k: 'Founded', v: 'December 2025' },
  { k: 'Address', v: '4-18-25 Oi, Shinagawa-ku, Tokyo 140-0014, Japan' },
  { k: 'Founder & CEO', v: 'Haruto Fukunaga' },
  { k: 'Languages', v: 'English and Japanese' },
]

// ---- 確認待ちの項目（画面には出さない。確認できたら上のデータへ反映する）
// 1. Luxora：¥3M→¥30M の起点の月
// 2. Luxora とスキンケアの日本展開の事例：10,000 個のうち Luxora 経由の割合
// 3. 40+：代表紹介は依頼（2026-12-20）どおり「40+ clients supported」。ほかのページは公開済みの「40+ product launches」のまま。数え方の定義は未確認
// 4. インフルエンサー：5,000+ はネットワークの人数。依頼文の「500名以上」は実際に起用した人数か
// 5. Seoul Aesthetic Clinic：依頼文は月 6→32件・売上2.5倍、営業資料は 5–6→21人・約4倍。一致しないため未掲載
// 6. Immersive Fort Tokyo（前職）：来場者数・起用人数・再生数を公開してよいか
// 7. 広告クリエイティブ（ad-portrait / ad-howto）：掲載許可あり（2026-12-19 確認）。美白などの広告表現の確認は残る
// 8. クリエイターの Reel（reel-1〜3）：掲載許可あり（2026-12-19 確認）
