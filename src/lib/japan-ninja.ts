// LAUNCH NINJA by Faise（/en/launch-ninja の英語LP。旧仮称 JAPAN NINJA）専用の文言とデータ。
// 日本語版（/japan-launch）は従来の JapanLaunchView のまま。共通の内容（対象・Why Japan・契約形態・販路・事例・FAQ・フォーム）は japan-launch.ts を使う。
// 方針：自分たちを笑えるユーモアで見せつつ、数字と中身は真面目に出す。史実は断定しない（"Legend says..." の書き方）。
// 数字は創作しない。未確定の数値は {{TODO: 数値}} のプレースホルダーで表示し、コメントで明示する。

export const NINJA_NAME = 'LAUNCH NINJA by Faise'
export const SCAN_ANCHOR = 'scan'
export const CTA_LABEL = 'Get My Free Assessment' // 主CTA（短縮版）：ページ下部の無料診断フォーム（#scan）へ
export const CTA_SHORT = 'Free Assessment' // スマホのヘッダー用
// TODO: 要記入 — 法人番号（13桁）。入れると信頼バーと会社情報・構造化データに表示される
export const CORPORATE_NUMBER = ''
export const CTA_NOTE = 'Free · Reply within 2 business days · No commitment · NDA available'

export const ninjaMeta = {
  title: 'Japan Marketing & Influencer Agency for Overseas Brands | LAUNCH NINJA',
  description:
    'A Tokyo-based marketing and influencer agency for overseas brands, with 5,000+ Japanese influencers in our network. Localization, Amazon Japan, Rakuten and ads. Get a free Japan Scan.',
  // AI 検索・要約で引用されやすい定義文（ページ上部にも表示）
  definition:
    'LAUNCH NINJA by Faise is a Tokyo-based marketing and influencer marketing agency for overseas consumer brands that want to market and sell in Japan, working with a network of more than 5,000 Japanese influencers who have over 9 million followers combined. Brands either keep their current setup and have Faise run their marketing in Japan (localization, influencer marketing, ads, Amazon Japan and Rakuten), or grant Faise an exclusive license for Japan and Faise runs the whole launch, from its own online store to retail. Import and certification are handled with partners.',
}

// LP と下層ページのパス
export const LP_PATH = '/en/launch-ninja'

// 下層ページ（LP では要約だけを見せ、詳細はここへ）。タイトル・説明は検索される言葉に合わせる
export const ninjaPages = [
  {
    key: 'services',
    path: '/en/launch-ninja/services',
    navLabel: 'Services & pricing',
    title: 'Japan Marketing Services & How Pricing Works | LAUNCH NINJA',
    description: 'Influencer marketing, localization, press and PR, and performance marketing in Japan — how each is priced, how a launch runs month by month, and how to pick only what you need.',
    h1: 'Japan marketing services and pricing',
    crumb: 'Services & pricing',
  },
  {
    key: 'cases',
    path: '/en/launch-ninja/case-studies',
    navLabel: 'Case studies',
    title: 'Japan Launch Case Studies: 40+ Product Launches | LAUNCH NINJA by Faise',
    description: 'How overseas brands launched in Japan with LAUNCH NINJA by Faise: 10,000+ units in three months, ¥32.4M raised in a Japanese crowdfunding pre-sale, 50M+ creator views and lower ad costs.',
    h1: 'Japan launch case studies',
    crumb: 'Case studies',
  },
  {
    key: 'influencer',
    path: '/en/launch-ninja/influencer-marketing',
    navLabel: 'Influencer marketing',
    title: 'Influencer Marketing Agency in Japan — 5,000+ Japanese Influencers | LAUNCH NINJA',
    description: 'Influencer marketing in Japan for overseas brands: 5,000+ Japanese influencers with 9M+ combined followers on Instagram, TikTok, YouTube and X, Japanese briefing, content checks, ads and reporting in English.',
    h1: 'Influencer marketing in Japan, with 5,000+ Japanese creators',
    crumb: 'Influencer marketing',
  },
  {
    key: 'case',
    path: '/en/launch-ninja/case-studies/cyspera',
    navLabel: 'Case study',
    title: 'Case Study: Cyspera Sold 10,000+ Units in Japan in Three Months | LAUNCH NINJA',
    description: 'How LAUNCH NINJA by Faise led the Japan launch of Cyspera by scientis: localization, a Japanese online store, in-house ads, Japanese influencers and fulfillment — 10,000+ units in three months.',
    h1: 'Case study: Cyspera sold 10,000+ units in Japan in three months',
    crumb: 'Case study: Cyspera',
  },
  {
    key: 'about',
    path: '/en/launch-ninja/about',
    navLabel: 'About',
    title: 'About LAUNCH NINJA by Faise — a Tokyo Marketing Agency for Overseas Brands',
    description: 'Who we are: the LAUNCH NINJA clan, our five promises, how we compare with other ways to market in Japan, our founder and company facts.',
    h1: 'About LAUNCH NINJA by Faise',
    crumb: 'About',
  },
  {
    key: 'faq',
    path: '/en/launch-ninja/faq',
    navLabel: 'FAQ',
    title: 'FAQ: Working with a Marketing Agency in Japan | LAUNCH NINJA by Faise',
    description: 'Answers to common questions from overseas brands about marketing and selling in Japan: costs, influencer marketing, Amazon and Rakuten, exclusive distribution, PSE and Giteki, and working in English.',
    h1: 'FAQ: marketing and selling in Japan with LAUNCH NINJA',
    crumb: 'FAQ',
  },
  {
    key: 'founder',
    path: '/en/launch-ninja/founder',
    navLabel: 'Founder',
    title: 'Haruto Fukunaga, CEO of Faise Inc. — Founder of LAUNCH NINJA',
    description: 'Haruto Fukunaga is the CEO of Faise Inc. and founder of LAUNCH NINJA, a Tokyo marketing agency for overseas brands. Former Sony marketer and Katana marketer, raised partly in the United States.',
    h1: 'Haruto Fukunaga, CEO of Faise Inc. and founder of LAUNCH NINJA',
    crumb: 'Founder',
  },
  {
    key: 'reviews',
    path: '/en/launch-ninja/reviews',
    navLabel: 'Reviews & reputation',
    title: 'Faise Inc. Reviews & Reputation: Is LAUNCH NINJA Legit? | LAUNCH NINJA',
    description: 'Checking Faise Inc. and LAUNCH NINJA before you work with us? Here is what you can verify yourself — company registration, our founder, named results — and what we keep confidential, and why.',
    h1: 'Faise Inc. reviews and reputation: what you can check before working with us',
    crumb: 'Reviews & reputation',
  },
  {
    key: 'overview',
    path: '/en/launch-ninja/overview',
    navLabel: '3-minute overview (PDF)',
    title: 'LAUNCH NINJA in 3 Minutes: Company Overview for Overseas Brands (PDF) | Faise',
    description: 'A 3-minute overview of LAUNCH NINJA by Faise, a Tokyo marketing agency for overseas brands: who we help, services, how a Japan launch runs, fee models and results. Read it here or get the PDF.',
    h1: 'LAUNCH NINJA in 3 minutes: company overview',
    crumb: '3-minute overview',
  },
] as const
export type NinjaPageKey = (typeof ninjaPages)[number]['key']
export const ninjaPage = (key: NinjaPageKey) => ninjaPages.find((p) => p.key === key)!

// 上部メニュー（LP 内のセクションと下層ページ）。下層ページからも使えるように絶対パスで書く
export const ninjaNav = [
  { label: 'About', href: '/en/launch-ninja/about' },
  { label: 'Influencers', href: '/en/launch-ninja/influencer-marketing' },
  { label: 'Case', href: '/en/launch-ninja/case-studies' },
  { label: 'Services', href: '/en/launch-ninja/services' },
  { label: 'Guides', href: '/en/launch-ninja/guide' },
  { label: 'FAQ', href: '/en/launch-ninja/faq' },
]

// LP に載せる FAQ の数（残りは FAQ ページ）
export const LP_FAQ_COUNT = 8

export const ninjaHero = {
  eyebrow: NINJA_NAME,
  kicker: 'Japan has unwritten rules. Your brand needs a ninja.',
  h1: ['Launch your product in Japan.', 'A Tokyo-based marketing agency for overseas brands — or your exclusive partner in Japan.'],
  sub: 'We bring overseas consumer products to Japan: localization, e-commerce, Amazon and Rakuten, ads and influencers. Import and certification are handled with trusted partners, so you can stay focused on your product.',
  note: 'For makers of gadgets, lifestyle and beauty products. No Japanese entity needed.',
  clanAlt:
    'Illustration of the four Faise ninjas standing together in front of a night Tokyo skyline: Hanzo in indigo at the center, Basho in moss green, Chiyome in crimson and Kotaro in charcoal and orange',
}

export type NinjaKey = 'hanzo' | 'basho' | 'chiyome' | 'kotaro'

// 4人のキャラクター。逸話は伝承として書く（史実と断定しない）。色はテーマカラー。
export const clan: {
  key: NinjaKey
  name: string
  role: string
  does: string // カード下部の担当業務（短く）
  legend: string
  catch: string
  color: string
  accent: string
  img: string
  alt: string
}[] = [
  {
    key: 'hanzo',
    name: 'Hattori Hanzo',
    role: 'Strategist',
    does: 'Japan strategy · pricing · channels',
    legend: 'Guided Tokugawa Ieyasu safely through hostile Iga in 1582.',
    catch: 'Guided a shogun through enemy land. Now guides your brand through Japan.',
    color: '#2B3A67',
    accent: '#8EA2E0',
    img: '/images/japan-ninja/hanzo',
    alt: 'Illustration of Hanzo, a calm strategist ninja in indigo holding a tablet with a map of Japan',
  },
  {
    key: 'basho',
    name: 'Matsuo Basho',
    role: 'Localizer',
    does: 'Story · product pages · video',
    legend: 'Born in Iga; legend says the haiku master was a ninja.',
    catch: 'Said everything in 17 syllables. Now retells your story for Japanese buyers.',
    color: '#4F5D2F',
    accent: '#B7C48A',
    img: '/images/japan-ninja/basho',
    alt: 'Illustration of Basho, a poet-ninja copywriter in moss green holding a brush pen and a laptop',
  },
  {
    key: 'chiyome',
    name: 'Mochizuki Chiyome',
    role: 'Influencer Lead',
    does: '5,000+ influencers · creator content',
    legend: 'Said to have led a nationwide network of traveling messengers for Takeda Shingen.',
    catch: 'Once ran a nationwide network of messengers. Now she runs ours: creators whose posts sell.',
    color: '#9E1F35',
    accent: '#F29AAA',
    img: '/images/japan-ninja/chiyome',
    alt: 'Illustration of Chiyome, a kunoichi in crimson holding a smartphone on a mini ring light',
  },
  {
    key: 'kotaro',
    name: 'Fuma Kotaro',
    role: 'Growth Marketer',
    does: 'Ads · Amazon & Rakuten · retail',
    legend: 'Leader of the Fuma clan, famed for his night raids on behalf of the Hojo.',
    catch: 'Raided by night. Now he raids the Rakuten rankings.',
    color: '#2E2E2E',
    accent: '#F08A3C',
    img: '/images/japan-ninja/kotaro',
    alt: 'Illustration of Kotaro, a growth-marketer ninja in charcoal and orange holding a kunai and a rising sales chart',
  },
]

// 「LAUNCH NINJA とは？」（ファーストビュー直下の大見出し＋4人のカード）
export const about = {
  label: 'Who we are',
  pre: 'What is',
  title: 'LAUNCH NINJA?',
  lead: ['A small, quiet clan of specialists', 'who launch overseas brands in Japan.'],
  ribbon: 'Who are we?',
}

// 業務対応範囲：4つの柱（提案資料の構成）。各柱を忍者1人が担当
export type ServiceArea = {
  key: string
  ninja: NinjaKey
  pose: string
  title: string
  headline: string
  body: string
  points: { title: string; body: string }[]
  proof: string
}
export const service = {
  label: 'Our Japan marketing services',
  h2: ['Japan marketing services,', 'from strategy to sales.'],
  lead: 'Influencer marketing, localization, press and PR, and performance marketing — all in-house, run by one bilingual team in Tokyo. Pick only the services you need, or bundle everything into one package.',
  areas: [
    {
      key: 'influencer',
      ninja: 'chiyome',
      pose: 'chiyome-film',
      title: 'Influencer & creators',
      headline: '5,000+ creators in every genre, on every major platform',
      body: 'Japanese creators on Instagram, TikTok, YouTube and X, covering every genre. We cast, brief and manage them for you.',
      points: [
        { title: 'Select', body: 'We pick creators by audience fit, not follower count alone.' },
        { title: 'Seed', body: 'We send products with a brief written in Japanese.' },
        { title: 'Amplify', body: 'We run the best posts as ads.' },
      ],
      proof: '100+ creators and 50M+ views in one campaign',
    },
    {
      key: 'localization',
      ninja: 'basho',
      pose: 'basho-write',
      title: 'Localization',
      headline: 'Not just translated: researched and rebuilt for Japanese buyers',
      body: 'We rebuild your website, product pages and social accounts for Japanese buyers, based on competitor analysis and user research.',
      points: [
        { title: 'Research', body: 'Competitor analysis and interviews with Japanese users.' },
        { title: 'Rebuild', body: 'Messaging, design and copy shaped around how Japanese buyers decide.' },
        { title: 'Refine', body: 'We test what converts after launch and keep improving.' },
      ],
      proof: 'Japanese online stores and Instagram accounts with 400+ posts',
    },
    {
      key: 'pr',
      ninja: 'hanzo',
      pose: 'hanzo-map',
      title: 'Press & PR',
      headline: 'We create the story that gets Japan talking',
      body: 'We don’t just distribute press releases. We find the angle Japanese media and buyers want to talk about, then launch it through press releases and crowdfunding.',
      points: [
        { title: 'Angle', body: 'The launch story, written for Japanese media and buyers.' },
        { title: 'Press releases', body: 'Teaser, launch and milestone releases, distributed in Japan.' },
        { title: 'Crowdfunding', body: 'An optional pre-sale on a Japanese crowdfunding platform before general launch.' },
      ],
      proof: '¥32.4M raised in a Japanese crowdfunding pre-sale',
    },
    {
      key: 'performance',
      ninja: 'kotaro',
      pose: 'kotaro-leap',
      title: 'Performance marketing',
      headline: 'We shoot the ads and run them, all in one team',
      body: 'Our own crew, led by a former film director, shoots the ads, and specialists who used to work at Meta and Google run them — tested and improved every week.',
      points: [
        { title: 'In-house shooting crew', body: 'Led by a former film director, so new creatives are ready quickly.' },
        { title: 'Former Meta and Google ad specialists', body: 'They run campaigns on Meta, Google and other paid social platforms, optimized for CPA.' },
        { title: 'Marketplaces', body: 'Amazon Japan and Rakuten listings, ads and reviews.' },
      ],
      proof: 'CPA cut by 28% and 35% for clients',
    },
  ] as ServiceArea[],
  // 4つの柱以外にできること（LD の OfferCatalog にも使う）
  also: ['Japan market strategy', 'Pricing & positioning', 'Japanese online stores', 'Amazon Japan & Rakuten management', 'Japanese social media accounts (Instagram, X, LINE)', 'Retail expansion'],
  alsoTitle: 'Also part of the job',
  faise: [
    { name: 'Japan market strategy', ninja: 'hanzo' as NinjaKey },
    { name: 'Pricing & positioning', ninja: 'hanzo' as NinjaKey },
    { name: 'Brand story & messaging', ninja: 'basho' as NinjaKey },
    { name: 'Japanese product pages', ninja: 'basho' as NinjaKey },
    { name: 'Short-form video & content', ninja: 'basho' as NinjaKey },
    { name: 'Launch campaigns & PR', ninja: 'chiyome' as NinjaKey },
    { name: 'Influencer casting', ninja: 'chiyome' as NinjaKey },
    { name: 'Ads (Meta, Google, Amazon)', ninja: 'kotaro' as NinjaKey },
    { name: 'Amazon & Rakuten store management', ninja: 'kotaro' as NinjaKey },
    { name: 'Retail expansion', ninja: 'kotaro' as NinjaKey },
  ],
  partnerTitle: 'With our partners',
  partner: ['Import', 'PSE & Giteki', 'Logistics', 'Japanese customer support'],
  channelsTitle: 'Where we sell',
  channels: ['Our own online stores', 'Amazon Japan', 'Rakuten Ichiba', 'Instagram · TikTok · YouTube', 'Crowdfunding (when it fits)', 'Specialty & lifestyle stores'],
}

export const clanSection = {
  label: 'Meet the Clan',
  h2: ['Four specialists.', 'One very quiet team.'],
  lead: 'Every Japan launch needs the same four skills. We gave each one a ninja — partly for fun, mostly so you remember who does what.',
  legendNote: 'Legend says...',
}

// 5 PROMISES：「Myth（海外ブランドの思い込み）」→「Our promise（We で始まる文）」
export const promises = {
  label: 'Why a ninja?',
  h2: ['Five myths.', 'Five promises.'],
  lead: 'Most overseas brands come to Japan with the same five assumptions about marketing here. Here’s what we do instead.',
  items: [
    { myth: 'Translate the English page and it’ll sell.', so: 'We rewrite your story for Japanese buyers, not just translate the words.', ninja: 'basho' as NinjaKey },
    { myth: 'A hit abroad is a hit in Japan.', so: 'We study local competitors and find the messages that work before launch.', ninja: 'hanzo' as NinjaKey },
    { myth: 'Pick influencers by follower count.', so: 'We choose creators by saves, comments and audience fit.', ninja: 'chiyome' as NinjaKey },
    { myth: 'List it on Amazon and it will sell.', so: 'We build genuine early reviews before scaling up.', ninja: 'kotaro' as NinjaKey },
    { myth: 'Deal with certification and logistics later.', so: 'We start on PSE, Giteki, import and customer support with partners from day one.', ninja: 'hanzo' as NinjaKey },
  ],
}

// 中間CTA（PROMISES の後）
export const midCta = {
  h2: 'Curious what the clan would do with your product?',
  body: 'Send us a message. We reply within 2 business days with a free one-page Japan Scan.',
}

// 実績：Cyspera（英語LP専用。日本語ページは japan-launch.ts の track.featured のまま）
export const cyspera = {
  title: 'Case study: 10,000+ units sold in Japan in three months',
  stat: { value: '10,000+', label: 'units sold within three months of launch' },
  lead: 'We led the Japan launch of Cyspera, a skincare brand from the Swiss company scientis, and sold more than 10,000 units within three months of launch.',
  workLabel: 'Faise handled every part of the launch in Japan',
  work: [
    { title: 'Localization & positioning', body: 'We adapted the brand message and product information for Japanese consumers.' },
    { title: 'E-commerce', body: 'We built and ran the Japanese online store.', link: { href: 'https://www.luxora.shop/products/cyspera-dark-spot-treatment', label: 'luxora.shop' } },
    { title: 'Advertising', body: 'We produced the ad creatives in-house and ran the paid campaigns.' },
    { title: 'Influencer marketing', body: 'We cast Japanese influencers and planned and managed their content.' },
    { title: 'Fulfillment', body: 'We managed shipping to customers in Japan.' },
  ] as { title: string; body: string; link?: { href: string; label: string } }[],
}

// 実績の数字（提案資料より。クライアント名・ロゴは出さない）
export const trackRecord = {
  label: 'Track record',
  h2: ['40+ product launches', 'supported in Japan.'],
  lead: 'Brands from Switzerland, mainland China and Hong Kong have launched in Japan with us. Client names are kept confidential, except where the brand has agreed to be named.',
  stats: [
    { value: '40+', label: 'product launches supported in Japan' },
    { value: '10,000+', label: 'units sold in 3 months (skincare)' },
    { value: '¥32.4M', label: 'raised in a crowdfunding pre-sale' },
    { value: '50M+', label: 'views from one creator campaign' },
  ],
}

// 匿名の事例（企業名・ロゴ・アカウント名は出さない）
export type AnonCase = {
  key: string
  tag: string
  title: string
  product: string
  origin: string
  summary: string
  work: { title: string; body: string }[]
  stats: { value: string; label: string }[]
  services: string[]
}
export const moreCases: AnonCase[] = [
  {
    key: 'translation-earbuds',
    tag: 'Gadget',
    title: 'AI translation earbuds: ¥32.4M in a Japanese crowdfunding pre-sale, 108× the goal',
    product: 'AI translation earbuds',
    origin: 'Brand from mainland China',
    summary: 'We supported the product’s Japan launch end to end, across three channels: a crowdfunding pre-sale, a Japanese Instagram account and a localized online store.',
    work: [
      { title: 'Crowdfunding pre-sale', body: 'Supported the Japan pre-sale campaign, which drew 630 backers.' },
      { title: 'Instagram', body: 'Ran the brand’s Japanese account, publishing 400+ posts.' },
      { title: 'Website localization', body: 'Localized the brand’s Japanese online store.' },
    ],
    stats: [
      { value: '¥32.4M', label: 'raised in the pre-sale (≈ $210K)' },
      { value: '10,800%', label: 'of the funding goal' },
      { value: '5,100+', label: 'followers on the Japanese Instagram account' },
    ],
    services: ['Japan product launch', 'Crowdfunding', 'Instagram', 'Website localization'],
  },
  {
    key: 'power-station',
    tag: 'Gadget',
    title: 'Portable power station: 100+ creators, 50M+ views and a 28% lower CPA',
    product: 'Portable power station',
    origin: 'Brand from mainland China',
    summary: 'We cast Japanese creators who showed the power station in everyday life, then turned their best videos into ads.',
    work: [
      { title: 'Influencer casting', body: 'Cast 100+ creators who showed the power station in everyday life, from car camping to home backup.' },
      { title: 'Ad operations', body: 'Ran the best creator videos as paid social ads, cutting CPA by 28% against the brand’s previous ads.' },
    ],
    stats: [
      { value: '100+', label: 'creators cast' },
      { value: '50M+', label: 'total views' },
      { value: '38.1M', label: 'views on a single creator Reel' },
      { value: '−28%', label: 'CPA vs. previous ads' },
    ],
    services: ['Influencer casting', 'Ad operations', 'Creator-led ads'],
  },
  {
    key: 'ergonomic-chair',
    tag: 'Lifestyle',
    title: 'Ergonomic chair: Japanese website, social media, creators and ads',
    product: 'Dynamic ergonomic chair',
    origin: 'Brand from Hong Kong',
    summary: 'We supported the brand’s Japan launch across five areas, from its Japanese online store to ads.',
    work: [
      { title: 'Website', body: 'Launched the brand’s Japanese online store.' },
      { title: 'Instagram', body: 'Ran the brand’s Japanese account, publishing 400+ posts.' },
      { title: 'Social media', body: 'Ran the brand’s X and LINE accounts in Japan.' },
      { title: 'Influencer casting', body: 'Cast 100+ Japanese creators to introduce the chair.' },
      { title: 'Ad operations', body: 'Planned and ran Meta and Google ads.' },
    ],
    stats: [
      { value: '5', label: 'areas run by one team' },
      { value: '100+', label: 'Japanese creators cast' },
      { value: '400+', label: 'Instagram posts' },
    ],
    services: ['Japanese website launch', 'Instagram', 'X and LINE', 'Influencer casting', 'Ad operations'],
  },
]

// 進め方の例（提案資料の 3か月前〜発売後6か月）。商品ごとに調整する
export const launchPlan = {
  label: 'How we work',
  h2: ['How a Japan launch runs,', 'month by month.'],
  lead: 'An illustrative timeline. We tailor the timing and the mix of services to your launch date and priorities.',
  phases: [
    {
      name: 'Prepare',
      when: '1–3 months before launch',
      items: ['Website localization: message, site and product pages', 'Social media: setting up and growing your Japanese accounts', 'Influencer casting: seeding products ahead of launch', 'Ad creatives: the first batch, shot in-house', 'Press: a teaser release', 'Crowdfunding (optional): a pre-sale before general launch'],
    },
    {
      name: 'Launch',
      when: 'Launch month',
      items: ['A launch wave of creator posts', 'Launch press release', 'Ad management: testing creatives and audiences'],
    },
    {
      name: 'Grow',
      when: '1–6 months after launch',
      items: ['Ongoing creator campaigns', 'Monthly posting and community management', 'Monthly creative refresh: in-house shoots and creator content', 'Ad spend scaled up based on CPA', 'Milestone press releases', 'Website updates as needed'],
    },
  ],
}

// 料金（USD）。提案資料の標準価格。広告費は別
export const pricing = {
  label: 'Engagement and pricing',
  h2: ['Flexible pricing,', 'built around your launch.'],
  lead: 'Pick only the services you need, or bundle everything into one monthly package. We tailor the scope, timing and fee model — including performance-based options — to your goals and budget.',
  rows: [
    { service: 'Influencer casting', how: 'You set a budget per campaign; we cast and manage the creators. Creator fees are passed through at cost.', price: 'Management fee', unit: 'on top of creator fees' },
    { service: 'Website localization', how: 'Japanese translation and localization of your website and product pages. Updates after launch are quoted as needed.', price: 'One-time fee', unit: 'quoted per site' },
    { service: 'Social media management', how: 'Japanese Instagram and other social accounts. Price varies with the number and type of posts.', price: 'Monthly fee', unit: 'based on posting volume' },
    { service: 'Ad creatives', how: 'Short-form videos and static images for Meta and paid social, shot in-house. Price depends on the format.', price: 'Per creative', unit: 'based on the format' },
    { service: 'Ad management', how: 'Meta, Google and paid social campaigns, scaled to your ad budget.', price: 'Performance fee', unit: 'terms agreed with you' },
    { service: 'Press, PR and crowdfunding', how: 'Press release distribution and crowdfunding launches in Japan.', price: 'Ask us', unit: 'quoted separately' },
  ],
  package: { title: 'Full package', price: 'Custom quote', body: 'Combine any or all of the above into one monthly package for your Japan launch, with a single team and one report.' },
  note: 'We quote each project after the free Japan Scan, and your proposal lists every cost line before you sign. Ad spend is billed separately.',
}

// 創業者（the clan leader）。事実は経歴と「幼少期にアメリカで7年間」のみ
export const leader = {
  label: 'The clan leader',
  h2: 'Raised between two countries. Now building a bridge between them.',
  body: [
    'I spent seven years of my childhood in the United States. After coming back to Japan, I kept noticing great products that never made it here — and the ones that did often got lost in translation.',
    'Japanese buyers are demanding about quality and detail. A brand’s story has to be retold in Japanese, for a Japanese audience. That’s what our clan does.',
  ],
  signature: 'Haruto Fukunaga — CEO, Faise Inc. (the clan leader)',
}

// 最後の CTA（フォーム）
export const finalCta = {
  label: 'Contact',
  h2: ['Your product.', 'Japan.', 'Leave the rest to the clan.'],
  body: 'Tell us about your product. Within 2 business days, we’ll send you a free one-page Japan Scan covering your target buyer, price range, key selling points and best channels, along with our honest view on whether Japan is right for you.',
}

// 信頼バー（ヒーロー直下）。事実のみ
export const trustBar = ['Faise Inc. — registered in Japan', 'Based in Tokyo', '5,000+ Japanese influencers in our network', '9M+ combined followers', '40+ product launches in Japan', 'Founded December 2025', 'CEO: ex-Sony, ex-Katana marketer', 'NDA on request', 'We work in English']

// 対象（海外で売れている商品を持つメーカー）
export const whoFor = {
  label: 'Who it’s for',
  h2: ['For brands whose products could sell in Japan —', 'even if Japan wasn’t part of the plan.'],
  items: [
    'Your product already sells abroad, whether through your own store, on Amazon or on Kickstarter.',
    'You don’t have a Japanese entity, team or importer.',
    'You make consumer products: gadgets, lifestyle or beauty.',
    'You’d rather not spend months learning Japan’s rules yourself.',
  ],
  categories: [
    { img: 'gadgets', title: 'Gadgets & hardware', body: 'Audio, smart home, outdoor tech and accessories, including products that need Giteki or PSE certification.' },
    { img: 'lifestyle', title: 'Lifestyle', body: 'Home, kitchen, travel and outdoor goods with a story worth retelling.' },
    { img: 'beauty', title: 'Beauty & skincare', body: 'Skincare and beauty devices for Japanese buyers who read every ingredient.' },
  ],
}

// 協業の形（2つ）
export const waysToWork = {
  label: 'Ways to work',
  h2: ['Two ways to', 'launch in Japan.'],
  items: [
    {
      name: 'Exclusive License',
      title: 'You license your brand to us for Japan. We launch it everywhere.',
      body: 'For an agreed term, we take on the entire Japan launch as one team: import (with our partners), e-commerce, Amazon and Rakuten, ads, influencers and retail.',
      best: 'Best if you want Japan handled end-to-end.',
    },
    {
      name: 'Marketing Only',
      title: 'You keep your setup. We run the marketing.',
      body: 'Keep your current distributor, Amazon listings or online store. We handle localization, ad creatives and campaigns, and influencer marketing in Japan.',
      best: 'Best if you already sell in Japan but sales are flat.',
    },
  ],
}

// インフルエンサーマーケティング（検索で最も多いテーマ。国内5,000人以上のネットワーク）
export const influencer = {
  label: 'Influencer marketing in Japan',
  h2: ['Influencer marketing in Japan,', 'with 5,000+ creators on call.'],
  lead: 'Japanese buyers discover new products through creators they trust. We work with a network of more than 5,000 Japanese influencers, with over 9 million followers combined — and run every campaign in Japanese, from casting to the content that keeps selling after the post goes live.',
  stats: [
    { value: '5,000+', label: 'Japanese influencers in our network' },
    { value: '4', label: 'platforms: Instagram, TikTok, YouTube, X' },
    { value: '9M+', label: 'combined followers across our creators' },
  ],
  steps: [
    { title: 'Casting', body: 'We choose creators by audience fit, saves and comments — not follower count alone.' },
    { title: 'Japanese briefing', body: 'We brief each creator in Japanese on what Japanese buyers need to hear, then let them speak in their own voice.' },
    { title: 'Content checks', body: 'We check every post for accuracy, product claim rules and clear ad disclosure under Japan’s stealth marketing rules.' },
    { title: 'Reuse as ads', body: 'The best posts become paid ads and product-page assets on Amazon Japan, Rakuten and your store.' },
    { title: 'Reporting', body: 'You get results in English: reach, saves, clicks and sales — so you know which creators actually sell.' },
  ],
  types: ['Gifting and product reviews', 'Paid posts and short videos', 'Launch campaigns with many creators at once', 'Long-term ambassadors', 'Creator content used as ads'],
  categories: 'Beauty, gadgets, travel, fashion, cooking, food and dining, lifestyle, parenting, sports and more',
}

// 「ひと目でわかる LAUNCH NINJA」：AI 検索が抜き出しやすい事実の一覧（ページ内の事実だけ）
export const glance = {
  label: 'At a glance',
  h2: ['LAUNCH NINJA by Faise', 'at a glance.'],
  rows: [
    { k: 'What it is', v: 'A Tokyo-based marketing agency for overseas consumer brands that want to market and sell in Japan' },
    { k: 'Who it’s for', v: 'Gadget, lifestyle and beauty brands — new to Japan or already selling here' },
    { k: 'Influencer network', v: 'More than 5,000 Japanese influencers with over 9 million followers combined, across Instagram, TikTok, YouTube and X, in beauty, gadgets, travel, fashion, cooking, food and dining, lifestyle, parenting, sports and more' },
    { k: 'Services', v: 'Localization, influencer marketing, ad creatives and paid campaigns, Amazon Japan and Rakuten management, Japanese online stores, retail expansion, press releases and crowdfunding' },
    { k: 'Ad team', v: 'An in-house shooting crew led by a former film director, and ad specialists who previously worked at Meta and Google' },
    { k: 'Ways to work', v: 'Marketing Only (keep your setup) or Exclusive License (we run the whole Japan launch); you can also book individual services' },
    { k: 'Pricing', v: 'Individual services or one monthly package. Fees are one-time, monthly, per creative or performance-based, and quoted per project. Ad spend is billed separately' },
    { k: 'Import & certification', v: 'Handled with partners, including PSE and Giteki; no Japanese entity needed to start' },
    { k: 'Language', v: 'We work with you in English and do the work in Japanese' },
    { k: 'Track record', v: 'Cyspera by scientis: 10,000+ units sold in Japan within three months of launch; 40+ product launches supported in Japan in total' },
    { k: 'Company', v: 'Faise Inc., founded December 2025, Shinagawa, Tokyo' },
    { k: 'First step', v: 'A free one-page Japan Scan within 2 business days' },
  ],
}

// 選択肢の比較（他社を名指ししない一般的な比較。断定を避け「Varies」「Often」で書く）
export const compare = {
  label: 'Compare your options',
  h2: ['Ways to market your brand in Japan,', 'compared.'],
  cols: ['Do it yourself from abroad', 'Global agency without a Japan team', 'Distributor only', 'LAUNCH NINJA by Faise'],
  rows: [
    { k: 'Japanese copy and product pages', v: ['Hard without native speakers', 'Often subcontracted', 'Varies', 'Written by our Tokyo team'] },
    { k: 'Japanese influencer marketing', v: ['Hard to cast from abroad', 'Varies', 'Varies', 'Yes — 5,000+ influencers in our network'] },
    { k: 'Amazon Japan and Rakuten', v: ['You manage remotely', 'Varies', 'Often', 'Yes'] },
    { k: 'Ad creatives and paid campaigns', v: ['You handle it', 'Yes', 'Rarely', 'Yes, made in-house'] },
    { k: 'Press, PR and crowdfunding in Japan', v: ['Hard from abroad', 'Varies', 'Rarely', 'Yes'] },
    { k: 'Works with you in English', v: ['—', 'Yes', 'Varies', 'Yes'] },
    { k: 'Import and certification', v: ['You arrange it', 'Usually not included', 'Yes', 'With partners'] },
    { k: 'Control over your brand and channels', v: ['Full', 'Full', 'Often limited', 'Full (Marketing Only) or shared (Exclusive License)'] },
  ],
  note: 'A general comparison of common options, not of specific companies. What each provider offers varies.',
}

// 会社情報
export const companyFacts = {
  label: 'Company',
  h2: 'Who you’ll be working with.',
  rows: [
    { k: 'Company', v: 'Faise Inc. (株式会社Faise)' },
    { k: 'Service', v: 'LAUNCH NINJA by Faise' },
    { k: 'Founded', v: 'December 2025' },
    { k: 'Address', v: '4-18-25 Oi, Shinagawa-ku, Tokyo 140-0014, Japan' },
    { k: 'CEO', v: 'Haruto Fukunaga (ex-Sony, ex-Katana)' },
    { k: 'Languages', v: 'English and Japanese' },
  ],
  verifyNote: 'You can look up Faise Inc. in the National Tax Agency’s corporate number registry.',
}

// FAQ（英語LP専用。日本語ページの faq とは別）
// 回答は最初の一文で結論を言う（AI 検索に引用されやすい書き方）。未確定の条件は断定しない
export const ninjaFaq = {
  label: 'FAQ',
  h2: 'FAQ: marketing and selling in Japan with a local agency',
  items: [
    {
      q: 'What does a marketing agency in Japan do for overseas brands?',
      a: 'A Japan-based marketing agency adapts your brand for Japanese buyers and runs the marketing that drives sales here. At Faise, that means localizing your brand story and product pages, casting Japanese influencers and managing their content, producing ad creatives and running paid campaigns, and managing Amazon Japan, Rakuten and your Japanese online store.',
    },
    {
      q: 'Why work with a Japan-based agency instead of a global one?',
      a: 'Japanese buyers respond to different messages, platforms and levels of detail than buyers in the US or Europe. A team based in Tokyo works in Japanese every day, knows local creators and marketplaces, and can spot cultural and regulatory issues before they cost you. We still work with you in English.',
    },
    {
      q: 'Which marketing channels work best in Japan?',
      a: 'It depends on the product, but most consumer brands combine Japanese influencer content on Instagram, TikTok, YouTube and X with paid ads, and sell through Amazon Japan, Rakuten Ichiba and their own online store. Detailed Japanese product pages and early reviews matter a lot, because Japanese buyers research carefully before they buy.',
    },
    {
      q: 'Can you run influencer marketing in Japan for us?',
      a: 'Yes. Drawing on our network of more than 5,000 Japanese influencers, we cast creators who fit your audience, brief them in Japanese, check their content and make sure sponsored posts are clearly disclosed, as Japan’s stealth marketing rules require. The best-performing posts can then be reused as ads and on product pages.',
    },
    {
      q: 'How many Japanese influencers do you work with?',
      a: 'Our network includes more than 5,000 Japanese influencers across Instagram, TikTok, YouTube and X, with over 9 million followers combined. They cover beauty, gadgets, travel, fashion, cooking, food and dining, lifestyle, parenting, sports and more. We choose creators for each campaign by audience fit and engagement, not follower count alone.',
    },
    {
      q: 'Do you only work with brands that already sell in Japan?',
      a: 'No. We work with brands that are new to Japan and with brands that already sell here but want better results. New brands often start with our free Japan Scan; existing sellers often choose our Marketing Only model.',
    },
    {
      q: 'How much does it cost to work with a marketing agency in Japan?',
      a: 'It depends on the model, the channels and the scope. Every cost line is listed in our proposal before you sign, and the first step, the one-page Japan Scan, is free.',
    },
    {
      q: 'Can we pick only some of your services?',
      a: 'Yes. You can start with a single service, such as influencer casting or website localization, or bundle everything into one monthly package with a single team and one report. We tailor the scope, timing and fee model, including performance-based options, to your goals and budget.',
    },
    {
      q: 'Do you handle PR and crowdfunding in Japan?',
      a: 'Yes. We find the angle Japanese media and buyers want to talk about, then launch it through press releases and, when it fits the product, a crowdfunding pre-sale before general launch. One gadget launch we supported raised ¥32.4M (about $210K) from 630 backers, 108 times its funding goal.',
    },
    {
      q: 'Do you make the ads yourselves?',
      a: 'Yes. Our in-house shooting crew is led by a former film director, so new creatives are ready quickly, and our ad specialists previously worked at Meta and Google. We run campaigns on Meta, Google and other paid social platforms, test new creatives every week and optimize for CPA. In client campaigns we have cut CPA by 28% and 35%.',
    },
    {
      q: 'How does exclusive distribution in Japan work with you?',
      a: 'You grant Faise an exclusive license for Japan for an agreed, renewable term, and we become your single partner there. The term, territory and channels are set out in a distribution agreement before anything ships. If you already sell in Japan, exclusivity can be limited to specific channels.',
    },
    {
      q: 'Is there a minimum order or sales commitment?',
      a: 'We agree on this up front, before anything is signed. If a first order is needed, the quantity is based on the Japan Scan and the launch plan, not a fixed number.',
    },
    {
      q: 'Who pays for what? Are there upfront costs or risks for us?',
      a: 'It depends on the model you choose. Every cost line — what you pay, what Faise pays and what goes to partners — is listed in the proposal before you sign, so you can judge the risk up front.',
    },
    {
      q: 'What are the wholesale pricing and payment terms?',
      a: 'We agree on a wholesale price for each SKU, based on the Japanese retail price range we set together. Payment timing and method are written into the contract. Tell us your standard terms and we’ll start from there.',
    },
    {
      q: 'Why do you think our product will sell in Japan?',
      a: 'We don’t guess. The free Japan Scan compares your product with local competitors, price ranges and the messages Japanese buyers respond to. If we don’t think it will work, we’ll tell you before you spend anything.',
    },
    {
      q: 'What have you done before?',
      a: 'We led the Japan launch of Cyspera, a skincare brand from the Swiss company scientis, and sold more than 10,000 units within three months of launch. We handled localization, the Japanese online store, ad creatives and campaigns, influencer marketing and fulfillment. Our CEO also brings marketing experience from Sony and Katana, a Japanese marketing firm. In total we have supported more than 40 product launches in Japan, including confidential launches of AI translation earbuds that raised ¥32.4M in a Japanese crowdfunding pre-sale and a portable power station campaign with 100+ creators and 50M+ views.',
    },
    {
      q: 'Where will our product be sold in Japan?',
      a: 'Wherever your buyers are. Usually that means our own Japanese online store, Amazon Japan and Rakuten Ichiba, backed by ads and influencer content — then specialty and lifestyle retail. Crowdfunding platforms are an option when they fit the product, not a requirement.',
    },
    {
      q: 'Who handles Giteki, PSE, Japanese labels and import?',
      a: 'Our partners handle import, PSE, Giteki, logistics and customer support. Faise checks which rules apply, coordinates the work, and takes care of Japanese labels and manuals. From you, we need any technical documents and test reports you already have, plus product samples.',
    },
    {
      q: 'Do we need a Japanese company to sell in Japan?',
      a: 'No. A partner in Japan can act as the importer of record, so you don’t need your own Japanese entity to start.',
    },
    {
      q: 'We already sell on Amazon Japan or have a distributor. Will this conflict?',
      a: 'Not if we plan it together. We review your current channels first, limit exclusivity to specific channels where needed, and agree on pricing rules in writing to protect your existing partners.',
    },
    {
      q: 'How long does it take to launch?',
      a: 'It depends mostly on certification. Products that already meet Japanese requirements can launch much sooner than those that still need Giteki or PSE certification. You get a week-by-week timeline in the proposal.',
    },
    {
      q: 'Who will we work with, and in what language?',
      a: 'You work directly with the Faise team in Tokyo, led by CEO Haruto Fukunaga. We work in English, by email and video call.',
    },
    {
      q: 'How do we know Faise is a legitimate, reliable company?',
      a: 'Faise Inc. is a company registered in Japan, founded in December 2025 and based in Tokyo. You can look us up in the National Tax Agency’s corporate number registry, and our CEO’s background is public on LinkedIn. We’re happy to sign an NDA before you share anything.',
    },
  ],
}
