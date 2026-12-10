// /en/launch-ninja/guide 配下の英語ガイド記事（海外ブランド向けの日本進出ノウハウ）。ページ表示と構造化データで共通利用する。
// ※Faise について書くのは LAUNCH NINJA の LP（japan-ninja.ts）に載っている事実だけ：東京のマーケティング会社、協業の形2つ
//   （Exclusive License／Marketing Only）、Cyspera（scientis）を発売3か月で1万個超（ローカライズ・自社EC・広告・インフルエンサー・配送）、
//   輸入・認証はパートナーと連携、Japan Scan 無料。
// ※市場規模などの数字は出典なしでは書かない。法規制は一般的な解説にとどめ、最終確認は専門家・公式資料を促す。

import { hero, images } from './japan-launch'
import type { GuideCallout, GuideChecklist, GuideImageBlock, GuideStep, GuideTable } from './guide-blocks'

// 記事で使う写真（Japan Launch LP と同じイメージ素材。public/images/japan-launch）
export type GuideImageKey = 'hero' | 'gadgets' | 'lifestyle' | 'beauty' | 'tokyo' | 'shoot'
export function guideImage(key: GuideImageKey) {
  const img = key === 'hero' ? hero.image : images[key]
  return { src: img.src, w: img.w, h: img.h, alt: img.alt.en }
}

// 写真の使い回しを避ける記事は、タイトルを載せたタイポグラフィ表紙にする（public/images/guide/en/<slug>.png が OGP）
export type GuideCover = GuideImageKey | { type: 'typographic' }

export function isTypographicCover(cover: GuideCover): cover is { type: 'typographic' } {
  return typeof cover !== 'string'
}

export function guideCoverAsset(g: { cover: GuideCover; h1: string; slug: string }) {
  if (typeof g.cover === 'string') {
    const img = guideImage(g.cover)
    return { src: img.src, w: img.w, h: img.h, alt: img.alt }
  }
  return { src: `/images/guide/en/${g.slug}.png`, w: 1200, h: 630, alt: g.h1 }
}

export type GuideSection = {
  h2: string
  body: string[]
  list?: string[]
  ordered?: boolean
  table?: GuideTable
  // セクション末尾の写真（キャプション付き）
  figure?: { img: GuideImageKey; caption: string }
  // Cyspera の事例ブロック（商品写真・実施内容・実際のインフルエンサー投稿）を表示する
  caseStudy?: boolean
  // 以下は任意。既存記事は未指定のままでよい。
  callout?: GuideCallout
  steps?: GuideStep[]
  checklist?: GuideChecklist
  quote?: string
  image?: GuideImageBlock
}

export type Guide = {
  slug: string
  title: string
  h1: string
  description: string
  lead: string
  summary: string[]
  published: string
  updated: string
  // 記事冒頭のメイン写真、またはタイポグラフィ表紙（OG 画像・構造化データの image にも使う）
  cover: GuideCover
  sections: GuideSection[]
  faq: { q: string; a: string }[]
}

export const GUIDE_BASE = '/en/launch-ninja/guide'
export const GUIDE_AUTHOR = { name: 'Haruto Fukunaga', jobTitle: 'CEO, Faise Inc.' }

const REG_NOTE =
  'This guide is general information, not legal advice. Rules change and depend on the exact product, so confirm the requirements for your product with a specialist or the relevant Japanese authority before you launch.'

export const japanGuides: Guide[] = [
  {
    slug: 'exclusive-license-vs-marketing-only-japan',
    title: 'Exclusive License vs Marketing Only vs Distributor: Choosing a Japan Partner Model, by LAUNCH NINJA by Faise',
    h1: 'Exclusive license vs marketing only vs distributor: choosing a Japan partner model',
    description:
      'How overseas consumer brands can compare three common Japan partner models — a wholesale-purchase distributor, an exclusive license partner that also runs marketing, and a marketing-only agency — by who sells, who creates demand, how the partner is paid, and what to put in the agreement.',
    lead:
      'Most overseas brands do not enter Japan alone. Sooner or later, a Japanese distributor asks for exclusive rights, or an agency offers to run your marketing. The hard part is that these offers are not the same kind of deal. This guide from LAUNCH NINJA by Faise, a Tokyo-based marketing agency for overseas brands, compares three common partner models — a wholesale-purchase distributor, an exclusive license partner that also runs marketing, and a marketing-only agency — and sets out the questions to settle before you sign. It is a general comparison of models, not of specific companies, and every agreement is different, so review the final terms with a qualified adviser.',
    summary: [
      'The partner model decides two things: who sells your product in Japan, and who is responsible for creating demand among Japanese consumers. Compare offers on those two questions before comparing fees.',
      'A wholesale-purchase distributor buys your product and resells it through its own channels. That can bring reach with little operational work on your side, but distribution partners are often focused on trade and logistics rather than consumer-facing marketing.',
      'An exclusive license partner takes on the Japan launch for an agreed term, including sales channels and marketing. A marketing-only agency leaves your sales setup — your distributor, marketplace listings or online store — as it is and runs marketing alongside it.',
      'Exclusivity can secure commitment, but scope it carefully: products, channels, territory, term and renewal, what happens if agreed targets are missed, and what happens to accounts, content and reviews when the agreement ends.',
    ],
    published: '2026-12-09',
    updated: '2026-12-09',
    cover: { type: 'typographic' },
    sections: [
      {
        h2: '1. Start with two questions: who sells, and who creates demand?',
        body: [
          'When overseas brands compare Japan partners, the conversation often starts with money. Two questions make the difference clear. Who sells: who holds the stock, owns the storefronts and marketplace accounts, and handles orders and customer support in Japan? And who creates demand: who rewrites your message for Japanese buyers, works with Japanese creators, and runs the campaigns that bring shoppers to the product?',
          'A partner can be strong at one and weak at the other. A distributor with long-standing retail relationships may get your product onto shelves, yet expect you to create the consumer demand that pulls it off them. A marketing agency may produce strong content and campaigns, yet have no role in import or distribution. Neither is a problem if you know it in advance and fill the gap yourself or with another partner. For the broader sequence of entering Japan, see How to enter the Japanese market.',
        ],
        quote: 'Price matters, but it is easier to judge once you know what the partner will actually do.',
      },
      {
        h2: '2. Three common partner models for Japan',
        body: [
          'Most offers an overseas consumer brand receives fall into one of three models, or a mix of them. Here is how they usually differ.',
        ],
        table: {
          caption: 'Three common Japan partner models compared (general tendencies; terms vary by agreement)',
          head: ['Question', 'Wholesale-purchase distributor', 'Exclusive license partner (sales and marketing)', 'Marketing-only agency'],
          rows: [
            ['Who sells in Japan', 'The distributor, usually through its own channels and accounts', 'The partner, as your single partner in Japan for the agreed term', 'You, or your existing distributor'],
            ['Who creates consumer demand', 'Varies; often focused on trade and channel relationships', 'The partner, as part of the launch', 'The agency'],
            ['How the partner earns', 'Margin between the wholesale price it pays and its selling price', 'Set in the agreement, often linked to product sales in Japan, for example through an agreed wholesale price', 'Fees: one-time, monthly, per creative or performance-based; ad spend usually separate'],
            ['Control over brand and channels', 'Often limited', 'Shared, within the agreement', 'Full'],
            ['Often suits', 'Brands that want distribution reach and have little appetite for local operations', 'Brands with no Japan setup that want the whole launch handled by one team', 'Brands that already sell in Japan, or have a distributor, but want stronger marketing'],
            ['Main point to check', 'Whether consumer marketing is included, and how much visibility you get of end customers', 'Scope of exclusivity, term, renewal and exit', 'How the agency works with your sales side, and how results are measured'],
          ],
        },
      },
      {
        h2: '3. The wholesale-purchase distributor',
        body: [
          'In this model, a Japanese company buys your product at a wholesale price and resells it in Japan for its own account. For an overseas brand, the appeal is simplicity: the distributor takes on local sales, and often import and logistics, and you do not need your own Japanese company to sell to it.',
          'The trade-off is usually control and visibility. Because the distributor sells through its own channels, you may see less of who buys your product, how it is presented and which messages are used.',
          'The main point to clarify is marketing. Distribution partners are often strong at trade marketing — retailer relationships, shelf placement, in-store promotions — and less focused on consumer-facing marketing such as Japanese creator content, social media and paid ads aimed at shoppers. If that is the case, many brands pair a distributor with a separate marketing partner. Ask directly what marketing the distributor will do and how it will report results.',
        ],
      },
      {
        h2: '4. The exclusive license partner that also runs marketing',
        body: [
          'In this model, you grant a partner an exclusive license for Japan for an agreed term, and the partner runs the launch as one team: sales channels and marketing together. The difference from a pure distribution arrangement is that consumer-facing marketing is part of the partner’s job, not an optional extra.',
          'This model often suits brands that have no presence in Japan yet and want a single point of contact for the market, without setting up a Japanese entity.',
          'Because the rights are exclusive, the agreement deserves close attention. The term, territory, products and channels covered, how the partner is paid, minimum orders or commitments, and how the agreement can be reviewed or ended should all be written down before anything ships. If you already sell in Japan through some channels, exclusivity can often be limited to specific channels rather than the whole market.',
          'For how licensing and distribution fit into a Japan budget, see How much does it cost to enter the Japanese market?',
        ],
      },
      {
        h2: '5. The marketing-only agency',
        body: [
          'In this model, your sales setup stays as it is. You, or your existing Japanese distributor, continue to sell through your Amazon Japan listings, Rakuten shop, online store or retail partners. The agency runs marketing in Japan: localization of your message and product pages, influencer marketing, ad creatives and paid campaigns.',
          'This model often suits brands that already sell in Japan but whose sales are flat, or that work with a distributor strong on distribution but not on consumer marketing. There is no change of sales partner, and you keep full control over your brand and channels.',
          'The point to plan is coordination. If a distributor runs your storefronts, agree early who updates product pages, who answers customer questions that come from campaigns, and how the results of marketing are shared between you. For how agencies price their work and how to compare them, see How to choose a marketing agency in Japan.',
        ],
      },
      {
        h2: '6. Exclusivity: useful, but scope it',
        body: [
          'Exclusivity is common in Japan. A partner that invests in building awareness for a new brand often wants protection from competitors who would benefit from that work, and for a first entry an exclusive arrangement can help secure that commitment.',
          'A practical approach is to scope exclusivity rather than treat it as all or nothing:',
        ],
        callout: {
          kind: 'caution',
          title: 'Caution',
          text: 'The risk is granting broad, unconditional exclusivity to a partner whose ability or willingness to build the market is not yet clear.',
        },
        steps: [
          { title: 'By channel', text: 'Exclusive for certain channels, such as your own online store and marketplaces, while others stay open.' },
          { title: 'By product', text: 'Exclusive for specific SKUs or product lines rather than your whole range.' },
          { title: 'By period', text: 'An initial term with renewal linked to agreed activity or sales measures.' },
          { title: 'By performance', text: 'A clear process for review, and what happens if agreed targets are not met.' },
          { title: 'Legal review', text: 'Competition law can apply to exclusive arrangements, so have the draft reviewed by a qualified legal adviser in Japan before signing.' },
        ],
      },
      {
        h2: '7. How the partner model affects cost and risk',
        body: [
          'Each model moves cost and risk to a different place. A wholesale-purchase distributor may require little direct spend from you, but the wholesale price you receive is lower than the consumer price. A marketing-only agency charges fees for its work, and you fund the media and creator budgets, while you keep your margin on sales. An exclusive license partner’s compensation is set in the agreement and is often linked to product sales in Japan.',
          'Whatever the model, ask for a written proposal that lists every cost line — what you pay, what the partner pays and what goes to third parties such as import or certification partners — together with the term, the channels covered and how either side can review or end the agreement.',
        ],
      },
      {
        h2: '8. A simple way to choose',
        body: ['These questions usually narrow the choice quickly:'],
        ordered: true,
        list: [
          'Do you already sell in Japan, through your own accounts or a distributor? If yes, a marketing-only arrangement may be enough to strengthen demand without changing your sales setup.',
          'If not, do you want one partner to handle both sales channels and marketing in Japan? If yes, an exclusive license partner is worth comparing.',
          'Do you mainly need distribution reach, for example into retail, and can you create consumer demand yourself or with a marketing partner? If yes, a wholesale-purchase distributor may fit, with marketing planned separately.',
          'What would a good exit look like? Decide this before signing, not when a partnership is ending.',
        ],
      },
      {
        h2: '9. Questions to ask any Japan partner before you sign',
        body: [],
        checklist: {
          items: [
            'Who will sell the product in Japan, and in whose name are the storefronts and marketplace accounts?',
            'What consumer-facing marketing is included — Japanese localization, creator content, ads — and who pays for media and creator fees?',
            'Is exclusivity requested? For which products, channels, territory and period, and is renewal linked to agreed measures?',
            'How is the wholesale price set, and how are payment timing and method written into the contract?',
            'Is there a minimum order or sales commitment, and how is it decided?',
            'How will results be reported, how often, and in which language?',
            'Who handles import, certification such as PSE or Giteki, logistics and Japanese customer support?',
            'When the agreement ends, what happens to accounts, Japanese content, reviews and customer relationships?',
          ],
        },
      },
      {
        h2: '10. How LAUNCH NINJA by Faise offers these models',
        body: [
          'LAUNCH NINJA by Faise is a Tokyo-based marketing agency for overseas consumer brands in gadgets, lifestyle and beauty. We offer two of the models above.',
          'With an Exclusive License, you license your brand to us for Japan for an agreed, renewable term, and we become your single partner there. We take on the entire Japan launch as one team: import (with our partners), e-commerce, Amazon and Rakuten, ads, influencers and retail. The term, territory and channels are set out in a distribution agreement before anything ships, and if you already sell in Japan, exclusivity can be limited to specific channels. We agree on a wholesale price for each SKU, based on the Japanese retail price range we set together, and payment timing and method are written into the contract. If a first order is needed, the quantity is based on the Japan Scan and the launch plan, not a fixed number.',
          'With Marketing Only, you keep your current distributor, Amazon listings or online store, and we handle localization, ad creatives and campaigns, and influencer marketing in Japan. Existing sellers often choose this model. If you already sell on Amazon Japan or have a distributor, we review your current channels first and agree on pricing rules in writing to protect your existing partners. You can also book individual services, such as influencer casting or website localization.',
          'In both models, every cost line — what you pay, what Faise pays and what goes to partners — is listed in the proposal before you sign. We work with you in English and do the work in Japanese, with a network of more than 1,000 Japanese influencers across Instagram, TikTok, YouTube and X. Our CEO, Haruto Fukunaga, brings marketing experience from Sony and Katana, a Japanese marketing firm. For Cyspera by scientis, we sold more than 10,000 units within three months of launch, handling localization, the Japanese online store, ad creatives and campaigns, influencer marketing and fulfillment.',
          'If you are weighing partner models, start with a free one-page Japan Scan: tell us about your product and we will reply within 2 business days with your likely buyers, price range, key selling points and best channels, and an honest view on whether Japan is right for you.',
        ],
        caseStudy: true,
      },
    ],
    faq: [
      { q: 'What is the difference between an exclusive license partner and a distributor in Japan?', a: 'A wholesale-purchase distributor buys your product and resells it through its own channels, and is often focused on trade and logistics. An exclusive license partner that also runs marketing takes on both sales channels and consumer-facing marketing for Japan for an agreed term. What each partner covers depends on the agreement, so confirm the scope in writing.' },
      { q: 'What does Marketing Only mean?', a: 'Marketing Only means you keep your current sales setup — your distributor, Amazon Japan listings or online store — and the agency runs marketing in Japan: localization, ad creatives and campaigns, and influencer marketing. It often suits brands that already sell in Japan but want stronger demand.' },
      { q: 'Should we give a Japanese partner exclusive rights?', a: 'Exclusivity can help secure a committed partner for a new entry, but it concentrates your Japan business in one company. Consider limiting it by channel, product or period, linking renewal to agreed measures, and having the agreement reviewed by a qualified legal adviser.' },
      { q: 'Can we keep our distributor and still use a marketing agency in Japan?', a: 'Yes. In a marketing-only arrangement, your distributor continues to sell and the agency runs marketing alongside it. Agree early who updates product pages, who handles customer questions from campaigns and how results are shared.' },
      { q: 'Do we need a Japanese company to work with a Japan partner?', a: 'Not to start. A partner in Japan can act as the importer, and overseas companies can work with distributors or agencies from abroad. Whether an entity makes sense later depends on your volume and plans.' },
      { q: 'How do we start with LAUNCH NINJA by Faise?', a: 'Send a message through the contact form on the LAUNCH NINJA page. We reply within 2 business days with a free one-page Japan Scan, and then propose either an Exclusive License or Marketing Only, with every cost line listed before you sign.' },
    ],
  },
  {
    slug: 'japan-market-entry-cost',
    title: 'How Much Does It Cost to Enter the Japanese Market? A Budget Guide for Overseas Brands by LAUNCH NINJA by Faise',
    h1: 'How much does it cost to enter the Japanese market?',
    description:
      'What it really costs an overseas brand to enter Japan: the cost lines in a market entry budget, which fees and taxes are published (Amazon Japan, Rakuten, import consumption tax, incorporation), what a Japanese subsidiary adds according to JETRO, and how the partnership model you choose changes who pays for what.',
    lead:
      'Before anything else, overseas founders and managers usually ask us one question: how much does it cost to enter the Japanese market? There is no single number, because entering Japan can mean anything from listing on Amazon Japan from abroad to opening a Tokyo subsidiary with staff. This guide from LAUNCH NINJA by Faise, a Tokyo-based marketing agency for overseas brands, breaks the budget into the cost lines that actually decide it, shows which ones are published and easy to check and which ones scale with your ambition, and explains how the partnership model you choose changes who pays for what. Figures quoted here come from the official sources named in each section, as of December 2026. Fees, taxes and exchange rates change, so check the current pages before you build your budget.',
    summary: [
      'There is no standard price for entering Japan. The budget depends mostly on three choices: whether you set up a Japanese company, which sales channels you use, and how much you invest in demand generation — Japanese content, creators and ads.',
      'Some costs are published and easy to check. Amazon Japan’s Professional selling plan is ¥4,900 a month excluding tax plus referral fees, which Amazon says are mostly between 5% and 15.4% depending on the category. Imports into Japan pay consumption tax (10%, or 8% for food) plus any customs duty for the product.',
      'A Japanese entity is not required to start selling. JETRO’s cost model for a two-person subsidiary puts company establishment and related filings at about US$6,200 alone, before paid-in capital, office, hiring, visas and housing.',
      'The variable lines — localization, certification, logistics, influencer marketing and ads — usually decide whether a launch works. Budget them first, prove demand, and add fixed infrastructure later.',
    ],
    published: '2026-12-08',
    updated: '2026-12-08',
    cover: { type: 'typographic' },
    sections: [
      {
        h2: '1. Why there is no single price for entering Japan',
        body: [
          'Search for the cost of Japan market entry and you will find budget tiers that range from a few thousand dollars to millions. Both ends can be true, because they describe different projects.',
          'A more useful way to start is to decide which functions will actually sit in Japan — selling, stock, customer support, marketing, people — and who will run each one. Most overseas consumer brands enter in one of three broad ways:',
          'None of these is right for every brand. What matters for the budget is that each one moves cost and risk to a different place. For the full sequence of steps, see How to enter the Japanese market.',
        ],
        quote: 'A brand that lists an existing product on a Japanese marketplace and ships from abroad has a very different budget from a brand that incorporates in Tokyo, rents an office and hires a team.',
        table: {
          caption: 'Three common ways to enter Japan, and where the cost sits',
          head: ['Question', 'Sell from abroad', 'Work through a Japanese partner', 'Set up your own Japanese company'],
          rows: [
            ['What you set up', 'Marketplace accounts or a Japanese online store, cross-border shipping or stock in Japan', 'A contract with a distributor, licensee or marketing agency', 'A subsidiary or branch, office, bank account, staff'],
            ['Main fixed costs', 'Platform fees, Japanese pages, compliance', 'Depends on the partner model (fees, wholesale terms or both)', 'Incorporation, capital, office, salaries, visas'],
            ['Main variable costs', 'Ads, creators, logistics, support', 'Marketing budget, stock, partner margin', 'All of the above, run by your own team'],
            ['Who runs it day to day', 'You, or agencies you hire', 'The partner, within the agreement', 'Your Japanese team'],
          ],
        },
      },
      {
        h2: '2. The cost lines in a Japan market entry budget',
        body: [
          'Whatever route you choose, the same cost lines come up. Listing them early avoids the most common surprise: a budget that covers the store but not the work needed to bring buyers to it.',
        ],
        checklist: {
          title: 'Cost lines in a Japan market entry budget',
          items: [
            'Market validation: checking whether Japanese buyers want the product at a price that works, against the local competitors they already know.',
            'Product compliance: PSE for many electrical products, Giteki for devices with Bluetooth or Wi-Fi, and separate rules for cosmetics, food and other categories, plus Japanese labeling. This can mean testing, documents and specialist fees. See PSE and Giteki basics.',
            'Trademark protection in Japan: the Japan Patent Office publishes its official application and registration fees; attorney fees come on top.',
            'Import costs: customs duty for your product’s tariff classification, import consumption tax, broker fees and freight.',
            'Logistics and fulfillment: cross-border shipping, or stock in a Japanese warehouse or marketplace fulfillment service, plus returns.',
            'Sales channels: marketplace plans and sales fees, or the cost of building and running a Japanese online store.',
            'Localization: Japanese product pages, packaging copy, manuals and brand messaging written for Japanese buyers rather than translated. See How to localize your brand for Japan.',
            'Demand generation: influencer marketing, content, paid ads and marketplace promotions.',
            'Japanese customer support: answering questions, handling orders and returns, and reviews.',
            'Entity, office and people: only if you decide to set up your own company in Japan.',
          ],
        },
      },
      {
        h2: '3. Costs you can look up: published fees and taxes',
        body: [
          'Some lines are fixed by a platform or by law, so you can check them yourself instead of relying on an estimate.',
          'Amazon Japan. Amazon’s official pricing page for sellers (sell.amazon.co.jp) lists two plans: the Individual plan at ¥100 per unit sold and the Professional plan at ¥4,900 a month excluding tax, regardless of how many units you sell. On top of that, Amazon charges a referral fee on each sale that depends on the category; Amazon says most referral fees are between 5% and 15.4%. Fulfillment by Amazon and advertising are separate. See How to sell on Amazon Japan.',
          'Rakuten Ichiba. Rakuten publishes its fees for overseas merchants on its "How to open a shop on Rakuten" page. For the direct contract they include a registration fee, a monthly fixed fee, sales-based system fees and points-related fees; service-partner costs vary by partner. Rakuten’s overseas-merchant FAQ also suggests allocating around 10% of sales to ads as a general guideline, noting that it varies by merchant. See How to sell on Rakuten Ichiba as an overseas brand.',
          'Import consumption tax and customs duty. Japan charges consumption tax on imported goods — 10% at the standard rate and 8% for food at the reduced rate, according to the National Tax Agency — on top of any customs duty, which depends on the product’s tariff classification. Japan Customs states that goods with a total customs value of ¥10,000 or less are exempt from customs duty and consumption tax, although other domestic taxes such as liquor tax still apply. Japan has announced changes to how low-value cross-border imports are taxed, so confirm the current rule with Japan Customs or a licensed customs broker before you set prices.',
          'Incorporation taxes. If you incorporate, Japan’s registration and license tax is 0.7% of paid-in capital, with a minimum of ¥150,000 for a kabushiki kaisha (KK) and ¥60,000 for a godo kaisha (GK). A KK also needs its articles of incorporation notarized.',
          'Crowdfunding. If you plan to test a new product on Makuake, read its current terms for fees and for overseas project owners; see Launching on Makuake as an overseas brand.',
          'These published numbers are the easy part. In most launches, the larger and less predictable spend is in the work around them: Japanese content, creators, ads and operations.',
        ],
      },
      {
        h2: '4. Do you need a Japanese company? What a full setup involves',
        body: [
          'Many brands assume that entering Japan starts with incorporating there. It does not have to. Overseas companies can sell on Japanese marketplaces from abroad — Rakuten, for example, describes a direct route without a Japanese entity for companies in eligible countries — and a Japanese partner can handle import, certification and sales on your behalf.',
          'A full setup is a different scale of investment. JETRO, Japan’s external trade organization, publishes a cost model for a typical new base set up by a foreign company with two people: one person from the foreign company and one Japanese manager, starting in a temporary office. In that model (converted at ¥159.19 to the US dollar), company establishment and related filings come to about US$6,200 for a subsidiary and about US$4,500 for a branch, and setting up an office about US$33,300 to US$58,500, before hiring local staff and housing. JETRO also notes that a company can be registered with capital of ¥1 under the Companies Act, but that capital of ¥30 million or more is one of the requirements for the Business Manager status of residence.',
          'That is why many brands test demand first and decide on an entity once sales justify fixed costs. If you already know you will need local staff, stock and retail relationships from day one, JETRO’s Invest Japan Business Support Center and a Japanese accountant or judicial scrivener are the right starting points for the setup itself.',
        ],
      },
      {
        h2: '5. The variable costs that decide results',
        body: [
          'A Japanese storefront does not create demand by itself. The costs that most often decide whether a launch works are variable, and they scale with how fast you want to grow:',
        ],
        callout: {
          kind: 'tip',
          title: 'Tip',
          text: 'Because these lines are flexible, they are also where a budget can be tested in small steps: a first set of creators, a first ad budget, a first marketplace event — then more of what works.',
        },
        steps: [
          { title: 'Japanese localization', text: 'Japanese buyers read details: full specifications, sizes, what is in the box, ingredients, use scenes and clear policies. Pages written for Japan usually perform better than translated ones, and the same copy feeds marketplaces, ads and packaging.' },
          { title: 'Influencer marketing', text: 'Cost depends on creator size and engagement, platform and format, the number of creators, usage rights for reusing posts as ads, and the agency work involved, such as casting, Japanese briefing and content checks. Sponsored posts must be clearly disclosed under Japan’s stealth marketing rules, in force since October 2023. See Influencer marketing in Japan.' },
          { title: 'Paid advertising', text: 'Marketplace ads on Amazon Japan and Rakuten, plus social and search ads, with creatives made for Japanese audiences. Strong creator posts can be reused as ad creatives, which spreads the cost of content across channels.' },
          { title: 'Reviews and customer experience', text: 'Early genuine reviews, fast and polite Japanese support, and careful packaging and delivery. Never offer rewards in exchange for reviews.' },
          { title: 'Certification and compliance work', text: 'If your product needs PSE, Giteki or cosmetics approvals, testing and paperwork can take time as well as money, so start early.' },
        ],
      },
      {
        h2: '6. How the partnership model changes who pays',
        body: [
          'The same launch can be financed in very different ways depending on who you work with. A general comparison:',
          'Whatever the model, ask for a written proposal that lists every cost line, the term, the channels covered and how either side can review or end the agreement. For how to compare partners, see How to choose a marketing agency in Japan.',
          'At LAUNCH NINJA by Faise we offer two models. With Marketing Only, you keep your current setup — your distributor, Amazon listings or online store — and we run localization, ad creatives and campaigns and influencer marketing in Japan. With an Exclusive License, you license your brand to us for Japan for an agreed, renewable term and we run the whole launch, from import (with our partners) to our own online store, Amazon and Rakuten, ads, influencers and retail. Under an Exclusive License we agree a wholesale price for each SKU, based on the Japanese retail price range we set together, and if a first order is needed, its quantity is based on the Japan Scan and the launch plan, not a fixed number. In both models, every cost line — what you pay, what Faise pays and what goes to partners — is listed in the proposal before you sign.',
        ],
        table: {
          caption: 'Common partner models and how costs are usually split',
          head: ['Model', 'How the partner is usually paid', 'What you usually fund', 'Control over brand and channels'],
          rows: [
            ['Do it yourself from abroad', '—', 'Everything: channels, content, ads, logistics, support', 'Full'],
            ['Marketing agency', 'Monthly retainer, project fees, a share of ad spend, performance fees or a mix', 'Agency fees plus media and creator budgets; you keep your sales setup', 'Full'],
            ['Distributor', 'Buys stock and earns a margin on resale', 'Often less marketing spend, but a lower wholesale price', 'Often limited'],
            ['Exclusive license partner', 'Earns from product sales in Japan under an agreed term', 'Product at the agreed wholesale price; other costs as set in the agreement', 'Shared, within the agreement'],
          ],
        },
      },
      {
        h2: '7. A phased budget: spend in the order that reduces risk',
        body: [
          'A practical way to keep a Japan budget under control is to release it in stages, each one answering a question before the next spend:',
        ],
        ordered: true,
        list: [
          'Validate. Check fit, price range and competitors before committing. Our free one-page Japan Scan covers your target buyer, price range, key selling points and best channels, with an honest view on whether Japan is right for you.',
          'Clear the blockers. Confirm certification, labeling and trademark needs, and how stock will reach Japanese customers.',
          'Open one channel well. Start with one marketplace or a Japanese online store, with pages written for Japanese buyers, rather than several channels done halfway.',
          'Run a demand pilot. A first group of Japanese creators and a measured ad budget, tracked to clicks and sales, shows what Japanese buyers respond to.',
          'Scale what works. Add channels such as Rakuten, Amazon, Makuake or retail, and increase creator and ad budgets where the numbers support it.',
          'Add fixed infrastructure last. Consider a Japanese entity, office or local hires once volume justifies them.',
        ],
      },
      {
        h2: '8. Questions to ask before you approve a Japan budget',
        body: [],
        checklist: {
          items: [
            'Which functions must sit in Japan now, and which can a partner handle?',
            'Has the product cleared Japanese certification and labeling, and who pays for testing?',
            'Which costs are fixed by platforms or law, and have we checked them on the official pages?',
            'What share of the budget goes to bringing buyers in — content, creators and ads — rather than infrastructure?',
            'What will we measure after the first one to three months, and what result releases the next stage of spend?',
            'In any partner proposal, is every cost line, the term and the exit written down?',
          ],
        },
      },
      {
        h2: '9. How LAUNCH NINJA by Faise can help',
        body: [
          'LAUNCH NINJA by Faise is a Tokyo-based marketing agency for overseas consumer brands. We work with you in English and run the work in Japanese: localization, influencer marketing with a network of more than 1,000 Japanese creators across Instagram, TikTok, YouTube and X, ad creatives and paid campaigns, Amazon Japan and Rakuten management, Japanese online stores and retail expansion. Import and certification, including PSE and Giteki, are handled with partners, and no Japanese entity is needed to start.',
          'Our CEO, Haruto Fukunaga, brings marketing experience from Sony and Katana, a Japanese marketing firm. For Cyspera by scientis, we sold more than 10,000 units within three months of launch, handling localization, the Japanese online store, ad creatives and campaigns, influencer marketing and fulfillment. If you are building a Japan budget, start with a free Japan Scan: tell us about your product and we will reply within 2 business days.',
        ],
        caseStudy: true,
      },
    ],
    faq: [
      { q: 'How much does it cost to enter the Japanese market?', a: 'There is no standard figure. It depends on whether you set up a Japanese company, which channels you sell through and how much you invest in Japanese content, creators and ads. Published costs such as marketplace fees and import taxes can be checked on official pages; the larger, variable part is demand generation and operations.' },
      { q: 'Do we need a Japanese company to sell in Japan?', a: 'Not to start. Overseas companies can sell on Japanese marketplaces from abroad — Rakuten describes a direct route without a Japanese entity for eligible countries — and a Japanese partner can handle import, certification and sales. A subsidiary makes sense once volume justifies fixed costs.' },
      { q: 'What does it cost to set up a company in Japan?', a: 'JETRO’s model for a two-person base puts company establishment and related filings at about US$6,200 for a subsidiary and about US$4,500 for a branch, before capital, office, hiring, visas and housing. The registration and license tax alone has a minimum of ¥150,000 for a kabushiki kaisha and ¥60,000 for a godo kaisha.' },
      { q: 'How much does a marketing agency in Japan cost?', a: 'It depends on the agency type, the channels and the scope. Agencies charge retainers, project fees, a share of ad spend, performance fees or a mix, and some partners take an exclusive license and earn from product sales instead. Ask for a proposal that lists every cost line before you sign.' },
      { q: 'How much does LAUNCH NINJA by Faise charge?', a: 'It depends on the model — Marketing Only or Exclusive License — and the channels and scope. Every cost line is listed in our proposal before you sign, and the first step, a one-page Japan Scan, is free.' },
    ],
  },
  {
    slug: 'sell-on-rakuten-japan',
    title: 'How to Sell on Rakuten Ichiba as an Overseas Brand: A Guide by LAUNCH NINJA by Faise',
    h1: 'How to sell on Rakuten Ichiba as an overseas brand',
    description:
      'Can a foreign company sell on Rakuten Ichiba? What Rakuten officially requires of overseas merchants (direct contract or service partner, Japanese-language operations, logistics, compliance), how fees and onboarding work, how to bring buyers to your shop, and how Rakuten fits with Amazon Japan and Makuake.',
    lead:
      'Rakuten Ichiba is one of the main places Japanese consumers shop online, and many overseas brands ask whether they can open a store there without a Japanese company. The short answer, according to Rakuten itself, is yes: there is a direct route for companies in eligible countries and a route through a Rakuten service partner for everyone else. What decides whether a shop actually sells is the work around it — Japanese-language operations, logistics, compliance and the traffic you bring in. This guide from LAUNCH NINJA by Faise walks through those points. Rakuten’s conditions here follow its official pages for overseas merchants, "How to open a shop on Rakuten" and "Frequently Asked Questions" on marketplace.rakuten.net, as of December 2026. Rakuten’s rules and fees can change, so always check its current pages.',
    summary: [
      'Overseas companies can open a Rakuten Ichiba shop. Rakuten describes two routes: a direct contract (the Basic Shop Open Plan) for companies in a list of eligible countries and regions, or an outsourcing contract with a Rakuten service partner who contracts with Rakuten on your behalf.',
      'Rakuten says a Japanese entity is not required for the direct route, but highly proficient Japanese is required for store setup, customer support, page maintenance, order and return management and marketing campaigns. Its merchant system, RMS, is provided only in Japanese.',
      'Rakuten also lists logistics to Japanese customers, compliance with Japanese law, foreign-exchange risk and a qualified credit report as requirements, and states that onboarding takes about one and a half months from application to shop opening.',
      'A shop does not bring buyers by itself. Japanese product pages, reviews, Rakuten ads and events, and creator content that sends people to the shop decide results.',
    ],
    published: '2026-12-07',
    updated: '2026-12-07',
    cover: { type: 'typographic' },
    sections: [
      {
        h2: '1. What Rakuten Ichiba is, and how it differs from Amazon Japan',
        body: [
          'Rakuten Ichiba is a Japanese online shopping mall. Each merchant runs its own shop inside the mall, with its own storefront, product pages, shop policies and promotions, and Rakuten points are part of how customers shop. Rakuten’s overseas-merchant FAQ describes its approach as brand-focused: a brand can build a customized official shop that serves both for sales and for brand awareness.',
          'That is the main practical difference from Amazon Japan. On Amazon, the product listing is the center and many sellers can share one product page. On Rakuten, the shop is the center: you design the pages, plan campaigns and talk to your customers as a store. That gives a brand more room to tell its story, and it also means more operating work, all in Japanese. If you are also considering Amazon, see How to sell on Amazon Japan.',
        ],
      },
      {
        h2: '2. Can a foreign company open a Rakuten store? The two official routes',
        body: [
          'Yes. Rakuten’s page "How to open a shop on Rakuten" describes two basic ways for businesses outside Japan to open a store:',
          'Rakuten’s FAQ adds that with the direct route you do not need a Japanese entity and can receive payouts in your local currency to a local bank account (via wire transfer in eligible countries or the payment provider PingPong). If your country is not on the list, Rakuten says its onboarding consultants can recommend service partners.',
          'In practice the choice is less about the contract and more about who will run the shop day to day in Japanese. Note that on both routes, Rakuten lists shipping as the overseas business’s responsibility.',
        ],
        table: {
          caption: 'The two routes Rakuten describes for overseas businesses',
          head: ['Question', 'Direct contract (Basic Shop Open Plan)', 'Outsource to a service partner'],
          rows: [
            ['Who signs with Rakuten', 'The overseas business itself', 'The service partner, on your behalf, after you sign an outsourcing contract with it'],
            ['Who can use it', 'Companies in the eligible countries and regions Rakuten lists (including the USA, Canada, the UK, several European countries including Switzerland, Australia, New Zealand, South Korea, Taiwan, Hong Kong, China and Singapore); additional conditions may apply', 'Companies from other countries, or any company that prefers to outsource'],
            ['Customer service and store operations', 'The overseas business', 'The service partner'],
            ['Product shipping', 'The overseas business', 'The overseas business'],
            ['Japanese-speaking staff', 'Required (service partners available)', 'Not needed in-house; the service partner handles it'],
          ],
        },
      },
      {
        h2: '3. What Rakuten requires of overseas merchants',
        body: [
          'Rakuten’s official page lists these requirements:',
          'Rakuten’s FAQ also lists product types that overseas merchants cannot sell on Rakuten Ichiba, including raw foods, fresh produce, seeds for farming, pet foods, liquid chemicals or cleaning products, weapons, CBD and used products. Check the current list with Rakuten before you plan your range.',
          'Rakuten Ichiba’s Japanese-language merchant guidance also states that every applicant goes through screening, and that Rakuten does not publish the reasons or criteria behind screening results.',
        ],
        checklist: {
          title: 'What Rakuten lists as requirements',
          items: [
            'Japanese capabilities: highly proficient Japanese for store setup, customer support, page maintenance, order and return management, and marketing campaigns. The merchant system, RMS (Rakuten Merchant Server), is only provided in Japanese.',
            'Established logistics: a reliable way to ship products to end users in Japan.',
            'Applicable products: all items must comply with Japanese law, and Rakuten may ask for supplemental documents about certain products during screening.',
            'Foreign-exchange risk: products are sold in Japanese yen.',
            'A qualified credit report: the business must be incorporated, and Rakuten may ask for a Creditsafe report score or a Dun & Bradstreet D-U-N-S number.',
          ],
        },
      },
      {
        h2: '4. Shipping and product compliance',
        body: [
          'Rakuten’s FAQ describes two ways to deliver orders: international shipment from your existing warehouses, using your own courier or Rakuten’s partners, or Japan domestic fulfillment, where you import stock into Japan and can use Rakuten’s own fulfillment service, Rakuten Super Logistics (requirements apply). Japanese shoppers are used to fast, careful delivery, so think about delivery times, packaging and returns before you choose.',
          'Compliance comes before marketing. Electrical products may need PSE marking, devices with Bluetooth or Wi-Fi need Giteki certification, and cosmetics and food have their own rules. Japan’s Ministry of Economy, Trade and Industry (METI) also explains that since December 25, 2025, overseas businesses that sell products covered by the PS-mark product safety laws directly to Japanese consumers — for example through online malls — must file a notification, meet the technical standards and appoint a domestic administrator in Japan. See our guide PSE and Giteki basics.',
          REG_NOTE,
        ],
      },
      {
        h2: '5. Fees and onboarding time',
        body: [
          'Rakuten publishes its fees for overseas merchants on its "How to open a shop on Rakuten" page. For the direct contract they include a registration fee, a monthly fixed fee on an annual contract, sales-based system fees, a Rakuten Super Points fee, a system enhancement fee and, if you use it, Rakuten Super Affiliate fees. Service-partner costs vary by partner. Fees differ by contract and plan and can change, so use Rakuten’s current page and quote — not a number from a blog — when you build your budget. Also budget for advertising, content, Japanese operations and logistics, which are usually where most of the effort goes.',
          'On timing, Rakuten says it takes about one and a half months from submitting an application to opening a shop: about two to four weeks of screening, then about three to four weeks of store setup in RMS — registering items in Japanese, uploading company information, setting return and shipping policies and building the storefront. Product certification and Japanese content take longer than that if they are not ready, so start them first.',
        ],
      },
      {
        h2: '6. A shop is not a sales plan: bringing buyers to your store',
        body: ['A new Rakuten shop usually needs:'],
        quote: 'Opening a shop is the start.',
        steps: [
          { title: 'Japanese product pages', text: 'Written for Japanese buyers — use scenes, full specifications, sizes, what is in the box and clear policies — rather than a translated English page. See How to localize your brand for Japan.' },
          { title: 'Early, genuine reviews', text: 'From real buyers, supported by a product that matches its description and fast, polite Japanese support. Never offer rewards in exchange for reviews.' },
          { title: 'Rakuten advertising and campaigns', text: 'Rakuten’s FAQ says its e-commerce consultants advise on SEO, marketing and ads, page and banner design and email campaigns, and help with ad budgets and participation in events and campaigns. As a general guideline, Rakuten’s FAQ suggests allocating around 10% of sales to ads, while noting that it varies by merchant.' },
          { title: 'Marketplace events', text: 'Such as Rakuten Super SALE. Plan stock, pricing and pages ahead of events, following the schedule and rules Rakuten announces to merchants each time.' },
          { title: 'Traffic from outside Rakuten', text: 'Content from Japanese creators on Instagram, TikTok, YouTube and X can send interested buyers to the shop, and the best posts can be reused as ads and on product pages. Sponsored creator posts must be clearly disclosed under Japan’s stealth marketing rules. See Influencer marketing in Japan.' },
        ],
      },
      {
        h2: '7. Rakuten, Amazon Japan or Makuake: which first?',
        body: [
          'There is no single right order. It depends on the product, how ready your certification and Japanese content are, and who will operate each channel. A rough comparison:',
          'A common pattern for a new product is to test demand with a crowdfunding launch (see Launching on Makuake as an overseas brand), then open Amazon Japan and Rakuten once the project has delivered. Brands with an established product often start with one marketplace plus their own Japanese online store, then add the other marketplace once pages and reviews are in place. Keep pricing consistent across channels so none of them undercuts the others. For the bigger picture, see How to enter the Japanese market.',
        ],
        table: {
          caption: 'A rough way to compare three starting points',
          head: ['Question', 'Rakuten Ichiba', 'Amazon Japan', 'Makuake'],
          rows: [
            ['Best for', 'Brands that want their own shop, brand pages and campaigns', 'Products bought by search, with clear specs', 'A new product with a story, tested before full launch'],
            ['Operating effort', 'High: your own shop, pages and campaigns, all in Japanese', 'Medium: listing, reviews, ads and fulfillment', 'High during the project: Japanese page, support and delivery in Japan'],
            ['Route for overseas companies', 'Direct contract (eligible countries) or a Rakuten service partner', 'Seller account, with import handled if you use Japanese fulfillment', 'Screening; Makuake lists conditions for overseas owners'],
            ['Running alongside other channels', 'Compatible with other channels', 'Compatible with other channels', 'Makuake asks owners of imported products not to sell the same product elsewhere during the project'],
          ],
        },
      },
      {
        h2: '8. A simple checklist before you apply',
        body: [],
        ordered: true,
        list: [
          'Confirm your product can legally be sold in Japan and is not on Rakuten’s list of products overseas merchants cannot sell.',
          'Check whether your country is eligible for the direct contract, or plan to work with a service partner.',
          'Decide who will run the shop every day in Japanese: setup, pages, customer support, orders, returns and campaigns.',
          'Choose your logistics: cross-border shipping or stock in Japan.',
          'Prepare company documents and a credit report (Creditsafe or D-U-N-S) for screening.',
          'Build Japanese pages, creator content and an ad plan before the shop opens, not after.',
        ],
      },
      {
        h2: '9. How LAUNCH NINJA by Faise can help',
        body: [
          'LAUNCH NINJA by Faise is a Tokyo-based marketing agency for overseas brands. We offer two models: with an Exclusive License, you license your brand to us for Japan and we run the whole launch — our own online store, Amazon and Rakuten, ads, influencers and retail; with Marketing Only, you keep your current sales setup and we run your marketing in Japan — localization, influencers, content and ads. Import, certification, logistics and Japanese customer support are handled with specialist partners.',
          'For a Rakuten shop, that means Japanese product pages, Amazon and Rakuten management, ad creatives and paid campaigns, and Japanese creators from our network of more than 1,000 influencers who bring buyers to the shop. Our CEO, Haruto Fukunaga, brings marketing experience from Sony and Katana, a Japanese marketing firm. For Cyspera by scientis, we sold more than 10,000 units within three months of launch. Get a free Japan Scan and we will look at how Rakuten could fit your launch.',
        ],
        caseStudy: true,
      },
    ],
    faq: [
      { q: 'Can a foreign company sell on Rakuten Ichiba without a Japanese entity?', a: 'Yes, according to Rakuten. Companies in the eligible countries and regions Rakuten lists can sign a direct contract (the Basic Shop Open Plan) with a non-Japanese entity. Companies elsewhere can open a shop through a Rakuten service partner who contracts with Rakuten on their behalf.' },
      { q: 'Do we need Japanese-speaking staff to run a Rakuten shop?', a: 'Rakuten says yes: Japanese operation capacity is a must, and its merchant system RMS is only in Japanese. You can hire bilingual staff or outsource store operations to a bilingual agency or service partner.' },
      { q: 'How long does it take to open a Rakuten shop?', a: 'Rakuten says about one and a half months from application to opening: roughly two to four weeks of screening and three to four weeks of store setup. Certification and Japanese content can add time if they are not ready.' },
      { q: 'How much does it cost to sell on Rakuten?', a: 'Fees depend on the contract and plan and include a registration fee, a monthly fee and sales-based fees. Rakuten publishes current fees for overseas merchants on its official "How to open a shop on Rakuten" page; service-partner costs vary. Budget separately for ads, content, operations and logistics.' },
      { q: 'Should we start with Rakuten, Amazon Japan or Makuake?', a: 'It depends on the product and your team. Makuake suits testing a new product, Amazon suits search-driven products with clear specs, and Rakuten suits brands that want their own shop and campaigns. Many brands start with one channel and add others once pages and reviews are established.' },
    ],
  },
  {
    slug: 'makuake-japan-launch',
    title: 'Launching on Makuake as an Overseas Brand: Using Japanese Crowdfunding to Test the Market',
    h1: 'Launching on Makuake as an overseas brand: using Japanese crowdfunding to test the market',
    description:
      'How overseas brands can launch on Makuake, a Japanese purchase-style crowdfunding platform: who can apply, what Makuake requires (Japanese page, Japanese support, delivery inside Japan, certification), the exclusive-agreement rule for imported products, the review steps, and how to decide between Makuake, Amazon Japan and Rakuten.',
    lead:
      'Many overseas brands ask the same question before they ship a single box to Japan: “Is there a way to test demand first?” Makuake, a Japanese crowdfunding platform, is one answer. In Japan, crowdfunding on Makuake works like a pre-launch store: shoppers pay in advance to be among the first to get a new product. This guide explains what Makuake itself says overseas companies must meet, where the real work hides, and how to decide whether Makuake, Amazon Japan or Rakuten Ichiba should come first. The Makuake conditions here follow its help center page 「海外在住の実行者でもプロジェクト掲載できますか？」 and its article 「Makuakeで海外商品を販売する方法」.',
    summary: [
      'Makuake is built for new products and is aimed at buyers in Japan. According to Makuake’s help center, overseas project owners can be listed after screening, and supporters are in Japan with delivery inside Japan.',
      'Makuake’s published conditions for overseas owners: the project page can be edited and managed in Japanese, users can be supported in Japanese, rewards ship only within Japan, and for products, the Japanese certifications needed to sell are held or planned.',
      'If you are listing another maker’s product as an importer, Makuake asks for an exclusive agreement for the Japanese market and does not allow the same product to be sold elsewhere during the project.',
      'A campaign is not only a page. The work that decides results is localization, creator content and advertising that bring the right Japanese buyers to the page.',
    ],
    published: '2026-12-07',
    updated: '2026-12-07',
    cover: { type: 'typographic' },
    sections: [
      {
        h2: '1. What Makuake is — and what it is not',
        body: [
          'Makuake is a Japanese platform where project owners present new products or experiences and buyers support them by purchasing in advance. It is closer to a pre-order store than to fundraising: the people who join are shoppers in Japan who want to be early. For an overseas brand, that makes it a way to put a product in front of Japanese buyers and see their reaction before committing to stock, a store and a full marketplace setup.',
          'Makuake describes its projects as being, in principle, for Japan: supporters live in Japan and rewards are delivered inside Japan. Everything — page, questions, shipping — runs in Japanese.',
          'Information is based on Makuake’s published help pages as of December 2026 and may change.',
          REG_NOTE,
        ],
      },
      {
        h2: '2. Can an overseas company list on Makuake?',
        body: [
          'Yes, in some cases and after screening. Makuake’s help center states that overseas project owners may be able to list depending on the application conditions, and that a prior review takes place. Makuake also notes that, in principle, only corporations can list from overseas, and that documents such as a company registry copy and an overseas-project review sheet are requested. Makuake also says an English version of the project page can be created alongside the Japanese page if you ask your curator before review.',
          'Makuake’s rules can change, so check its current help pages and talk to its team before you plan around them. The published conditions are:',
        ],
        checklist: {
          title: 'Published conditions for overseas owners',
          items: [
            'The project page can be edited and managed in Japanese.',
            'Users and supporters can be handled in Japanese.',
            'Reward delivery is only within Japan.',
            'For products, the certifications required in Japan are obtained (or planned) so the product can legally be sold there.',
          ],
        },
      },
      {
        h2: '3. Importing another maker’s product: the exclusive-agreement rule',
        body: [
          'If your Japanese partner is listing a product made by an overseas manufacturer, Makuake’s published guidance for imported products matters. Makuake says it prohibits “inappropriate distribution of products made by other companies”, which includes distributing an overseas product in Japan without an exclusive agreement for the Japanese market. For imported-agent projects it asks for:',
        ],
        callout: {
          kind: 'caution',
          title: 'Caution',
          text: 'The third point is the one brands miss. If your product is already on Amazon Japan, or you plan to open Rakuten at the same time, Makuake may not be the right first step, or the timing needs planning. Discuss this with Makuake before building a launch calendar around it.',
        },
        checklist: {
          items: [
            'An exclusive agreement with the overseas maker for the Japanese market (a copy is submitted to the curator).',
            'A clear statement on the project page that the product is imported.',
            'No sales of the same product through other channels — other stores, marketplaces or crowdfunding sites — from the project start until reward delivery is complete.',
          ],
        },
      },
      {
        h2: '4. The review: three steps, several weeks',
        body: [
          'Makuake says projects pass a three-stage review before going live, including a check of the business and trading relationships and a check that the product or service can actually be delivered. Product categories can require extra evidence: for example electrical products may need documents related to the Electrical Appliance and Material Safety Act (PSE) and radio law (Giteki). Plan certification before you plan a go-live date. See our guide on PSE and Giteki basics.',
        ],
      },
      {
        h2: '5. A campaign page is not a campaign',
        body: ['A project usually needs:'],
        quote: 'A listing on a platform does not bring buyers by itself.',
        steps: [
          { title: 'A Japanese page', text: 'Written for Japanese buyers — story, specifications, use scenes — not a translation of an English page. See How to localize your brand for Japan.' },
          { title: 'Content from Japanese creators', text: 'So that people outside the platform’s own audience see the product. See Influencer marketing in Japan. Paid creator posts must be clearly disclosed under Japan’s stealth-marketing rules.' },
          { title: 'Paid advertising', text: 'That points to the page, using the best creator posts as ads.' },
          { title: 'Japanese support', text: 'Fast, polite Japanese support for questions during the project.' },
          { title: 'Delivery and after-sales', text: 'A plan for delivery and after-sales inside Japan once the project ends.' },
        ],
      },
      {
        h2: '6. Makuake, Amazon Japan or Rakuten: how to choose',
        body: [
          'Our guide How to sell on Amazon Japan covers the marketplace side. A common order for a new product is a crowdfunding launch to gather first buyers and feedback, then Amazon, Rakuten and your own store once the project is delivered. The right order depends on your product, your certification status and your team.',
        ],
        table: {
          caption: 'A rough way to compare the three starting points',
          head: ['Question', 'Makuake', 'Amazon Japan', 'Rakuten Ichiba'],
          rows: [
            ['Best for', 'A new product with a story, tested before full launch', 'Products bought by search, with clear specs', 'Brands that want their own shop and promotions'],
            ['Product status', 'In principle new, not already on general sale in Japan; imported-agent products need an exclusive agreement', 'Can be listed as soon as import and compliance are in place', 'Same'],
            ['Who must be in Japan', 'Japanese page, support and delivery inside Japan', 'Importer of record if you use Japanese fulfillment', 'Japanese shop pages and support'],
            ['Parallel channels', 'Same product should not be sold elsewhere during the project', 'Compatible with other channels', 'Compatible with other channels'],
          ],
        },
      },
      {
        h2: '7. A simple 6-step checklist',
        body: [],
        ordered: true,
        list: [
          'Confirm the product can legally be sold in Japan (PSE, Giteki, cosmetics rules, food rules as relevant).',
          'Decide who will be the owner of the project in Japan and who handles import, delivery and customer support.',
          'If the product is made by another company, secure the exclusive agreement for the Japanese market.',
          'Contact Makuake early and ask about screening and whether your product fits.',
          'Prepare a Japanese page, creator content and ads before the page goes live.',
          'Plan what happens after: stock, marketplaces, your own store and support.',
        ],
      },
      {
        h2: '8. How LAUNCH NINJA by Faise can help',
        body: [
          'LAUNCH NINJA by Faise is a Tokyo-based marketing agency for overseas brands. We offer two models: with an Exclusive License, you license your brand to us for Japan and we run the whole launch; with Marketing Only, you keep your current sales setup and we run your marketing in Japan — localization, creators, content and ads. Import, certification, logistics and Japanese customer support are handled with specialist partners. If you are weighing a crowdfunding launch against Amazon or Rakuten, we can help you think through the order and the Japanese marketing around it. For Cyspera by scientis, we sold more than 10,000 units within three months of launch. Contact us for a free Japan Scan.',
        ],
        caseStudy: true,
      },
    ],
    faq: [
      { q: 'Can an overseas company list a project on Makuake?', a: 'Possibly, after screening. Makuake’s help center says overseas owners can list depending on conditions: Japanese page management, Japanese user support, delivery only within Japan, and the certifications needed to sell the product in Japan. In principle only corporations can list from overseas.' },
      { q: 'Is Makuake a donation platform?', a: 'No. In Japan it works like pre-ordering a new product. Buyers receive a reward, usually the product, and supporters are in Japan.' },
      { q: 'Can we sell on Amazon Japan at the same time as a Makuake project?', a: 'Makuake asks owners not to sell the same product through other channels, including other crowdfunding sites, from project start until delivery of rewards is complete, and generally treats products as new. Check with Makuake before planning.' },
      { q: 'Do we need a Japanese partner?', a: 'In practice, most overseas brands work with someone in Japan, because the page, support and delivery must run in Japanese and inside Japan, and import and certification have to be handled.' },
      { q: 'Does Makuake accept English pages?', a: 'Makuake says an English page can be created alongside the Japanese page if agreed with the curator before review, but the Japanese page is required.' },
    ],
  },
  {
    slug: 'japan-market-entry',
    title: 'How to Enter the Japanese Market: A Step-by-Step Guide for Overseas Consumer Brands, by LAUNCH NINJA by Faise',
    h1: 'How to enter the Japanese market: a step-by-step guide for overseas consumer brands',
    description:
      'A step-by-step guide to Japan market entry for overseas consumer brands from LAUNCH NINJA by Faise: checking product fit, regulations and certification, how to be present in Japan without your own entity, choosing a partner model, localization, the first sales channel, building trust with Japanese creators, budgeting and choosing who helps you.',
    lead:
      'Many overseas brands never planned to sell in Japan — and then find Japanese customers ordering from abroad, or a distributor asking about rights. Entering the Japanese market does not require opening an office on day one, but it does require getting a few decisions right, in the right order. This hub guide from LAUNCH NINJA by Faise, a Tokyo-based marketing agency for overseas consumer brands, walks through the eight steps we see matter most for brands in beauty, lifestyle and gadgets, and links to our detailed guides for each step.',
    summary: [
      'Enter Japan in this order: check product fit, confirm the rules for your category, decide how you will be present in Japan, choose a partner model, localize, pick a first sales channel, build trust with Japanese creators and reviews, then scale with a budget you can measure.',
      'You do not need your own Japanese company to start. Many brands begin with a partner in Japan that acts as importer and seller; an own branch or subsidiary can come later, once volume justifies it.',
      'Check regulations before you produce or ship anything for Japan. Cosmetics, electrical products and wireless devices each have their own requirements, and certification is the step most likely to delay a launch.',
      'Localize the story, not just the words, and build awareness and reviews with Japanese creators before scaling on Amazon Japan, Rakuten, your own online store and, later, retail.',
      'When choosing help, compare partners on who sells and who creates demand in Japan, then on cost. LAUNCH NINJA by Faise offers a free one-page Japan Scan to check fit before you commit budget.',
    ],
    published: '2026-11-12',
    updated: '2026-12-10',
    cover: { type: 'typographic' },
    sections: [
      {
        h2: '1. The short answer: eight steps, in this order',
        body: [
          'Most Japan launches that stall do so because a step was done out of order: a product was manufactured before certification was checked, a distributor was given exclusive rights before anyone tested demand, or a marketplace listing went live with a translated page and no reviews.',
          'The sequence below is the one we follow with overseas consumer brands. Each step links to a detailed guide later in this article.',
        ],
        steps: [
          { title: 'Check product fit', text: 'Demand, price position, product changes and the one reason a Japanese customer should choose you.' },
          { title: 'Confirm the rules for your category', text: 'Cosmetics, electrical products and wireless devices each have their own requirements.' },
          { title: 'Decide how you will be present in Japan', text: 'A partner that imports and sells, or your own entity later.' },
          { title: 'Choose a partner model', text: 'Distributor, exclusive license partner or marketing-only agency.' },
          { title: 'Localize the story', text: 'Rewrite the message, product pages and content for Japanese buyers.' },
          { title: 'Pick a first sales channel', text: 'Your own online store, Amazon Japan, Rakuten or a Makuake crowdfunding launch.' },
          { title: 'Build trust, then scale', text: 'Japanese creators and reviews first, then marketplaces and retail.' },
          { title: 'Budget and measure', text: 'List every cost line and track what each channel returns.' },
        ],
        quote: 'Entering Japan is less about speed than about doing the steps in the right order.',
      },
      {
        h2: '2. Step 1: check whether your product fits Japan',
        body: [
          'Japanese consumers tend to research carefully before buying. They read ingredient lists, specifications and reviews, and they notice details such as packaging, instructions and after-sales support.',
          'A product that does well elsewhere is not automatically a fit, and a product that seems niche can find a loyal audience. Before committing budget, check whether similar products already sell in Japan and at what price, whether your product needs changes, and whether your brand story will make sense to Japanese buyers.',
        ],
        checklist: {
          title: 'Product-fit check',
          items: [
            'Category demand: are Japanese consumers already buying products like yours online or in stores?',
            'Price position: after shipping, import costs and margins, where will your price sit against local alternatives?',
            'Product changes: Japanese labeling, manuals and support, plus any certification the product needs.',
            'Story: what is the one reason a Japanese customer should choose you?',
          ],
        },
        figure: { img: 'tokyo', caption: 'Japanese shoppers compare products carefully, in stores and online.' },
      },
      {
        h2: '3. Step 2: understand the rules that apply to your product',
        body: [
          'Requirements in Japan depend on the product category. Checking them early avoids the most expensive surprise: products held up after they have already been made or shipped.',
          'For gadgets, our guide PSE and Giteki: certification basics for gadget brands explains the two marks most electronics brands meet. For skincare and cosmetics, see How to launch a beauty or skincare brand in Japan.',
          REG_NOTE,
        ],
        table: {
          caption: 'Common requirements by product category (overview)',
          head: ['Category', 'What to check', 'Notes'],
          rows: [
            ['Cosmetics and skincare', 'Pharmaceuticals and Medical Devices Act (PMD Act)', 'A licensed company in Japan is responsible for marketing the product; ingredients and Japanese labeling must meet the cosmetics standards, and advertising claims are limited.'],
            ['Electrical products', 'PSE mark (Electrical Appliance and Material Safety Act)', 'Many electrical products and some batteries need PSE marking before they can be sold.'],
            ['Wireless devices', 'Giteki certification (Radio Act)', 'Products using Bluetooth, Wi-Fi or other radio functions generally need Japanese radio certification.'],
            ['All products', 'Labeling and advertising rules', 'Product pages, ads and influencer posts must not mislead, and paid promotions must be disclosed as ads.'],
          ],
        },
        callout: {
          kind: 'caution',
          title: 'Check before you produce',
          text: 'Confirm certification and labeling requirements before you manufacture or ship stock for Japan. It is the step most likely to delay a launch if it is left until the end.',
        },
        figure: { img: 'gadgets', caption: 'Gadgets with Bluetooth or Wi-Fi usually need Japanese radio certification (Giteki) before sale.' },
      },
      {
        h2: '4. Step 3: decide how you will be present in Japan',
        body: [
          'Most consumer brands entering Japan do not start with their own entity. Someone in Japan still has to handle the parts that need a local presence: importing, selling, Japanese customer support and, for some categories, holding a license.',
          'JETRO, Japan’s government trade and investment agency, describes three common forms for a foreign company’s own presence: a representative office, a branch office and a subsidiary. A representative office is meant for preparatory and supporting activities such as market research, not for selling. A branch or subsidiary can trade, but takes more time and cost to set up and run.',
          'For a first launch, many brands work through a partner instead and keep an own entity as a later option. Japan’s customs rules also have a system for non-resident importers who appoint a representative for customs procedures in Japan; a customs broker can explain whether it fits your case.',
        ],
        table: {
          caption: 'Ways to be present in Japan (general overview; confirm details with JETRO or a specialist)',
          head: ['Option', 'What it means', 'Often suits'],
          rows: [
            ['A partner in Japan imports and sells', 'A distributor or exclusive partner acts as the local party for import and sales', 'First launches, and brands that want to test demand before investing in an entity'],
            ['You import as a non-resident', 'You remain the importer, with a representative for customs procedures in Japan', 'Brands that want to keep stock and sales in their own name, with partners handling logistics'],
            ['Representative office', 'A base for research and preparation; not for sales activities', 'Brands that want people on the ground before selling'],
            ['Branch office or subsidiary', 'Your own business presence in Japan that can trade', 'Brands with proven Japanese sales that want full control'],
          ],
        },
      },
      {
        h2: '5. Step 4: choose a partner model',
        body: [
          'If you work through a partner, be clear about what kind of partner it is. Compare offers on two questions first: who sells your product in Japan, and who creates demand among Japanese consumers. Fees are easier to judge once those two answers are clear.',
          'The three common models are a wholesale-purchase distributor, an exclusive license partner that also runs marketing, and a marketing-only agency that works alongside your existing sales setup. Our guide Exclusive license vs marketing only vs distributor: choosing a Japan partner model compares them in detail.',
        ],
        table: {
          caption: 'Three common Japan partner models (general tendencies; terms vary by agreement)',
          head: ['', 'Distributor', 'Exclusive license partner', 'Marketing-only agency'],
          rows: [
            ['Who sells', 'The distributor, through its own channels', 'The partner, as your single partner in Japan', 'You or your existing distributor'],
            ['Who creates demand', 'Varies; often focused on trade', 'The partner, as part of the launch', 'The agency'],
            ['Often suits', 'Brands that want distribution reach', 'Brands with no Japan setup yet', 'Brands that already sell in Japan'],
          ],
        },
        callout: {
          kind: 'tip',
          title: 'Tip',
          text: 'If a partner asks for exclusivity, consider limiting it by channel, product or period, and have the agreement reviewed by a qualified legal adviser in Japan.',
        },
      },
      {
        h2: '6. Step 5: localize the story, not just the words',
        body: [
          'A translated product page is rarely enough. Japanese buyers respond to clear explanations, careful details and a story told in a way that feels natural in Japanese.',
          'That usually means rewriting the concept and key messages for Japan, re-shooting or re-editing content, and preparing answers to the questions Japanese customers actually ask. Our guide How to localize your brand for Japan: a checklist goes through each element.',
        ],
        checklist: {
          title: 'Localization essentials',
          items: [
            'Rewrite the main message for Japanese consumers instead of translating your global tagline.',
            'Prepare detailed product pages: specifications, how to use, ingredients or materials, and support information.',
            'Create content that shows the product in a Japanese setting and lifestyle.',
            'Have Japanese labels, manuals and customer support ready before the first order ships.',
          ],
        },
        figure: { img: 'lifestyle', caption: 'Show the product in a Japanese setting, not just a translated catalog photo.' },
      },
      {
        h2: '7. Step 6: pick your first sales channel',
        body: [
          'You do not need every channel on day one. Pick one or two where your buyers already shop, learn from them, and add channels once you have reviews and a sales record.',
          'Each channel has its own rules and fees, so check the official seller pages before you commit. Our detailed guides cover each one.',
        ],
        table: {
          caption: 'Common first channels for overseas consumer brands',
          head: ['Channel', 'What it is good for', 'Detailed guide'],
          rows: [
            ['Own Japanese online store', 'Full control over brand, pricing and customer data', 'How to localize your brand for Japan'],
            ['Amazon Japan', 'Reaching shoppers who search for a product type', 'How to sell on Amazon Japan as an overseas brand'],
            ['Rakuten Ichiba', 'A large marketplace with its own shop pages and promotions', 'How to sell on Rakuten Ichiba as an overseas brand'],
            ['Makuake crowdfunding', 'Testing demand and story with Japanese backers before a wider launch', 'Launching on Makuake as an overseas brand'],
            ['Specialty stores and retail', 'Physical presence, usually after an online sales record', 'Exclusive license vs marketing only vs distributor'],
          ],
        },
      },
      {
        h2: '8. Step 7: build trust first, then scale sales',
        body: [
          'Japanese consumers often discover new products through Instagram, TikTok and YouTube creators they trust, and reviews keep working long after launch.',
          'A practical order is to build awareness and early reviews with creators, then use that proof to grow on marketplaces and, later, in retail. Our guide Influencer marketing in Japan: platforms, examples, costs and how to start covers platforms, disclosure rules and how campaigns are run.',
        ],
        steps: [
          { title: 'Launch with fitting Japanese creators', text: 'Choose creators who genuinely fit the product, with ads disclosed properly.' },
          { title: 'Reuse the best creator content', text: 'Turn the best-performing posts into ads and product page assets.' },
          { title: 'Grow on e-commerce', text: 'Amazon Japan, Rakuten and your own online store.' },
          { title: 'Approach retail', text: 'Use your Japanese sales record to approach specialty stores, retailers and wholesalers.' },
        ],
        figure: { img: 'shoot', caption: 'Short videos from trusted Japanese creators are often where discovery starts.' },
      },
      {
        h2: '9. Step 8: budget, measure and adjust',
        body: [
          'A Japan budget has more lines than most brands expect: certification and labeling, import and logistics, localization and content, creator fees, ad spend, marketplace fees and partner fees. Some are one-time, others recur every month.',
          'Agree in advance which numbers you will watch for each channel, and review them on a fixed schedule. Our guide How much does it cost to enter the Japanese market? A budget guide for overseas brands breaks down each cost line with links to official sources.',
        ],
        callout: {
          kind: 'point',
          title: 'Point',
          items: [
            'Ask any partner for a written proposal that lists every cost line: what you pay, what the partner pays and what goes to third parties.',
            'Separate one-time launch costs from monthly running costs.',
            'Keep media and creator budgets visible, not bundled into a single fee.',
          ],
        },
      },
      {
        h2: '10. Common mistakes to avoid',
        body: [
          'The same few mistakes come up again and again when overseas brands enter Japan. Most of them come from doing a step too early or skipping one.',
        ],
        callout: {
          kind: 'caution',
          title: 'Watch out for',
          items: [
            'Producing or shipping stock before certification and labeling are confirmed.',
            'Granting broad, unconditional exclusivity before a partner’s ability to build the market is clear.',
            'Translating the global tagline instead of rewriting the message for Japanese buyers.',
            'Listing on marketplaces with no Japanese reviews or creator content to build trust.',
            'Running paid promotions with creators without disclosing them as ads.',
          ],
        },
      },
      {
        h2: '11. How to choose who helps you enter Japan',
        body: [
          'Brands usually meet several kinds of helpers: trading companies and distributors, import and certification specialists, and marketing agencies. Some cover one step, others combine sales and marketing. Our guide How to choose a marketing agency in Japan explains how agencies price their work and how to compare them.',
          'Whoever you talk to, ask the same questions so the answers are comparable.',
        ],
        checklist: {
          title: 'Questions to ask any Japan partner',
          items: [
            'Which of the eight steps above will you handle, and which stay with us or other partners?',
            'Who sells the product in Japan, and in whose name are the storefronts and accounts?',
            'Who handles import, certification, logistics and Japanese customer support?',
            'What consumer marketing is included, and who pays for media and creator fees?',
            'How will results be reported, how often, and in which language?',
            'What happens to accounts, content and reviews if the agreement ends?',
          ],
        },
      },
      {
        h2: '12. How LAUNCH NINJA by Faise helps brands enter Japan',
        body: [
          'LAUNCH NINJA by Faise is a Tokyo-based marketing agency for overseas consumer brands in gadgets, lifestyle and beauty. We work with you in English and do the work in Japanese.',
          'We offer two models. With an Exclusive License, you license your brand to us for Japan and we run the whole launch as one team: import (with our partners), e-commerce, Amazon and Rakuten, ads, influencers and retail. With Marketing Only, you keep your current sales setup and we handle localization, ad creatives and campaigns, and influencer marketing in Japan, with a network of more than 1,000 Japanese influencers across Instagram, TikTok, YouTube and X. Import, certification, logistics and Japanese customer support are handled with specialist partners.',
          'Our CEO, Haruto Fukunaga, brings marketing experience from Sony and from Katana, a Japanese marketing firm, where he led marketing for the Immersive Fort Tokyo theme park.',
          'For Cyspera, a skincare brand from the Swiss company scientis, we sold more than 10,000 units within three months of launch, handling localization and positioning, the Japanese online store, ad creatives and paid campaigns, influencer marketing and fulfillment.',
          'If you are considering Japan, start with a free one-page Japan Scan: tell us about your product and we will reply within 2 business days with your likely buyers, price range, key selling points and best channels, and an honest view on whether Japan is right for you.',
        ],
        caseStudy: true,
      },
    ],
    faq: [
      { q: 'Do we need a Japanese company to sell in Japan?', a: 'Not necessarily. Many brands start with a partner in Japan that acts as the local party for import and sales. An own branch or subsidiary can come later. The right structure depends on your product, your category’s rules and how you want to work.' },
      { q: 'What is the first step to enter the Japanese market?', a: 'Check product fit: whether Japanese consumers already buy products like yours, where your price would sit after import costs and margins, what product changes are needed, and the one reason a Japanese customer should choose you. Then confirm the regulations for your category before producing anything for Japan.' },
      { q: 'How long does it take to enter the Japanese market?', a: 'It depends on the product, whether certification is needed and which sales channel you start with. Products that need certification or regulatory steps take longer than those that can be sold as they are.' },
      { q: 'Which sales channel should we start with in Japan?', a: 'Start where your buyers already shop. Amazon Japan suits products people search for by type, Rakuten Ichiba offers its own shop pages and promotions, your own online store gives the most control, and Makuake crowdfunding can test demand before a wider launch.' },
      { q: 'Which products do well in Japan?', a: 'There is no single answer, but products with clear quality, careful design and a story that makes sense to Japanese consumers tend to do well. Beauty and skincare, lifestyle goods and gadgets are common categories for overseas brands.' },
      { q: 'How do we start with LAUNCH NINJA by Faise?', a: 'Send a message through the Japan Scan form on the LAUNCH NINJA page. We reply within 2 business days with a free one-page Japan Scan, and then propose either an Exclusive License or Marketing Only, with every cost line listed before you sign.' },
    ],
  },
  {
    slug: 'influencer-marketing-japan',
    title: 'Influencer Marketing in Japan: Platforms, Examples, Costs and How to Start',
    h1: 'Influencer marketing in Japan: platforms, examples, costs and how to start',
    description:
      'A practical guide to influencer marketing in Japan for overseas brands: which platforms matter, campaign types and examples, what drives cost, how to choose Japanese creators and agencies, disclosure rules, and how to turn creator content into sales.',
    lead:
      'For many overseas brands, Japanese creators are the fastest way to be discovered in Japan. But influencer marketing in Japan has its own platforms, tone and rules. This guide covers what to know before you start working with Japanese influencers — and how to make the content keep working after the post goes live.',
    summary: [
      'Japanese consumers often discover products through creators they already trust on Instagram, TikTok and YouTube; X is also widely used in Japan.',
      'Choose creators for fit and trust, not follower count alone — detailed, honest reviews work better than hard selling.',
      'Costs depend on creator size, platform, content format and usage rights; many launches combine a few larger creators with many smaller ones.',
      'Paid posts must be clearly disclosed as ads: Japan regulates stealth marketing under its misleading-representations law.',
      'Plan for reuse: good creator content can become ads, product page assets and proof for marketplaces and retailers.',
    ],
    published: '2026-11-12',
    updated: '2026-12-05',
    cover: 'shoot',
    sections: [
      {
        h2: 'Which platforms matter in Japan',
        body: [
          'The main platforms for product discovery in Japan overlap with other markets, but how people use them differs. Choosing the platform depends on your category and who you want to reach.',
        ],
        table: {
          caption: 'How major platforms are typically used for products in Japan',
          head: ['Platform', 'Typical use', 'Good for'],
          rows: [
            ['Instagram', 'Visual discovery, saving posts, short videos', 'Beauty, skincare, lifestyle goods'],
            ['TikTok', 'Short videos that spread quickly', 'Products with a visible effect or a clear "wow" moment'],
            ['YouTube', 'Longer reviews and explanations', 'Gadgets and products that need detailed explanation'],
            ['X', 'Real-time conversation and word of mouth', 'Launches, gadgets, products with a fan community'],
          ],
        },
      },
      {
        h2: 'How to choose Japanese creators',
        body: [
          'Follower count alone is a weak signal. What matters is whether the creator’s audience matches your customers and whether their followers trust their recommendations. In Japan, careful and honest reviews tend to work better than aggressive selling.',
        ],
        list: [
          'Audience fit: age, interests and lifestyle that match your product.',
          'Trust: comments and saves that show followers act on recommendations.',
          'Content style: does the creator explain products in detail, or just show them?',
          'Track record: past product posts that look natural rather than scripted.',
        ],
        figure: { img: 'beauty', caption: 'For beauty products, creators who show texture and how they use the product in a daily routine tend to earn more trust.' },
      },
      {
        h2: 'Types of influencer campaigns in Japan',
        body: ['Most influencer marketing in Japan falls into a few formats. Many launches combine several of them.'],
        table: {
          caption: 'Common influencer campaign types in Japan',
          head: ['Type', 'How it works', 'Good for'],
          rows: [
            ['Gifting and reviews', 'Creators receive the product and post an honest review', 'New products that need genuine early reviews'],
            ['Paid posts and short videos', 'Creators are paid for a post, Reel or video', 'Reaching a specific audience quickly'],
            ['Launch campaigns', 'Many creators post around the same date', 'Creating buzz at launch'],
            ['Ambassadors', 'A long-term relationship with a few creators', 'Building trust over time'],
            ['Creator content as ads', 'The best posts are run as paid ads with permission', 'Scaling what already works'],
          ],
        },
      },
      {
        h2: 'Examples of influencer marketing in Japan',
        body: [
          'The influencer posts that work best in Japan usually show the product in daily life and explain it in detail. Typical examples include a beauty creator showing a skincare routine and the texture of a product, a lifestyle creator using a product at home or while travelling, and a tech creator unboxing a gadget and explaining its features on YouTube.',
          'Below are real creator posts from the Japan launch of Cyspera by scientis, which sold more than 10,000 units within three months.',
        ],
        caseStudy: true,
      },
      {
        h2: 'What influencer marketing in Japan costs',
        body: [
          'There is no fixed price list. The main factors that drive cost are:',
        ],
        list: [
          'Creator size and engagement: larger and more engaged audiences cost more.',
          'Platform and format: a YouTube video usually takes more work than an Instagram Story.',
          'Number of creators and posts in the campaign.',
          'Usage rights: running creator content as ads or on product pages is usually agreed separately.',
          'Agency work: casting, Japanese briefing, content checks and reporting.',
        ],
      },
      {
        h2: 'Working with a Japanese influencer marketing agency',
        body: [
          'Without a Japanese team, most overseas brands work with an agency in Japan. A good agency brings its own creator network, briefs creators in Japanese, checks content against Japanese rules and reports results in English. Ask how many creators they work with in your category, how they choose them, and how they measure sales — not just reach.',
        ],
      },
      {
        h2: 'Disclosure rules: avoid stealth marketing',
        body: [
          'Japan regulates stealth marketing. Since October 2023, advertising that hides the fact that it is an ad is treated as a misleading representation under the Act against Unjustifiable Premiums and Misleading Representations. In practice, paid or gifted posts should be clearly labeled as ads or promotions, and the claims in the post must also be accurate.',
          'Categories such as cosmetics also have limits on what can be claimed in advertising, and those limits apply to influencer posts as well.',
          REG_NOTE,
        ],
      },
      {
        h2: 'Make creator content work beyond the post',
        body: [
          'A single post fades quickly. The brands that get the most from Japanese creators plan for the content to be reused — with the creator’s permission and proper disclosure.',
        ],
        ordered: true,
        list: [
          'Brief creators on the product and the key points Japanese buyers care about, then let them speak in their own words.',
          'Find the posts that perform best and run them as ads to reach more people.',
          'Use creator content and the reviews it generates on product pages for Amazon Japan, Rakuten or your own store.',
          'Use the results as proof when talking to Japanese retailers and wholesalers.',
        ],
        figure: { img: 'tokyo', caption: 'Creator content can keep working long after the post: on product pages, marketplaces and in conversations with retailers.' },
      },
      {
        h2: 'How LAUNCH NINJA by Faise runs influencer marketing in Japan',
        body: [
          'LAUNCH NINJA by Faise is a Tokyo-based marketing and influencer agency with a network of more than 1,000 Japanese influencers across Instagram, TikTok, YouTube and X. Our team includes marketers who specialize in Japanese consumers and active influencers. For Cyspera, a skincare brand from the Swiss company scientis, we cast Japanese influencers and managed their content alongside the Japanese online store and paid ads — and sold more than 10,000 units within three months of launch.',
        ],
      },
    ],
    faq: [
      { q: 'Do Japanese influencers need to disclose sponsored posts?', a: 'Yes. Japan regulates stealth marketing, so posts that are paid for or otherwise arranged by a brand should be clearly identified as ads or promotions.' },
      { q: 'Should we work with large or small influencers in Japan?', a: 'It depends on the goal. Large creators reach many people quickly, while smaller creators with a close audience can drive trust and detailed reviews. Many launches combine both.' },
      { q: 'Can we run influencer marketing in Japan without a Japanese team?', a: 'Yes, by working with a partner in Japan who handles creator selection, Japanese briefing, content checks and reporting.' },
      { q: 'How much does influencer marketing in Japan cost?', a: 'It depends on creator size and engagement, platform and format, the number of creators, usage rights for ads and the agency work involved. Ask for a proposal that lists each cost line.' },
      { q: 'Which platforms are best for influencer marketing in Japan?', a: 'Instagram, TikTok, YouTube and X are the main platforms. Instagram suits beauty and lifestyle, YouTube suits products that need explaining, TikTok suits products with a visible effect, and X is strong for word of mouth.' },
      { q: 'How many influencers does LAUNCH NINJA work with?', a: 'LAUNCH NINJA by Faise works with a network of more than 1,000 Japanese influencers across Instagram, TikTok, YouTube and X.' },
    ],
  },
  {
    slug: 'launch-beauty-brand-japan',
    title: 'How to Launch a Beauty or Skincare Brand in Japan',
    h1: 'How to launch a beauty or skincare brand in Japan',
    description:
      'What overseas beauty and skincare brands need to know to launch in Japan: cosmetics regulations under the PMD Act, Japanese labeling, advertising claims, review culture, influencer marketing, and channels such as Amazon Japan, Rakuten and Qoo10.',
    lead:
      'Japan is one of the most demanding beauty markets in the world: consumers compare ingredients, textures and reviews in detail. That makes it hard to enter casually — and rewarding once your brand earns trust. This guide covers the regulations, marketing and sales channels to plan for when launching a beauty or skincare brand in Japan.',
    summary: [
      'Cosmetics sold in Japan fall under the PMD Act: a licensed company in Japan takes responsibility for the product, and ingredients and Japanese labeling must meet the standards.',
      'Advertising claims for cosmetics are limited, and the same limits apply to product pages and influencer posts.',
      'Japanese beauty buyers rely heavily on reviews and trusted creators — build those before scaling.',
      'Common launch channels include Amazon Japan, Rakuten, Qoo10 and your own online store, followed by specialty retail.',
    ],
    published: '2026-11-12',
    updated: '2026-11-23',
    cover: 'beauty',
    sections: [
      {
        h2: 'Regulations: cosmetics under the PMD Act',
        body: [
          'In Japan, cosmetics are regulated under the Pharmaceuticals and Medical Devices Act (PMD Act). A company licensed in Japan must take responsibility for marketing the product, the formula must comply with Japan’s cosmetics standards on ingredients, and the packaging needs Japanese labeling, including the full ingredient list.',
          'Products that claim specific effects beyond cosmetics — for example some whitening or anti-acne claims — may fall into the quasi-drug category, which requires approval. Check where your product falls before planning your messages.',
          REG_NOTE,
        ],
        table: {
          caption: 'Key points to check before launching skincare in Japan',
          head: ['Item', 'What to check'],
          rows: [
            ['Responsible company', 'Who in Japan holds the license and takes responsibility for the product'],
            ['Ingredients', 'Whether every ingredient is allowed under Japan’s cosmetics standards'],
            ['Labeling', 'Japanese labels, including the full ingredient list and required information'],
            ['Category', 'Whether the product is a cosmetic or a quasi-drug, based on its claims'],
            ['Claims', 'Whether ad copy, product pages and influencer posts stay within permitted claims'],
          ],
        },
      },
      {
        h2: 'Marketing: earn trust through reviews and creators',
        body: [
          'Japanese beauty consumers read reviews closely and often discover products through creators they trust on Instagram, TikTok and YouTube. Review platforms such as @cosme are also part of how many people research beauty products. For a new overseas brand, the first goal is credible proof: honest creator content and real customer reviews.',
        ],
        list: [
          'Work with creators whose skin concerns and audience match your product.',
          'Show texture, how to use and how the product fits into a Japanese routine.',
          'Keep every claim within what is allowed for cosmetics, and disclose sponsored posts as ads.',
          'Collect reviews early and feature them on your product pages.',
        ],
        figure: { img: 'shoot', caption: 'Showing texture and how the product is used works better than bold claims, which cosmetics rules limit anyway.' },
      },
      {
        h2: 'Sales channels for beauty brands in Japan',
        body: [
          'Most overseas beauty brands start online, where they can test demand and build reviews, and move into retail once they have a sales record in Japan.',
        ],
        table: {
          caption: 'Common channels for launching beauty products in Japan',
          head: ['Channel', 'Role in the launch'],
          rows: [
            ['Amazon Japan', 'Broad reach and convenient purchasing; reviews matter'],
            ['Rakuten Ichiba', 'Large marketplace with its own shopper base and campaigns'],
            ['Qoo10', 'Popular with beauty shoppers looking for overseas brands'],
            ['Your own online store', 'Brand experience, customer data and repeat purchases'],
            ['Specialty and lifestyle stores', 'Physical presence once you have proof of demand'],
          ],
        },
        figure: { img: 'tokyo', caption: 'Retail usually comes after online sales and reviews have proven demand in Japan.' },
      },
      {
        h2: 'Example: Cyspera by scientis',
        body: [
          'We led the Japan launch of Cyspera, a skincare brand from the Swiss company scientis, and sold more than 10,000 units within three months of launch. Faise handled localization and positioning, the Japanese online store, ad creatives and paid campaigns, influencer marketing and fulfillment.',
        ],
        caseStudy: true,
      },
    ],
    faq: [
      { q: 'Can we sell cosmetics in Japan without a Japanese company?', a: 'A company licensed in Japan must take responsibility for marketing cosmetics there. Many overseas brands work with a Japanese partner that holds the license rather than setting up their own entity.' },
      { q: 'Do product labels need to be in Japanese?', a: 'Yes. Cosmetics sold in Japan need Japanese labeling, including the full ingredient list.' },
      { q: 'What can we claim in ads for skincare in Japan?', a: 'Cosmetics can only use a limited range of claims, and stronger effect claims may require the product to be approved as a quasi-drug. The same limits apply to product pages and influencer posts.' },
    ],
  },
  {
    slug: 'marketing-in-japan',
    title: 'Marketing in Japan: A Practical Guide for Overseas Brands',
    h1: 'Marketing in Japan: a practical guide for overseas brands',
    description:
      'How marketing in Japan works for overseas consumer brands: what Japanese buyers expect, which channels matter (Instagram, X, YouTube, TikTok, LINE, Amazon Japan, Rakuten), localization, influencer marketing, advertising rules and how to measure results.',
    lead:
      'Japan rewards brands that do their homework. Japanese buyers read product details closely, trust reviews and recommendations from people they follow, and notice when a brand has simply translated its English page. This guide covers how marketing in Japan differs from other markets, and what overseas brands should get right first.',
    summary: [
      'Japanese buyers research carefully: detailed Japanese product pages, clear specifications and genuine reviews often matter as much as the ad that brought them there.',
      'Discovery is creator-led: Instagram, X, YouTube and TikTok are central to how people find new products, and LINE is part of everyday communication.',
      'Marketplaces are where many purchases happen: Amazon Japan and Rakuten Ichiba sit alongside brands’ own online stores.',
      'Localize the message, not just the language — and follow Japan’s rules on ad disclosure and product claims.',
    ],
    published: '2026-11-23',
    updated: '2026-11-23',
    cover: 'tokyo',
    sections: [
      {
        h2: '1. What makes marketing in Japan different',
        body: [
          'Many of the tools are familiar — social media, search, marketplaces, influencers — but the way Japanese consumers use them is different. Three patterns come up again and again for consumer brands.',
        ],
        list: [
          'Detail builds trust: buyers expect complete information in natural Japanese, including specifications, how to use the product and what is in the box.',
          'Reviews and word of mouth carry weight: early reviews on marketplaces and honest creator content often decide whether a new brand gets a chance.',
          'Quality signals matter: packaging, customer support in Japanese and reliable delivery are part of the brand, not afterthoughts.',
        ],
      },
      {
        h2: '2. The channels that matter',
        body: [
          'Most consumer brands in Japan combine discovery channels, where people first see the product, with sales channels, where they buy it. The mix depends on the category and the price point.',
        ],
        table: {
          caption: 'Common marketing and sales channels for consumer brands in Japan',
          head: ['Channel', 'Typical role', 'Notes'],
          rows: [
            ['Instagram', 'Visual discovery and saved posts', 'Strong for beauty, skincare and lifestyle goods'],
            ['X', 'Real-time conversation and word of mouth', 'Widely used in Japan; good for launches and fan communities'],
            ['YouTube', 'Longer reviews and how-to videos', 'Useful for gadgets and products that need explaining'],
            ['TikTok', 'Short videos that spread quickly', 'Works well when the product has a visible effect'],
            ['LINE', 'Messaging and brand accounts', 'Part of everyday communication; used for customer relationships'],
            ['Amazon Japan, Rakuten Ichiba', 'Marketplaces where many purchases happen', 'Product pages, reviews and marketplace ads drive sales'],
            ['Your own online store', 'Brand experience and direct customer data', 'Often launched alongside marketplaces'],
          ],
        },
      },
      {
        h2: '3. Localize the story, not just the words',
        body: [
          'A direct translation of an English product page rarely works. Japanese copy needs a different rhythm, a different level of detail and claims that fit local expectations and rules. The most effective approach is to decide what Japanese buyers need to hear first — the problem the product solves, how it fits into daily life, why it can be trusted — and rebuild the page around that.',
        ],
        figure: { img: 'lifestyle', caption: 'Showing how a product fits into everyday life in Japan often works better than listing features.' },
      },
      {
        h2: '4. Influencer marketing and advertising',
        body: [
          'Creator content is one of the fastest ways for a new brand to be discovered in Japan, and the best-performing posts can be reused as ads and on product pages. Paid or gifted posts must be clearly disclosed: since October 2023, stealth marketing has been regulated under Japan’s Act against Unjustifiable Premiums and Misleading Representations.',
          'Some categories also have strict limits on claims. Cosmetics, for example, are regulated under the Pharmaceutical and Medical Device Act, and the same limits apply to ads, product pages and influencer posts.',
          REG_NOTE,
        ],
      },
      {
        h2: '5. Measure what matters',
        body: [
          'Track the whole path from discovery to purchase rather than likes alone. Useful measures include saves and comments on creator posts, click-through to product pages, marketplace conversion, review volume and rating, and repeat purchases. Reviewing these together shows which creators, messages and channels actually sell.',
        ],
      },
      {
        h2: '6. How LAUNCH NINJA by Faise runs marketing in Japan',
        body: [
          'LAUNCH NINJA by Faise is a Tokyo-based marketing agency for overseas brands. We localize your brand story and product pages, cast and manage Japanese influencers, produce ad creatives and run paid campaigns, and manage Amazon Japan, Rakuten and Japanese online stores. For Cyspera, a skincare brand from the Swiss company scientis, we sold more than 10,000 units within three months of launch.',
        ],
        caseStudy: true,
      },
    ],
    faq: [
      { q: 'What is the best way to market a foreign product in Japan?', a: 'Start by localizing the story and product pages for Japanese buyers, then combine creator content on platforms such as Instagram, X, YouTube and TikTok with paid ads, and sell through Amazon Japan, Rakuten Ichiba or your own store. Early reviews matter a lot.' },
      { q: 'Which social media platforms are most important in Japan?', a: 'Instagram, X, YouTube and TikTok are central to product discovery, and LINE is part of everyday communication. The right mix depends on the product category and the audience.' },
      { q: 'Do we need a Japanese team to market in Japan?', a: 'Not necessarily. Many overseas brands work with a marketing agency based in Japan that handles Japanese copy, creators, ads and marketplaces while the brand works with the agency in English.' },
    ],
  },
  {
    slug: 'choose-marketing-agency-japan',
    title: 'How to Choose a Marketing Agency in Japan: A Guide for Overseas Brands',
    h1: 'How to choose a marketing agency in Japan: a guide for overseas brands',
    description:
      'What to look for when choosing a marketing agency in Japan as an overseas brand: types of agencies, the services you need, questions to ask, warning signs, and how pricing and contracts usually work.',
    lead:
      'Choosing a marketing agency in Japan is one of the most important decisions an overseas brand makes when entering the market. The right partner knows Japanese buyers, creators and marketplaces and can work with you in English; the wrong one can burn budget on tactics that do not fit Japan. This guide explains the options and the questions to ask.',
    summary: [
      'Decide what you need first: full market entry, or marketing for a product that already sells in Japan.',
      'Agencies in Japan range from large advertising groups to digital, influencer and market entry specialists — each fits a different stage.',
      'Ask for real case studies, who will actually work on your account, and how results will be measured.',
      'Make sure the agency can communicate in English and that every cost line is written into the proposal before you sign.',
    ],
    published: '2026-11-23',
    updated: '2026-11-23',
    cover: 'shoot',
    sections: [
      {
        h2: '1. Start with what you need',
        body: [
          'Before comparing agencies, be clear about the job. A brand that has never sold in Japan needs help with positioning, localization, sales channels and often import and certification. A brand that already sells in Japan usually needs better marketing: stronger Japanese content, influencer campaigns, ads and marketplace optimization.',
        ],
      },
      {
        h2: '2. Types of marketing agencies in Japan',
        body: ['Different types of agencies fit different stages and budgets.'],
        table: {
          caption: 'Common types of marketing partners in Japan',
          head: ['Type', 'Strengths', 'Best for'],
          rows: [
            ['Large advertising agencies', 'Mass media, large campaigns, broad networks', 'Big brands with large budgets'],
            ['Digital and performance agencies', 'Paid search and social ads, analytics', 'Brands that already have product pages and distribution'],
            ['Influencer marketing agencies', 'Creator casting and campaign management', 'Brands that need awareness and content'],
            ['Market entry agencies', 'Localization, channels and marketing combined', 'Overseas brands launching or relaunching in Japan'],
            ['Distributors', 'Import, wholesale and retail relationships', 'Products ready for retail distribution'],
          ],
        },
      },
      {
        h2: '3. Questions to ask an agency',
        ordered: true,
        list: [
          'Which overseas brands have you launched or grown in Japan, and what were the results?',
          'Who will work on our account day to day, and will they communicate with us in English?',
          'How will you localize our brand story — not just translate it?',
          'How do you choose influencers, and how do you handle ad disclosure rules?',
          'Which channels would you start with for our product, and why?',
          'How will results be reported, and how often?',
          'What exactly is included in the fee, and what costs extra?',
        ],
        body: ['A good agency will answer these clearly and specifically for your product.'],
      },
      {
        h2: '4. Warning signs',
        body: ['Be careful if an agency:'],
        list: [
          'Proposes only translation of your existing materials.',
          'Chooses influencers by follower count alone.',
          'Cannot explain how it handles stealth marketing rules or product claim limits.',
          'Guarantees sales results before reviewing your product.',
          'Leaves key costs vague until after you sign.',
        ],
      },
      {
        h2: '5. Pricing and contracts',
        body: [
          'Agencies in Japan charge in different ways: monthly retainers, project fees, a share of ad spend, performance-based fees, or a mix. For market entry, some partners also take an exclusive license or distribution rights and earn from product sales. Whatever the model, ask for a written proposal that lists every cost line, the term, and how either side can review or end the agreement.',
        ],
      },
      {
        h2: '6. Where LAUNCH NINJA by Faise fits',
        body: [
          'LAUNCH NINJA by Faise is a Tokyo-based marketing agency for overseas consumer brands. You can keep your current setup and have us run your marketing in Japan, or license your brand to us for Japan and let us run the whole launch. We work in English, and the first step — a one-page Japan Scan — is free. For Cyspera by scientis, we sold more than 10,000 units within three months of launch.',
        ],
        caseStudy: true,
      },
    ],
    faq: [
      { q: 'How do I find a good marketing agency in Japan?', a: 'Start by defining whether you need full market entry or marketing for an existing setup, then ask agencies for relevant case studies, who will work on your account, how they localize content and how they report results.' },
      { q: 'Do marketing agencies in Japan work in English?', a: 'Some do. If your team does not speak Japanese, choose an agency that can communicate in English while running the work in Japanese.' },
      { q: 'How much does a marketing agency in Japan cost?', a: 'It varies widely by agency type, channels and scope. Ask for a written proposal that lists every cost line before you sign.' },
    ],
  },
  {
    slug: 'sell-on-amazon-japan',
    title: 'How to Sell on Amazon Japan as an Overseas Brand',
    h1: 'How to sell on Amazon Japan as an overseas brand',
    description:
      'A practical guide for overseas brands selling on Amazon Japan (Amazon.co.jp): account and importer setup, Japanese product listings, reviews, Amazon ads, fulfillment, compliance such as PSE, and how Amazon fits with Rakuten and your own store.',
    lead:
      'Amazon Japan is one of the first places many overseas brands look when they want to sell in Japan. Opening an account is the easy part. What decides whether a product sells is everything around it: who imports the stock, how the Japanese listing reads, how the first reviews arrive and how traffic is driven to the page. This guide covers those points in the order they usually come up.',
    summary: [
      'Plan the import side first: stock sent into Japan needs an importer of record, and some products need Japanese certification before they can be sold.',
      'Write the listing for Japanese buyers — natural Japanese, complete specifications and clear images — rather than translating an English page.',
      'Early, genuine reviews and Amazon ads usually decide whether a new listing gets traction.',
      'Amazon works best as part of a mix with Rakuten Ichiba, your own online store and creator content that sends people to the listing.',
    ],
    published: '2026-12-05',
    updated: '2026-12-05',
    cover: { type: 'typographic' },
    sections: [
      {
        h2: '1. Set up the account and the import side',
        body: [
          'Overseas companies can sell on Amazon.co.jp, but the practical questions are about getting products into Japan. If you use Amazon’s fulfillment in Japan, someone has to act as the importer of record and handle customs, duties and consumption tax on import. Many overseas brands work with a Japanese partner for this rather than setting up their own entity.',
          'Check early whether your product needs Japanese certification. Electrical products may need PSE marking, devices with Bluetooth or Wi-Fi need Giteki certification, and cosmetics have their own rules. Amazon may ask for proof of compliance for some categories.',
          REG_NOTE,
        ],
      },
      {
        h2: '2. Build a listing for Japanese buyers',
        body: ['Japanese shoppers read product pages closely. A strong listing usually includes:'],
        list: [
          'A product title and bullet points written in natural Japanese, with the words buyers actually search for.',
          'Complete specifications: size, weight, materials, compatibility and what is in the box.',
          'Images that show the product in use and answer common questions, not only studio shots.',
          'Prices shown including consumption tax, as required for consumer prices in Japan.',
          'Clear information on warranty and how to get support in Japanese.',
        ],
        figure: { img: 'lifestyle', caption: 'Images that show the product in everyday use help Japanese buyers decide.' },
      },
      {
        h2: '3. Earn the first reviews',
        body: [
          'New listings without reviews are hard to sell in Japan. The first reviews should come from real buyers: creator content and ads that bring the right people to the page, a product that matches its description, and fast, polite support in Japanese. Never offer rewards in exchange for reviews — it breaks Amazon’s rules and damages trust.',
        ],
      },
      {
        h2: '4. Drive traffic: Amazon ads and creator content',
        body: [
          'Amazon’s sponsored ads help new listings appear for relevant searches. Outside Amazon, content from Japanese creators on Instagram, YouTube, TikTok and X can send interested buyers straight to the listing, and the best posts can be reused as ads. Sponsored creator posts must be clearly disclosed under Japan’s stealth marketing rules.',
        ],
      },
      {
        h2: '5. Amazon, Rakuten and your own store',
        body: [
          'Amazon Japan is rarely the only channel. Rakuten Ichiba is another major marketplace with its own customers and promotions, and your own Japanese online store gives you direct customer relationships and room to tell the brand story. Keep pricing consistent across channels so none of them undercuts the others.',
        ],
      },
      {
        h2: '6. How LAUNCH NINJA by Faise helps',
        body: [
          'LAUNCH NINJA by Faise is a Tokyo-based marketing agency for overseas brands. We write Japanese listings, run Amazon and Rakuten, produce ad creatives, run paid campaigns and cast Japanese creators, with import and certification handled together with partners. For Cyspera by scientis, we sold more than 10,000 units within three months of launch.',
        ],
        caseStudy: true,
      },
    ],
    faq: [
      { q: 'Can a foreign company sell on Amazon Japan?', a: 'Yes. Overseas companies can sell on Amazon.co.jp. The main work is arranging import into Japan, any required certification, a Japanese listing and Japanese customer support.' },
      { q: 'Do we need an importer of record to use Amazon’s fulfillment in Japan?', a: 'Yes. Goods shipped into Japan need an importer of record to clear customs and pay duties and taxes. Many overseas brands use a Japanese partner for this.' },
      { q: 'Should we sell on Amazon Japan or Rakuten first?', a: 'It depends on the product and the target buyer. Many brands start with one marketplace and their own store, then add the other once listings and reviews are established.' },
    ],
  },
  {
    slug: 'localize-brand-japan',
    title: 'How to Localize Your Brand for Japan: A Checklist for Overseas Brands',
    h1: 'How to localize your brand for Japan: a checklist for overseas brands',
    description:
      'A practical localization checklist for overseas brands entering Japan: Japanese copy and tone, product page details, pricing with consumption tax, sizes and units, payment and delivery expectations, customer support and visuals.',
    lead:
      'Localization is where many overseas brands lose Japanese buyers without noticing. A page can be correctly translated and still feel foreign, incomplete or slightly off. This checklist covers what to adapt — beyond the words — so your brand feels made for Japan.',
    summary: [
      'Rewrite, don’t just translate: Japanese copy needs its own tone, rhythm and order of information.',
      'Give more detail than you would in English — specifications, usage and what is in the box.',
      'Show prices including consumption tax, use metric units and Japanese sizes, and offer familiar payment and delivery options.',
      'Make support easy in Japanese, and check every claim against Japanese advertising rules.',
    ],
    published: '2026-12-05',
    updated: '2026-12-05',
    cover: { type: 'typographic' },
    sections: [
      {
        h2: '1. Copy and tone',
        body: [
          'Japanese brand copy is usually more polite, more specific and less boastful than English marketing copy. Superlatives and hard-sell phrases can sound untrustworthy. Lead with the problem the product solves and how it fits into daily life, then back it up with details.',
        ],
        list: [
          'Use natural, polite Japanese written by a native speaker, not machine translation.',
          'Avoid claims you cannot support; Japan regulates misleading representations.',
          'Keep the brand’s personality, but express it in a way that feels natural in Japanese.',
        ],
      },
      {
        h2: '2. Product page details',
        body: ['Japanese buyers often read product pages from top to bottom. Include:'],
        list: [
          'Full specifications, materials and dimensions in metric units.',
          'How to use the product, with images or short videos.',
          'What is in the box, care instructions and warranty terms.',
          'An FAQ section that answers the questions Japanese buyers actually ask.',
        ],
        figure: { img: 'beauty', caption: 'For beauty products, texture, how to apply and the full ingredient list matter as much as the headline benefit.' },
      },
      {
        h2: '3. Prices, sizes and payment',
        list: [
          'Show consumer prices including consumption tax.',
          'Convert sizes to Japanese standards where they differ, and give measurements.',
          'Offer payment methods Japanese shoppers expect, such as credit cards and popular local options.',
          'State delivery times and costs clearly; fast, reliable delivery is the norm in Japan.',
        ],
        body: [],
      },
      {
        h2: '4. Customer support and trust',
        body: [
          'Make it easy to contact you in Japanese and respond quickly and politely. Show your company information, returns policy and warranty clearly. Packaging and inserts in Japanese also signal that the brand takes Japanese customers seriously.',
        ],
      },
      {
        h2: '5. Visuals and examples',
        body: [
          'Use images and videos that Japanese buyers can relate to — Japanese homes, routines and settings — and content from Japanese creators. Visuals made for another market can make a product feel imported rather than made for Japan.',
        ],
      },
      {
        h2: '6. How LAUNCH NINJA by Faise localizes brands',
        body: [
          'Our Tokyo team rewrites brand stories and product pages for Japanese buyers, produces Japanese ad creatives and works with Japanese creators. For Cyspera by scientis, localization and positioning were the first step in a launch that sold more than 10,000 units within three months.',
        ],
        caseStudy: true,
      },
    ],
    faq: [
      { q: 'Is translation enough to sell in Japan?', a: 'Usually not. Japanese buyers expect natural Japanese, more product detail and a different tone. Copy should be rewritten for Japanese buyers by native speakers.' },
      { q: 'Do prices in Japan have to include tax?', a: 'Consumer prices in Japan are generally shown including consumption tax.' },
      { q: 'What should a Japanese product page include?', a: 'Natural Japanese copy, full specifications in metric units, how to use the product, what is in the box, warranty and support information, and an FAQ.' },
    ],
  },
  {
    slug: 'pse-giteki-japan',
    title: 'PSE and Giteki: Certification Basics for Gadget Brands Selling in Japan',
    h1: 'PSE and Giteki: certification basics for gadget brands selling in Japan',
    description:
      'An overview of Japan’s PSE mark for electrical products and Giteki certification for radio equipment such as Bluetooth and Wi-Fi devices: what they cover, who is responsible, and how to plan them into a Japan launch.',
    lead:
      'For gadget and hardware brands, certification is often the step that decides when a Japan launch can happen. Two schemes come up most often: the PSE mark for electrical products and Giteki certification for devices that use radio. This guide explains the basics so you can plan for them early.',
    summary: [
      'PSE applies to many electrical products sold in Japan, under the Electrical Appliances and Materials Safety Act; some products need third-party conformity assessment.',
      'Giteki certification applies to radio equipment, including Bluetooth and Wi-Fi devices, under Japan’s Radio Act.',
      'The company that manufactures or imports the product in Japan carries the responsibility, so decide early who that will be.',
      'Plan certification into the launch timeline, and confirm the exact requirements for your product with a specialist.',
    ],
    published: '2026-12-05',
    updated: '2026-12-05',
    cover: { type: 'typographic' },
    sections: [
      {
        h2: '1. PSE: electrical products',
        body: [
          'Japan’s Electrical Appliances and Materials Safety Act covers a wide range of electrical products. Covered products must meet technical standards and carry the PSE mark before they are sold. The law divides products into two groups: specified electrical appliances, marked with a diamond-shaped PSE mark, which need a conformity assessment by a registered third-party body; and other covered products, marked with a round PSE mark, where the business confirms conformity itself.',
          'Responsibility sits with the business that manufactures or imports the product in Japan, which must notify the authorities and keep records. Products such as AC adapters and some lithium-ion batteries are commonly affected.',
        ],
      },
      {
        h2: '2. Giteki: radio equipment',
        body: [
          'Devices that send radio signals — including Bluetooth and Wi-Fi products — are regulated under Japan’s Radio Act. They generally need technical conformity certification, often called Giteki, from a registered certification body, and must carry the Giteki mark. Using uncertified radio equipment in Japan can break the law, so retailers and marketplaces often ask for proof of certification.',
        ],
        figure: { img: 'gadgets', caption: 'Wireless earbuds, smart home devices and wearables usually need Giteki certification before they can be sold in Japan.' },
      },
      {
        h2: '3. Plan certification into your launch',
        ordered: true,
        list: [
          'List every product and accessory you plan to sell, including chargers and batteries.',
          'Check which schemes apply to each item, and which test reports you already have from other markets.',
          'Decide who will act as the importer and the responsible business in Japan.',
          'Build testing and certification time into the launch plan before booking marketing.',
          'Prepare Japanese labels and manuals alongside certification.',
        ],
        body: ['Existing test reports from other markets can help, but they do not replace Japanese certification on their own.'],
      },
      {
        h2: '4. Important note',
        body: [REG_NOTE],
      },
      {
        h2: '5. How LAUNCH NINJA by Faise helps gadget brands',
        body: [
          'LAUNCH NINJA by Faise is a Tokyo-based marketing agency for overseas brands. For gadget and hardware brands, we coordinate PSE, Giteki and import with specialist partners, prepare Japanese labels and manuals, and run the marketing — Japanese product pages, creators, ads, Amazon Japan and Rakuten.',
        ],
      },
    ],
    faq: [
      { q: 'Do Bluetooth products need certification in Japan?', a: 'Generally yes. Bluetooth and Wi-Fi devices are radio equipment under Japan’s Radio Act and usually need Giteki certification and the Giteki mark before they can be sold and used in Japan.' },
      { q: 'What is the difference between the diamond and round PSE marks?', a: 'The diamond mark is for specified electrical appliances, which need third-party conformity assessment. The round mark is for other covered products, where the responsible business confirms conformity itself.' },
      { q: 'Can we use our FCC or CE test reports in Japan?', a: 'They can help with preparation, but Japanese certification is still required where it applies. Confirm the requirements for your product with a specialist or certification body.' },
    ],
  },
]

export const japanGuideBySlug = (slug: string) => japanGuides.find((g) => g.slug === slug)

function sectionPlain(s: GuideSection): string[] {
  return [
    s.h2,
    ...s.body,
    ...(s.list ?? []),
    s.table ? [s.table.caption, ...s.table.head, ...s.table.rows.flat()].join('\n') : '',
    s.figure?.caption ?? '',
    s.quote ?? '',
    s.callout?.title ?? '',
    s.callout?.text ?? '',
    ...(s.callout?.items ?? []),
    ...(s.steps ?? []).flatMap((st) => [st.title, st.text ?? '']),
    s.checklist?.title ?? '',
    ...(s.checklist?.items ?? []),
    s.image?.alt ?? '',
    s.image?.caption ?? '',
  ]
}

export function japanGuidePlain(g: Guide): string {
  return [g.title, g.h1, g.description, g.lead, ...g.summary, ...g.sections.flatMap(sectionPlain), ...g.faq.flatMap((f) => [f.q, f.a])].join('\n')
}
