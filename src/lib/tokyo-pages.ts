// Faise Japan（英語サイト）の下層ページ：タイトル・説明・サービス別ページ・インフルエンサー・FAQ の文言。
// 方針：検索される言葉をタイトルと h1 に入れ、最初の段落で結論を言う。数字と事例は faise-tokyo.ts にある事実だけを使う。
import { AGENCY_PATH, CASES_PATH, GUIDES_PATH, INFLUENCER_PATH, LP_PATH, SERVICES_PATH, casePath, faq } from './faise-tokyo'

export type PageMeta = { path: string; title: string; description: string; h1: string; crumb: string; parent?: { name: string; path: string } }

export const pages = {
  services: { path: SERVICES_PATH, title: 'Japan Marketing Services for Overseas Brands | Faise Japan', description: 'Market entry strategy, influencer marketing, paid media, creative, e-commerce, social media and PR in Japan from one Tokyo team. See what each service includes.', h1: 'Japan Marketing Services', crumb: 'Services' },
  cases: { path: CASES_PATH, title: 'Japan Marketing Case Studies: Beauty, Gadgets & E-commerce | Faise Japan', description: 'What Faise Japan has done in Japan: 10× monthly e-commerce revenue in 12 months, ¥32.4M raised on Makuake, 100M+ views on 7 Reels and 28% lower CPA.', h1: 'Case studies from Japan', crumb: 'Case studies' },
  influencer: { path: INFLUENCER_PATH, title: 'Influencer Marketing Agency in Japan: 5,000+ Japanese Influencers | Faise Japan', description: 'Influencer marketing in Japan for overseas brands: 5,000+ Japanese influencers with 90M+ combined followers on Instagram, TikTok, YouTube and X, Japanese briefing, content checks, ads and reporting in English.', h1: 'Influencer marketing in Japan, with 5,000+ Japanese creators', crumb: 'Influencer marketing' },
  about: { path: `${LP_PATH}/about`, title: 'About Faise Japan | Your Marketing Partner in Japan', description: 'Meet Faise Japan, a Tokyo-based marketing team helping international brands enter and grow in Japan through local strategy, creative production, digital marketing and e-commerce.', h1: 'Your local marketing partner in Japan.', crumb: 'About' },
  faq: { path: `${LP_PATH}/faq`, title: 'FAQ: Working with a Marketing Agency in Japan | Faise Japan', description: 'Answers for overseas brands about marketing and selling in Japan: budgets, influencer marketing, Amazon Japan and Rakuten, distributors, certification, and working in English.', h1: 'Questions about marketing in Japan', crumb: 'FAQ' },
  founder: { path: `${LP_PATH}/founder`, title: 'Haruto Fukunaga, Founder & CEO of Faise Inc. | Faise Japan', description: 'Haruto Fukunaga is the founder and CEO of Faise Inc. in Tokyo. A former Sony and Katana marketer raised partly in the United States, Haruto leads Japan growth for overseas consumer brands.', h1: 'Haruto Fukunaga, founder and CEO', crumb: 'Founder' },
  reviews: { path: `${LP_PATH}/reviews`, title: 'Faise Inc. Reviews & Reputation: What You Can Verify | Faise Japan', description: 'Checking Faise Inc. before you work with us? Here is what you can verify yourself (company registration, our founder, named results), what we keep confidential, and why.', h1: 'What you can verify before working with us', crumb: 'Reviews & reputation' },
  overview: { path: `${LP_PATH}/overview`, title: 'Faise Japan in 3 Minutes: Company Overview (PDF)', description: 'A 3-minute overview of Faise Japan, a Japan growth partner for global consumer brands: who we help, what we do, ways to work and results. Read it here or get the PDF.', h1: 'Faise Japan in 3 minutes', crumb: '3-minute overview' },
  agency: { path: AGENCY_PATH, title: 'White-Label Japan Marketing Partner for Agencies | Faise Japan', description: 'White-label marketing agency in Japan for overseas agencies: Japanese creator campaigns, localized creative and paid media under your brand, with English reporting, an NDA on request, and quotes per project.', h1: 'White-label Japan marketing partner for overseas agencies', crumb: 'Agency partners' },
} satisfies Record<string, PageMeta>

// ---- サービス別ページ（1サービス1ページ）
export type ServiceDetail = PageMeta & {
  slug: string
  name: string
  answer: string // 冒頭の一文回答（AI に引用されやすい形）
  forWho: string[]
  steps: { title: string; body: string }[]
  includes: string[]
  fee: string
  proof?: { text: string; href: string }
  faq: { q: string; a: string }[]
  related: string[]
}
const svc = (slug: string) => `${SERVICES_PATH}/${slug}`
const parent = { name: 'Services', path: SERVICES_PATH }
const RETAINER = 'Can be included in our 3-Month Japan Growth Plan, or booked as a single project.'

export const serviceDetails: ServiceDetail[] = [
  {
    slug: 'japanese-localization', name: 'E-commerce, localization and conversion', path: svc('japanese-localization'), parent, crumb: 'E-commerce & localization',
    title: 'Japanese Localization for Overseas Brands: Store, Product Pages & Social | Faise Japan',
    description: 'Japanese localization and conversion for overseas consumer brands: we research Japanese buyers and competitors, then rebuild your store, product pages and landing pages in Japanese.',
    h1: 'Japanese localization for overseas brands: store, product pages and conversion',
    answer: 'Faise Japan localizes overseas brands for Japan. We research Japanese buyers and local competitors, then rebuild your message, store, product pages and landing pages in Japanese, and keep improving them on conversion data.',
    forWho: ['Brands whose Japanese pages get traffic but few purchases', 'Brands whose Japanese pages were translated, not rewritten', 'Brands preparing to launch in Japan'],
    steps: [
      { title: 'Research', body: 'We study competitors and speak with Japanese users to learn what buyers look for in your category.' },
      { title: 'Message', body: 'We decide what your brand should say first in Japan: the benefit, the proof and the tone.' },
      { title: 'Rebuild', body: 'We rewrite and redesign the store, product pages and landing pages around how Japanese buyers decide.' },
      { title: 'Improve', body: 'We test what converts and keep improving the pages.' },
    ],
    includes: ['Japanese online store and product pages', 'Landing pages', 'Amazon Japan and Rakuten product pages', 'Conversion rate optimization', 'Japanese social accounts', 'Ad copy and creator briefs in Japanese'],
    fee: `${RETAINER} One landing page or product page is enough to start.`,
    proof: { text: 'From ¥3M to ¥30M in monthly e-commerce revenue', href: casePath('luxora') },
    faq: [
      { q: 'Is localization different from translation?', a: 'Yes. Translation changes the language. Localization changes what you say and how you prove it. Japanese buyers expect more detail, more evidence and a different tone, so we rewrite the message for them.' },
      { q: 'Can you localize only our product pages?', a: 'Yes. You can start with a few product pages as a single project and add more later.' },
    ],
    related: ['japan-ads-management', 'amazon-japan-rakuten'],
  },
  {
    slug: 'japan-ads-management', name: 'Paid media and creative production', path: svc('japan-ads-management'), parent, crumb: 'Paid media & creative',
    title: 'Meta & Google Ads in Japan: Ad Creatives and Ad Management | Faise Japan',
    description: 'Performance marketing in Japan for overseas brands: Japanese-first ad creatives made in-house, and Meta, Google and TikTok campaigns managed from Tokyo. Creator-led ads cut CPA by 28% for one client.',
    h1: 'Ad creatives and ad management in Japan: Meta, Google and TikTok',
    answer: 'Faise Japan makes ad creatives for Japanese buyers in-house and runs Meta, Google and TikTok campaigns in Japan, based on the channel scope we agree with you. For one client, creator-led ads brought CPA down by 28% against the brand’s previous ads.',
    forWho: ['Brands whose global ads underperform in Japan', 'Brands that need fresh Japanese creatives every month', 'Brands selling on their own store, Amazon Japan or Rakuten'],
    steps: [
      { title: 'Concept', body: 'We start from what Japanese buyers need to hear, not from a translated global ad.' },
      { title: 'Produce', body: 'Our in-house crew, led by a former film director, shoots short-form video and still images.' },
      { title: 'Launch', body: 'Specialists who previously worked at Meta and Google set up and run the campaigns.' },
      { title: 'Optimize', body: 'We test creatives and audiences, and move budget to what earns it. You get the numbers in English.' },
    ],
    includes: ['Short-form video and still ad creatives', 'Photography and UGC', 'Meta ads (Instagram, Facebook)', 'Google ads', 'TikTok ads', 'Creator content reused as ads'],
    fee: `${RETAINER} Media spend and substantial production costs are quoted separately.`,
    proof: { text: '28% lower CPA with creator-led ads', href: casePath('power-station') },
    faq: [
      { q: 'Do you make the ads yourselves?', a: 'Yes. Our in-house shooting crew is led by a former film director, and our ad specialists previously worked at Meta and Google.' },
      { q: 'Is ad spend included in your fee?', a: 'No. Media spend is separate, so you always know what goes into the market and what goes to us.' },
    ],
    related: ['japanese-localization', 'amazon-japan-rakuten'],
  },
  {
    slug: 'japan-pr-crowdfunding', name: 'Press, PR and crowdfunding in Japan', path: svc('japan-pr-crowdfunding'), parent, crumb: 'PR & crowdfunding',
    title: 'Press Releases, PR & Crowdfunding in Japan for Overseas Brands | Faise Japan',
    description: 'PR in Japan for overseas brands: we find the story Japanese media and buyers want, write and distribute Japanese press releases, and run crowdfunding pre-sales when they fit the product.',
    h1: 'Press releases, PR and crowdfunding in Japan for overseas brands',
    answer: 'Faise Japan runs launches and PR in Japan for overseas brands. We find the angle Japanese media and buyers want to talk about, write and distribute Japanese press releases, and, when it fits the product, run a pre-sale on a crowdfunding platform such as Makuake before general launch.',
    forWho: ['Gadgets and new product categories that need a story', 'Brands that want to test demand in Japan before general launch', 'Brands launching a new product in Japan'],
    steps: [
      { title: 'Angle', body: 'We find the launch story that Japanese media and buyers will care about.' },
      { title: 'Press releases', body: 'We write teaser, launch and milestone releases in Japanese and distribute them in Japan.' },
      { title: 'Crowdfunding (optional)', body: 'We prepare the pre-sale: page, rewards, updates and backer communication.' },
      { title: 'Follow-through', body: 'We connect the attention to your store, marketplaces and ads, so the launch keeps selling.' },
    ],
    includes: ['Launch story and messaging', 'Japanese press releases, distributed on PR TIMES and @Press', 'Makuake and CAMPFIRE campaigns', 'Crowdfunding page and campaign management', 'Coordination with creators and ads'],
    fee: 'Quoted for each launch, or planned as part of a retainer.',
    proof: { text: '¥32.4M raised on Makuake, 108× the funding goal', href: casePath('translation-earbuds') },
    faq: [
      { q: 'Do we have to run a crowdfunding campaign?', a: 'No. Crowdfunding is an option when it fits the product. Many launches go straight to an online store, Amazon Japan and Rakuten.' },
      { q: 'Why does crowdfunding work in Japan?', a: 'Japanese crowdfunding platforms are widely used to discover new gadgets and lifestyle products. A pre-sale gives you early buyers, reviews and proof of demand before general launch.' },
    ],
    related: ['japan-ads-management', 'japanese-localization'],
  },
  {
    slug: 'amazon-japan-rakuten', name: 'Amazon Japan and Rakuten marketing', path: svc('amazon-japan-rakuten'), parent, crumb: 'Amazon Japan & Rakuten',
    title: 'Amazon Japan & Rakuten Marketing for Overseas Brands | Faise Japan',
    description: 'Selling on Amazon Japan and Rakuten Ichiba as an overseas brand: Japanese product pages, marketplace ads, reviews and creator content, run by a Tokyo team that works with you in English.',
    h1: 'Amazon Japan and Rakuten marketing for overseas brands',
    answer: 'Faise Japan helps overseas brands sell more on Amazon Japan and Rakuten Ichiba. You keep the account and the inventory. We write the Japanese product pages, run marketplace ads, build early reviews and bring in creator content.',
    forWho: ['Brands already on Amazon Japan with flat sales', 'Brands that sell on Amazon in other countries and want Japan next', 'Brands that want Rakuten as well as Amazon'],
    steps: [
      { title: 'Review', body: 'We look at your listings, ads, price range and local competitors.' },
      { title: 'Pages', body: 'We write Japanese product pages and images for how Japanese buyers compare products.' },
      { title: 'Traffic', body: 'We run marketplace ads, creator content and paid social that point to your listings.' },
      { title: 'Improvement', body: 'We improve pages and ads every month, based on the numbers.' },
    ],
    includes: ['Amazon Japan listings and ads', 'Rakuten Ichiba store and ads', 'Japanese product pages and images', 'Creator content for listings', 'Review building within marketplace rules'],
    fee: `${RETAINER} Media spend is separate.`,
    faq: [
      { q: 'Do we need a Japanese company to sell on Amazon Japan?', a: 'Not necessarily. Brands often work with an importer of record in Japan. Requirements depend on the product, so confirm them with a specialist. We can discuss external partners.' },
      { q: 'We already sell on Amazon Japan. Can you help?', a: 'Yes. We review your current listings and ads first, then improve the Japanese pages, creatives and ads alongside any partners you already have.' },
    ],
    related: ['japanese-localization', 'japan-ads-management'],
  },
]
export const serviceDetail = (slug: string) => serviceDetails.find((s) => s.slug === slug)
export const serviceLinks = [
  { title: 'Influencer marketing in Japan', body: '5,000+ Japanese creators on Instagram, TikTok, YouTube and X.', href: INFLUENCER_PATH },
  { title: 'Japan market entry strategy', body: 'Research, positioning, channels and a go-to-market plan for Japan.', href: svc('japan-market-entry-strategy') },
  { title: 'Social media marketing in Japan', body: 'Japanese accounts planned, written and run from Tokyo.', href: svc('social-media-marketing-japan') },
  ...serviceDetails.map((s) => ({ title: s.name, body: s.description.split(': ').slice(1).join(': ').replace(/^./, (c) => c.toUpperCase()).split('. ')[0].replace(/\.?$/, '.'), href: s.path })),
]

// ---- インフルエンサー
export const influencer = {
  answer: 'Faise Japan is an influencer marketing agency in Tokyo for overseas brands. We work with a network of more than 5,000 Japanese influencers on Instagram, TikTok, YouTube and X, with over 90 million followers combined. We cast and brief them in Japanese, check every post and report in English.',
  stats: [
    { value: '5,000+', label: 'Japanese influencers in our network' },
    { value: '90M+', label: 'combined followers' },
    { value: '4', label: 'platforms: Instagram, TikTok, YouTube, X' },
  ],
  steps: [
    { title: 'Casting', body: 'We choose creators by audience fit, saves and comments, not follower count alone.' },
    { title: 'Japanese briefing', body: 'We brief each creator on what Japanese buyers need to hear, then let them speak in their own voice.' },
    { title: 'Content checks', body: 'We check posts for accuracy, product claims and clear ad disclosure under Japan’s stealth marketing rules.' },
    { title: 'Reuse as ads', body: 'With usage rights agreed, the best posts become paid ads and product page assets.' },
    { title: 'Reporting', body: 'You get reach, saves, clicks and sales in English, so you know which creators actually sell.' },
  ],
  types: ['Gifting and product reviews', 'Paid posts and short videos', 'Launch campaigns with many creators at once', 'Long-term ambassadors', 'Creator content used as ads'],
  categories: 'Beauty, gadgets, travel, fashion, cooking, food and dining, lifestyle, parenting, sports and more.',
  fee: 'Creator campaigns are part of our 3-Month Japan Growth Plan. A single campaign can be booked as a project. Creator fees, product samples and shipping are quoted separately.',
}

// ---- About ページ。代表個人ではなく、戦略から実行まで担うチームとして見せる。文章は代表の指定文（2026-12-25）
// チームの欄に個人の写真・氏名は出さない。Meta・Google 出身や元映像監督などの経歴は、所属の形を確認できるまでここには書かない
export const about = {
  lead: 'We help international brands enter and grow in Japan through market strategy, localized creative, digital marketing and e-commerce optimization.',
  support: 'Based in Tokyo, our team combines local market expertise with a global perspective, bridging the gap between international brands and Japanese consumers.',
  founder: {
    h2: ['Global perspective.', 'Japanese market expertise.'],
    body: [
      'Having spent seven years growing up in the United States, I developed a global perspective before building my marketing career in Japan at Sony and Katana, a Japanese marketing and business growth company.',
      'My experience spans marketing strategy, large-scale consumer campaigns, creative production and customer acquisition.',
      'I founded Faise to bridge the gap between international brands and the Japanese market, combining strategic understanding with hands-on local execution.',
      'When you work with Faise, you gain a dedicated marketing team in Japan, with direct communication in English and a shared focus on business growth.',
    ],
  },
  team: {
    h2: 'One local team. Multiple disciplines.',
    body: 'Our team brings together specialists across strategy, creative production, digital marketing and e-commerce to help international brands execute effectively in Japan.',
    items: [
      { title: 'Strategy & Account Management', body: 'Japan market strategy, project management and bilingual client communication.' },
      { title: 'Creative & Production', body: 'Localized advertising creative, video production, photography and design.' },
      { title: 'Performance Marketing', body: 'Paid media strategy, campaign management, creative testing and performance optimization.' },
      { title: 'Social & Creator Marketing', body: 'Social media management, creator partnerships and influencer campaigns, with a network of 5,000+ Japanese creators.' },
      { title: 'E-commerce & Growth', body: 'Conversion optimization, customer acquisition and retention strategies.' },
    ],
  },
  why: {
    h2: 'Why Faise Japan?',
    items: [
      { title: 'Local Expertise, Global Mindset', body: 'A deep understanding of Japanese consumers, combined with seamless English communication and an international perspective.' },
      { title: 'Focused on Business Growth', body: 'We look beyond impressions and engagement, developing marketing strategies around customer acquisition, conversion and sustainable growth.' },
      { title: 'Strategy Meets Execution', body: 'From market positioning and campaign planning to creative production, paid media and e-commerce optimization, we connect strategy with local execution.' },
      { title: 'Direct, Hands-on Partnership', body: 'Work closely with our founder and a dedicated marketing team that understands your business, adapts to your needs and takes ownership of marketing execution.' },
    ],
  },
  roles: {
    h2: 'An extension of your team in Japan.',
    body: 'We work as your local marketing team, helping you grow in Japan while you retain control of your brand, products and business.',
    line: 'You bring the product and vision. We bring the local expertise and execution.',
    note: 'This is a typical split, not a fixed one. We agree the scope with you and adjust it as your needs change. For logistics, import, certification or distribution, we can discuss working with external partners.',
  },
  work: {
    h2: 'Our work speaks for itself.',
    body: 'Explore how we approach marketing challenges, create locally relevant campaigns and help brands grow through strategy and execution.',
    cta: 'Explore Our Work',
    slugs: ['luxora', 'skincare-launch', 'seoul-clinic-japanese-patients'], // 名前を出してよく、実物の画像がある3件（EC・商品ローンチ・SNS）
  },
  company: 'Faise Japan is a Japanese marketing agency for international brands, run by Faise Inc. in Tokyo. We work as a long-term Japan growth partner, from market entry marketing to digital campaigns and e-commerce.',
  cta: {
    h2: 'Let’s grow your brand in Japan.',
    body: 'Whether you’re exploring the Japanese market or looking to accelerate your existing business, we’d love to understand your goals and discuss how we can help.',
  },
}

// ---- FAQ ページ：LP の14問＋検索でよく聞かれる一般的な質問
export const marketFaq = [
  { q: 'Do you work with K-beauty and cosmetics brands?', a: 'Yes. Beauty and cosmetics, including K-beauty, are a priority category. We write within Japan’s cosmetics advertising rules, then run creators, social, ads and e-commerce. Published results include a K-beauty brand that reached 100M+ views on 7 Instagram Reels and ranked #3 overall on Qoo10 Japan, and Cyspera, which sold 10,000+ units within six months of launch.' },
  { q: 'Do you work with gadget and consumer electronics brands?', a: 'Yes. Gadgets and consumer electronics are a priority category. Published results include AI translation earbuds that raised ¥32.4M on Makuake, a portable power station campaign that lowered CPA by 28% with creator-led ads, and a gaming power bank that raised ¥3.32M in Makuake pre-orders. PSE and Giteki certification stay with specialist partners.' },
  { q: 'What does a marketing agency in Japan do for overseas brands?', a: 'A Japan-based marketing agency adapts your brand for Japanese buyers and runs the marketing that drives sales here. At Faise, that means localizing your story and product pages, casting Japanese creators, producing ad creatives, running paid campaigns and improving your store, Amazon Japan or Rakuten pages.' },
  { q: 'Why work with a Japan-based agency instead of a global one?', a: 'Japanese buyers respond to different messages, platforms and levels of detail than buyers in the US or Europe. A team in Tokyo works in Japanese every day, knows local creators and marketplaces, and can spot cultural and regulatory issues early. We still work with you in English.' },
  { q: 'Which marketing channels work best in Japan?', a: 'It depends on the product. Most consumer brands combine Japanese creator content on Instagram, TikTok, YouTube and X with paid ads, and sell through Amazon Japan, Rakuten Ichiba and their own online store. Detailed Japanese product pages and early reviews matter, because Japanese buyers research carefully before they buy.' },
  { q: 'How many Japanese influencers do you work with?', a: 'Our network includes more than 5,000 Japanese influencers across Instagram, TikTok, YouTube and X, with over 90 million followers combined. We choose creators for each campaign by audience fit and engagement, not follower count alone.' },
  { q: 'Do sponsored posts have to be disclosed in Japan?', a: 'Yes. Japan’s stealth marketing rules require sponsored posts to be clearly disclosed. We brief creators on disclosure and check their content before it goes live.' },
  { q: 'Do you handle PR and crowdfunding in Japan?', a: 'Yes. One launch we ran on Makuake, for AI translation earbuds, raised ¥32.4M (about $210K) from 630 backers, 108 times its funding goal. Crowdfunding is an option when it fits the product, not a requirement.' },
  { q: 'Who handles Giteki, PSE, Japanese labels and import?', a: 'Your importer or a specialist partner does. These requirements depend on the product, so confirm them with a qualified specialist. We can discuss external partners, and we plan the marketing timeline around certification.' },
  { q: 'How do we know Faise is a legitimate company?', a: 'Faise Inc. is registered in Japan, was founded in December 2025 and is based in Tokyo. You can look us up in the National Tax Agency’s corporate number registry, and our founder’s background is public on LinkedIn. We’re happy to sign an NDA before you share anything.' },
]
export const allFaq = [...faq, ...marketFaq]
export const influencerFaq = [marketFaq[5], marketFaq[6], faq.find((f) => f.q === 'Are creator fees and advertising costs included?')!]

// ---- サービス一覧ページ（/services）の7つの欄。id は faise-tokyo.ts の capabilities と同じ（ページ内リンクと画像に使う）
// 実績の数字は faise-tokyo.ts の事例にあるものだけ。詳細ページがあるサービスは、ここから直接リンクする
export type ServiceSection = {
  id: string
  title: string
  body: string
  does: string[]
  bestFor?: string
  note?: string // 担当範囲や、ほかの支援とのつながり
  proof?: { value: string; label: string; href: string }[]
  links: { label: string; href: string }[]
}
const guide = (slug: string) => `${GUIDES_PATH}/${slug}`
export const servicesIntro = {
  lead: 'Your local marketing team in Japan — from market entry strategy and brand building to creative production, paid media and e-commerce growth. Faise Japan executes the marketing; you keep the product, inventory and pricing.',
  support: 'Whether you’re entering Japan for the first time or looking to accelerate your existing business, we combine strategy and hands-on execution to help you grow.',
}
export const serviceSections: ServiceSection[] = [
  {
    id: 'strategy', title: 'Japan Market Strategy',
    body: 'Understand the Japanese market, identify the right opportunities and build a practical roadmap for sustainable growth.',
    does: ['Market and competitor research', 'Consumer insights and audience analysis', 'Brand positioning and messaging', 'Channel selection and go-to-market strategy', 'Marketing planning and KPI development'],
    bestFor: 'Brands entering Japan or looking to strengthen their existing market strategy.',
    links: [{ label: 'Japan market entry strategy', href: svc('japan-market-entry-strategy') }, { label: 'Case: Cyspera’s launch in Japan', href: casePath('skincare-launch') }, { label: 'Guide: Japan market entry', href: guide('japan-market-entry') }],
  },
  {
    id: 'creators', title: 'Influencer Marketing',
    body: 'Connect your brand with the right Japanese creators and turn authentic recommendations into measurable business results.',
    does: ['Creator research, selection and casting', 'Product gifting and paid collaborations', 'Ambassador partnerships', 'End-to-end campaign management', 'Content licensing and paid media amplification', 'Campaign analysis and reporting'],
    proof: [{ value: '5,000+', label: 'Japanese creators in our network', href: INFLUENCER_PATH }, { value: '50M+', label: 'views for a portable power station', href: casePath('power-station') }],
    links: [{ label: 'How our influencer marketing works', href: INFLUENCER_PATH }, { label: 'Guide: Influencer campaign examples in Japan', href: guide('influencer-marketing-examples-japan') }],
  },
  {
    id: 'paid-media', title: 'Paid Media & Performance Marketing',
    body: 'Drive measurable business growth through data-driven advertising, localized creative and continuous optimization.',
    does: ['Paid media strategy and campaign management', 'Meta, Google and TikTok advertising', 'Audience and creative testing', 'Conversion tracking and performance analysis', 'CPA and ROAS optimization', 'Performance reporting in English'],
    proof: [{ value: '−28%', label: 'CPA with creator-led ads, compared with the brand’s previous ads', href: casePath('power-station') }],
    links: [{ label: 'How we manage ads in Japan', href: svc('japan-ads-management') }],
  },
  {
    id: 'creative', title: 'Creative Production',
    body: 'Create content that resonates with Japanese consumers and is designed to perform across digital platforms.',
    does: ['Creative strategy and campaign concepts', 'Short-form video and performance ad production', 'UGC-style content', 'Product photography and visual assets', 'Social media content production', 'Japanese-native scripts and messaging'],
    note: 'We don’t translate global ads. We plan, script and shoot for Japan from the start.',
    proof: [{ value: '100M+', label: 'views on 7 Instagram Reels for a K-beauty brand', href: casePath('k-beauty-viral-reels') }],
    links: [{ label: 'See creator videos from the Cyspera launch', href: casePath('skincare-launch') }, { label: 'How we make ad creatives', href: svc('japan-ads-management') }],
  },
  {
    id: 'ecommerce', title: 'E-commerce & Localization',
    body: 'Turn Japanese consumer interest into sales with localized shopping experiences and conversion-focused e-commerce strategies.',
    does: ['Japanese website and product page localization', 'Landing page design and optimization', 'Shopify store development and improvement', 'Amazon Japan, Rakuten and marketplace marketing', 'Conversion rate optimization', 'Upselling, cross-selling and customer retention', 'LINE and email marketing'],
    proof: [{ value: '10×', label: 'monthly sales for Luxora in 12 months', href: casePath('luxora') }, { value: '4.66×', label: 'conversion rate, from 0.65% to 3.03%', href: casePath('luxora') }],
    links: [{ label: 'How we localize and improve stores', href: svc('japanese-localization') }, { label: 'Amazon Japan and Rakuten marketing', href: svc('amazon-japan-rakuten') }],
  },
  {
    id: 'social', title: 'Social Media Management',
    body: 'Build a consistent and engaging brand presence across the social platforms used by Japanese consumers.',
    does: ['Social media strategy', 'Content planning and production', 'Instagram, TikTok and other relevant platform management', 'Japanese copywriting and publishing', 'Campaign planning', 'Performance analysis and reporting'],
    proof: [{ value: '20K', label: 'followers on Rappoel Clinic’s Japanese Instagram account', href: casePath('seoul-clinic-japanese-patients') }, { value: '~4×', label: 'Japanese patients at the clinic', href: casePath('seoul-clinic-japanese-patients') }],
    links: [{ label: 'Social media marketing in Japan', href: svc('social-media-marketing-japan') }, { label: 'Guide: Instagram marketing in Japan', href: guide('japanese-instagram-marketing-overseas-brands') }],
  },
  {
    id: 'launch', title: 'PR & Product Launch',
    body: 'Introduce your brand to Japan, validate local demand and build momentum through strategic product launches and PR campaigns.',
    does: ['Product launch strategy', 'Makuake and crowdfunding campaign support', 'Pre-launch marketing and demand testing', 'Japanese press release production and distribution', 'Launch campaign planning and execution', 'Post-launch growth strategy'],
    note: 'We don’t stop when the campaign ends. The same team can carry the launch into your online store, social media and ads.',
    proof: [{ value: '¥32.4M', label: 'raised on Makuake for AI translation earbuds, 108× the goal', href: casePath('translation-earbuds') }, { value: '¥3.32M', label: 'in Makuake pre-orders for a gaming power bank', href: casePath('gaming-power-bank') }],
    links: [{ label: 'How we run PR and crowdfunding', href: svc('japan-pr-crowdfunding') }, { label: 'Guide: Launching on Makuake', href: guide('makuake-japan-launch') }],
  },
]
// サービス一覧ページの質問。依頼できる範囲と、直接の仕事・外部の専門会社の仕事の区別をはっきり書く
export const servicesFaq = [
  { q: 'What does a marketing agency in Japan do for foreign brands?', a: 'It plans and runs your marketing for Japanese consumers. At Faise, one Tokyo team covers market strategy, influencer marketing, paid media, creative, e-commerce, social media and PR. You keep the product, the inventory and the sales channels, and you work with us in English.' },
  { q: 'Can you build our Japan market entry strategy before we start selling?', a: 'Yes. We research the market, your competitors and your audience, then recommend how to position the brand, which channels to use and what to measure. You can book this as a single project or as the first month of the 3-Month Japan Growth Plan.' },
  { q: 'Do we need separate agencies for influencers, ads and creative?', a: 'No. We work as your influencer marketing agency, digital advertising agency and creative production agency in Japan. One team plans all three, so your best creator videos can become ads. You can also bring us in for just one of them.' },
  { q: 'We already sell online in Japan. Can you help us grow?', a: 'Yes. As a Japan e-commerce marketing agency, we start with the store you have: its traffic, pages and ads. Then we agree what to fix first, whether that is product pages, conversion, repeat purchases or social media marketing. The starting page for that situation is Grow sales in Japan.' },
  { q: 'Can you support both the Makuake campaign and what comes after it?', a: 'Yes. As a Makuake launch agency, we prepare and run the campaign. After it ends, we can continue with your online store, social media and ads, so the launch leads into regular sales.' },
  { q: 'Do you handle import, certification and logistics?', a: 'Not directly. Faise runs the marketing. Import, certification and logistics are handled by specialist companies. We can introduce partners in Japan or work alongside the ones you already have.' },
]
