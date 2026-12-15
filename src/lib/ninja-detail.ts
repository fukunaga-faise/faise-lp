// LAUNCH NINJA の「1テーマ1ページ」の下層ページ（サービス別・事例別）。
// 方針：検索される言葉をタイトルと h1 に入れる。最初の段落で結論を言う。数字・事例はサイトに既出の事実だけ（創作しない）。
// クライアント名・商品ブランド名・ロゴ・プラットフォーム名は出さない（Cyspera / scientis のみ実名可）。

import { moreCases, type AnonCase } from './japan-ninja'

export type PageMeta = {
  path: string
  title: string
  description: string
  h1: string
  crumb: string
  parent?: { name: string; path: string }
}

export const SERVICES_PATH = '/en/launch-ninja/services'
export const CASES_PATH = '/en/launch-ninja/case-studies'

export type ServiceDetail = PageMeta & {
  slug: string
  key: string // service.areas の key（関連する柱）。なければ ''
  name: string // カード・構造化データ用の短い名前
  answer: string // ページ冒頭の一文回答（AI に引用されやすい形）
  forWho: string[]
  steps: { title: string; body: string }[]
  includes: string[]
  fee: string // 料金の仕組み（金額は出さない）
  proof?: { text: string; href: string }
  faq: { q: string; a: string }[]
  related: string[] // 他のサービスの slug
}

const svc = (slug: string) => `${SERVICES_PATH}/${slug}`
const parent = { name: 'Services & pricing', path: SERVICES_PATH }

export const serviceDetails: ServiceDetail[] = [
  {
    slug: 'japanese-localization',
    key: 'localization',
    name: 'Japanese localization',
    path: svc('japanese-localization'),
    title: 'Japanese Localization for Overseas Brands: Website, Product Pages & Social | LAUNCH NINJA',
    description: 'Japanese localization for overseas consumer brands: we research Japanese buyers and competitors, then rebuild your website, product pages and social accounts in Japanese — not just translate them.',
    h1: 'Japanese localization for overseas brands: website, product pages and social media',
    crumb: 'Japanese localization',
    parent,
    answer: 'LAUNCH NINJA by Faise localizes overseas brands for Japan: we research Japanese buyers and local competitors, then rebuild your brand message, website, product pages and social accounts in Japanese, so they read as if they were made in Japan.',
    forWho: ['Brands preparing to launch in Japan', 'Brands whose Japanese pages are machine-translated and not converting', 'Brands opening Japanese social media accounts'],
    steps: [
      { title: 'Research', body: 'Competitor analysis and interviews with Japanese users, to learn what Japanese buyers look for in your category.' },
      { title: 'Message', body: 'We decide what your brand should say first in Japan — the benefit, the proof and the tone.' },
      { title: 'Rebuild', body: 'Website, product pages and social accounts rewritten and redesigned around how Japanese buyers decide.' },
      { title: 'Refine', body: 'After launch we test what converts and keep improving the pages.' },
    ],
    includes: ['Japanese online store and product pages', 'Amazon Japan and Rakuten product pages', 'Japanese Instagram, X and LINE accounts', 'Japanese labels and manuals (with our partners)', 'Ad copy and creator briefs in Japanese'],
    fee: 'One-time fee, quoted per site. Updates after launch are quoted as needed.',
    proof: { text: 'Japanese online stores and Japanese Instagram accounts with 400+ posts', href: `${CASES_PATH}/ergonomic-chair` },
    faq: [
      { q: 'Is localization different from translation?', a: 'Yes. Translation changes the language; localization changes what you say and how you prove it. Japanese buyers expect more detail, more evidence and a different tone, so we rewrite the message for them instead of converting English sentence by sentence.' },
      { q: 'Can you localize only our product pages?', a: 'Yes. You can start with a single store, a few product pages or one social account, and add more later.' },
    ],
    related: ['japan-ads-management', 'amazon-japan-rakuten'],
  },
  {
    slug: 'japan-pr-crowdfunding',
    key: 'pr',
    name: 'Press, PR and crowdfunding in Japan',
    path: svc('japan-pr-crowdfunding'),
    title: 'Press Releases, PR & Crowdfunding in Japan for Overseas Brands | LAUNCH NINJA',
    description: 'PR in Japan for overseas brands: we find the story Japanese media and buyers want, write and distribute Japanese press releases, and run crowdfunding pre-sales when they fit the product.',
    h1: 'Press releases, PR and crowdfunding in Japan for overseas brands',
    crumb: 'PR & crowdfunding',
    parent,
    answer: 'LAUNCH NINJA by Faise runs PR in Japan for overseas brands: we find the angle Japanese media and buyers want to talk about, write and distribute Japanese press releases, and, when it fits the product, launch a pre-sale on a Japanese crowdfunding platform before general launch.',
    forWho: ['Gadgets and new product categories that need a story', 'Brands that want to test demand in Japan before general launch', 'Brands launching a new product in Japan'],
    steps: [
      { title: 'Angle', body: 'We find the launch story that Japanese media and buyers will care about.' },
      { title: 'Press releases', body: 'Teaser, launch and milestone releases, written in Japanese and distributed in Japan.' },
      { title: 'Crowdfunding (optional)', body: 'A pre-sale campaign on a Japanese crowdfunding platform: page, rewards, updates and backer communication.' },
      { title: 'Follow-through', body: 'We connect the buzz to your store, Amazon Japan, Rakuten and ads, so the launch keeps selling.' },
    ],
    includes: ['Launch story and messaging', 'Japanese press releases', 'Crowdfunding page and campaign management', 'Coordination with creators and ads'],
    fee: 'Quoted separately for each launch.',
    proof: { text: '¥32.4M raised in a Japanese crowdfunding pre-sale — 108× the goal', href: `${CASES_PATH}/translation-earbuds` },
    faq: [
      { q: 'Do we have to run a crowdfunding campaign?', a: 'No. Crowdfunding is an option when it fits the product, not a requirement. Many launches go straight to an online store, Amazon Japan and Rakuten.' },
      { q: 'Why does crowdfunding work in Japan?', a: 'Japanese crowdfunding platforms are widely used to discover new gadgets and lifestyle products. A pre-sale gives you early buyers, reviews and proof of demand before general launch.' },
    ],
    related: ['japan-ads-management', 'exclusive-distribution-japan'],
  },
  {
    slug: 'japan-ads-management',
    key: 'performance',
    name: 'Ad creatives and ad management in Japan',
    path: svc('japan-ads-management'),
    title: 'Meta & Google Ads in Japan: Ad Creatives and Ad Management | LAUNCH NINJA',
    description: 'Performance marketing in Japan for overseas brands: in-house ad shoots led by a former film director, and Meta, Google and paid social campaigns run by former Meta and Google specialists. CPA cut by 28% and 35% for clients.',
    h1: 'Ad creatives and ad management in Japan: Meta, Google and paid social',
    crumb: 'Ads in Japan',
    parent,
    answer: 'LAUNCH NINJA by Faise shoots ad creatives for the Japanese market in-house and runs Meta, Google and paid social campaigns in Japan, testing new creatives every week and optimizing for CPA. In client campaigns we have cut CPA by 28% and 35%.',
    forWho: ['Brands whose global ads don’t work in Japan', 'Brands that need fresh Japanese creatives every month', 'Brands selling on their own store, Amazon Japan or Rakuten'],
    steps: [
      { title: 'Shoot', body: 'Our in-house crew, led by a former film director, shoots short-form videos and static images for Japan.' },
      { title: 'Launch', body: 'Former Meta and Google specialists set up campaigns on Meta, Google and other paid social platforms.' },
      { title: 'Test', body: 'New creatives and audiences every week; creator videos are reused as ads.' },
      { title: 'Scale', body: 'Ad spend goes up where CPA allows. You get the numbers in English.' },
    ],
    includes: ['Short-form video and static ad creatives', 'Meta (Instagram, Facebook) ads', 'Google ads', 'Other paid social platforms', 'Creator content reused as ads', 'Reporting in English'],
    fee: 'Ad creatives are priced per creative, based on the format. Ad management is a performance fee on terms agreed with you. Ad spend is billed separately.',
    proof: { text: 'CPA 28% lower than the brand’s previous ads', href: `${CASES_PATH}/power-station` },
    faq: [
      { q: 'Do you make the ads yourselves?', a: 'Yes. Our in-house shooting crew is led by a former film director, so new creatives are ready quickly, and our ad specialists previously worked at Meta and Google.' },
      { q: 'How often do you make new ad creatives?', a: 'We test new creatives every week. Because the shooting crew is in-house, new videos and images are ready quickly, and the best creator posts are reused as ads too.' },
    ],
    related: ['japanese-localization', 'amazon-japan-rakuten'],
  },
  {
    slug: 'amazon-japan-rakuten',
    key: '',
    name: 'Amazon Japan and Rakuten marketing',
    path: svc('amazon-japan-rakuten'),
    title: 'Amazon Japan & Rakuten Marketing for Overseas Brands | LAUNCH NINJA',
    description: 'Selling on Amazon Japan and Rakuten Ichiba as an overseas brand: Japanese product pages, ads, reviews and creator content, run by a Tokyo team. Import and certification handled with partners.',
    h1: 'Amazon Japan and Rakuten marketing for overseas brands',
    crumb: 'Amazon Japan & Rakuten',
    parent,
    answer: 'LAUNCH NINJA by Faise helps overseas brands sell on Amazon Japan and Rakuten Ichiba: we write Japanese product pages, run marketplace ads, build early reviews and bring in creator content, while our partners handle import, certification and logistics.',
    forWho: ['Brands that sell on Amazon in other countries and want Japan next', 'Brands already on Amazon Japan with flat sales', 'Brands that want Rakuten as well as Amazon'],
    steps: [
      { title: 'Plan', body: 'Which marketplaces, which SKUs, and the Japanese price range, based on local competitors.' },
      { title: 'Pages', body: 'Japanese product pages and images written for how Japanese buyers compare products.' },
      { title: 'Traffic', body: 'Marketplace ads, creator content and paid social that point to your listings.' },
      { title: 'Reviews and improvement', body: 'Early reviews, and monthly improvements to pages and ads based on the numbers.' },
    ],
    includes: ['Amazon Japan listings and ads', 'Rakuten Ichiba store and ads', 'Japanese product pages and images', 'Creator content for listings', 'Import, PSE, Giteki and logistics with partners'],
    fee: 'Quoted after the free Japan Scan, based on the number of marketplaces and SKUs. Can be part of a monthly package.',
    faq: [
      { q: 'Do we need a Japanese company to sell on Amazon Japan?', a: 'No. A partner in Japan can act as the importer of record, so you don’t need your own Japanese entity to start.' },
      { q: 'We already sell on Amazon Japan. Can you help?', a: 'Yes. We review your current listings and ads first, then improve the Japanese pages, creatives and ads. We agree on pricing rules in writing to protect any existing partners.' },
    ],
    related: ['japanese-localization', 'japan-ads-management'],
  },
  {
    slug: 'exclusive-distribution-japan',
    key: '',
    name: 'Exclusive distribution in Japan',
    path: svc('exclusive-distribution-japan'),
    title: 'Exclusive Distributor in Japan: License Your Brand for the Japanese Market | LAUNCH NINJA',
    description: 'Looking for an exclusive distributor in Japan? Grant Faise an exclusive license for Japan and one Tokyo team runs the whole launch: import with partners, e-commerce, Amazon and Rakuten, ads, influencers and retail.',
    h1: 'Exclusive distributor in Japan: license your brand to one team for the whole launch',
    crumb: 'Exclusive distribution',
    parent,
    answer: 'With LAUNCH NINJA’s Exclusive License model, you grant Faise an exclusive license for Japan for an agreed, renewable term, and one Tokyo team runs the whole launch: import with partners, our own online store, Amazon Japan and Rakuten, ads, influencers and retail.',
    forWho: ['Brands with no presence in Japan yet', 'Brands that want Japan handled end to end', 'Brands without a Japanese entity'],
    steps: [
      { title: 'Japan Scan', body: 'A free one-page view of your buyer, price range, selling points and best channels in Japan.' },
      { title: 'Agreement', body: 'Term, territory, channels and pricing rules are set out in a distribution agreement before anything ships.' },
      { title: 'Launch', body: 'Import and certification with partners; localization, store, marketplaces, ads and creators by Faise.' },
      { title: 'Grow', body: 'Monthly reporting in English, then specialty and lifestyle retail.' },
    ],
    includes: ['Import of record and logistics (with partners)', 'PSE, Giteki and Japanese labels (with partners)', 'Our own Japanese online store', 'Amazon Japan and Rakuten', 'Ads, influencers and PR', 'Retail expansion'],
    fee: 'Wholesale pricing per SKU, based on the Japanese retail price range we set together. Payment terms are written into the contract.',
    proof: { text: '10,000+ units sold in Japan in three months (Cyspera)', href: '/en/launch-ninja/case-studies/cyspera' },
    faq: [
      { q: 'How does exclusive distribution in Japan work with you?', a: 'You grant Faise an exclusive license for Japan for an agreed, renewable term, and we become your single partner there. The term, territory and channels are set out in a distribution agreement before anything ships. If you already sell in Japan, exclusivity can be limited to specific channels.' },
      { q: 'Is there a minimum order or sales commitment?', a: 'We agree on this up front, before anything is signed. If a first order is needed, the quantity is based on the Japan Scan and the launch plan, not a fixed number.' },
    ],
    related: ['amazon-japan-rakuten', 'japan-pr-crowdfunding'],
  },
]

export const serviceDetail = (slug: string) => serviceDetails.find((s) => s.slug === slug)
// サービス一覧や LP から張るリンク（インフルエンサーは既存の専用ページ）
export const INFLUENCER_PATH = '/en/launch-ninja/influencer-marketing'
export const serviceLinkByAreaKey: Record<string, string> = {
  influencer: INFLUENCER_PATH,
  ...Object.fromEntries(serviceDetails.filter((s) => s.key).map((s) => [s.key, s.path])),
}

// ---- 事例（1事例1ページ）。中身は moreCases（japan-ninja.ts）の事実だけ
export type CaseDetail = PageMeta & {
  slug: string
  c: AnonCase
  category: string
  brief: string // 依頼の範囲（事実のみ）
  serviceLinks: { label: string; href: string }[]
}

const caseMeta: Record<string, Omit<CaseDetail, 'slug' | 'c' | 'path' | 'parent'>> = {
  'translation-earbuds': {
    category: 'Consumer electronics',
    title: 'Case Study: AI Translation Earbuds Raised ¥32.4M in a Japanese Crowdfunding Pre-Sale | LAUNCH NINJA',
    description: 'How a gadget brand from mainland China launched AI translation earbuds in Japan: a crowdfunding pre-sale that raised ¥32.4M from 630 backers (108× the goal), a Japanese Instagram account and a localized online store.',
    h1: 'Case study: AI translation earbuds raised ¥32.4M in a Japanese crowdfunding pre-sale',
    crumb: 'Case: translation earbuds',
    brief: 'Launch the product in Japan across three channels at once: a crowdfunding pre-sale, a Japanese Instagram account and a localized online store.',
    serviceLinks: [
      { label: 'PR & crowdfunding in Japan', href: svc('japan-pr-crowdfunding') },
      { label: 'Japanese localization', href: svc('japanese-localization') },
    ],
  },
  'power-station': {
    category: 'Consumer electronics',
    title: 'Case Study: Portable Power Station — 100+ Japanese Creators, 50M+ Views, 28% Lower CPA | LAUNCH NINJA',
    description: 'How a portable power station brand from mainland China used Japanese influencer marketing: 100+ creators, 50M+ total views, a 38.1M-view Reel, and creator videos run as ads that cut CPA by 28%.',
    h1: 'Case study: a portable power station reached 50M+ views with 100+ Japanese creators',
    crumb: 'Case: power station',
    brief: 'Show the power station in everyday Japanese life through creators, then turn the best creator videos into paid social ads.',
    serviceLinks: [
      { label: 'Influencer marketing in Japan', href: INFLUENCER_PATH },
      { label: 'Ads in Japan', href: svc('japan-ads-management') },
    ],
  },
  'ergonomic-chair': {
    category: 'Furniture & lifestyle',
    title: 'Case Study: Launching an Ergonomic Chair in Japan — Website, Social, Creators & Ads | LAUNCH NINJA',
    description: 'How a lifestyle brand from Hong Kong launched an ergonomic chair in Japan with one team: a Japanese online store, Instagram (400+ posts), X and LINE, 100+ Japanese creators, and Meta and Google ads.',
    h1: 'Case study: launching an ergonomic chair in Japan, from the online store to ads',
    crumb: 'Case: ergonomic chair',
    brief: 'Launch the brand in Japan across five areas run by one team: the Japanese online store, Instagram, X and LINE, creators and ads.',
    serviceLinks: [
      { label: 'Japanese localization', href: svc('japanese-localization') },
      { label: 'Influencer marketing in Japan', href: INFLUENCER_PATH },
      { label: 'Ads in Japan', href: svc('japan-ads-management') },
    ],
  },
}

export const caseDetails: CaseDetail[] = moreCases
  .filter((c) => caseMeta[c.key])
  .map((c) => ({ slug: c.key, c, path: `${CASES_PATH}/${c.key}`, parent: { name: 'Case studies', path: CASES_PATH }, ...caseMeta[c.key] }))
export const caseDetail = (slug: string) => caseDetails.find((d) => d.slug === slug)
