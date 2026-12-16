// 英語LP（/en/launch-ninja）の CRO 改修用の文言とデータ（2026-12-16）。
// 主役は「無料の日本市場診断（Free Japan Market Assessment ＝ 従来の Japan Scan）」。
// 方針：サイトに既出の事実だけを使う。未確認の項目は undefined にして表示しない（UI がフィールドの有無で出し分ける）。
// 数字・事例・人物を作らない。価格・契約条件は書かない。

export const CTA_PRIMARY = 'Get My Free Japan Market Assessment'
export const CTA_PRIMARY_SHORT = 'Get My Free Assessment'
export const CTA_SECONDARY = 'Explore Our Results'
export const CTA_OPTIONS = 'Discuss My Options'
export const ASSESSMENT_ANCHOR = 'scan' // 既存のアンカー（#scan）を維持。外部・下層ページからのリンクを壊さない
export const RESULTS_ANCHOR = 'results'

// 正式条件が決まるまで Market Test プランは出さない
export const SHOW_MARKET_TEST = false

export const lpMeta = {
  title: 'Japan Market Entry & Marketing Agency | Launch Ninja',
  description:
    'Expand your brand into Japan with a Tokyo-based marketing team. Get a free Japan market assessment covering pricing, target customers and sales channels.',
}

export const heroCopy = {
  eyebrow: 'Your Japan market entry partner',
  h1: 'Will Your Product Sell in Japan?',
  sub: 'Find out before you invest.',
  description:
    'Get a free, personalized assessment of your product’s potential in Japan, including your target customers, recommended pricing and the best sales channels.',
  supporting:
    'From market research and localization to influencer marketing and e-commerce, our Tokyo-based team helps international brands enter and grow in Japan.',
  checks: ['Free of charge', 'Delivered within 2 business days', 'No commitment', 'English support'],
}

// 既に公開している数字のみ（集計範囲の確認事項は最終報告に記載）
export const keyNumbers = [
  { value: '1,000+', label: 'Japanese influencers in our network' },
  { value: '9M+', label: 'combined followers' },
  { value: '40+', label: 'product launches supported in Japan' },
  { value: 'Tokyo', label: 'based team, working in English' },
]

export const assessment = {
  title: 'Get Your Free Japan Market Assessment',
  sub: 'Discover how your product could perform in Japan before committing your time and budget.',
  items: [
    { title: 'Market Potential', body: 'Understand whether your product has potential in Japan.' },
    { title: 'Target Customers', body: 'Identify the Japanese consumers most likely to buy your product.' },
    { title: 'Recommended Pricing', body: 'Explore a suitable price range for the Japanese market.' },
    { title: 'Key Selling Points', body: 'Discover which product benefits could resonate with Japanese customers.' },
    { title: 'Recommended Sales Channels', body: 'Explore suitable channels such as Amazon Japan, Rakuten, crowdfunding and direct-to-consumer sales.' },
  ],
  cta: 'Analyze My Product for Free',
  note: ['All we need is your product URL.', 'Receive your personalized assessment within 2 business days.'],
}

// 架空の商品によるサンプル。必ず「Illustrative Sample」と表示する（実際の調査結果・実績ではない）
export const sampleReport = {
  badge: 'Illustrative Sample',
  disclaimer: 'Fictional product, for illustration only. Not a real client, research result or forecast.',
  product: 'Portable Coffee Maker',
  rows: [
    { k: 'Market Potential', v: 'High', strong: true },
    { k: 'Suggested Retail Price', v: '¥12,800–¥15,800' },
    { k: 'Target Audience', v: 'Outdoor enthusiasts aged 25–44' },
    { k: 'Recommended Channel', v: 'Makuake → Amazon Japan' },
    { k: 'Marketing Strategy', v: 'Outdoor and lifestyle creators' },
  ],
}

// ---- 事例（データと UI を分離。未確認の項目は undefined のままにして表示しない）
export type CaseStudy = {
  key: string
  href: string
  brand: string // 匿名の事例は製品カテゴリ名
  named: boolean
  country: string
  industry: string
  challenge?: string // 要確認：未確認なら undefined
  strategy?: string // 要確認：未確認なら undefined
  delivered: string[]
  results: { value: string; label: string }[]
  timeline?: string
  image?: { src: string; alt: string; w: number; h: number }
}

export const featuredCase: CaseStudy = {
  key: 'cyspera',
  href: '/en/launch-ninja/case-studies/cyspera',
  brand: 'Cyspera by scientis',
  named: true,
  country: 'Switzerland',
  industry: 'Skincare',
  challenge: undefined, // TODO: 要確認（最終報告の確認事項を参照）
  strategy: undefined, // TODO: 要確認
  delivered: ['Localization & positioning', 'Japanese online store', 'In-house ad creatives and paid campaigns', 'Japanese influencer marketing', 'Fulfillment in Japan'],
  results: [{ value: '10,000+', label: 'units sold' }],
  timeline: 'Within 3 months of launch',
  image: { src: '/images/japan-ninja/web/case-cyspera.webp', alt: 'Cyspera Intensive Pigment Corrector by scientis, 50 g tube', w: 302, h: 800 },
}

// ---- Why Launch Ninja（4つの強み）。既出の事実のみ
export const whyUs = {
  title: 'Why International Brands Choose Launch Ninja',
  items: [
    {
      title: 'Local Expertise, Global Perspective',
      body: 'Our CEO, Haruto Fukunaga, spent seven years of his childhood in the United States and built his marketing career at Sony and at Katana, a Japanese marketing firm. We work with you in English and do the work in Japanese.',
    },
    {
      title: '1,000+ Japanese Influencers',
      body: 'A network of more than 1,000 creators on Instagram, TikTok, YouTube and X, with 9M+ followers combined. We choose them by audience fit and engagement, not follower count alone, and brief every creator in Japanese.',
    },
    {
      title: 'In-House Creative & Advertising',
      body: 'Our own shooting crew, led by a former film director, makes the ads. Specialists who used to work at Meta and Google run them, and we test new creatives every week.',
    },
    {
      title: 'One Team for Your Japan Expansion',
      body: 'Market research, localization, ads, social media, e-commerce and sales support, run by one team in Tokyo. Import, certification and logistics are handled with our partners.',
    },
  ],
}

// ---- 忍者（サービスの案内役。実在の社員ではない）
export const clanGuide = {
  note: 'Our four ninja are mascots that stand for the four skills every Japan launch needs. They are not real team members.',
  roles: [
    { key: 'hanzo', name: 'Hattori Hanzo', role: 'Strategy', href: '/en/launch-ninja/services/exclusive-distribution-japan' },
    { key: 'basho', name: 'Matsuo Basho', role: 'Localization', href: '/en/launch-ninja/services/japanese-localization' },
    { key: 'chiyome', name: 'Mochizuki Chiyome', role: 'Influencer Marketing', href: '/en/launch-ninja/influencer-marketing' },
    { key: 'kotaro', name: 'Fuma Kotaro', role: 'Growth Marketing', href: '/en/launch-ninja/services/japan-ads-management' },
  ] as { key: 'hanzo' | 'basho' | 'chiyome' | 'kotaro'; name: string; role: string; href: string }[],
}

// ---- 進め方（販売開始日・売上は約束しない）
export const howItWorks = {
  title: 'From Your Product URL to Your First Sale in Japan',
  steps: [
    { title: 'Share Your Product', body: 'Send us your product URL and tell us briefly about your brand.', you: 'Share a product URL', we: 'Review your product and category' },
    { title: 'Receive Your Free Japan Assessment', body: 'Get our initial market assessment within 2 business days.', you: 'Read the assessment', we: 'Send a one-page assessment, free' },
    { title: 'Build Your Japan Strategy', body: 'We discuss positioning, pricing, sales channels and a proposed budget.', you: 'Join a video call and share your goals', we: 'Prepare a proposal with every cost line' },
    { title: 'Prepare & Launch', body: 'We manage the agreed localization, creative production and launch activities.', you: 'Approve plans and provide product info', we: 'Run the agreed work, in Japanese' },
    { title: 'Grow Your Sales', body: 'We analyze performance and optimize campaigns and sales channels.', you: 'Review results in English', we: 'Report and optimize every month' },
  ],
}

// ---- 契約モデル（既存の2つ。条件は書かない）
export const plans = {
  title: 'Two Ways to Work With Us',
  sub: 'Choose how much of your Japan business you want us to run. Terms, scope and fees are agreed with you before anything starts.',
  items: [
    {
      name: 'Marketing Partner',
      model: 'Marketing Only model',
      for: 'For brands that want to manage their own Japan business.',
      points: ['Localization', 'Influencer marketing', 'Advertising', 'E-commerce support', 'No exclusive agreement required'],
      show: true,
    },
    {
      name: 'Exclusive Partner',
      model: 'Exclusive License model',
      for: 'For brands seeking a long-term partner in Japan.',
      points: ['Japan launch management', 'Sales channel development', 'Marketing and advertising', 'E-commerce operations', 'Retail expansion', 'Import coordination with partners'],
      show: true,
    },
    {
      name: 'Market Test',
      model: 'Coming soon',
      for: 'For brands exploring Japan for the first time.',
      points: ['Market research', 'Demand validation', 'Test marketing', 'Crowdfunding support', 'Pilot influencer campaigns'],
      show: SHOW_MARKET_TEST,
    },
  ],
}

// ---- チーム
export const team = {
  title: 'Meet the People Behind Launch Ninja',
  name: 'Haruto Fukunaga',
  role: 'CEO of Faise Inc.',
  bio: [
    'Haruto spent seven years of his childhood in the United States. After coming back to Japan, he kept noticing great products that never made it here — and the ones that did often got lost in translation.',
    'He worked in marketing and business development at Sony (2021–2023) and at Katana Inc., a Japanese marketing firm (2023–2025), then founded Faise Inc. in December 2025. LAUNCH NINJA is Faise’s service for international brands that want to sell in Japan.',
  ],
}

// AI 検索向けの会社情報（表）。既出の事実のみ
export const companyTable = [
  { k: 'Company', v: 'Faise Inc. (株式会社Faise), founded December 2025' },
  { k: 'Location', v: '4-18-25 Oi, Shinagawa-ku, Tokyo 140-0014, Japan' },
  { k: 'Service', v: 'LAUNCH NINJA: Japan market entry and marketing for international consumer brands' },
  { k: 'What we do', v: 'Market assessment, localization, influencer marketing, ad creatives and campaigns, Amazon Japan and Rakuten, Japanese online stores, PR and crowdfunding, retail expansion' },
  { k: 'Who we help', v: 'International consumer brands — beauty & skincare, gadgets & electronics, and lifestyle products such as outdoor, home & kitchen and fashion — new to Japan or already selling here' },
  { k: 'Languages', v: 'English and Japanese' },
  { k: 'Sales channels', v: 'Own online store, Amazon Japan, Rakuten Ichiba, crowdfunding (when it fits), specialty and lifestyle retail' },
  { k: 'Ways to work', v: 'Marketing Partner (Marketing Only) or Exclusive Partner (Exclusive License); single services also available' },
  { k: 'Import & certification', v: 'Handled with partners, including PSE and Giteki. No Japanese entity needed to start' },
  { k: 'Track record', v: '40+ product launches supported in Japan; Cyspera by scientis sold 10,000+ units within three months of launch' },
  { k: 'How to start', v: 'Send your product URL through the form on this page for a free Japan market assessment within 2 business days' },
]

// ---- FAQ（契約前の疑問を優先。回答は既出の事実のみ）
export const lpFaqItems = [
  { q: 'Can you help us enter Japan without a Japanese company?', a: 'Yes. You don’t need your own Japanese entity to start. A partner in Japan can act as the importer of record, and we run the marketing and sales work from Tokyo.' },
  { q: 'How much does it cost to launch a product in Japan?', a: 'It depends on the model, the channels and the scope. We quote each project after the free assessment, and the proposal lists every cost line before you sign. Ad spend is billed separately.' },
  { q: 'How long does it take to start selling in Japan?', a: 'It depends mostly on certification. Products that already meet Japanese requirements can launch much sooner than those that still need Giteki or PSE certification. You get a week-by-week timeline in the proposal.' },
  { q: 'Do we need a Japanese-speaking team?', a: 'No. We work with you in English, by email and video call, and do the work in Japanese.' },
  { q: 'Can you act as our exclusive partner in Japan?', a: 'Yes. With the Exclusive Partner model, you grant Faise an exclusive license for Japan for an agreed, renewable term. The term, territory and channels are set out in a distribution agreement before anything ships.' },
  { q: 'Can we work with you without an exclusive agreement?', a: 'Yes. With the Marketing Partner model you keep your current distributor, Amazon listings or online store, and we handle localization, ad creatives and campaigns, and influencer marketing in Japan.' },
  { q: 'Can you help us sell on Amazon Japan and Rakuten?', a: 'Yes. We write Japanese product pages, run marketplace ads, build early reviews and bring in creator content for Amazon Japan and Rakuten Ichiba.' },
  { q: 'Can you assist with Makuake crowdfunding?', a: 'Yes, when crowdfunding fits the product. We support pre-sale campaigns on Japanese crowdfunding platforms such as Makuake, from the story and page to updates. One gadget launch we supported raised ¥32.4M from 630 backers in a Japanese crowdfunding pre-sale.' },
  { q: 'Who handles imports and product certifications?', a: 'Our partners handle import, PSE, Giteki, logistics and customer support. Faise checks which rules apply, coordinates the work, and takes care of Japanese labels and manuals.' },
  { q: 'Who is responsible for inventory and logistics?', a: 'It depends on the model. Logistics in Japan is handled with our partners. For an Exclusive Partner, the first order (if needed), wholesale price and payment terms are agreed in writing before anything ships. For a Marketing Partner, your current setup stays as it is.' },
  { q: 'Can we start with a small test campaign?', a: 'Yes. You can start with a single service, such as influencer casting or website localization, and add more later.' },
  { q: 'What is included in the free Japan market assessment?', a: 'A one-page view of your product’s potential in Japan: your likely target customers, a suitable price range, the selling points that could resonate, and the sales channels to start with, plus our honest view on whether Japan is right for you.' },
  { q: 'Is there any obligation after receiving the assessment?', a: 'No. The assessment is free, and there is no commitment to work with us.' },
  { q: 'Can you sign an NDA?', a: 'Yes. We are happy to sign an NDA before you share anything confidential.' },
]
