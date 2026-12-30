// /en/faise-japan/guide 配下の英語ガイド記事（海外ブランド向けの日本進出ノウハウ）。ページ表示と構造化データで共通利用する。
// ※Faise について書くのは Faise Japan の LP（faise-tokyo.ts）に載っている事実だけ：東京のマーケティング会社
//   （商品・在庫・販売チャネルはブランドが持ち、Faise Japan がマーケティングを担う。独占ライセンス・卸は提供しない）、
//   スイスのスキンケアブランドを発売半年で1万個超（2026-12-24 代表の指示で期間を修正、Cyspera の名前は掲載可）、料金の金額はどこにも書かない（提案書で個別に提示）。
// ※市場規模などの数字は出典なしでは書かない。法規制は一般的な解説にとどめ、最終確認は専門家・公式資料を促す。

import { hero, images } from './japan-launch'
import type { GuidePhotoKey } from './guide-photos'
import type { GuideCallout, GuideChecklist, GuideFact, GuideFlowItem, GuideImageBlock, GuideLesson, GuideStep, GuideSummaryBox, GuideSummaryVariant, GuideTable } from './guide-blocks'

// 記事で使う写真（Japan Launch LP と同じイメージ素材。public/images/japan-launch）
export type GuideImageKey = 'hero' | 'gadgets' | 'lifestyle' | 'beauty' | 'tokyo' | 'shoot'
export function guideImage(key: GuideImageKey) {
  const img = key === 'hero' ? hero.image : images[key]
  return { src: img.src, w: img.w, h: img.h, alt: img.alt.en }
}

// 写真の使い回しを避ける記事は、タイトルを載せたタイポグラフィ表紙にする（public/images/guide/en/<slug>.png が OGP）
export type GuideCover = GuideImageKey | { type: 'typographic' }

// 一覧カードと記事ヒーロー用の写真（public/images/guide/en/thumbs/<slug>.jpg）。OG 画像は cover のまま。
export type GuideThumbnail = {
  src: string
  alt: string
  // 他者が撮った写真では必ず入れる短いクレジット。例: "Photo: Behn / Wikimedia Commons, CC BY-SA 3.0 de"
  // 自社で用意した写真（scripts/generate-guide-photos.mjs など）は、credit・sourceLabel・sourceUrl を書かない
  credit?: string
  // credit の中で原典ページへリンクする語（"Wikimedia Commons" や "Pexels"）
  sourceLabel?: string
  sourceUrl?: string
  // 帰属が必要なライセンスだけ。credit 内の語を licenseUrl へリンクする
  licenseLabel?: string
  licenseUrl?: string
}

export function isTypographicCover(cover: GuideCover): cover is { type: 'typographic' } {
  return typeof cover !== 'string'
}

export function guideCoverAsset(g: { cover: GuideCover; h1: string; slug: string }) {
  if (typeof g.cover === 'string') {
    const img = guideImage(g.cover)
    return { src: img.src, w: img.w, h: img.h, alt: img.alt }
  }
  return { src: `/images/guide/en/${g.slug}.png`, w: 1200, h: 630, alt: g.h1.replace(/¦/g, '') }
}

export type GuideBlockKey = 'facts' | 'flow' | 'steps' | 'list' | 'lessons' | 'checklist' | 'table' | 'takeaways'

export type GuideSection = {
  h2: string
  // 見出しの下に出す要点。45語以内。書くと body は「Read the details」の中に入る。
  // 書かないときは body の1段落目だけが見え、残りが「Read the details」に入る（短い残りはそのまま出す）
  gist?: string
  // 本文の写真。guide-photos.ts の名前を書く。要点のすぐ下に出る。2枚なら横に並ぶ
  photos?: { key: GuidePhotoKey; caption?: string }[]
  // 「Read the details」に入れる図や表。普段は書かない（図や表は2つまで自動で見え、残りは閉じる）
  fold?: GuideBlockKey[]
  body: string[]
  list?: string[]
  ordered?: boolean
  table?: GuideTable
  // セクション末尾の写真（キャプション付き）
  figure?: { img: GuideImageKey; caption: string }
  // スキンケアの事例ブロックを表示する
  caseStudy?: boolean
  // 以下は任意。既存記事は未指定のままでよい。
  callout?: GuideCallout
  steps?: GuideStep[]
  checklist?: GuideChecklist
  quote?: string
  image?: GuideImageBlock
  // image より前に、この順で出す。1節に写真が2枚以上あるときに使う。
  images?: GuideImageBlock[]
  // 以下も任意。本文の直後に facts、steps の直後に flow、表の直前に lessons、表の直後に takeaways。
  facts?: { caption?: string; items: GuideFact[] }
  flow?: { caption?: string; items: GuideFlowItem[] }
  lessons?: { caption?: string; items: GuideLesson[] }
  takeaways?: GuideSummaryBox
}

// 一覧での分類（読む人の目的）。説明は guide-goals.ts
export type GuideGoal = 'entry' | 'sell' | 'promote' | 'customers' | 'industry' | 'partner' | 'cases'

export type Guide = {
  slug: string
  // 新しい記事には必ず1つ書く。未指定なら slug から推測する
  goal?: GuideGoal
  title: string
  h1: string
  description: string
  // 書き出し。2文、45語以内
  lead: string
  // 書き出しの下に小さく出す断り書き（他社の事例で、当社と関係がないことなど）
  note?: string
  // 記事が扱うサービスのロゴ。写真の上に白い札で出す。色や形は変えない。使用条件を確認してから入れる
  logo?: { src: string; alt: string; w: number; h: number; note: string }
  summary: string[]
  /** 結論ボックスの見た目。未指定は従来の箇条書き。本文の **太字** は段落・リスト・囲み・引用で解釈する。 */
  summaryVariant?: GuideSummaryVariant
  /** 記事末のまとめ。未指定なら出さない。variant 未指定のときは summaryVariant、それも無ければ list。 */
  closing?: GuideSummaryBox
  // 記事の途中と最後の案内文。その記事の読者に合わせて書く（未指定なら共通の文）
  cta?: { title: string; body: string }
  published: string
  updated: string
  // 記事冒頭のメイン写真、またはタイポグラフィ表紙（OG 画像・構造化データの image にも使う）
  cover: GuideCover
  // 一覧・More guides・記事ヒーローの写真。無い記事は cover の見た目に戻る。OG は変えない
  thumbnail?: GuideThumbnail
  sections: GuideSection[]
  faq: { q: string; a: string }[]
}

export const GUIDE_BASE = '/en/faise-japan/guide'
export const GUIDE_AUTHOR = { name: 'Haruto Fukunaga', jobTitle: 'CEO, Faise Inc.' }

const REG_NOTE =
  'This guide is general information, not legal advice. Rules change and depend on the exact product, so confirm the requirements for your product with a specialist or the relevant Japanese authority before you launch.'

export const japanGuides: Guide[] = [
  {
    slug: 'cocalero-japan-success-case',
    goal: 'cases',
    title: 'How Cocalero Won in Japan: Lessons for Overseas Brands',
    h1: 'How Cocalero won in Japan: lessons for overseas brands',
    description:
      'A case study of how Cocalero, an Ireland-based herbal liqueur brand by Intrepid Spirits, grew in Japan from Kansai bars in 2014 to nationwide retail and 20ml trial bottles, based on public sources. Five lessons for overseas brands on starting outside Tokyo, visual product rituals, channel sequencing, holding list price, and scaling distribution.',
    lead: 'Cocalero is a bright green herbal liqueur that you now see in bars, festivals and shops across Japan. It got there without a big Tokyo campaign and without a discount price. Here is how, from public sources.',
    note: 'Faise and Faise Japan have no relationship with Cocalero, Intrepid Spirits, Intrepid Spirits Japan, ID Shoji or Kokubu Group Corp., and were not involved in the brand’s growth in Japan.',
    summary: [
      'It started in **about 50 bars in Osaka** in 2014 and skipped Tokyo in the first year.',
      'A two-layer drink people wanted to photograph brought **over 68,000 Instagram posts** by August 2018.',
      'It moved into supermarkets at **full price**, then added a small trial bottle.',
    ],
    summaryVariant: 'cards',
    closing: {
      title: 'Key takeaways',
      items: [
        'Geography — Start in a focused local scene (such as Kansai) where you can win densely before spending on Tokyo',
        'Visual ritual — Design a serve, format or unboxing moment that people naturally photograph and share',
        'Channel order — Build pull in specialty venues first, then take that proven velocity to national wholesalers and retail',
        'Pricing — Hold your full retail price if repeat demand and shelf turnover support it; avoid early discounting',
        'Trial format — Once the flagship product has awareness, add a small, lower-priced SKU to bring in first-time buyers',
      ],
    },
    published: '2026-12-18',
    updated: '2026-12-28',
    cover: { type: 'typographic' },
    thumbnail: {
      src: '/images/guide/en/thumbs/cocalero-japan-success-case.jpg',
      alt: 'Bright green liqueur being poured from a dark bottle into a clear stemmed glass in a sunlit lounge',
      credit: 'Photo: Marcelo Verfe / Pexels',
      sourceLabel: 'Pexels',
      sourceUrl: 'https://www.pexels.com/photo/refreshing-green-cocktail-being-poured-29558708/',
    },
    sections: [
      {
        h2: '1. Cocalero in Japan at a glance',
        body: [
          '**Short answer: Cocalero grew in Japan by avoiding Tokyo in its first year, seeding small bars in Kansai with hands-on staff training, letting a photogenic serve drive organic Instagram posts, and only expanding to nationwide retail—at full list price—once demand was already pulling.**',
          'Cocalero is a South American-inspired herbal liqueur blending 17 botanicals, including ginseng, juniper, Amazonian guarana, orange peel and ginger (Cocalero Classico is 29% ABV). It was created by Irish entrepreneur John Ralph, who established Intrepid Spirits in Ireland in 2013.',
          'According to a 2021 Diamond Retail Media article, Cocalero began selling in Japan in 2014 through Osaka-based importer ID Shoji. Within a few years it became one of the most recognizable imported liqueurs in Japanese nightlife and later expanded into supermarkets, convenience stores and major national wholesale distribution through Kokubu Group Corp. (This article is a business and marketing case study; Japan’s legal drinking age is 20.)',
        ],
        facts: {
          caption: 'Cocalero in Japan: key milestones (from public sources)',
          items: [
            { value: '2014', label: 'Japan sales begin via importer ID Shoji (after Kansai bar seeding)', source: 'Diamond Retail Media (April 2021, Japanese)', href: 'https://diamond-rm.net/promotion/80607/' },
            { value: '~50 bars', label: 'Initial footprint in Shinsaibashi, Osaka before Tokyo expansion in 2015', source: 'Business Insider Japan (August 2018, Japanese)', href: 'https://www.businessinsider.jp/article/173468/' },
            { value: '68,000+', label: 'Instagram posts under #コカレロ by August 2018', source: 'Business Insider Japan (August 2018, Japanese)', href: 'https://www.businessinsider.jp/article/173468/' },
            { value: '170% growth', label: '2019 Japan sales vs. 2017 (per Intrepid Spirits data)', source: 'Diamond Retail Media (April 2021, Japanese)', href: 'https://diamond-rm.net/promotion/80607/' },
            { value: '9:1 → 7:3', label: 'On-trade to off-trade ratio shift after entering home-use retail from 2020', source: 'Diamond Retail Media (April 2021, Japanese)', href: 'https://diamond-rm.net/promotion/80607/' },
            { value: '20ml (¥250)', label: 'Trial-size mini bottles launched nationwide via Kokubu Group Corp. (Dec 2025, excl. tax)', source: 'PR TIMES / Intrepid Spirits Japan (March 2026, Japanese)', href: 'https://prtimes.jp/main/html/rd/p/000000012.000088080.html' },
          ],
        },
        callout: {
          kind: 'caution',
          title: 'Reading the numbers',
          items: [
            '**Market ranking differs by source and metric:** Diamond Retail Media (April 2021, a tie-up article citing Intrepid Spirits) described Cocalero as **#2 in Japan’s imported liqueur market**. In a May 2024 Eat Creative interview, Intrepid Spirits CEO John Ralph stated Cocalero was Japan’s **#1 liqueur by value**, noting its price point indexes 2–3x higher than Jägermeister. Because these statements use different timeframes and bases, we attribute each directly rather than claiming a single fixed rank.',
            '**Launch year wording:** Diamond Retail Media (2021) states sales began in **2014** through ID Shoji, and Business Insider Japan (2018) traces Kansai seeding before Tokyo expansion in **2015**. An April 2026 PR TIMES release refers to “since its 2021 Japan landing,” which likely reflects the 2021 nationwide retail push or local entity milestone. See the FAQ below for details.',
          ],
        },
      },
      {
        h2: '2. Why Cocalero skipped Tokyo in its first year',
        gist: 'Tokyo is the biggest market in Japan, and the most expensive place to buy attention. Cocalero started in Kansai instead: about 50 bars in Osaka’s Shinsaibashi, where the team trained the staff in person.',
        body: [
          'Most overseas brands entering Japan assume they have to start in Tokyo. Tokyo has the biggest population and the largest media cluster, but it is also the most expensive and crowded market in which to buy attention from scratch.',
          'Intrepid Spirits took the opposite approach. Working with ID Shoji director Kagehisa Doi—who first encountered Cocalero in Hong Kong around 2012—the brand concentrated on Kansai first. According to Business Insider Japan, Doi got roughly 50 bars in Osaka’s Shinsaibashi district to stock Cocalero, where young adult bar-goers picked it up quickly.',
          'Instead of running broad ads, the team walked into small bars in Kyoto, Osaka and Kobe and trained bar staff on what the liqueur was and how to serve it. Because Doi also had DJ connections from his time in Hong Kong, Cocalero seeded local events and nightlife venues organically before Tokyo expansion was decided in 2015.',
        ],
        quote:
          '“We didn’t go near Tokyo at all in the first year – we went to the smaller but prominent cities like Kyoto, Osaka and Kobe – taking the Cocalero brand into small bars and doing a lot of bar training.” — John Ralph, Founder & CEO, Intrepid Spirits (Eat Creative interview, May 2024)',
        image: {
          src: '/images/guide/en/cocalero-japan-success-case/bar-backbar-bottles.jpg',
          alt: 'Rows of spirits and liqueur bottles illuminated on a dark wooden backbar shelf',
          caption: 'Illustrative bar backbar scene (general spirits photo, not Cocalero). Starting densely in neighborhood bars let bartenders recommend the drink directly before national spending.',
          width: 1600,
          height: 1067,
          creditText: 'Photo: Stefan Giesbert / Wikimedia Commons (CC BY-SA 4.0, resized)',
          creditUrl: 'https://commons.wikimedia.org/wiki/File:Backbar_with_various_bottles.jpg',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        },
      },
      {
        h2: '3. Turning a serve into an organic Instagram engine',
        gist: 'A bottle on a shelf doesn’t sell itself. Cocalero gave bars a drink people wanted to photograph: the two-layer “Cocabomb”. By August 2018, Instagram had over 68,000 posts tagged `#コカレロ`.',
        body: [
          'Getting bottles onto a backbar does not guarantee reorder velocity. What made Cocalero spread from Kansai bars into Tokyo clubs and music festivals was a visual serving ritual that customers wanted to photograph.',
          'The brand promoted the **“Cocabomb”**, served in a distinctive hourglass-shaped bomb glass that separated Cocalero’s vivid green liquid from an energy drink or mixer in two clear layers. Business Insider Japan noted in August 2018 that Instagram already had **over 68,000 posts tagged `#コカレロ`**, and a large share of them featured the Cocabomb.',
          'Rather than relying only on paid influencers, Cocalero paired that photogenic serve with cultural seeding: DJs, music producers, band music videos, a dedicated radio show, and sponsorships at large music events such as Ultra Japan. By the time Cocalero launched properly in Tokyo, John Ralph noted there was already pent-up demand waiting.',
        ],
        flow: {
          caption: 'How Cocalero sequenced demand in Japan',
          items: [
            { title: 'Kansai bars', text: '~50 Shinsaibashi bars + staff training' },
            { title: 'Visual ritual', text: 'Two-tone Cocabomb + 68k+ IG posts' },
            { title: 'Music & Tokyo', text: 'DJs, videos, Ultra Japan, Tokyo clubs' },
            { title: 'Mass retail', text: 'GMS, supermarkets & CVS at full price' },
            { title: 'Trial SKUs', text: '20ml mini bottles (¥250) via Kokubu' },
          ],
        },
        callout: {
          kind: 'tip',
          title: 'Why this matters for non-alcohol brands too',
          text: 'You do not have to sell spirits to use a visual ritual. Whether it is a skincare texture, a gadget setup or a food pairing, giving Japanese early adopters one unmistakable, easy-to-photograph moment turns every customer into a content creator. See our [Instagram marketing in Japan guide](/en/faise-japan/guide/japanese-instagram-marketing-overseas-brands) for how Japanese users search hashtags and Reels.',
        },
      },
      {
        h2: '4. Moving from nightlife to nationwide retail—without discounting',
        gist: 'Supermarkets often ask for discounts. Cocalero kept its list price of ¥5,280 for a 700ml bottle in 2021, and supported shops with items such as bomb glasses instead.',
        body: [
          'Many brands that succeed in bars or specialty venues stumble when they try to move into Japanese mass retail. Supermarkets and convenience stores demand steady shelf turnover, and buyers often push for promotional discounts.',
          'According to Diamond Retail Media, Cocalero began a full push into home-use (off-trade) retail in 2020, shifting its sales mix from **90% on-trade / 10% off-trade** to **70% on-trade / 30% off-trade**. From April 2021, Gekiryu Online reported that Cocalero partnered with major wholesalers to expand beyond select liquor stores and e-commerce into GMS, supermarkets and convenience stores.',
          'What stands out is its pricing discipline. At the time of the 2021 retail push, a 700ml bottle carried a retail price of **¥5,280 (tax included)**—roughly four times typical liqueurs (in April 2026 PR TIMES releases, the 700ml reference price is listed at ¥4,980 excluding tax). Japan Country Manager Yukio Hata told Gekiryu Online they would not discount and would maintain list price, explaining that repeat purchase rates and shelf turnover were already high. Instead of cutting price, the brand supported retail with exclusive promotional items such as bomb glasses.',
        ],
        table: {
          caption: 'How Cocalero’s channels, partners and formats evolved in Japan (from public sources)',
          head: ['Stage', 'Primary channels', 'Distribution / partner', 'Commercial focus'],
          rows: [
            ['2014–2015: Kansai seeding', 'Small bars in Osaka (Shinsaibashi), Kyoto, Kobe', 'ID Shoji (importer)', 'Hands-on bar training, DJ networks, building organic word of mouth before Tokyo'],
            ['2015–2019: Culture & Tokyo', 'Tokyo clubs, karaoke bars, music festivals (e.g., Ultra Japan)', 'ID Shoji & local brand team', 'Cocabomb visual ritual, #コカレロ UGC (68k+ posts by 2018), 170% sales growth (2017→2019)'],
            ['2020–2021: Off-trade push', 'Liquor stores, e-commerce → GMS, supermarkets, CVS', 'ID Shoji + major wholesalers', 'Shifted on-trade/off-trade ratio from 9:1 to 7:3 while holding full list price'],
            ['2024–2026: Scale & trial SKUs', 'Nationwide on-trade & off-trade retail', 'Kokubu Group Corp. (Japanese import distributor)', '20ml mini bottles (¥250 excl. tax) for new-user trial, new flavors (Picante), seasonal limited labels'],
          ],
        },
        image: {
          src: '/images/guide/en/cocalero-japan-success-case/retail-spirits-shelf.jpg',
          alt: 'A brightly lit retail store shelf packed with rows of liqueurs and spirits bottles with price tags',
          caption: 'Illustrative retail liqueur shelf (general store photo, not Cocalero). Entering mass retail only after brand recognition is built helps defend full list price on a crowded shelf.',
          width: 1600,
          height: 1200,
          creditText: 'Photo: © JD (de.wikipedia.org) / Wikimedia Commons (CC BY-SA 4.0, resized)',
          creditUrl: 'https://commons.wikimedia.org/wiki/File:Spirituosenauswahl_im_Budnikowsky,_Sylt.JPG',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        },
      },
      {
        h2: '5. Scaling distribution and adding 20ml trial bottles',
        gist: 'Two later moves widened the reach: a national wholesaler from 2024, and 20ml bottles at ¥250 before tax from December 2025, so new buyers could try the drink for little money.',
        photos: [{ key: 'shopShelves' }],
        body: [
          'As a brand matures in Japan, the distributor that got you your first 50 accounts is not always the partner that maximizes national retail reach. In February 2024, **Kokubu Group Corp.**—one of Japan’s largest food and beverage wholesalers—announced it would begin carrying three Cocalero varieties as Intrepid Spirits Japan’s existing stock transitioned over. By April 2026, Intrepid Spirits Japan’s press releases list Kokubu Group Corp. as Cocalero’s Japanese import distributor.',
          'Once a brand is priced at roughly ¥5,000 for a 700ml bottle, the biggest barrier for new retail shoppers is trial cost. In December 2025, Kokubu launched **20ml mini bottles** of three varieties (Classico, Vida and Picante) at a reference price of **¥250 (excluding tax)**.',
          'In a March 2026 press release, Intrepid Spirits Japan reported that the 20ml mini-bottle lineup was performing well as an entry point for acquiring new customers—paired with flavor expansion (such as spicy Cocalero Picante) and seasonal limited-edition labels to keep the shelf fresh without ever discounting the core 700ml bottle. This mirrors a pattern we also saw in our [Kleiner Feigling Japan case study](/en/faise-japan/guide/kleiner-feigling-japan-success-case), where small 20ml bottles lowered the friction of first trial.',
        ],
      },
      {
        h2: '6. Five lessons for overseas brands entering Japan',
        gist: 'Alcohol has its own rules, but these five patterns also apply to beauty, consumer goods, lifestyle and food brands.',
        body: [
          'Cocalero operates in alcoholic beverages, which have their own licensing and distribution rules. Still, five strategic patterns from its Japan run apply directly to beauty, consumer goods, lifestyle and food-and-beverage brands.',
        ],
        lessons: {
          caption: 'Five reusable lessons from Cocalero’s Japan launch',
          items: [
            {
              title: '1. Win one dense scene before paying for Tokyo',
              text: 'Concentrating on ~50 Osaka bars and Kansai cities built real velocity on a small budget, creating proof and pent-up demand before Tokyo.',
            },
            {
              title: '2. Design a shareable consumption ritual',
              text: 'The two-tone Cocabomb glass gave customers a visual reason to post on Instagram—turning product experience into organic reach.',
            },
            {
              title: '3. Earn pull in specialty venues before pitching mass retail',
              text: 'Japanese retail buyers move faster when shoppers already recognize the brand from bars, social media or online marketplaces.',
            },
            {
              title: '4. Defend your list price with demand and value-adds',
              text: 'Instead of cutting prices for supermarkets, Cocalero held its premium margin and used novelty glassware and limited labels to drive displays.',
            },
            {
              title: '5. Solve trial friction with a smaller SKU, not a discount',
              text: 'Adding a ¥250 20ml mini bottle let cautious Japanese shoppers try the brand cheaply while protecting the flagship 700ml bottle’s price.',
            },
          ],
        },
        checklist: {
          title: 'Before you plan a scene-first Japan launch',
          items: [
            'Have you picked one narrow beachhead (a city, venue type, community or single marketplace) where you can achieve visible density first?',
            'Does your product have a clear, repeatable visual moment that Japanese customers will naturally photograph for Instagram or TikTok?',
            'Are you prepared to train or equip early Japanese partners (staff, creators or shops) directly rather than just shipping inventory?',
            'Is your Japanese pricing structured to preserve margin when you eventually move from direct/specialty channels to national wholesalers?',
            'If your flagship item is premium-priced, do you have a sample, mini size or starter set to lower first-trial risk without discounting?',
          ],
        },
      },
      {
        h2: '7. How Faise Japan can help with a similar Japan launch',
        gist: 'We run your marketing in Japan from Tokyo: localization, creators, ads and marketplaces. You keep the product, the stock and the sales channels, and you talk to us in English.',
        photos: [{ key: 'strategyMeeting' }],
        body: [
          'Cocalero built its early momentum through local Kansai partners, hands-on seeding and organic social media before scaling to national wholesalers. Most overseas brands want that same sequence—real Japanese pull before heavy fixed spend—but lack a bilingual team on the ground in Tokyo to execute it.',
          '**Faise Japan** is the overseas-brand division of Faise Inc., led by founder Haruto Fukunaga (former Sony; former Katana marketing lead for Immersive Fort Tokyo). We help foreign beauty, fashion, lifestyle and gadget brands build demand in Japan through:',
        ],
        list: [
          '**Market entry & channel sequencing:** Deciding whether to test first via Makuake, Amazon.co.jp, Rakuten, specialty retail or local seeding—and whether you need a [marketing partner or an exclusive distributor](/en/faise-japan/guide/exclusive-license-vs-marketing-only-japan).',
          '**Japanese Instagram & visual localization:** Building a localized Japanese Instagram presence and visual hooks designed for how Japanese consumers discover and share brands.',
          '**Japanese influencer casting & campaigns:** Recruiting and managing Japanese creators who match your exact scene rather than buying generic reach.',
          '**Full-funnel ads & marketplace growth:** Turning early organic buzz into measurable sales on Amazon Japan, Rakuten Ichiba, Makuake or your Japanese D2C store.',
        ],
        callout: {
          kind: 'point',
          title: 'Talk to us about your launch',
          text: 'Planning your own launch in Japan? [Contact us](/en/faise-japan#book) or see [how Faise Japan works](/en/faise-japan). For the planning work itself, see [Japan market entry strategy](/en/faise-japan/services/japan-market-entry-strategy). A Faise Japan launch example is [Cyspera, a Swiss skincare brand](/en/faise-japan/case-studies/skincare-launch). You can also compare this case with how [Yogibo](/en/faise-japan/guide/yogibo-japan-success-case) and [Anker](/en/faise-japan/guide/anker-japan-success-case) sequenced their Japan launches.',
        },
      },
      {
        h2: '8. Sources',
        body: [
          'This case study is based on the following public sources, checked on December 18, 2026. Figures are quoted as each source states them. Non-English titles are summarized in English.',
        ],
        list: [
          'Eat Creative, “Fearless Brand Building” — interview with Intrepid Spirits Founder & CEO John Ralph (May 22, 2024, English): https://eatcreative.jp/insights/fearless-brand-building',
          'Business Insider Japan, why Cocalero became a new staple party liqueur and how “Instagrammable” shots drove its spread (August 20, 2018, Japanese): https://www.businessinsider.jp/article/173468/',
          'Diamond Retail Media (Diamond Chain Store Online), Intrepid Spirits’ liqueur “Cocalero” focuses on general retail for nationwide expansion (April 15, 2021, Japanese, tie-up article): https://diamond-rm.net/promotion/80607/',
          'Gekiryu Online, Intrepid Spirits & ID Shoji’s “Cocalero” enters home-use retail at full list price (April 1, 2021, Japanese): https://gekiryu-online.jp/2021/04/79261',
          'Kokubu Group Corp., announcement of three imported “Cocalero” liqueurs (February 29, 2024, Japanese; checked via Internet Archive snapshot): https://www.kokubu.co.jp/news/2024/detail/0229150100.html',
          'Kokubu Group Corp., announcement of 20ml mini bottles for three “Cocalero” varieties (December 18, 2025, Japanese; checked via Internet Archive snapshot): https://www.kokubu.co.jp/news/2025/detail/1218140000.html',
          'PR TIMES / Intrepid Spirits Japan, full-scale Japan rollout of new flavor “Cocalero Picante” and 20ml mini-bottle performance (March 12, 2026, Japanese): https://prtimes.jp/main/html/rd/p/000000012.000088080.html',
          'PR TIMES / Intrepid Spirits Japan, spring/summer limited-edition Oruro Carnival labels and Kokubu Group Corp. import distributor listing (April 13, 2026, Japanese): https://prtimes.jp/main/html/rd/p/000000013.000088080.html',
          'Photo credits — Thumbnail: green cocktail being poured into a glass. Photo: Marcelo Verfe / Pexels (Pexels License, cropped and resized): https://www.pexels.com/photo/refreshing-green-cocktail-being-poured-29558708/',
          'Photo credits — Bar backbar shelf. Photo: Stefan Giesbert / Wikimedia Commons, CC BY-SA 4.0 (resized; this adapted image is shared under the same license): https://commons.wikimedia.org/wiki/File:Backbar_with_various_bottles.jpg (license: https://creativecommons.org/licenses/by-sa/4.0/)',
          'Photo credits — Retail spirits shelf. Photo: © JD (de.wikipedia.org) / Wikimedia Commons, CC BY-SA 4.0 (resized; this adapted image is shared under the same license): https://commons.wikimedia.org/wiki/File:Spirituosenauswahl_im_Budnikowsky,_Sylt.JPG (license: https://creativecommons.org/licenses/by-sa/4.0/)',
        ],
        callout: {
          kind: 'point',
          title: 'Disclaimer',
          text: 'This article introduces a case based solely on public information. Faise and Faise Japan are not affiliated with Cocalero, Intrepid Spirits, Intrepid Spirits Japan, ID Shoji or Kokubu Group Corp., and were not involved in Cocalero’s growth in Japan. All product and brand names belong to their respective owners. In Japan, the legal drinking age is 20.',
        },
      },
    ],
    faq: [
      {
        q: 'Why did Cocalero succeed in Japan?',
        a: 'Based on public sources, five factors stand out: starting densely in Kansai bars (including ~50 bars in Osaka’s Shinsaibashi) rather than Tokyo in year one, hands-on bar staff training, a highly photogenic two-tone serve (“Cocabomb”) that drove over 68,000 #コカレロ Instagram posts by August 2018, disciplined full-price expansion into supermarkets and convenience stores from 2020–2021, and later scaling distribution through Kokubu Group Corp. with ¥250 20ml trial bottles.',
      },
      {
        q: 'When did Cocalero launch in Japan—2014 or 2021?',
        a: 'A 2021 Diamond Retail Media article states Cocalero began selling in Japan in 2014 through importer ID Shoji, and Business Insider Japan (2018) traces its Kansai bar seeding prior to Tokyo expansion in 2015. An April 2026 PR TIMES release from Intrepid Spirits Japan mentions “since its 2021 Japan landing,” which likely refers to its 2021 nationwide off-trade retail rollout or local entity milestone.',
      },
      {
        q: 'Who distributes Cocalero in Japan?',
        a: 'In its early years through at least 2021, Japanese trade media reported Osaka-based ID Shoji as Cocalero’s import distributor. In February 2024, major food and beverage wholesaler Kokubu Group Corp. announced it would begin carrying three Cocalero varieties, and April 2026 press releases from Intrepid Spirits Japan list Kokubu Group Corp. as Cocalero’s Japanese import distributor.',
      },
      {
        q: 'What can non-alcohol overseas brands learn from Cocalero’s Japan entry?',
        a: 'Three tactics transfer directly across categories: build density in one focused local scene before paying for broad Tokyo awareness, design a visual usage ritual that encourages organic Japanese social sharing, and lower first-time buyer hesitation with a small trial SKU rather than discounting your core product.',
      },
      {
        q: 'Was Faise Japan or Faise involved in Cocalero’s growth in Japan?',
        a: 'No. Faise and Faise Japan have no relationship with Cocalero, Intrepid Spirits, Intrepid Spirits Japan, ID Shoji or Kokubu Group Corp. This article is an independent case study compiled from public sources to illustrate how overseas brands can sequence a Japan launch.',
      },
    ],
  },
  {
    slug: 'anker-japan-success-case',
    goal: 'cases',
    title: 'How Anker Won in Japan: Lessons for Overseas Brands',
    h1: 'How Anker won in Japan: lessons for overseas brands',
    description:
      'A case study of how Anker, the charging and gadget brand, grew in Japan from its first Amazon.co.jp listing in 2012 and the founding of Anker Japan in January 2013, based on public sources: Nikkei xTrend, Japanese trade media, the company’s website and its Hong Kong listing document. Five lessons for overseas brands on channel focus, Japanese reviews, in-house customer support, testing small and adding stores later.',
    lead: 'Many Japanese shoppers ask for Anker by name, although it is not a luxury brand. It grew in a clear order: Amazon first, then reviews and support, then its own stores. Here is what you can copy.',
    note: 'Based on public sources only. Faise and Faise Japan have no relationship with Anker, Anker Innovations or Anker Japan and were not involved in the brand’s growth in Japan.',
    summary: [
      'Anker started on **Amazon.co.jp in May 2012**. Sales in Japan grew from about **¥0.9 billion in 2013 to over ¥21 billion in 2020**.',
      'Reviews from Japanese shoppers went straight back into the product.',
      'Its own stores came last, once people already knew the name.',
    ],
    summaryVariant: 'cards',
    closing: {
      title: 'Key takeaways',
      items: [
        'Channel focus — Start where you can sell with the fewest people and the least infrastructure',
        'Reviews — Treat strict Japanese reviews as a to-do list, with set fix times',
        'Support — Keep customer support close to the product team',
        'Testing — Launch in small batches and scale what the data supports',
        'Stores — Add physical stores as brand experiences once online trust exists',
      ],
    },
    published: '2026-12-16',
    updated: '2026-12-28',
    cover: { type: 'typographic' },
    thumbnail: {
      src: '/images/guide/en/thumbs/anker-japan-success-case.jpg',
      alt: 'A smartphone resting on a black power bank and charging through a short orange cable on a light wooden table',
      credit: 'Photo: Eleonora Vokueva / Pexels',
      sourceLabel: 'Pexels',
      sourceUrl: 'https://www.pexels.com/photo/smartphone-charging-with-power-bank-on-wooden-surface-37475662/',
    },
    sections: [
      {
        h2: '1. Anker in Japan at a glance',
        body: [
          '**Short answer: Anker grew in Japan by selling almost only on Amazon at first, using Japanese reviews and its own customer support to improve products, and adding retail and its own stores once shoppers already knew the name.**',
          'Anker was founded in China in 2011 by Steven Yang, a former Google engineer, according to ITmedia and GetNavi web. It began selling on Amazon.co.jp in May 2012. Anker Japan Co., Ltd. was set up in January 2013 and, by Amazon Japan’s September 2014 seller newsletter, had five employees.',
          'Today Japan is one of the group’s biggest markets. In its 2026 Hong Kong listing document, Anker Innovations reports that Japan made up 13.0% of group revenue in 2025 and calls Japan one of its most mature markets.',
        ],
        facts: {
          caption: 'Anker in Japan: key facts (from public sources)',
          items: [
            { value: 'May 2012', label: 'Sales begin on Amazon.co.jp', source: 'Netshop Tantosha Forum (February 2015, Japanese)', href: 'https://netshop.impress.co.jp/node/1240' },
            { value: 'January 2013', label: 'Anker Japan Co., Ltd. founded', source: 'Anker Japan company information', href: 'https://corp.ankerjapan.com/company' },
            { value: '¥0.9bn → ¥21bn+', label: 'Japan sales, about ¥0.9 billion in 2013 to over ¥21 billion in 2020', source: 'Nikkei xTrend (January 28, 2022, Japanese)', href: 'https://xtrend.nikkei.com/atcl/contents/18/00573/00007/' },
            { value: '48 stores', label: 'Anker’s own stores in Japan at December 31, 2025 (49 worldwide)', source: 'Anker Innovations, HKEX listing document (July 2026, Chinese)', href: 'https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0702/12224766/sehk26061400117_c.pdf' },
          ],
        },
        callout: {
          kind: 'point',
          title: 'Read the company’s claims as claims',
          text: 'The same listing document says that, citing Frost & Sullivan, Anker ranked first in mobile charging products and second in wireless earphones in Japan by retail sales in 2025. These are the company’s statements, not an independent audit.',
        },
      },
      {
        h2: '2. How Anker grew in Japan: a timeline',
        body: [
          'Anker’s Japan story moves in a clear order: one marketplace first, more product categories next, and physical retail last. The timeline lists only events confirmed in public sources.',
        ],
        steps: [
          { title: 'May 2012: first sales on Amazon.co.jp', text: 'Sold through its own Amazon storefront, AnkerDirect, using Fulfillment by Amazon (FBA).' },
          { title: 'January 2013: Anker Japan is founded', text: 'Founded by Yoshitsune Ido, who had worked in finance and was drawn to the brand’s products, according to GetNavi web.' },
          { title: 'September 2014: five people, a category best seller', text: 'Amazon Japan’s seller newsletter lists five employees and an Anker power bank ranked No. 1 in its Amazon best seller category.' },
          { title: 'May–June 2018: own online store, then own stores', text: 'MarkeZine reports the official online store opened in May 2018 and the first Anker stores, in Minami-Aoyama, Yokohama and elsewhere, from June.' },
          { title: 'April 2021: Anker Store Co., Ltd. founded', text: 'A separate company to plan, open and run stores.' },
          { title: 'End of 2025: 48 own stores in Japan', text: 'Plus retail partners such as Yodobashi Camera, named in the listing document.' },
        ],
        callout: {
          kind: 'tip',
          title: 'What this suggests',
          text: 'Anker spent about six years online before opening its own stores in Japan. Early on, **doing fewer things well** can be a strategy in itself.',
        },
      },
      {
        h2: '3. Lesson 1: start where you can win with the fewest resources',
        gist: 'Anker’s first decision in Japan was to sell on Amazon, not to build its own store. In the early days, more than 90% of its sales in Japan came from Amazon.co.jp.',
        photos: [{ key: 'laptopDesk' }],
        body: [
          '**Anker’s first decision in Japan was to sell on Amazon, not to build its own online store.** Nikkei xTrend calls this an “Amazon first” strategy. A 2025 Nikkei xTrend article adds that, in the early days, more than 90% of Anker Japan’s sales came from Amazon.co.jp.',
          'Ayumu Sawatari, now CEO of Anker Japan, told MarkeZine in 2019 that the aim was to start the business with the fewest possible people and physical resources. In Nikkei xTrend’s 2022 article he gave two reasons. An own online store needs a full supply chain from order to delivery, with high running costs. And for a brand nobody knows, digital ads tend to bring a high cost per acquisition, leaving less money for the product.',
          'In 2015, then-president Yoshitsune Ido said FBA let the company outsource stock management, payment collection, shipping and customer service in one system. He added that gadgets are things people want right away, which fits Amazon’s fast delivery.',
        ],
        quote: '“If FBA had not been available in Japan, we might never have fully entered the market.” — Yoshitsune Ido, president of Anker Japan, 2015 (translated)',
        table: {
          caption: 'What selling through Amazon (FBA) took off a small team’s plate (from public sources)',
          head: ['Task', 'With an own online store', 'With Amazon and FBA'],
          rows: [
            ['Stock, shipping, delivery', 'Build your own warehouse and delivery setup', 'Handled by Amazon, Ido said in 2015'],
            ['Finding customers', 'Pay for ads to bring people to your site', 'Shoppers already search on Amazon; Ido described them as well informed about new products'],
            ['Where the money goes', 'Part of the budget goes to running sales infrastructure', 'More can go to developing and improving products (Nikkei xTrend)'],
          ],
        },
        callout: {
          kind: 'tip',
          title: 'Apply it to your brand',
          text: 'Ask whether your product is something Japanese shoppers **compare and want quickly**. If it is, a marketplace-first start can work. Our guide to [selling on Amazon Japan](/en/faise-japan/guide/sell-on-amazon-japan) covers the setup, and [selling on Rakuten](/en/faise-japan/guide/sell-on-rakuten-japan) covers the other big marketplace.',
        },
      },
      {
        h2: '4. Lesson 2: treat Japanese reviews as a to-do list',
        gist: 'Anker treated strict Japanese reviews as a to-do list. The team watches the share of low ratings on every product page and asks headquarters for fixes when it rises.',
        body: [
          '**Anker turned strict Japanese reviews into a product-improvement system.** Nikkei xTrend reports that the team tracks the share of reviews at three stars or below against four stars and above on each Amazon product page. When negative reviews rise quickly, it checks the details and asks headquarters for fixes.',
          'The target speed is a few weeks for packaging and within a few months for hardware. Sawatari said ratings in Japan can drop for reasons unrelated to quality, such as a crushed box. When headquarters asked why such detail mattered, he argued that a product rated four stars in Japan can earn five stars in the US.',
          'The Soundcore 3 speaker, released in December 2020, is Nikkei xTrend’s example: more output, app-based equalizer settings and a switch to USB-C, all based on Amazon reviews in Japan.',
        ],
        flow: {
          caption: 'How Anker feeds reviews back into products (from Nikkei xTrend)',
          items: [
            { title: 'Watch', text: 'Track the share of low and high ratings' },
            { title: 'Diagnose', text: 'Defect, packaging or usability?' },
            { title: 'Escalate', text: 'Ask headquarters for a fix' },
            { title: 'Fix', text: 'Packaging in weeks, hardware in months' },
            { title: 'Re-check', text: 'Follow the ratings after the change' },
          ],
        },
        callout: {
          kind: 'point',
          title: 'Why this matters for overseas brands',
          text: 'Japanese reviewers often comment on packaging, manuals and small details that other markets ignore. That is free, specific feedback, but only if **someone owns it and has a way to get it to the product team**.',
        },
      },
      {
        h2: '5. Lesson 3: keep customer support close to the product',
        gist: 'Support stayed inside the company, so what customers said could reach product decisions quickly. Staff can send a replacement on their own judgment.',
        body: [
          '**Anker Japan kept customer support in-house so customer voices could reach product decisions quickly.** In 2018 Ido told GetNavi web that support is always handled by the company’s own full-time employees, who listen to customers and feed what they hear into later products.',
          'In a 2019 MarkeZine interview, Sawatari described support as a front-line team, not a back office. Staff can decide on their own to send a replacement to a customer in trouble, and can ask development directly to fix issues raised in negative reviews. Ratings are checked daily and analyzed weekly.',
          'At group level, CEO Steven Yang told ITmedia in 2018 that Anker had more than 100 customer support staff worldwide reading some 350,000 online reviews, with close attention to Japan, then its second-largest market by sales.',
        ],
        image: {
          src: '/images/guide/en/anker-japan-success-case/customer-support-desk.jpg',
          alt: 'A support agent wearing a headset types on a laptop at a white desk under a black desk lamp, with a grey mug beside him',
          caption: 'Customer support as a source of product feedback, not only a cost (stock photo, not Anker’s team).',
          creditText: 'Photo: MART PRODUCTION / Pexels',
          creditUrl: 'https://www.pexels.com/photo/a-call-center-agent-typing-on-a-laptop-7709113/',
          width: 1600,
          height: 1067,
        },
      },
      {
        h2: '6. Lesson 4: test in small batches, then scale',
        gist: 'Anker launched new products in small quantities and scaled only the ones that sold.',
        photos: [{ key: 'powerBank' }],
        body: [
          '**Anker lowered its risk by launching products in small quantities and scaling only what sold.** Ido called it a “hit and away” approach: a new product first goes out in the minimum lot, split across countries, and the sales data decides whether to mass-produce it.',
          'He also said Anker does not own factories and focuses on development and quality control, so it avoids large equipment investments. Selling through platforms such as Amazon, by the shortest route to customers, avoids layered middleman margins and helps keep prices down.',
          'MarkeZine describes the same idea in Sawatari’s words: launch a product built on your own hypothesis once safety is assured, and if customers respond well, add spec and color variations.',
        ],
        table: {
          caption: 'What testing small protects you from (from public sources)',
          head: ['Practice', 'Risk it reduces'],
          rows: [
            ['Minimum lot, split across countries', 'Being stuck with unsold stock'],
            ['Mass production decided by sales data', 'Losses from misjudging demand'],
            ['No own factories', 'Heavy equipment investment'],
            ['Variations added after a good response', 'Spreading the budget over options nobody wants'],
          ],
        },
        callout: {
          kind: 'tip',
          title: 'Apply it to your brand',
          text: 'You do not need to localize your whole range at once. Start Japan with **one or two products**, and use a limited first order, a marketplace listing or a [Japanese crowdfunding launch](/en/faise-japan/guide/makuake-japan-launch) to see what Japanese buyers actually want.',
        },
      },
      {
        h2: '7. Lesson 5: add stores once people already trust you online',
        gist: 'Stores came last, once people already knew the name online. Their main job is awareness: they bring in under 1% of group revenue.',
        body: [
          '**Anker opened its own stores in Japan after it was established online, and it uses them mainly to build awareness.** ITmedia reported in 2018 that, even before major electronics chains stocked Anker power banks, shoppers who had heard about them online sometimes came into stores asking for them by name.',
          'The 2026 listing document is unusually direct about the stores’ role. Revenue from Anker’s own stores was under 1% of the group total, and they are run strategically to raise brand awareness and customer engagement. It explains that Japan’s developed retail infrastructure, and shoppers’ habit of trying electronics in a store before buying, make prime locations in major cities effective for foot traffic and awareness.',
          'A newer format goes further. In May 2025 Anker opened Anker Store & Cafe in Shiodome, Tokyo, with charging cables at every seat. Nikkei xTrend reports it aims to reach people who did not know Anker yet.',
        ],
        flow: {
          caption: 'How Anker’s channels in Japan widened over time (from public sources)',
          items: [
            { title: 'Amazon', text: 'From 2012, the first channel' },
            { title: 'Own online store', text: 'From May 2018' },
            { title: 'Retail partners', text: 'Electronics chains such as Yodobashi Camera' },
            { title: 'Own stores', text: 'From 2018; 48 in Japan by end of 2025' },
          ],
        },
        image: {
          src: '/images/guide/anker-japan-success-case/anker-store.jpg',
          alt: 'The bright entrance of an Anker store in an underground shopping street, with chargers and power banks on white shelves',
          caption: 'Anker Store at Sakae Chika, an underground shopping street in Nagoya. Stores let Japanese shoppers try products before they buy.',
          creditText: 'Photo: KKPCW (Kyu3) / Wikimedia Commons, CC BY-SA 4.0 (resized)',
          creditUrl: 'https://commons.wikimedia.org/wiki/File:Anker_Store_%E3%82%B5%E3%82%AB%E3%82%A8%E3%83%81%E3%82%AB.jpg',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
          width: 1600,
          height: 834,
        },
      },
      {
        h2: '8. Five lessons at a glance',
        body: [
          'Each lesson becomes a question you can ask about your own product before launching in Japan. For a later hardware brand that tested Japan demand on Makuake before wider retail, see [how EcoFlow won in Japan](/en/faise-japan/guide/ecoflow-japan-success-case).',
        ],
        lessons: {
          items: [
            { title: 'Channel focus', text: 'Win one channel before you add the next.' },
            { title: 'Reviews', text: 'Decide who reads Japanese reviews and how fast fixes happen.' },
            { title: 'Support', text: 'Make sure support feedback reaches the people who change the product.' },
            { title: 'Testing', text: 'Start with a small range and a small first order.' },
            { title: 'Stores', text: 'Treat physical retail as a way to build awareness once demand exists.' },
          ],
        },
        table: {
          caption: 'Five lessons from Anker in Japan, and questions for your own brand',
          head: ['Lesson', 'Anker (from public sources)', 'Question for your brand'],
          rows: [
            ['Channel focus', 'Over 90% of early sales on Amazon.co.jp; own online store only from 2018', 'Which single channel will you win first in Japan?'],
            ['Reviews', 'Tracks rating shares; packaging fixed in weeks, hardware in months', 'Who reads Japanese reviews, and who can change the product?'],
            ['Support', 'Full-time in-house staff; can send replacements and escalate fixes', 'Does Japanese customer feedback reach your product team?'],
            ['Testing', 'Minimum lots across countries; scale by data', 'What is your first order size, and what result triggers a reorder?'],
            ['Stores', 'Own stores from 2018; under 1% of group revenue, run for awareness', 'At what point would a pop-up or store pay off for you?'],
          ],
        },
      },
      {
        h2: '9. Applying the Anker playbook on a smaller budget',
        gist: 'You probably can’t run a support team or open dozens of stores in year one. The same principles work at a smaller size: one channel, listen, fix fast, grow what works.',
        body: [
          'Most overseas brands cannot run a Japanese support team or open dozens of stores in year one. The principles still scale down: focus on one channel, listen hard, fix fast, and grow only what works.',
          'For the bigger picture, read our guides on [how to enter the Japanese market](/en/faise-japan/guide/japan-market-entry) and [localizing your brand for Japan](/en/faise-japan/guide/localize-brand-japan). If you sell gadgets, check [PSE and giteki certification](/en/faise-japan/guide/pse-giteki-japan) early.',
        ],
        steps: [
          { title: 'Pick one channel', text: 'Usually Amazon Japan or Rakuten for gadgets that people compare and want quickly.' },
          { title: 'Localize the listing', text: 'Native Japanese copy, clear specs, sturdy packaging and a Japanese manual.' },
          { title: 'Build the feedback loop', text: 'Weekly review checks, a Japanese support inbox, and an owner who reports to the product team.' },
          { title: 'Grow awareness', text: 'Japanese creators and ads once reviews and stock can support demand.' },
          { title: 'Add places to try it', text: 'Retail partners, pop-ups or events, when people already search for you.' },
        ],
        checklist: {
          title: 'Before you launch in Japan',
          items: [
            'You have chosen one channel to win first.',
            'Your product meets Japanese certification rules, such as PSE or giteki for electronics, where they apply.',
            'Your packaging, manual and listing have been checked by a native Japanese speaker.',
            'Someone reads Japanese reviews every week and can raise fixes with your product team.',
            'You have a Japanese-language customer support contact.',
            'Your first order size and reorder rule are set.',
            'Sponsored influencer posts will carry a clear ad label, such as PR.',
          ],
        },
        callout: {
          kind: 'caution',
          title: 'Do not copy a case study directly',
          items: [
            'Anker’s path relied on products that people compare and need quickly. Products that must be felt or explained may need stores, samples or creators earlier.',
            'Relying on one marketplace exposes you to its fees, rules and changes. Plan when you will add other channels.',
            'Figures are as each source states them. Check the companies’ latest disclosures for current numbers.',
          ],
        },
      },
      {
        h2: '10. How Faise Japan can help a similar launch',
        gist: 'We run your marketing in Japan from Tokyo: localization, creators, ads and marketplaces. You keep the product, the stock and the sales channels, and you talk to us in English.',
        photos: [{ key: 'casePower', caption: 'For a portable power station brand, we cast 100+ creators and reached 50M+ views.' }],
        body: [
          'Faise Japan is a Tokyo-based marketing agency for overseas consumer brands in gadgets, lifestyle and beauty. We were not part of Anker’s story, but three of its themes are our daily work: choosing where to launch first, building Japanese reviews and word of mouth, and turning Japanese feedback into better messaging.',
          'We run your marketing in Japan, and you keep the product, inventory and sales channels. That covers localization, Japanese creators, ads, and [Amazon Japan and Rakuten](/en/faise-japan/services/amazon-japan-rakuten). If you need help with logistics, import or certification, we can discuss external partners.',
          'Our network includes more than 5,000 Japanese influencers with over 90 million followers combined. For a [portable power station brand](/en/faise-japan/case-studies/power-station), we cast 100+ creators who showed the product in everyday Japanese life, reaching 50M+ views. For [Cyspera, a Swiss skincare brand](/en/faise-japan/case-studies/skincare-launch), we sold more than 10,000 units within six months of launch. Those are past results, not guarantees. Our CEO, Haruto Fukunaga, brings marketing experience from Sony and from Katana, where he led marketing for the Immersive Fort Tokyo theme park. If you are still choosing the first channel, see [Japan market entry strategy](/en/faise-japan/services/japan-market-entry-strategy).',
          'If you are planning a Japan launch, [contact us](/en/faise-japan#book). Tell us about your product and your plans, and we will reply within 2 business days. You can also read our other case studies on [Yogibo](/en/faise-japan/guide/yogibo-japan-success-case) and [Kleiner Feigling](/en/faise-japan/guide/kleiner-feigling-japan-success-case).',
        ],
      },
      {
        h2: '11. Sources',
        body: [
          'This case study is based on the following public sources, checked on December 16, 2026. Figures are quoted as each source states them. Non-English titles are summarized in English.',
        ],
        list: [
          'Nikkei xTrend, why Anker is bought by name: its “Amazon first” strategy (January 28, 2022, Japanese): https://xtrend.nikkei.com/atcl/contents/18/00573/00007/',
          'Nikkei xTrend, Anker Japan’s KPI design (March 7, 2025, Japanese; opening section): https://xtrend.nikkei.com/atcl/contents/18/01134/00006/',
          'Nikkei xTrend, Anker opens a café with charging at every seat (June 19, 2025, Japanese): https://xtrend.nikkei.com/atcl/contents/casestudy/00012/01682/',
          'Netshop Tantosha Forum, how Anker uses Fulfillment by Amazon (February 18, 2015, Japanese): https://netshop.impress.co.jp/node/1240',
          'Amazon Japan, Amazon Marketplace monthly newsletter Vol. 8, seller story: Anker Japan (September 26, 2014, Japanese): https://prtimes.jp/main/html/rd/p/000000265.000004612.html',
          'GetNavi web, why Anker Japan grew so fast in five years (July 23, 2018, Japanese): https://getnavi.jp/appliances/275218/',
          'ITmedia NEWS, interview with Anker CEO Steven Yang and Anker Japan’s Yoshitsune Ido (November 9, 2018, Japanese): https://www.itmedia.co.jp/news/articles/1811/09/news036.html',
          'MarkeZine (CommerceZine), Anker widens its channels after success in e-commerce (November 5, 2019, Japanese): https://markezine.jp/article/detail/66037',
          'Anker Japan, company information (Japanese): https://corp.ankerjapan.com/company',
          'Anker Innovations, listing document filed with the Hong Kong Stock Exchange (July 2, 2026, Chinese): https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0702/12224766/sehk26061400117_c.pdf',
          'Photo credits — Hero image: smartphone charging from a power bank. Photo: Eleonora Vokueva / Pexels (Pexels License, resized): https://www.pexels.com/photo/smartphone-charging-with-power-bank-on-wooden-surface-37475662/',
          'Photo credits — Customer support desk. Photo: MART PRODUCTION / Pexels (Pexels License, resized): https://www.pexels.com/photo/a-call-center-agent-typing-on-a-laptop-7709113/',
          'Photo credits — Anker Store Sakae Chika, Nagoya. Photo: KKPCW (Kyu3) / Wikimedia Commons, CC BY-SA 4.0 (resized; this adapted image is shared under the same license): https://commons.wikimedia.org/wiki/File:Anker_Store_%E3%82%B5%E3%82%AB%E3%82%A8%E3%83%81%E3%82%AB.jpg (license: https://creativecommons.org/licenses/by-sa/4.0/)',
        ],
        callout: {
          kind: 'point',
          title: 'Disclaimer',
          text: 'This article introduces a case based on public information. Faise and Faise Japan are not affiliated with Anker, Anker Innovations, Anker Japan or Anker Store. Product and brand names belong to their respective owners. Where we say a source “describes” or “suggests” something, or draw a lesson, the text includes interpretation by that source or by us.',
        },
      },
    ],
    faq: [
      { q: 'When did Anker enter Japan?', a: 'Anker began selling on Amazon.co.jp in May 2012, and its Japanese company, Anker Japan Co., Ltd., was founded in January 2013. The sales start date is from Netshop Tantosha Forum (2015) and Amazon Japan’s 2014 seller newsletter; the founding date is from Anker Japan’s company information.' },
      { q: 'Why did Anker succeed in Japan?', a: 'From public sources, five features stand out: an Amazon-first start, Japanese reviews used to improve products, in-house customer support, small test batches before scaling, and own stores added only after the brand was known online. This is an interpretation of public information, not a strategy Anker has published as its reasons for success.' },
      { q: 'How big is Anker in Japan?', a: 'Nikkei xTrend reported that Anker’s Japan sales grew from about ¥0.9 billion in 2013 to over ¥21 billion in 2020. Anker Innovations’ 2026 listing document says Japan was 13.0% of group revenue in 2025, with 48 of its 49 own stores in Japan. Check the latest official disclosures for current figures.' },
      { q: 'Is Anker a Japanese company?', a: 'No. Anker was founded in China in 2011, and the listed group company is Anker Innovations. Its business in Japan is run by Anker Japan Co., Ltd., founded in January 2013.' },
      { q: 'What can overseas brands learn from Anker’s success in Japan?', a: 'Pick one channel to win first, treat Japanese reviews and support requests as product feedback with set fix times, launch small and scale what sells, and add physical retail once people already search for you. Whether each step fits depends on your product.' },
      { q: 'Was Faise Japan or Faise involved in Anker’s growth in Japan?', a: 'No. Faise and Faise Japan have no relationship with Anker, Anker Innovations or Anker Japan. This article is a case study based on public information, and it ends with how Faise Japan can support a similar launch for other overseas brands.' },
    ],
  },
  {
    slug: 'japanese-instagram-marketing-overseas-brands',
    goal: 'promote',
    title: 'Instagram Marketing in Japan for Overseas Brands',
    h1: 'Instagram marketing in Japan for overseas brands',
    description:
      'How overseas brands can market on Instagram in Japan: whether to open a separate Japanese account, how to localize captions and visuals, how creators, UGC and partnership ads fit together, Japan’s stealth marketing rule for sponsored posts, a 90-day plan, what to measure and a checklist. Usage figures from Japan’s Ministry of Internal Affairs and Communications.',
    lead: 'Some people in Japan may already like your global Instagram posts. Turning them into buyers takes a Japanese account, practical content and creators they trust. This guide shows how to set that up in 90 days.',
    summary: [
      '**Instagram is a mainstream channel in Japan:** 54.8% of people aged 13–79 use it, and 82.6% of people in their 20s, according to a 2025 government survey.',
      '**Open a separate Japanese account** once Japan is a priority market. Write it in native Japanese, for Japanese questions, not as a translated copy.',
      'Grow it with **Japanese creators and partnership ads**, link it to a place to buy, and **label every sponsored post** as an ad.',
    ],
    summaryVariant: 'cards',
    closing: {
      title: 'Key takeaways',
      items: [
        'Account — A separate Japanese account once Japan is a priority market',
        'Localization — Native Japanese captions, Japanese use scenes, answers to Japanese questions',
        'Growth — Creators and UGC for trust, partnership ads to reach beyond followers',
        'Rules — Label sponsored and gifted posts; keep product claims within Japanese law',
        'Measure — Saves, profile visits, link clicks and branded search, not followers alone',
      ],
    },
    published: '2026-12-14',
    updated: '2026-12-28',
    cover: { type: 'typographic' },
    thumbnail: {
      src: '/images/guide/en/thumbs/japanese-instagram-marketing-overseas-brands.jpg',
      alt: 'Hands holding a smartphone to photograph a cup of latte art on a round café table, with a laptop in the background',
      credit: 'Photo: Yaroslav Shuraev / Pexels',
      sourceLabel: 'Pexels',
      sourceUrl: 'https://www.pexels.com/photo/shallow-focus-photo-of-a-person-taking-photo-of-a-coffee-4472968/',
    },
    sections: [
      {
        h2: '1. Why Instagram matters for overseas brands in Japan',
        body: [
          '**Short answer: Instagram is one of the main places where people in Japan discover products, especially in beauty, food, fashion and lifestyle, and a Japanese account gives your brand a home there.**',
          'The latest government figures show how broad it has become. In a survey by the Ministry of Internal Affairs and Communications (MIC), 54.8% of people aged 13 to 79 said they use Instagram. Use is highest among people in their 20s, and higher among women than men.',
          'Instagram is still a place for discovery, not the whole sales journey. People see a product there, then check reviews, product pages and marketplaces before they buy. Your plan needs both parts.',
        ],
        facts: {
          caption: 'Instagram use in Japan (MIC survey, December 2025, 1,800 people aged 13–79)',
          items: [
            { value: '54.8%', label: 'of people aged 13–79 use Instagram (up from 36.1% in 2020)', source: 'MIC Institute for Information and Communications Policy (Japanese)', href: 'https://www.soumu.go.jp/main_content/001079136.pdf' },
            { value: '82.6%', label: 'of people in their 20s use Instagram, the highest of any age group', source: 'MIC Institute for Information and Communications Policy (Japanese)', href: 'https://www.soumu.go.jp/main_content/001079136.pdf' },
            { value: '63.4% / 46.2%', label: 'of women / men use Instagram', source: 'MIC Institute for Information and Communications Policy (Japanese)', href: 'https://www.soumu.go.jp/main_content/001079136.pdf' },
            { value: '92.9%', label: 'use LINE, the messaging app; Instagram is not the only channel', source: 'MIC Institute for Information and Communications Policy (Japanese)', href: 'https://www.soumu.go.jp/main_content/001079136.pdf' },
          ],
        },
        callout: {
          kind: 'point',
          title: 'How to read these numbers',
          text: 'The figures are the share of people who say they use each service, from a survey of 1,800 people. They are not monthly active users and say nothing about your category. Use them to judge **who you can reach**, then test with your own audience.',
        },
      },
      {
        h2: '2. Should you open a separate Japanese Instagram account?',
        photos: [{ key: 'platformPhone' }],
        body: [
          '**Short answer: if Japan is a priority market, yes. A Japanese-language account lets you speak to Japanese buyers directly, while your global account keeps its own voice.**',
          'It is common for international brands to run a Japan account, often with a handle ending in _jp or _japan, next to their global one. For a smaller brand, the question is less “should we?” and more “can we keep it going every week in natural Japanese?”',
          'If you cannot yet, there is a middle path: start with Japanese creators and a Japanese product page, and open the account once you have content and a team to run it.',
        ],
        table: {
          caption: 'Three ways to start on Instagram in Japan',
          head: ['Option', 'Good for', 'Watch out for'],
          rows: [
            ['Global account only, with some Japanese posts', 'Testing interest before you commit', 'Japanese posts get lost among English ones; mixed signals for both audiences'],
            ['Separate Japanese account (e.g. @brand_jp)', 'Brands where Japan is a priority market', 'Needs a steady posting plan and someone who can reply in Japanese'],
            ['Creators first, account later', 'Brands that need proof before they build an audience', 'Creator posts need somewhere to send people: an account, a store or a marketplace page'],
          ],
        },
        callout: {
          kind: 'tip',
          title: 'Decide who answers in Japanese',
          text: 'Comments and direct messages arrive in Japanese. **Before you launch, decide who replies, how fast, and what they can and cannot say** about price, stock and product claims.',
        },
      },
      {
        h2: '3. How to localize your account for Japanese buyers',
        body: [
          '**Short answer: rewrite for Japanese decisions, not only Japanese words.** Japanese shoppers tend to research carefully before they buy, so posts that answer practical questions often do more than a beautiful mood shot alone.',
          'In our work on Japanese Instagram accounts, the same areas come up again and again:',
        ],
        list: [
          '**Captions written in Japanese, not translated:** a natural tone for your category, with the key point in the first line.',
          '**Japanese use scenes:** small homes, commutes, seasonal events and gifting, shot or styled for Japan.',
          '**Practical detail:** size, ingredients or materials, how to use it, price in yen and where to buy in Japan.',
          '**Saveable formats:** carousels that explain step by step, and short Reels that show the product in use.',
          '**Japanese hashtags and keywords** that people actually search for in your category.',
          '**A profile that says where to buy:** a link to your Japanese store, Amazon Japan or Rakuten page.',
        ],
        image: {
          src: '/images/guide/en/japanese-instagram-marketing-overseas-brands/product-shoot-studio.jpg',
          alt: 'A photographer in an orange beanie uses a smartphone to photograph ceramic bowls and a jug styled on linen in a small studio with lights',
          caption: 'Localizing an account often means new photos and videos made for Japanese use scenes, not only translated captions.',
          creditText: 'Photo: MART PRODUCTION / Pexels',
          creditUrl: 'https://www.pexels.com/photo/a-woman-in-white-shirt-holding-her-mobile-phone-while-taking-picture-of-ceramic-plate-and-bowls-on-a-wooden-table-7667451/',
          width: 1600,
          height: 1066,
        },
        quote: 'A Japanese account is not a translation of your global feed. It is the answer to the questions Japanese buyers ask before they buy.',
      },
      {
        h2: '4. How creators and UGC grow a Japanese account',
        body: [
          '**Short answer: a new account rarely grows on its own posts. Japanese creators bring reach and trust, and their content can then work on your account, in ads and on product pages.**',
          'A first campaign often starts with product seeding: sending products with a brief written in Japanese to creators whose audience fits. Choose creators by audience fit and engagement, not follower count alone.',
          'With the creator’s permission, the best posts can be reposted, used on product pages, or run as ads. Agree these uses in writing before the post goes live. Our [guide to influencer marketing in Japan](/en/faise-japan/guide/influencer-marketing-japan) covers fees and what is billed separately.',
        ],
        flow: {
          caption: 'How creator content can keep working',
          items: [
            { title: 'Creator post', text: 'Seeded or paid, labeled as an ad' },
            { title: 'Your Japanese account', text: 'Reposts and Japanese answers' },
            { title: 'Partnership ads', text: 'The best posts, to new audiences' },
            { title: 'Place to buy', text: 'Own store, Amazon Japan, Rakuten' },
          ],
        },
        image: {
          src: '/images/guide/en/japanese-instagram-marketing-overseas-brands/phone-at-station-japan.jpg',
          alt: 'A woman in a dark coat looks at her smartphone while standing on a quiet open-air train platform in Japan, with trees behind the station roof',
          caption: 'People often check their phones in short moments, such as on a station platform, so posts need to make their point quickly.',
          creditText: 'Photo: Dương Nhân / Pexels (cropped)',
          creditUrl: 'https://www.pexels.com/photo/woman-waiting-at-a-japanese-train-station-29914722/',
          width: 1600,
          height: 2000,
        },
      },
      {
        h2: '5. Instagram ads in Japan: boost what already works',
        body: [
          '**Short answer: use paid ads to put your best-performing posts, including creator posts, in front of people who do not follow you yet.**',
          'Meta’s partnership ads (formerly called branded content ads) let an advertiser run an ad with a creator, with both accounts shown in the ad header. The creator gives permission, either for a single post or for the account, and can revoke it.',
          'Ads only pay off if the click lands somewhere useful. Send people to a Japanese product page with prices in yen, Japanese payment options and reviews, not to an English page. Our [guide to localizing your brand for Japan](/en/faise-japan/guide/localize-brand-japan) has a checklist for that page.',
        ],
        steps: [
          { title: 'Find the posts that work', text: 'Look at saves, shares and profile visits on organic and creator posts.' },
          { title: 'Get permission', text: 'Agree ad use, period and media with the creator in writing.' },
          { title: 'Run as partnership ads', text: 'Test a few posts against a clear audience in Japan.' },
          { title: 'Send traffic to a Japanese page', text: 'Your own store, Amazon Japan or Rakuten, in Japanese.' },
        ],
      },
      {
        h2: '6. Japan’s stealth marketing rule: label every sponsored post',
        gist: 'Every sponsored post needs a clear label. Since October 1, 2023, an ad that hides the fact that it is an ad breaks Japanese law, and the advertiser is responsible.',
        photos: [{ key: 'labelCheck' }],
        body: [
          '**Short answer: since October 1, 2023, advertising that hides the fact that it is an ad is a violation of Japan’s Act against Unjustifiable Premiums and Misleading Representations.**',
          'The Consumer Affairs Agency says the rule covers ads that a company asks or instructs a third party, such as an influencer, to post. The regulated party is the advertiser, not the influencer. Wording such as “広告” (ad) or “PR” can make clear that a post is an ad.',
          'Instagram has its own rules too. Its branded content policies require creators to use the paid partnership label for content they were paid for, including with free products.',
        ],
        callout: {
          kind: 'caution',
          title: 'Build disclosure and claims into the brief',
          items: [
            'Gifted posts can count as ads, not only paid ones. Label both.',
            'Put the required label and wording in the Japanese brief, and check posts after they go live.',
            'Keep product claims within Japanese law. For cosmetics and supplements, what you may say is limited under the Pharmaceuticals and Medical Devices Act (薬機法). Have claims checked before posting.',
          ],
        },
      },
      {
        h2: '7. A 90-day plan for a new Japanese account',
        body: [
          '**Short answer: spend the first month on foundations, the second on creators and content, and the third on ads and learning.** The exact pace depends on your product, team and budget.',
        ],
        steps: [
          { title: 'Days 1–30: foundations', text: 'Japanese profile and handle, content pillars, first posts, a Japanese product page to link to, and a reply rule for comments and DMs.' },
          { title: 'Days 31–60: creators and content', text: 'Seed products with a small group of fitting creators, repost with permission, and post regularly in Japanese.' },
          { title: 'Days 61–90: ads and learning', text: 'Run the best posts as partnership ads, compare results, and keep the formats and topics that Japanese followers save and share.' },
        ],
        callout: {
          kind: 'point',
          title: 'One channel first',
          text: 'Learn on Instagram before you open TikTok, X and YouTube at once. Our [marketing in Japan guide](/en/faise-japan/guide/marketing-in-japan) shows how Instagram fits with the other channels and a 90-day plan for the whole launch.',
        },
      },
      {
        h2: '8. What to measure on a Japanese Instagram account',
        body: [
          '**Short answer: measure whether people move closer to buying, not only follower numbers.** A slow-growing account that sends buyers to your store can be worth more than a fast-growing one that does not.',
        ],
        table: {
          caption: 'Signals to track, by stage',
          head: ['Stage', 'What to look at', 'Why it matters'],
          rows: [
            ['Reach', 'Reach and views of Reels and creator posts', 'Are new people in Japan seeing you?'],
            ['Interest', 'Saves, shares and profile visits', 'Saving is a sign someone wants to come back to the product'],
            ['Intent', 'Link clicks and searches for your brand name in Japanese', 'Are people looking for you after seeing a post?'],
            ['Sales', 'Orders and reviews on your store, Amazon Japan or Rakuten', 'Did Instagram activity lead to buying?'],
          ],
        },
        checklist: {
          title: 'Before you launch a Japanese Instagram account',
          items: [
            'Japan is a priority market, and someone can post and reply in natural Japanese every week',
            'You know who the account is for and what they need to know before buying',
            'There is a Japanese page to link to: your store, Amazon Japan or Rakuten',
            'Captions, hashtags and visuals are made for Japan, not only translated',
            'Creator briefs include ad labeling and permitted product claims',
            'Ad use of creator posts is agreed in writing',
            'You have chosen the signals you will report on each month',
          ],
        },
      },
      {
        h2: '9. How Faise Japan can help',
        gist: 'We run Japanese Instagram accounts in-house, including the account of a Korean aesthetic clinic, and work with a network of more than 5,000 Japanese influencers.',
        photos: [{ key: 'caseSocial' }],
        body: [
          'Faise Japan is a Tokyo-based marketing agency for overseas brands. **We run Japanese Instagram accounts in-house**, including the Japanese account of a Korean aesthetic clinic aimed at Japanese patients, and we work with a network of more than 5,000 Japanese influencers across Instagram, TikTok, YouTube and X.',
          'Our in-house crew, led by a former film director, shoots ad creatives, and specialists who used to work at Meta and Google run the campaigns. We also manage Amazon Japan and Rakuten listings and support crowdfunding launches on Makuake. Our CEO, Haruto Fukunaga, brings marketing experience from Sony and from Katana, where he led marketing for the Immersive Fort Tokyo theme park.',
          'For Cyspera, a Swiss skincare brand, we led the Japan launch, including localization, a Japanese online store, ads and influencer marketing, and sold more than 10,000 units within six months of launch. That is one launch, not a result we guarantee. For a Japanese Instagram account run with monthly creator visits, see [Rappoel Clinic](/en/faise-japan/case-studies/seoul-clinic-japanese-patients).',
          'We run your marketing in Japan, and you keep the product, inventory and sales channels. Social media management can be part of a monthly retainer, together with creators, ads and localization. Most brands work with us as an ongoing monthly partnership, or start with a one-time project (see the [ways to work with us](/en/faise-japan#how-we-work)). Media spend and creator fees are quoted separately. To start, [contact us](/en/faise-japan#book). Tell us about your product and your plans, and we will reply within 2 business days. See also [social media marketing in Japan](/en/faise-japan/services/social-media-marketing-japan).',
        ],
        table: {
          caption: 'Who does what on a Japanese Instagram launch with Faise Japan',
          head: ['Task', 'Your team', 'Faise Japan'],
          rows: [
            ['Brand guidelines, product facts and approvals', 'Provide and approve', 'Adapt for Japan'],
            ['Japanese account: captions, posting and replies', 'Review', 'Plan, write and run'],
            ['Creator casting, Japanese briefs and ad labeling', 'Approve the shortlist', 'Select, brief, check and report'],
            ['Ad creatives and paid campaigns', 'Set budget', 'Shoot, run and improve'],
            ['Store, Amazon Japan or Rakuten pages', 'Decide the channel', 'Localize and manage'],
          ],
        },
      },
      {
        h2: 'Sources',
        body: [
          'Figures and rules in this guide are taken from the sources below, as checked on December 14, 2026. Rules and platform features change, so confirm the current versions before you act.',
        ],
        list: [
          'Ministry of Internal Affairs and Communications (MIC), Institute for Information and Communications Policy, Survey on usage time of information and communication media and information behavior, FY2025, summary (June 2026, Japanese): https://www.soumu.go.jp/main_content/001079136.pdf',
          'Consumer Affairs Agency (Japan), Stealth marketing is a violation of the Act against Unjustifiable Premiums and Misleading Representations from October 1, 2023 (Japanese): https://www.caa.go.jp/policies/policy/representation/fair_labeling/stealth_marketing',
          'Consumer Affairs Agency (Japan), Q&A on stealth marketing (Japanese): https://www.caa.go.jp/policies/policy/representation/fair_labeling/faq/stealth_marketing',
          'Instagram Help Center, Get started with branded content on Instagram: https://help.instagram.com/1123581461537025',
          'Instagram Help Center, About partnership ad permissions: https://help.instagram.com/442108830566254',
          'Meta Business Help Center, Partnership ad specifications for creators: https://www.facebook.com/business/help/443649089828680',
          'Photo credits — Thumbnail: Yaroslav Shuraev / Pexels (Pexels License): https://www.pexels.com/photo/shallow-focus-photo-of-a-person-taking-photo-of-a-coffee-4472968/',
          'Photo credits — Photo: MART PRODUCTION / Pexels (Pexels License): https://www.pexels.com/photo/a-woman-in-white-shirt-holding-her-mobile-phone-while-taking-picture-of-ceramic-plate-and-bowls-on-a-wooden-table-7667451/',
          'Photo credits — Photo: Dương Nhân / Pexels (Pexels License, cropped): https://www.pexels.com/photo/woman-waiting-at-a-japanese-train-station-29914722/',
        ],
        callout: {
          kind: 'point',
          title: 'Disclaimer',
          text: REG_NOTE,
        },
      },
    ],
    faq: [
      { q: 'Do overseas brands need a separate Japanese Instagram account?', a: 'If Japan is a priority market, a separate Japanese-language account usually works better than mixing Japanese posts into a global feed. It needs someone who can post and reply in natural Japanese every week. If that is not possible yet, start with Japanese creators and a Japanese product page.' },
      { q: 'How many people use Instagram in Japan?', a: 'In a government survey from December 2025, 54.8% of people aged 13 to 79 said they use Instagram, and 82.6% of people in their 20s. The survey was run by Japan’s Ministry of Internal Affairs and Communications with 1,800 respondents.' },
      { q: 'Can we just translate our English captions into Japanese?', a: 'Translation is a start, but Japanese buyers respond better to captions written in Japanese for their questions: how to use the product, size, ingredients or materials, price in yen and where to buy in Japan. Visuals made for Japanese use scenes also help.' },
      { q: 'Do sponsored Instagram posts need to be labeled in Japan?', a: 'Yes. Since October 1, 2023, ads that hide the fact that they are ads violate Japan’s Act against Unjustifiable Premiums and Misleading Representations, and the advertiser is the regulated party. Use clear wording such as “広告” or “PR”, and Instagram’s paid partnership label, including for gifted products.' },
      { q: 'Can Faise Japan run our Japanese Instagram account?', a: 'Yes. We run Japanese Instagram accounts in-house, cast Japanese creators from a network of more than 5,000 influencers, and run ads. Social media management can be part of a monthly retainer. To start, send us a message through the contact form on the Faise Japan page. We reply within 2 business days.' },
    ],
  },
  {
    slug: 'yogibo-japan-success-case',
    goal: 'cases',
    title: 'How Yogibo Won in Japan: Lessons for Overseas Brands',
    h1: 'How Yogibo won in Japan: lessons for overseas brands',
    description:
      'A case study of how Yogibo, the US bean bag furniture brand, grew in Japan after its Japanese distributor signed on in November 2014, based on public sources: press releases, a published financial statement, Nikkei and other media. Four lessons for overseas brands on the partner model, stores plus e-commerce, the order of distribution and awareness, and describing the product in Japanese life.',
    lead: 'In Japan, Yogibo is known as “the sofa that makes you useless”, because nobody wants to get up. The brand grew so much here that in 2021 its Japanese distributor bought the American company.',
    note: 'Based on public sources only. Faise and Faise Japan have no relationship with Yogibo, Yogibo LLC or Yogibo Inc. (formerly Web Shark) and were not involved in the brand’s growth in Japan.',
    summary: [
      'One Japanese partner ran the sales, the stores and the advertising from **November 2014**.',
      'People could sit on the product: **86 stores** in Japan by December 2021, with online sales at about 40%.',
      'In 2021 the partner **bought the US company**. Japan was then about 60% of global sales.',
    ],
    summaryVariant: 'cards',
    closing: {
      title: 'Key takeaways',
      items: [
        'Partner model — A Japanese distributor that took on branding and advertising, not only sales',
        'Experience plus e-commerce — Stores to sit on the product, online sales at about 40%',
        'Order of investment — Store network first, TV commercials layered on as distribution grew',
        'Japanese daily life — Remote work at home, inns, glamping and offices as use occasions',
      ],
    },
    published: '2026-12-13',
    updated: '2026-12-28',
    cover: { type: 'typographic' },
    thumbnail: {
      src: '/images/guide/en/thumbs/yogibo-japan-success-case.jpg',
      alt: 'Large red and grey bean bags spread across the carpet of a quiet lounge with tall windows',
      credit: 'Photo: college.library / Wikimedia Commons, CC BY 2.0 (cropped, color-adjusted)',
      sourceLabel: 'Wikimedia Commons',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Beanbag_Lounge_-_Dec._2007_(2117825827).jpg',
      licenseLabel: 'CC BY 2.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
    },
    sections: [
      {
        h2: '1. Yogibo in Japan at a glance',
        body: [
          '**Short answer: Yogibo grew in Japan through a Japanese distributor that treated the brand as its own, a network of stores where people could try the product, strong online sales, and TV commercials added as the store network grew.**',
          'According to the Japanese company’s January 2022 press release, Yogibo began in 2004, when founder Eyal Levy made a bean bag sofa for his pregnant wife, who could no longer sleep comfortably on her front. Yogibo LLC was set up in New Hampshire in 2009 and opened stores mainly in shopping malls on the US East Coast.',
          'In Japan, the brand has been sold since November 2014 by an Osaka company then called Web Shark, which changed its name to Yogibo Inc. in August 2022. Its press releases describe it as Yogibo’s exclusive distributor for Japan (日本総代理店).',
        ],
        facts: {
          caption: 'Yogibo in Japan: key figures (from public sources)',
          items: [
            { value: 'Nov 2014', label: 'Exclusive distribution agreement for Japan signed, sales begin', source: 'Yogibo Inc. press release (January 13, 2022)', href: 'https://prtimes.jp/main/html/rd/p/000000069.000018338.html' },
            { value: '¥16.8 billion', label: 'Sales in the year to July 2021, up 76.8%', source: 'Web Shark financial statement (官報決算データベース)', href: 'https://catr.jp/companies/5f3a1/130814/settlements/71a14/231581' },
            { value: '86 stores', label: 'Stores in Japan as of December 2021', source: 'Yogibo Inc. press release (January 13, 2022)', href: 'https://prtimes.jp/main/html/rd/p/000000069.000018338.html' },
            { value: 'About 40%', label: 'Share of sales from e-commerce', source: 'Netshop Tantosha Forum (January 13, 2022)', href: 'https://netshop.impress.co.jp/node/9412' },
          ],
        },
        callout: {
          kind: 'point',
          title: 'Japan became the brand’s largest market',
          text: 'Nikkei xTrend reported in January 2023 that, of the eight countries and regions where Yogibo is sold, Japan ranked first by sales, at about 60% of the global total. Nikkei Asia noted in January 2022 that Japan was home to nearly 70% of Yogibo stores worldwide.',
        },
      },
      {
        h2: '2. How Yogibo came to Japan: a timeline',
        gist: 'It started with one customer. The president of a Japanese company paid about ¥30,000 for a Yogibo and about ¥70,000 to ship it, then met the president of the US company and signed a deal for Japan.',
        body: [
          'The Japan story started with a customer. Marketing Native, a Japanese marketing publication, citing an interview with him, reports that Web Shark’s president, Seiji Kimura, imported a Yogibo for himself from the United States, paying about ¥30,000 for the product and about ¥70,000 for shipping. He could not find a Japanese distributor, so he emailed the president of the US company, met him in person in Shanghai and signed a distribution agreement for Japan.',
          'The timeline below lists events that can be confirmed in public sources. The companies’ internal strategy is not public, so we stay with what was announced or reported and label our reading of it as interpretation.',
        ],
        steps: [
          { title: 'November 2014: sales begin in Japan', text: 'Web Shark signs an exclusive distribution agreement for Japan and starts selling Yogibo.' },
          { title: 'July 2017: first TV commercial in Japan', text: 'A story ad aired in the Kanto and Kinki regions. Marketing Native reports that Yogibo also began recruiting authorized retailers in 2017.' },
          { title: 'July 2020: first commercial with a Japanese model, aired nationwide', text: 'Aimed at people working from home.' },
          { title: 'March to July 2021: new logo and a commercial with NiziU', text: 'Nikkei xTrend reports the logo change; the NiziU commercial began airing on July 1, 2021.' },
          { title: 'December 2021: the Japanese distributor acquires Yogibo LLC', text: 'The equity transfer was completed on December 30, 2021. The price was not disclosed.' },
          { title: 'August 2022: Web Shark becomes Yogibo Inc.', text: 'Nikkei xTrend reported sales of ¥21.2 billion for the year to July 2022, up 26.6%.' },
        ],
        callout: {
          kind: 'tip',
          title: 'What this suggests',
          text: 'The partner who grew Yogibo in Japan started as a fan of the product. For an overseas brand, a Japanese partner who believes in the product, and who will keep investing in it, can matter as much as the terms of the deal.',
        },
      },
      {
        h2: '3. Lesson 1: a Japanese partner that builds the brand, not just imports it',
        gist: 'The Japanese partner did more than import. It ran the sales, the stores and the advertising, so the way the product was sold matched the way it was presented.',
        photos: [{ key: 'businessCards' }],
        body: [
          'Yogibo’s Japanese company did more than move boxes. Its July 2017 press release says that, as Yogibo’s exclusive distributor for Japan, it made a story commercial “that you will not forget once you see it” so that more people would remember the brand. Sales, stores and advertising were run by the same company, which makes it easier to keep how the product is sold and how it is presented consistent.',
          'The 2022 acquisition release adds two reasons for buying the US company that are useful for any overseas brand to read. Brand design was not consistent across countries, which could confuse customers who travel. And the company noted that other Japanese distributors of overseas brands had seen their contracts terminated and their business suffer, so owning the brand was also a defensive move.',
          'In other words, the Japanese partner had invested so much in the brand that losing the contract had become a real business risk. Both sides of a Japan partnership should think about that early. Our guide [Exclusive license vs marketing only vs distributor](/en/faise-japan/guide/exclusive-license-vs-marketing-only-japan) compares partner models by who sells and who creates demand.',
        ],
        quote: 'A partner that builds your brand in Japan is making a long-term investment. Agree the terms that protect both sides before the investment starts.',
      },
      {
        h2: '4. Lesson 2: let people sit on it, then make it easy to buy online',
        gist: 'A bean bag that turns into a sofa or a bed is hard to explain in a photo. So people could try it: about 70 stores in March 2020 and 86 by December 2021.',
        body: [
          'A bean bag that reshapes itself into a sofa, chair or bed is hard to explain in a photo. Yogibo’s answer in Japan was physical stores. Its July 2020 press release says the brand had about 70 stores across Japan as of March 2020, and the January 2022 release counts 86 stores as of December 2021.',
          'Marketing Native describes Yogibo’s stores as experience-led, notes that many locations appear to run as limited-time pop-ups, and says that while the brand recruited authorized retailers from 2017 and had Yogibo sections in stores such as Bic Camera, directly run Yogibo Stores later made up most of the network.',
          'At the same time, online sales were strong. Netshop Tantosha Forum reported that e-commerce accounted for about 40% of sales, and Marketing Native lists Yogibo’s own online store, Rakuten and Amazon among its channels. Stores let people feel the product; online channels let them buy when they are ready, including people who live far from a store. See our guides on [selling on Rakuten Ichiba](/en/faise-japan/guide/sell-on-rakuten-japan) and [selling on Amazon Japan](/en/faise-japan/guide/sell-on-amazon-japan).',
        ],
        image: {
          src: '/images/guide/yogibo-japan-success-case/furniture-store-interior.jpg',
          alt: 'A shopper browsing beds and furniture inside a bright furniture store in Jiyugaoka, Tokyo',
          caption: 'A furniture store in Jiyugaoka, Tokyo, where shoppers can see and try products in person (not a Yogibo store).',
          creditText: 'Photo: w00kie / Wikimedia Commons, CC BY 2.0 (resized)',
          creditUrl: 'https://commons.wikimedia.org/wiki/File:Cool_furniture_store_in_jiyugaoka_-_J-PERIOD_(2460869660).jpg',
          licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
          width: 1600,
          height: 1200,
        },
        table: {
          caption: 'How stores and e-commerce worked together (from public sources)',
          head: ['Channel', 'Role', 'What public sources say'],
          rows: [
            ['Stores and pop-ups', 'Let people sit on the product and check size and color', 'About 70 stores (March 2020); 86 stores (December 2021); pop-ups also used'],
            ['Own online store, Rakuten, Amazon', 'Make it easy to buy, including far from a store', 'E-commerce at about 40% of sales'],
            ['Hotels, inns, glamping, offices', 'More places to try the product without visiting a store', 'Listed as places where Yogibo is used in the 2021 and 2022 press releases'],
          ],
        },
      },
      {
        h2: '5. Lesson 3: build distribution first, then add awareness',
        gist: 'Yogibo did not start with national TV. Its first commercial in 2017 ran in two regions for about five weeks. Bigger awareness spending came as the store network grew.',
        body: [
          'Yogibo did not start with nationwide TV. Its first commercial in July 2017 aired only in the Kanto and Kinki regions, from July 24 to August 31. In it, detectives, police officers, a museum director and even the thief are all too comfortable on Yogibo to stand up, under the tagline “the magic sofa so comfortable you cannot move”.',
          'Nationwide TV followed in July 2020, and a commercial with the girl group NiziU began in July 2021. Yogibo also became the annual title sponsor of the RIZIN mixed martial arts events in 2021, according to its official website.',
          'Marketing Native, analyzing Google Trends data, found that searches for the brand name rose sharply in July 2020, and that before then the trend in brand searches tracked the growth in store numbers. It concludes that Yogibo steadily added distribution through new stores and, at the right moment, raised awareness with TV. This is the publication’s interpretation, not a strategy Yogibo has published.',
        ],
        flow: {
          caption: 'TV commercials layered on top of a growing store network',
          items: [
            { title: 'July 2017', text: 'First commercial, Kanto and Kinki only' },
            { title: 'July 2020', text: 'Japanese model, nationwide' },
            { title: 'July 2021', text: 'NiziU, major regions' },
            { title: 'August 2022', text: 'Commercial with a retired racehorse' },
          ],
        },
        callout: {
          kind: 'point',
          title: 'Why the order matters',
          text: 'Advertising before people can easily buy tends to waste reach; opening stores before anyone knows the brand makes them slow to pay back. The lesson is to plan **distribution and awareness together**, and to grow awareness spending as it becomes easier to buy.',
        },
      },
      {
        h2: '6. Lesson 4: show the product in Japanese daily life',
        gist: 'The advertising kept showing the sofa in real moments of Japanese life: working from home, hotels, hot-spring inns, camping and offices.',
        body: [
          'Yogibo’s Japanese communication kept placing the product in specific moments. The 2020 commercial was aimed at people working from home more often, and showed how one Yogibo fits different parts of the day, from remote work to a break. Press releases list homes, hotels, hot-spring inns (onsen ryokan), camping and glamping sites, and offices as places where Yogibo is used.',
          'The brand also adjusted its look. Nikkei xTrend reports that in March 2021 Yogibo replaced a green and yellow logo aimed at families with small children with cooler blue and grey colors, so that a wider range of people would feel close to the brand.',
          'Social media played a part too. Nikkei xTrend describes how a video of the retired racehorse Admire Japan lying down on a Yogibo became a big talking point on social media, and how, after the response, the company signed the horse for a commercial that began airing in August 2022. Content that takes off on social media can become the starting point for a larger campaign.',
        ],
        image: {
          src: '/images/guide/en/yogibo-japan-success-case/glamping-dome-japan.jpg',
          alt: 'Inside a glamping dome in Hokkaido, Japan, with wooden armchairs and a small table by a large window looking onto grass',
          caption: 'Inside a glamping dome in Esashi, Hokkaido. Places like this, where people stay and relax, are one way a furniture brand can be tried outside its own stores (not a Yogibo installation).',
          creditText: 'Photo: DONANENTHUSIAST / Wikimedia Commons, CC BY-SA 4.0 (cropped, color-adjusted)',
          creditUrl: 'https://commons.wikimedia.org/wiki/File:In_Glamping_(Marineping)_dome_-_1.jpg',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
          width: 1600,
          height: 1200,
        },
      },
      {
        h2: '7. Four lessons at a glance',
        body: [
          'Four lessons you can use for your own product, whatever you sell.',
        ],
        lessons: {
          items: [
            { title: 'Partner model', text: 'Choose a Japanese partner who will build the brand, and agree long-term terms that protect both sides.' },
            { title: 'Experience plus e-commerce', text: 'If your product must be felt to be understood, plan where people will try it and where they will buy it as one journey.' },
            { title: 'Order of investment', text: 'Grow awareness spending in step with how easy your product is to buy.' },
            { title: 'Japanese daily life', text: 'Describe when, where and for whom your product fits into life in Japan, not how it is sold elsewhere.' },
          ],
        },
        table: {
          caption: 'Four lessons from Yogibo in Japan, and questions for your own brand',
          head: ['Lesson', 'Yogibo (from public sources)', 'Question for your brand'],
          rows: [
            ['Partner model', 'Japanese distributor ran sales, stores and advertising, then bought the US company', 'Who will build your brand in Japan, and what happens to their investment if the contract ends?'],
            ['Experience plus e-commerce', 'Stores and pop-ups to try the product; e-commerce at about 40% of sales', 'Where will Japanese consumers first try your product, and where will they buy it?'],
            ['Order of investment', 'Store network grew first; TV moved from two regions (2017) to nationwide (2020)', 'Are you easy enough to buy to make awareness spending pay back?'],
            ['Japanese daily life', 'Remote work, inns, glamping and offices; logo changed to reach a wider audience', 'Can you say in one line when your product fits into life in Japan?'],
          ],
        },
      },
      {
        h2: '8. Applying the Yogibo playbook on a smaller budget',
        gist: 'You can’t open 80 stores in year one, and you don’t need to. Let people experience the product, make it easy to buy, and add awareness as distribution grows.',
        body: [
          'Most overseas brands entering Japan cannot open 80 stores or buy nationwide TV in year one. The principles still scale down: give people a way to experience the product, make it easy to buy, and add awareness as distribution grows.',
          'A practical order many brands can consider is to test demand first, build buying channels next and then scale awareness. Japanese crowdfunding is one way to test, as covered in our guide to [launching on Makuake](/en/faise-japan/guide/makuake-japan-launch). Creators can act as the “try it” moment for people who will never visit a store; see [influencer marketing in Japan](/en/faise-japan/guide/influencer-marketing-japan). For the full sequence, read [how to enter the Japanese market](/en/faise-japan/guide/japan-market-entry).',
        ],
        steps: [
          { title: 'Test', text: 'Check demand and Japanese messaging with crowdfunding, a pop-up or a small creator campaign.' },
          { title: 'Make it easy to buy', text: 'Open your own Japanese online store and marketplaces such as Amazon Japan and Rakuten.' },
          { title: 'Add places to try it', text: 'Pop-ups, retail partners, or venues such as hotels and cafés where the product is used.' },
          { title: 'Scale awareness', text: 'Grow ads and influencer campaigns as distribution and reviews build up.' },
        ],
        checklist: {
          title: 'Before you launch in Japan',
          items: [
            'You know whether your Japan partner will handle branding and advertising, or only import and distribution.',
            'Your contract covers exclusivity, term, renewal, termination and brand guidelines.',
            'You have decided where Japanese consumers will first experience your product.',
            'Your product can be bought online in Japan when that first experience happens.',
            'Your awareness budget is planned in step with your distribution.',
            'You can say in one line when and where your product fits into life in Japan.',
            'You have a process for labeling sponsored influencer posts as advertising, for example with a PR label.',
          ],
        },
        callout: {
          kind: 'caution',
          title: 'Do not copy a case study directly',
          items: [
            'Yogibo’s growth also depended on the nature of the product and on the market at the time, including more people staying and working at home from 2020. The same order will not fit every product.',
            'Stores and TV commercials need large budgets. Smaller brands can test with e-commerce, crowdfunding or pop-ups first.',
            'Since October 2023, Japan’s stealth marketing rules treat advertising that hides the fact that it is advertising as a problem, so sponsored influencer posts need a clear label.',
          ],
        },
      },
      {
        h2: '9. How Faise Japan can help a similar launch',
        gist: 'We are a small Tokyo team that does this work every week, in Japanese for the market and in English for you. You keep the product, the stock and the sales channels.',
        photos: [{ key: 'strategyMeeting' }],
        body: [
          'Faise Japan is a Tokyo-based marketing agency for overseas consumer brands in gadgets, lifestyle and beauty and skincare. Three parts of the Yogibo story overlap with what we do: putting a product into Japanese words and daily-life occasions, planning how people will experience and buy it, and building awareness through Japanese creators, social media and ads.',
          'We run your marketing in Japan, and you keep the product, inventory and sales channels. You keep your current distributor, marketplace listings or online store, and we handle localization, ad creatives and campaigns, and creators in Japan. We can also support Japanese crowdfunding such as Makuake.',
          'Our team works with you in English and does the work in Japanese, with a network of more than 5,000 Japanese influencers across Instagram, TikTok, YouTube and X. Our CEO, Haruto Fukunaga, brings marketing experience from Sony and from Katana, a Japanese marketing firm, where he led marketing for the newly opened Immersive Fort Tokyo theme park. For Cyspera, a Swiss skincare brand, we sold more than 10,000 units within six months of launch, handling localization, the Japanese online store, ad creatives and campaigns, and influencer marketing. That is one launch, not a result we guarantee.',
          'If you are planning a Japan launch, [contact us](/en/faise-japan#book). Tell us about your product and your plans, and we will reply within 2 business days. For Japanese pages and stores, see [Japanese localization](/en/faise-japan/services/japanese-localization). A Faise Japan launch example is [Cyspera](/en/faise-japan/case-studies/skincare-launch). You can also read our other case study, [how Kleiner Feigling won in Japan](/en/faise-japan/guide/kleiner-feigling-japan-success-case).',
        ],
      },
      {
        h2: '10. Sources',
        body: [
          'This case study is based on the following public sources, checked on December 13, 2026. Figures are quoted as each source states them.',
        ],
        list: [
          'Yogibo Inc. (then Web Shark) press release, acquisition of Yogibo LLC (January 13, 2022, Japanese): https://prtimes.jp/main/html/rd/p/000000069.000018338.html',
          'Yogibo Japan press release, first TV commercial in Japan, the “art theft” story (July 24, 2017, Japanese): https://prtimes.jp/main/html/rd/p/000000018.000018338.html',
          'Web Shark press release, first commercial with a Japanese model, aired nationwide (July 10, 2020, Japanese): https://prtimes.jp/main/html/rd/p/000000043.000018338.html',
          'Web Shark press release, NiziU named as new commercial characters (July 1, 2021, Japanese): https://prtimes.jp/main/html/rd/p/000000056.000018338.html',
          'Yogibo official website, annual title sponsorship of RIZIN (March 19, 2021, Japanese): https://yogibo.jp/life/event/1549/',
          'Web Shark, 21st fiscal year financial statement (year to July 31, 2021), via 官報決算データベース: https://catr.jp/companies/5f3a1/130814/settlements/71a14/231581',
          'Netshop Tantosha Forum, Web Shark acquires Yogibo LLC (January 13, 2022, Japanese): https://netshop.impress.co.jp/node/9412',
          'Burns & Levinson via PR Newswire, “Burns & Levinson Represents Yogibo in Sale to Web Shark” (January 18, 2022): https://www.prnewswire.com/news-releases/burns--levinson-represents-yogibo-in-sale-to-web-shark-301463007.html',
          'Nikkei Asia, “Cozy fit: Beanbag chair maker Yogibo bought by Japanese distributor” (January 13, 2022): https://asia.nikkei.com/business/business-deals/cozy-fit-beanbag-chair-maker-yogibo-bought-by-japanese-distributor',
          'Nikkei xTrend, Yogibo’s marketing strategy, commercials and martial arts (January 6, 2023, Japanese; opening section): https://xtrend.nikkei.com/atcl/contents/casestudy/00012/01098/',
          'Marketing Native, Yogibo’s path to a hit (February 17, 2022, last updated January 26, 2023, Japanese): https://marketingnative.jp/con31/',
          'Photo credits — Hero image: bean bag lounge. Photo: college.library / Wikimedia Commons, CC BY 2.0 (cropped, color-adjusted, TV screen blurred): https://commons.wikimedia.org/wiki/File:Beanbag_Lounge_-_Dec._2007_(2117825827).jpg (license: https://creativecommons.org/licenses/by/2.0/)',
          'Photo credits — Furniture store in Jiyugaoka, Tokyo. Photo: w00kie / Wikimedia Commons, CC BY 2.0 (resized): https://commons.wikimedia.org/wiki/File:Cool_furniture_store_in_jiyugaoka_-_J-PERIOD_(2460869660).jpg (license: https://creativecommons.org/licenses/by/2.0/)',
          'Photo credits — Glamping dome in Esashi, Hokkaido. Photo: DONANENTHUSIAST / Wikimedia Commons, CC BY-SA 4.0 (cropped, color-adjusted; this adapted image is shared under the same license): https://commons.wikimedia.org/wiki/File:In_Glamping_(Marineping)_dome_-_1.jpg (license: https://creativecommons.org/licenses/by-sa/4.0/)',
        ],
        callout: {
          kind: 'point',
          title: 'Disclaimer',
          text: 'This article introduces a case based on public information. Faise and Faise Japan are not affiliated with Yogibo, Yogibo LLC or Yogibo Inc. Product and brand names belong to their respective owners. Where we say a source “analyzes” or “suggests” something, the text includes interpretation by that source or by us.',
        },
      },
    ],
    faq: [
      { q: 'When did Yogibo come to Japan?', a: 'In November 2014. The Osaka company then called Web Shark (now Yogibo Inc.) signed an exclusive distribution agreement for Japan and began selling Yogibo, according to the company’s press releases.' },
      { q: 'Why did Yogibo succeed in Japan?', a: 'From public sources, four features stand out: a Japanese distributor that ran sales, stores and advertising; stores where people could sit on the product, combined with e-commerce at about 40% of sales; store growth first, with TV commercials added from 2017 and nationwide from 2020; and messages that placed the product in Japanese daily life. This is an interpretation of public information, not a strategy Yogibo has published.' },
      { q: 'How big is Yogibo in Japan?', a: 'The company’s published financial statement shows sales of ¥16.8 billion in the year to July 2021, up 76.8%, and Nikkei xTrend reported ¥21.2 billion for the year to July 2022. The company had 86 stores in Japan as of December 2021. Check the latest official disclosures for current figures.' },
      { q: 'Did a Japanese company buy Yogibo?', a: 'Yes. Web Shark, Yogibo’s distributor in Japan, announced that it acquired 100% of Yogibo LLC in the United States, with the transfer completed on December 30, 2021. Web Shark changed its name to Yogibo Inc. in August 2022.' },
      { q: 'What can overseas brands learn from Yogibo’s success in Japan?', a: 'Decide early where Japanese consumers will first experience your product and where they will buy it, and grow awareness spending in step with distribution. Also choose a Japanese partner who will build the brand, and agree clear long-term terms with them.' },
      { q: 'Was Faise Japan or Faise involved in Yogibo’s growth in Japan?', a: 'No. Faise and Faise Japan have no relationship with Yogibo, Yogibo LLC or Yogibo Inc. This article is a case study based on public information, and it ends with how Faise Japan can support a similar launch for other overseas brands.' },
    ],
  },
  {
    slug: 'kleiner-feigling-japan-success-case',
    goal: 'cases',
    title: 'How Kleiner Feigling Won in Japan',
    h1: 'How Kleiner Feigling won in Japan',
    description:
      'A case study of how Kleiner Feigling, the German shot liqueur in a 20 ml mini bottle, grew in Japan after arriving in 2017, based on public sources: the brand’s Japanese site, press releases from its Japanese agent c-Traum, GENDA’s disclosures and media coverage. Five lessons for overseas brands on product choice, the partner model, channel order, occasion language and collaborations.',
    lead: 'Small, colorful bottles of Kleiner Feigling arrived in Japan in 2017 and are now sold in bars, karaoke rooms and convenience stores. This case study shows how a German shot became a Japanese habit.',
    note: 'Based on public sources only. Faise and Faise Japan have no relationship with Kleiner Feigling, c-Traum or GENDA and were not involved in the brand’s launch in Japan.',
    summary: [
      'A **20 ml bottle** that is colorful, easy to share and fun to choose.',
      'It spread from **clubs and bars** to shops and **convenience stores**, in that order.',
      'The brand gave the drink its own moment in the evening, and met new fans through anime and manga.',
    ],
    summaryVariant: 'cards',
    closing: {
      title: 'Key takeaways',
      items: [
        'Product selection — Colorful mini bottles, a choice of flavors, a photogenic look',
        'Partner model — Official agent handling both distribution and branding',
        'Channel order — Served in clubs and bars first, then retail and convenience stores',
        'Occasion language — The “0.5th stop” and “1.5th stop”',
        'Collaborations and influencers — Anime and manga collaborations, a commercial with influencers',
      ],
    },
    published: '2026-12-11',
    updated: '2026-12-28',
    cover: { type: 'typographic' },
    thumbnail: {
      src: '/images/guide/en/thumbs/kleiner-feigling-japan-success-case.jpg',
      alt: 'Three small Kleiner Feigling 20 ml bottles with purple caps and dark labels with cartoon eyes, on a white background',
      credit: 'Photo: Behn / Wikimedia Commons, CC BY-SA 3.0 de',
      sourceLabel: 'Wikimedia Commons',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:KF_002_Trio_(S)2.jpg',
      licenseLabel: 'CC BY-SA 3.0 de',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/de/',
    },
    sections: [
      {
        h2: '1. What Kleiner Feigling is, and when it came to Japan',
        body: [
          'Kleiner Feigling is a liqueur from Germany. Toyo Keizai Online describes it as a bottled shot cocktail created in Germany in 1992. The brand’s Japanese website and GENDA’s announcement of June 2024 both say that it came to Japan in **2017**.',
          'Its signature is the **small bottle**. The Japanese website lists each flavor at **20 ml** and describes serving it ice-cold over crushed ice as a shot, or mixing it into cocktails. The flavors are fruity and easy to drink, and the website lists ten of them, including a lemon sour described as a Japan-exclusive release.',
          'In Japan, import, wholesale and domestic sales are handled by c-Traum (株式会社シトラム), founded in December 2016. In its filing on acquiring additional shares in c-Traum, GENDA describes c-Traum’s main business as the authorized sales agency business for Kleiner Feigling in Japan.',
        ],
        table: {
          caption: 'Kleiner Feigling in Japan: basic facts (from public sources)',
          head: ['Item', 'What public sources say', 'Source'],
          rows: [
            ['Country of origin', 'Germany', 'Kleiner Feigling Japanese website'],
            ['Arrival in Japan', '2017', 'Kleiner Feigling Japanese website; GENDA announcement (June 2024)'],
            ['Format', '20 ml mini bottle, several fruity flavors', 'Kleiner Feigling Japanese website; c-Traum press releases'],
            ['Sales in Japan', 'c-Traum, the brand’s official agent, handles import, wholesale and domestic sales', 'c-Traum press releases'],
            ['Where it is enjoyed', 'Clubs and bars, karaoke, darts bars, drinking at home; also as cocktails', 'c-Traum press releases; Toyo Keizai Online'],
          ],
        },
        facts: {
          caption: 'Kleiner Feigling in Japan: basic facts (from public sources)',
          items: [
            { value: '2017', label: 'Arrival in Japan', source: 'Kleiner Feigling Japanese website; GENDA announcement (June 2024)', href: 'https://www.kleinerfeigling.jp/' },
            { value: '20 ml', label: 'Mini bottle', source: 'Kleiner Feigling Japanese website; c-Traum press releases', href: 'https://www.kleinerfeigling.jp/' },
            { value: 'Germany', label: 'Country of origin', source: 'Kleiner Feigling Japanese website', href: 'https://www.kleinerfeigling.jp/' },
            { value: '1992', label: 'Created in Germany', source: 'Toyo Keizai Online', href: 'https://toyokeizai.net/articles/-/849306?page=2' },
          ],
        },
        image: {
          src: '/images/guide/kleiner/kf-trio-bottles.jpg',
          alt: 'Three Kleiner Feigling mini bottles with the cartoon-eye label',
          caption: 'Kleiner Feigling mini bottles (manufacturer product photo).',
          creditText: 'Photo: Behn / Wikimedia Commons, CC BY-SA 3.0 de (resized)',
          creditUrl: 'https://commons.wikimedia.org/wiki/File:KF_002_Trio_(S)2.jpg',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/de/deed.en',
          width: 1600,
          height: 1403,
        },
      },
      {
        h2: '2. How Kleiner spread in Japan: a timeline from public sources',
        body: [
          'The timeline below lists events that can be confirmed in public sources. The companies’ internal strategy is not public, so we stay with what was announced or reported, and label our reading of it as interpretation.',
        ],
        steps: [
          { title: 'December 2016: c-Traum is founded', text: 'A company handling import, wholesale and domestic sales of alcoholic beverages.' },
          { title: '2017: Kleiner arrives in Japan', text: 'Toyo Keizai Online reports that it began to be served as a shot in clubs and bars and gradually raised its profile.' },
          { title: 'April 2019: campaign with a bar chain', text: 'The club information site clubberia calls Kleiner a new standard drink among club-goers and reports a campaign at The Public Stand bars.' },
          { title: 'April 2022: manga collaboration package', text: 'A limited package with two titles from a manga app goes on sale at some Don Quijote stores and c-Traum’s official online shop.' },
          { title: 'April 2024: TV anime collaboration', text: 'A collaboration box with the TV anime “The Fable” goes on sale at Don Quijote stores nationwide, with a campaign at The Public Stand bars at the same time.' },
          { title: 'June 2024: GENDA announces it will make c-Traum a subsidiary', text: 'GENDA says Kleiner has established popularity in restaurants and karaoke, is growing recognition on social media as a photogenic drink, and that retail sales are expanding.' },
          { title: 'July 2024: web commercial about buying at convenience stores', text: 'A commercial featuring influencers runs on in-store digital signage at FamilyMart and online, to tell a wide range of ages that Kleiner can be bought at convenience stores.' },
        ],
        callout: {
          kind: 'point',
          title: 'What the timeline suggests',
          text: 'Read together, these events show Kleiner becoming known first where it was drunk, in **clubs and bars**, and then becoming easier to buy, at stores such as **Don Quijote** and later at **convenience stores**. This is our reading of the public record, not a strategy the companies have published.',
        },
        flow: {
          caption: 'From the places where it is drunk to the places where it is bought',
          items: [
            { title: 'Clubs and bars', text: 'Where it was drunk' },
            { title: 'Don Quijote', text: 'Retail stores' },
            { title: 'Convenience stores', text: 'Easier to buy' },
          ],
        },
        image: {
          src: '/images/guide/kleiner/kleiner-case-nightlife.jpg',
          alt: 'A tray of small colorful unbranded shot bottles on a bar counter under neon lights at night (illustrative image, AI-generated)',
          caption: 'Illustrative image (AI-generated)',
          width: 1600,
          height: 900,
        },
      },
      {
        h2: '3. Lesson 1: product selection — a bottle people want to photograph and choose from',
        gist: 'People notice the bottle first. It is small, bright, lower in alcohol than most shots, and comes in many flavors, so choosing one is part of the fun.',
        photos: [{ key: 'backbar' }],
        body: [
          'Toyo Keizai Online points to several ways Kleiner differs from traditional shots. The colorful, catchy packaging catches the eye, it comes in a 20 ml miniature bottle, its alcohol content is lower than the spirits usually used for shots, and the range of flavors is wide, from fruit to cream. The article adds that with so many varieties there is the fun of choosing, which may suit Gen Z, who value diversity.',
          'GENDA’s filing also describes Kleiner as a photogenic drink that is growing recognition on social media. A look people want to photograph, and the fun of picking a flavor you like, are both features that travel well on social media.',
          'The lesson is not that every product needs to be colorful. It is that the product itself can carry part of the marketing if it gives people **something to show and something to choose**.',
        ],
      },
      {
        h2: '4. Lesson 2: the partner model — an official agent for distribution and branding',
        gist: 'The Japanese partner is an official agent, not just an importer. It distributes the brand and also runs the branding, the collaborations and the marketing.',
        photos: [{ key: 'businessCards' }],
        body: [
          'In its press releases, c-Traum describes itself as the official agent for Kleiner Feigling, and says it not only distributes the brand in Japan but also carries out branding, collaborates with other companies and runs marketing activities that create new value for alcoholic drinks. A July 2025 press release says c-Traum has concluded exclusive agreements for Kleiner and other brands and carries out branding for them.',
          'For an overseas brand choosing a Japanese partner, a key question is whether the partner will only import and distribute the product, or will also take responsibility for how it is presented to Japanese consumers and for building buzz around it. Our guide Exclusive license vs marketing only vs distributor compares these partner models by who sells and who creates demand.',
        ],
        quote: 'Distribution gets a product onto shelves; branding gives Japanese consumers a reason to pick it up.',
      },
      {
        h2: '5. Lesson 3: channel order — from the places where it is drunk to the places where it is bought',
        gist: 'Kleiner began where shots are drunk, in clubs and bars. Only later did it push into places where people shop, such as Don Quijote and convenience stores.',
        body: [
          'Toyo Keizai Online reports that Kleiner began to be served as a shot in **clubs and bars** in Japan and gradually raised its profile. Later public announcements show efforts to reach shoppers in retail: collaboration packages sold at **Don Quijote** in 2022 and 2024, and the 2024 commercial telling viewers that Kleiner can be bought at **convenience stores**.',
          'GENDA’s filing notes that, as demand for drinking at home grew, retail sales also expanded, including at major liquor retailers. Starting where the product is experienced, and using that recognition to support purchases in retail later, is an order other overseas brands can consider. For another spirits case that started in bars before retail, see [how Cocalero won in Japan](/en/faise-japan/guide/cocalero-japan-success-case).',
          'The same thinking applies to online channels. A brand can test demand and collect early reviews through Japanese crowdfunding or creator content before scaling on marketplaces. See our guides on launching on Makuake and selling on Amazon Japan.',
        ],
        images: [
          {
            src: '/images/guide/kleiner/kf-30pack-display.jpg',
            alt: 'An open display box of 30 Kleiner Feigling 20 ml bottles',
            caption: '30-bottle retail display box (manufacturer product photo).',
            creditText: 'Photo: Behn / Wikimedia Commons, CC BY-SA 3.0 de (resized)',
            creditUrl: 'https://commons.wikimedia.org/wiki/File:KF_30er_OFFEN_ND.jpg',
            licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/de/deed.en',
            width: 1600,
            height: 1943,
          },
        ],
        image: {
          src: '/images/guide/kleiner/kleiner-case-shelf.jpg',
          alt: 'Colorful unbranded mini bottles lined up by color in a convenience store refrigerated case (illustrative image, AI-generated)',
          caption: 'Illustrative image (AI-generated)',
          width: 1600,
          height: 900,
        },
      },
      {
        h2: '6. Lesson 4: occasion language — the “0.5th stop” and the “1.5th stop”',
        gist: 'The brand gave the drink its own moment: the “0.5th stop” before a night out, and the “1.5th stop” between the first and second venue.',
        photos: [{ key: 'screens' }],
        body: [
          'c-Traum’s press releases explain that, because the 20 ml bottle is easy to carry, Kleiner is creating new drinking occasions: Kleiner as the “0.5th stop” (0.5軒目), for when you want to lift your mood before a night out, and Kleiner as the “1.5th stop” (1.5軒目), for keeping that mood up between the first and second venue.',
          'These phrases tie a product feature, small and portable, to a specific moment in the customer’s evening. Rather than translating how a product is sold overseas, putting into words when and where it fits into Japanese life and leisure is an important part of localization. Our guide on localizing your brand for Japan covers how to approach this.',
        ],
      },
      {
        h2: '7. Lesson 5: collaborations and influencers — meeting fans of content and people',
        gist: 'Kleiner met new fans through things they already loved: manga, the TV anime “The Fable”, characters and music events.',
        body: [
          'c-Traum has announced collaboration packages with titles from a manga app and with the TV anime “The Fable”. GENDA’s filing also says c-Traum aims to grow recognition through collaborations with content such as anime and characters, and with music events.',
          'The July 2024 web commercial featured Yoichi Watanabe, a war photographer known across generations in Japan, together with influencers popular with Gen Z. Advertising industry site AdverTimes quotes c-Traum’s representative as saying the aim was to create a video many age groups could enjoy by combining influencers popular with Gen Z with Mr. Watanabe.',
          'For overseas brands, the lesson is to look for partners, content and creators that the audience you want to reach already likes, and to use them to create new points of contact with the product. Our guide on influencer marketing in Japan explains how to choose Japanese creators.',
        ],
      },
      {
        h2: '8. Five lessons at a glance',
        body: [
          'Five lessons you can use for your own product, whatever you sell.',
        ],
        lessons: {
          items: [
            {
              title: 'Product selection',
              text: 'The lesson is not that every product needs to be colorful. It is that the product itself can carry part of the marketing if it gives people something to show and something to choose.',
            },
            {
              title: 'Partner model',
              text: 'Distribution gets a product onto shelves; branding gives Japanese consumers a reason to pick it up.',
            },
            {
              title: 'Channel order',
              text: 'Starting where the product is experienced, and using that recognition to support purchases in retail later, is an order other overseas brands can consider.',
            },
            {
              title: 'Occasion language',
              text: 'Rather than translating how a product is sold overseas, putting into words when and where it fits into Japanese life and leisure is an important part of localization.',
            },
            {
              title: 'Collaborations and influencers',
              text: 'For overseas brands, the lesson is to look for partners, content and creators that the audience you want to reach already likes, and to use them to create new points of contact with the product.',
            },
          ],
        },
        table: {
          caption: 'Five lessons from Kleiner Feigling in Japan, and questions for your own brand',
          head: ['Lesson', 'Kleiner Feigling (from public sources)', 'Question for your brand'],
          rows: [
            ['Product selection', 'Colorful mini bottles, a choice of flavors, a photogenic look', 'Does your product give Japanese consumers something they want to photograph or choose between?'],
            ['Partner model', 'Official agent handling both distribution and branding', 'Will your Japan partner take on presentation and buzz, not only distribution?'],
            ['Channel order', 'Served in clubs and bars first, then retail and convenience stores', 'Where will people first experience your product, and which channel comes next?'],
            ['Occasion language', 'The “0.5th stop” and “1.5th stop”', 'Can you say in one line when and where your product fits into Japanese life?'],
            ['Collaborations and influencers', 'Anime and manga collaborations, a commercial with influencers', 'Which content, events or creators does your target audience already love?'],
          ],
        },
      },
      {
        h2: '9. A checklist before your Japan launch',
        body: [
          'Use this checklist to test the lessons against your own product. You do not need to tick every box, but the items that are hard to answer are usually the ones to work on first.',
        ],
        checklist: {
          title: 'Before you launch in Japan',
          items: [
            'Your product has a look or experience Japanese consumers would want to photograph and share on social media.',
            'You can offer the fun of choosing, through colors, flavors, sizes or variations.',
            'You have confirmed whether your Japan partner will handle branding and buzz, not only import and distribution.',
            'You have decided where people will first experience your product, such as a store, an event or a venue.',
            'You have planned how awareness from that first experience will lead to purchases online or in retail.',
            'You can explain in one line when and where your product fits into Japanese life.',
            'You have considered content, events or influencers that your target audience already likes.',
            'You have a process for labeling influencer posts as advertising, for example with a PR label.',
          ],
        },
        callout: {
          kind: 'caution',
          title: 'Do not copy a case study directly',
          items: [
            'How Kleiner spread also depended on the nature of the product, an alcoholic drink, and on the market at the time. The same order will not fit every product.',
            'For alcoholic drinks in Japan, avoid expressions that suggest drinking by people under 20, and be careful with media that easily reach minors.',
            'Since October 2023, Japan’s stealth marketing rules treat advertising that hides the fact that it is advertising as a problem, so sponsored influencer posts need a clear label.',
          ],
        },
      },
      {
        h2: '10. How Faise Japan can help a similar launch',
        gist: 'We run your marketing in Japan from Tokyo: localization, creators, ads and marketplaces. You keep the product, the stock and the sales channels, and you talk to us in English.',
        photos: [{ key: 'strategyMeeting' }],
        body: [
          'Faise Japan is a Tokyo-based marketing agency for overseas consumer brands in gadgets, lifestyle and beauty and skincare. Three parts of the Kleiner story overlap with what we do: finding the Japanese words and occasions for a product, building awareness where people first experience it, and creating points of contact through Japanese creators and social media.',
          'We run your marketing in Japan, and you keep the product, inventory and sales channels. You keep your current distributor, marketplace listings or online store, and we handle localization, ad creatives and campaigns, and creators in Japan.',
          'Our team works with you in English and does the work in Japanese, with a network of more than 5,000 Japanese influencers across Instagram, TikTok, YouTube and X. Our CEO, Haruto Fukunaga, brings marketing experience from Sony and Katana, a Japanese marketing firm. For Cyspera, a Swiss skincare brand, we sold more than 10,000 units within six months of launch, handling localization, the Japanese online store, ad creatives and campaigns, and influencer marketing. That is one launch, not a result we guarantee.',
          'If you are planning a Japan launch, [contact us](/en/faise-japan#book). Tell us about your product and your plans, and we will reply within 2 business days. For Japanese messaging and pages, see [Japanese localization](/en/faise-japan/services/japanese-localization). A Faise Japan launch example is [Cyspera](/en/faise-japan/case-studies/skincare-launch).',
        ],
      },
      {
        h2: '11. Sources',
        body: [
          'This case study is based on the following public sources, checked on December 11, 2026.',
        ],
        list: [
          'Kleiner Feigling Japanese website: https://www.kleinerfeigling.jp/',
          'GENDA, “GENDA group expands its F&B business: c-Traum, provider of Kleiner, joins the group” (June 27, 2024): https://genda.jp/2024/06/27/genda-announcement-of-acquisition-of-ctraum/',
          'GENDA, notice on additional acquisition of c-Traum shares by share delivery (June 27, 2024, PDF): https://genda.jp/wp-content/uploads/2024/06/%E6%A0%AA%E5%BC%8F%E4%BA%A4%E4%BB%98%E3%81%AB%E3%82%88%E3%82%8B%E6%A0%AA%E5%BC%8F%E4%BC%9A%E7%A4%BE%E3%82%B7%E3%83%88%E3%83%A9%E3%83%A0%E3%81%AE%E6%A0%AA%E5%BC%8F%E8%BF%BD%E5%8A%A0%E5%8F%96%E5%BE%97%E3%81%AB%E9%96%A2%E3%81%99%E3%82%8B%E3%81%8A%E7%9F%A5%E3%82%89%E3%81%9B.pdf',
          'c-Traum press release, Kleiner Feigling named No. 1 shot drink people in their 20s want to drink (July 1, 2025): https://prtimes.jp/main/html/rd/p/000000035.000038364.html',
          'c-Traum press release, “Kleiner” commercial featuring Yoichi Watanabe and popular influencers starts airing (July 12, 2024): https://prtimes.jp/main/html/rd/p/000000024.000038364.html',
          'c-Traum press release, Kleiner Feigling collaboration with the TV anime “The Fable” (April 5, 2024): https://prtimes.jp/main/html/rd/p/000000023.000038364.html',
          'c-Traum press release, Kleiner Feigling THE DOSE and manga collaboration package (April 27, 2022): https://prtimes.jp/main/html/rd/p/000000014.000038364.html',
          'AdverTimes, Kleiner web commercial promotes convenience-store purchase (July 19, 2024): https://www.advertimes.com/20240719/article468068/',
          'Toyo Keizai Online, why shot culture is reviving among young people (January 3, 2025): https://toyokeizai.net/articles/-/849306?page=2',
          'clubberia, Kleiner campaign at The Public Stand (April 23, 2019): https://clubberia.com/ja/news/10869/',
          'Photo credits — Three Kleiner Feigling mini bottles (manufacturer product photo). Photo: Behn / Wikimedia Commons, CC BY-SA 3.0 de (resized): https://commons.wikimedia.org/wiki/File:KF_002_Trio_(S)2.jpg (license: https://creativecommons.org/licenses/by-sa/3.0/de/deed.en)',
          'Photo credits — 30-bottle retail display box (manufacturer product photo). Photo: Behn / Wikimedia Commons, CC BY-SA 3.0 de (resized): https://commons.wikimedia.org/wiki/File:KF_30er_OFFEN_ND.jpg (license: https://creativecommons.org/licenses/by-sa/3.0/de/deed.en)',
          'Photo credits — Hero image (the three-bottle photo scaled onto a white 16:9 canvas). Photo: Behn / Wikimedia Commons, CC BY-SA 3.0 de: https://commons.wikimedia.org/wiki/File:KF_002_Trio_(S)2.jpg (license: https://creativecommons.org/licenses/by-sa/3.0/de/)',
        ],
        callout: {
          kind: 'point',
          title: 'Disclaimer',
          text: 'This article introduces a case based on public information. Faise and Faise Japan are not affiliated with Kleiner Feigling, c-Traum or GENDA. Product and brand names belong to their respective owners. In Japan, alcohol is for people aged 20 and over.',
        },
      },
    ],
    faq: [
      { q: 'When did Kleiner Feigling come to Japan?', a: 'The brand’s Japanese website and GENDA’s June 2024 announcement say that Kleiner, which was born in Germany, came to Japan in 2017. Toyo Keizai Online reported that it began to be served as a shot in clubs and bars and gradually raised its profile.' },
      { q: 'Which company sells Kleiner Feigling in Japan?', a: 'c-Traum (株式会社シトラム). Its press releases describe it as the official agent for Kleiner Feigling, handling import, wholesale and domestic sales. In June 2024, GENDA announced that it would make c-Traum a subsidiary.' },
      { q: 'Why did Kleiner Feigling grow in Japan?', a: 'From public sources, several features stand out: colorful mini bottles and a choice of flavors, a Japanese official agent that handles both distribution and branding, a spread from clubs and bars to retail and convenience stores, occasion language such as the “0.5th stop” and “1.5th stop”, and collaborations with anime and manga plus a commercial featuring influencers. This is an interpretation of public information, not a published strategy.' },
      { q: 'What can overseas brands learn from Kleiner Feigling’s success in Japan?', a: 'Decide first in which Japanese occasion, for whom and how your product will be enjoyed, and expand in order from the places where that occasion happens. Also check whether your Japan partner will handle branding as well as distribution, and whether you can put the Japanese use occasion into a short phrase.' },
      { q: 'Was Faise Japan or Faise involved in bringing Kleiner Feigling to Japan?', a: 'No. Faise and Faise Japan have no relationship with Kleiner Feigling, c-Traum or GENDA. This article is a case study based on public information, and it ends with how Faise Japan can support a similar launch for other overseas brands.' },
    ],
  },
  {
    slug: 'exclusive-license-vs-marketing-only-japan',
    goal: 'entry',
    title: 'Japan Partner: License, Marketing, or Distributor',
    h1: 'Japan partner: license, marketing, or distributor',
    description:
      'How overseas consumer brands can compare three common Japan partner models — a wholesale-purchase distributor, an exclusive license partner that also runs marketing, and a marketing-only agency — by who sells, who creates demand, how the partner is paid, and what to put in the agreement.',
    lead: 'A Japanese distributor asks for exclusive rights. An agency offers to run your marketing. These are different deals, and mixing them up is expensive. This guide compares three partner models and what to settle before you sign.',
    note: 'This is a general comparison of models, not of specific companies. Every agreement is different, so review the final terms with a qualified adviser.',
    summary: [
      'Compare two things before the fees: **who sells** your product and **who creates the demand**.',
      'A distributor buys and resells. A license partner sells and markets. An agency only does the marketing.',
      'Exclusivity can be useful, but limit it by product, channel and time.',
    ],
    published: '2026-12-09',
    updated: '2026-12-28',
    cover: { type: 'typographic' },
    thumbnail: {
      src: '/images/guide/en/thumbs/exclusive-license-vs-marketing-only-japan.jpg',
      alt: 'Hands of business people at a meeting table going through contract documents in a folder, one holding a pen',
      credit: 'Photo: Kampus Production / Pexels',
      sourceLabel: 'Pexels',
      sourceUrl: 'https://www.pexels.com/photo/man-hands-on-table-showing-contract-papers-8815872/',
    },
    sections: [
      {
        h2: '1. Start with two questions: who sells, and who creates demand?',
        gist: 'Don’t start with the money. Ask two things first. Who sells: who holds the stock and runs the shop? And who creates demand: who makes Japanese shoppers want it?',
        photos: [{ key: 'businessCards' }],
        body: [
          'When overseas brands compare Japan partners, the conversation often starts with money. Two questions make the difference clear. Who sells: who holds the stock, owns the storefronts and marketplace accounts, and handles orders and customer support in Japan? And who creates demand: who rewrites your message for Japanese buyers, works with Japanese creators, and runs the campaigns that bring shoppers to the product?',
          'A partner can be strong at one and weak at the other. A distributor with long-standing retail relationships may get your product onto shelves, yet expect you to create the consumer demand that pulls it off them. A marketing agency may produce strong content and campaigns, yet have no role in import or distribution. Neither is a problem if you know it in advance and fill the gap yourself or with another partner. For the broader sequence of entering Japan, see How to enter the Japanese market.',
        ],
        quote: 'Price matters, but it is easier to judge once you know what the partner will actually do.',
      },
      {
        h2: '2. Three common partner models for Japan',
        body: [
          'Most offers an overseas consumer brand receives fall into one of three models, or a mix of them. Here is how they usually differ. If you are still looking for a distributor, see [how to find a distributor or importer in Japan](/en/faise-japan/guide/find-distributor-in-japan).',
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
        gist: 'A Japanese company buys your product at a wholesale price and resells it. It is simple for you. The trade-off is control: you may see less of who buys and how your brand is presented.',
        photos: [{ key: 'warehouse' }],
        body: [
          'In this model, a Japanese company buys your product at a wholesale price and resells it in Japan for its own account. For an overseas brand, the appeal is simplicity: the distributor takes on local sales, and often import and logistics, and you do not need your own Japanese company to sell to it.',
          'The trade-off is usually control and visibility. Because the distributor sells through its own channels, you may see less of who buys your product, how it is presented and which messages are used.',
          'The main point to clarify is marketing. Distribution partners are often strong at trade marketing — retailer relationships, shelf placement, in-store promotions — and less focused on consumer-facing marketing such as Japanese creator content, social media and paid ads aimed at shoppers. If that is the case, many brands pair a distributor with a separate marketing partner. Ask directly what marketing the distributor will do and how it will report results.',
        ],
      },
      {
        h2: '4. The exclusive license partner that also runs marketing',
        gist: 'One partner gets the exclusive right to Japan for a fixed term and runs both the sales channels and the marketing.',
        body: [
          'In this model, you grant a partner an exclusive license for Japan for an agreed term, and the partner runs the launch as one team: sales channels and marketing together. The difference from a pure distribution arrangement is that consumer-facing marketing is part of the partner’s job, not an optional extra.',
          'This model often suits brands that have no presence in Japan yet and want a single point of contact for the market, without setting up a Japanese entity.',
          'Because the rights are exclusive, the agreement deserves close attention. The term, territory, products and channels covered, how the partner is paid, minimum orders or commitments, and how the agreement can be reviewed or ended should all be written down before anything ships. If you already sell in Japan through some channels, exclusivity can often be limited to specific channels rather than the whole market.',
          'For how licensing and distribution fit into a Japan budget, see How much does it cost to enter the Japanese market?',
        ],
      },
      {
        h2: '5. The marketing-only agency',
        gist: 'You keep selling the way you do now, directly or through a distributor. The agency runs the marketing: message, product pages, creators and ads.',
        photos: [{ key: 'crew' }],
        body: [
          'In this model, your sales setup stays as it is. You, or your existing Japanese distributor, continue to sell through your Amazon Japan listings, Rakuten shop, online store or retail partners. The agency runs marketing in Japan: localization of your message and product pages, influencer marketing, ad creatives and paid campaigns.',
          'This model often suits brands that already sell in Japan but whose sales are flat, or that work with a distributor strong on distribution but not on consumer marketing. There is no change of sales partner, and you keep full control over your brand and channels.',
          'The point to plan is coordination. If a distributor runs your storefronts, agree early who updates product pages, who answers customer questions that come from campaigns, and how the results of marketing are shared between you. For how agencies price their work and how to compare them, see How to choose a marketing agency in Japan.',
          'If you are deciding between an agency and a permanent hire, see [Marketing agency in Japan vs hiring a country manager](/en/faise-japan/guide/marketing-agency-vs-country-manager-japan).',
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
        gist: 'Each model moves cost and risk to a different place. A distributor needs little direct spend but pays you less per unit. An agency charges fees, and you keep your margin.',
        photos: [{ key: 'yen' }],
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
        h2: '10. Where Faise Japan fits',
        gist: 'We are the third model: marketing only. We don’t act as a distributor, hold stock or take an exclusive license.',
        body: [
          'Faise Japan is a Tokyo-based marketing team for overseas consumer brands in beauty and consumer tech. Of the models above, we work as the marketing-only partner. We do not act as a distributor, hold inventory or take an exclusive license.',
          'You keep your current distributor, Amazon listings or online store, and we handle localization, creators, ad creatives and campaigns, and e-commerce improvement in Japan. If you already sell here, we review your current channels first and agree who approves what, so the work fits around your existing partners.',
          'Most brands work with us as an ongoing monthly partnership, or start with a one-time project (see the [ways to work with us](/en/faise-japan#how-we-work)). Media spend and creator fees are quoted separately. We confirm the final scope in a written proposal before you sign.',
          'We work with you in English and do the work in Japanese, with a network of more than 5,000 Japanese influencers across Instagram, TikTok, YouTube and X. Our founder, Haruto Fukunaga, brings marketing experience from Sony and Katana, a Japanese marketing firm. For Cyspera, a Swiss skincare brand, we sold more than 10,000 units within six months of launch, handling localization, the Japanese online store, ad creatives and campaigns, and creators for that launch.',
          'If you are weighing partner models, [contact us](/en/faise-japan#book). Tell us about your product and your plans, and we will reply within 2 business days. If you already sell in Japan and growth is slow, start with [grow sales in Japan](/en/faise-japan/grow-sales-in-japan). For a first launch, see [Japan market entry strategy](/en/faise-japan/services/japan-market-entry-strategy). A published Faise Japan result is [Cyspera](/en/faise-japan/case-studies/skincare-launch).',
        ],
        caseStudy: true,
      },
    ],
    faq: [
      { q: 'What is the difference between an exclusive license partner and a distributor in Japan?', a: 'A wholesale-purchase distributor buys your product and resells it through its own channels, and is often focused on trade and logistics. An exclusive license partner that also runs marketing takes on both sales channels and consumer-facing marketing for Japan for an agreed term. What each partner covers depends on the agreement, so confirm the scope in writing.' },
      { q: 'What does marketing-only mean?', a: 'It means you keep your current sales setup (your distributor, Amazon Japan listings or online store), and the agency runs marketing in Japan: localization, ad creatives and campaigns, and creators. It often suits brands that already sell in Japan but want stronger demand.' },
      { q: 'Should we give a Japanese partner exclusive rights?', a: 'Exclusivity can help secure a committed partner for a new entry, but it concentrates your Japan business in one company. Consider limiting it by channel, product or period, linking renewal to agreed measures, and having the agreement reviewed by a qualified legal adviser.' },
      { q: 'Can we keep our distributor and still use a marketing agency in Japan?', a: 'Yes. In a marketing-only arrangement, your distributor continues to sell and the agency runs marketing alongside it. Agree early who updates product pages, who handles customer questions from campaigns and how results are shared.' },
      { q: 'Do we need a Japanese company to work with a Japan partner?', a: 'Not to start. A partner in Japan can act as the importer, and overseas companies can work with distributors or agencies from abroad. Whether an entity makes sense later depends on your volume and plans.' },
      { q: 'How do we start with Faise Japan?', a: 'To start, send us a message through the contact form on the Faise Japan page. We reply within 2 business days.' },
    ],
  },
  {
    slug: 'japan-market-entry-cost',
    goal: 'entry',
    title: 'How Much Does It Cost to Enter the Japanese Market?',
    h1: 'How much does it cost to enter the Japanese market?',
    description:
      'What it really costs an overseas brand to enter Japan: the cost lines in a market entry budget, which fees and taxes are published (Amazon Japan, Rakuten, import consumption tax, incorporation), what a Japanese subsidiary adds according to JETRO, and how the partnership model you choose changes who pays for what.',
    lead: 'There is no single price for entering Japan. Listing on Amazon from abroad and opening a Tokyo office are different projects. This guide shows which costs you can look up, which ones you choose, and who pays for what.',
    note: 'Figures come from the official sources named in each section, as of December 2026. Fees, taxes and exchange rates change, so check the current pages before you build your budget.',
    summary: [
      'Three choices set the budget: a Japanese company or not, which channels, and how much you spend on creating demand.',
      'Marketplace fees and import taxes are published. **You can check them today.**',
      'You don’t need a Japanese company to start. Prove demand first, and add fixed costs later.',
    ],
    published: '2026-12-08',
    updated: '2026-12-28',
    cover: { type: 'typographic' },
    thumbnail: {
      src: '/images/guide/en/thumbs/japan-market-entry-cost.jpg',
      alt: 'Japanese yen banknotes (10,000, 5,000 and 1,000 yen) with yen coins on a light grey surface',
      credit: 'Photo: Qing Luo / Pexels',
      sourceLabel: 'Pexels',
      sourceUrl: 'https://www.pexels.com/photo/japanese-currency-yen-banknotes-and-coins-29916084/',
    },
    sections: [
      {
        h2: '1. Why there is no single price for entering Japan',
        gist: 'Budgets for Japan run from a few thousand dollars to millions. Both can be right, because they describe different projects.',
        photos: [{ key: 'skytree' }],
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
        photos: [{ key: 'charts' }],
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
        gist: 'Some costs are fixed by a platform or by law. You can check these yourself, today, without asking anyone for an estimate.',
        photos: [{ key: 'laptopDesk' }],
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
        gist: 'No, you don’t have to start with a Japanese company. You can sell on Japanese marketplaces from abroad, and a partner in Japan can handle import and certification.',
        photos: [{ key: 'tokyoBay' }],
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
          'Whatever the model, ask for a written proposal that lists every cost line, the term, the channels covered and how either side can review or end the agreement. For how to compare partners, see How to choose a marketing agency in Japan. If you are deciding between hiring an agency and a country manager, see [Marketing agency in Japan vs hiring a country manager](/en/faise-japan/guide/marketing-agency-vs-country-manager-japan).',
          'At Faise Japan, you keep your current setup (your distributor, Amazon listings or online store), and we run localization, creators, ad creatives and campaigns in Japan. Most brands work with us as an ongoing monthly partnership, or start with a one-time project (see the [ways to work with us](/en/faise-japan#how-we-work)). Media spend and creator fees are quoted separately. We confirm the final scope in a written proposal before you sign.',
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
        photos: [{ key: 'planningDesk' }],
        body: [
          'A practical way to keep a Japan budget under control is to release it in stages, each one answering a question before the next spend:',
        ],
        ordered: true,
        list: [
          'Validate. Check fit, price range and competitors before committing. This step is market and competitor research, localized creative concepts and small-scale campaign testing.',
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
        h2: '9. How Faise Japan can help',
        gist: 'We run your marketing in Japan from Tokyo: localization, creators, ads and marketplaces. You keep the product, the stock and the sales channels, and you talk to us in English.',
        body: [
          'Faise Japan is a Tokyo-based marketing agency for overseas consumer brands. We work with you in English and run the work in Japanese: localization, influencer marketing with a network of more than 5,000 Japanese creators across Instagram, TikTok, YouTube and X, ad creatives and paid campaigns, Amazon Japan and Rakuten management, Japanese online stores and retail expansion. If you need help with import or certification, we can discuss external partners.',
          'Our CEO, Haruto Fukunaga, brings marketing experience from Sony and Katana, a Japanese marketing firm. For [Cyspera, a Swiss skincare brand](/en/faise-japan/case-studies/skincare-launch), we sold more than 10,000 units within six months of launch, handling localization, the Japanese online store, ad creatives and campaigns, and influencer marketing. If you are building a Japan budget, [contact us](/en/faise-japan#book). Tell us about your product and your plans, and we will reply within 2 business days. For the planning work, see [Japan market entry strategy](/en/faise-japan/services/japan-market-entry-strategy).',
        ],
        caseStudy: true,
      },
    ],
    faq: [
      { q: 'How much does it cost to enter the Japanese market?', a: 'There is no standard figure. It depends on whether you set up a Japanese company, which channels you sell through and how much you invest in Japanese content, creators and ads. Published costs such as marketplace fees and import taxes can be checked on official pages; the larger, variable part is demand generation and operations.' },
      { q: 'Do we need a Japanese company to sell in Japan?', a: 'Not to start. Overseas companies can sell on Japanese marketplaces from abroad — Rakuten describes a direct route without a Japanese entity for eligible countries — and a Japanese partner can handle import, certification and sales. A subsidiary makes sense once volume justifies fixed costs.' },
      { q: 'What does it cost to set up a company in Japan?', a: 'JETRO’s model for a two-person base puts company establishment and related filings at about US$6,200 for a subsidiary and about US$4,500 for a branch, before capital, office, hiring, visas and housing. The registration and license tax alone has a minimum of ¥150,000 for a kabushiki kaisha and ¥60,000 for a godo kaisha.' },
      { q: 'How much does a marketing agency in Japan cost?', a: 'It depends on the agency type, the channels and the scope. Agencies charge retainers, project fees, a share of ad spend, performance fees or a mix, and some partners take an exclusive license and earn from product sales instead. Ask for a proposal that lists every cost line before you sign.' },
      { q: 'How much does Faise Japan charge?', a: 'It depends on your goals, market readiness and scope of work. We offer a 3-Month Japan Growth Plan and project-based services. We confirm the scope and cost in a written proposal before you commit. Media spend, creator fees and other external costs are quoted separately.' },
    ],
  },
  {
    slug: 'sell-on-rakuten-japan',
    goal: 'sell',
    title: 'How to Sell on Rakuten Ichiba as an Overseas Brand',
    h1: 'How to sell on Rakuten Ichiba as an overseas brand',
    description:
      'Can a foreign company sell on Rakuten Ichiba? What Rakuten officially requires of overseas merchants (direct contract or service partner, Japanese-language operations, logistics, compliance), how fees and onboarding work, how to bring buyers to your shop, and how Rakuten fits with Amazon Japan and Makuake.',
    lead: 'Yes, you can open a shop on Rakuten Ichiba without a Japanese company if your country is eligible. Opening is the easy part. This guide covers the two official routes, the requirements and what makes a shop sell.',
    note: 'Based on Rakuten’s official pages for overseas merchants as of December 2026. Rules and fees can change, so always check the current pages.',
    summary: [
      'There are two routes: **a direct contract** for eligible countries, or a **Rakuten service partner**.',
      'You don’t need a Japanese company for the direct route, but you do need **highly proficient Japanese**.',
      'Expect about **one and a half months** from application to opening.',
    ],
    published: '2026-12-07',
    updated: '2026-12-28',
    cover: { type: 'typographic' },
    thumbnail: {
      src: '/images/guide/en/thumbs/sell-on-rakuten-japan.jpg',
      alt: 'Miniature shopping cart with a small cardboard parcel on a laptop keyboard, next to a paper shopping bag and gift boxes, with "ONLINE SHOPPING" on the screen',
      credit: 'Photo: Nataliya Vaitkevich / Pexels',
      sourceLabel: 'Pexels',
      sourceUrl: 'https://www.pexels.com/photo/brown-cardboard-box-on-stainless-steel-shopping-cart-6214474/',
    },
    sections: [
      {
        h2: '1. What Rakuten Ichiba is, and how it differs from Amazon Japan',
        gist: 'Rakuten Ichiba is an online shopping mall. You run your own shop inside it, with your own storefront, pages and promotions, and customers collect Rakuten points.',
        photos: [{ key: 'platformPhone' }],
        body: [
          'Rakuten Ichiba is a Japanese online shopping mall. Each merchant runs its own shop inside the mall, with its own storefront, product pages, shop policies and promotions, and Rakuten points are part of how customers shop. Rakuten’s overseas-merchant FAQ describes its approach as brand-focused: a brand can build a customized official shop that serves both for sales and for brand awareness.',
          'That is the main practical difference from Amazon Japan. On Amazon, the product listing is the center and many sellers can share one product page. On Rakuten, the shop is the center: you design the pages, plan campaigns and talk to your customers as a store. That gives a brand more room to tell its story, and it also means more operating work, all in Japanese. If you are also considering Amazon, see How to sell on Amazon Japan. For a side-by-side comparison of the two marketplaces, see [Amazon Japan vs Rakuten](/en/faise-japan/guide/amazon-japan-vs-rakuten-for-overseas-brands).',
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
        gist: 'You can ship from abroad or keep stock in Japan. Japanese shoppers are used to fast, careful delivery, so plan delivery times, packaging and returns before you choose.',
        photos: [{ key: 'boxes' }],
        body: [
          'Rakuten’s FAQ describes two ways to deliver orders: international shipment from your existing warehouses, using your own courier or Rakuten’s partners, or Japan domestic fulfillment, where you import stock into Japan and can use Rakuten’s own fulfillment service, Rakuten Super Logistics (requirements apply). Japanese shoppers are used to fast, careful delivery, so think about delivery times, packaging and returns before you choose.',
          'Compliance comes before marketing. Electrical products may need PSE marking, devices with Bluetooth or Wi-Fi need Giteki certification, and cosmetics and food have their own rules. Japan’s Ministry of Economy, Trade and Industry (METI) also explains that since December 25, 2025, overseas businesses that sell products covered by the PS-mark product safety laws directly to Japanese consumers — for example through online malls — must file a notification, meet the technical standards and appoint a domestic administrator in Japan. See our guide PSE and Giteki basics.',
          REG_NOTE,
        ],
      },
      {
        h2: '5. Fees and onboarding time',
        gist: 'Rakuten publishes its fees for overseas merchants, and they differ by contract and plan. Use the current page and a quote, not a number from a blog.',
        photos: [{ key: 'yen' }],
        body: [
          'Rakuten publishes its fees for overseas merchants on its "How to open a shop on Rakuten" page. For the direct contract they include a registration fee, a monthly fixed fee on an annual contract, sales-based system fees, a Rakuten Super Points fee, a system enhancement fee and, if you use it, Rakuten Super Affiliate fees. Service-partner costs vary by partner. Fees differ by contract and plan and can change, so use Rakuten’s current page and quote — not a number from a blog — when you build your budget. Also budget for advertising, content, Japanese operations and logistics, which are usually where most of the effort goes.',
          'On timing, Rakuten says it takes about one and a half months from submitting an application to opening a shop: about two to four weeks of screening, then about three to four weeks of store setup in RMS — registering items in Japanese, uploading company information, setting return and shipping policies and building the storefront. Product certification and Japanese content take longer than that if they are not ready, so start them first.',
        ],
      },
      {
        h2: '6. A shop is not a sales plan: bringing buyers to your store',
        photos: [{ key: 'wrapping' }],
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
          'A common pattern for a new product is to test demand with a crowdfunding launch (see Launching on Makuake as an overseas brand), then open Amazon Japan and Rakuten once the project has delivered. Brands with an established product often start with one marketplace plus their own Japanese online store, then add the other marketplace once pages and reviews are in place. Keep pricing consistent across channels so none of them undercuts the others. For the bigger picture, see How to enter the Japanese market. For a broader comparison of Amazon Japan, Rakuten, Makuake and other channels, see [Japan e-commerce and crowdfunding channels compared](/en/faise-japan/guide/japan-ecommerce-channels-comparison).',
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
        h2: '9. How Faise Japan can help',
        gist: 'We run your marketing in Japan from Tokyo: localization, creators, ads and marketplaces. You keep the product, the stock and the sales channels, and you talk to us in English.',
        body: [
          'Faise Japan is a Tokyo-based marketing team for overseas brands. We run your marketing in Japan, and you keep the product, inventory and sales channels. We handle localization, creators, content and ads, including Amazon Japan and Rakuten. If you need help with logistics, import or certification, we can discuss external partners.',
          'For a Rakuten shop, that means Japanese product pages, [Amazon Japan and Rakuten](/en/faise-japan/services/amazon-japan-rakuten) management, ad creatives and paid campaigns, and Japanese creators from our network of more than 5,000 influencers who bring buyers to the shop. Our CEO, Haruto Fukunaga, brings marketing experience from Sony and Katana, a Japanese marketing firm. For [Cyspera, a Swiss skincare brand](/en/faise-japan/case-studies/skincare-launch), we sold more than 10,000 units within six months of launch. If the shop is already live and sales are flat, see [grow sales in Japan](/en/faise-japan/grow-sales-in-japan). [Contact us](/en/faise-japan#book) and we will discuss how Rakuten could fit your plan.',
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
    goal: 'sell',
    title: 'How to Launch on Makuake as an Overseas Brand',
    h1: 'How to launch on Makuake as an overseas brand',
    description:
      'Makuake for overseas brands: who can apply, the 20% fee and what you receive, documents, review time, exclusivity, and two real campaigns compared.',
    lead: 'Yes, an overseas company can launch on Makuake, after a review. You need a Japanese page, support in Japanese and delivery inside Japan. Makuake keeps 20% of what you raise, plus tax.',
    logo: { src: '/images/guide/makuake-logo.svg', alt: 'Makuake', w: 123, h: 24, note: 'Makuake and its logo belong to Makuake, Inc. This is an independent guide by Faise Japan, not an official Makuake page.' },
    summary: [
      'Makuake is a pre-order platform for new products. It is not a donation site, and it is not a permanent store.',
      'The fee is 20% of the amount raised, before tax. On ¥5M raised, about ¥3.9M is left before product, shipping and advertising.',
      'Overseas owners need, in principle, a registered company, a Japanese page, support in Japanese and delivery within Japan.',
      'You can’t sell the same product anywhere else in Japan from the start of the project until every reward has been delivered.',
      'Two campaigns we have published raised ¥32.4M and ¥3.32M. The number of backers was not even double. The price of the product made most of the difference.',
    ],
    cta: {
      title: 'Is your product right for Makuake?',
      body: 'Tell us what it is, what it costs and whether it is already sold in Japan. We’ll reply within 2 business days with an honest view.',
    },
    published: '2026-12-07',
    updated: '2026-12-28',
    cover: { type: 'typographic' },
    thumbnail: {
      src: '/images/guide/en/thumbs/makuake-japan-launch.jpg',
      alt: 'Photographer seen from behind shooting a product photo of desserts on a white tabletop backdrop in a small studio',
      credit: 'Photo: Luis Quintero / Pexels',
      sourceLabel: 'Pexels',
      sourceUrl: 'https://www.pexels.com/photo/back-view-of-man-taking-a-photo-of-a-product-12811304/',
    },
    sections: [
      {
        h2: 'What Makuake is',
        gist: 'Makuake is a Japanese site where people pay in advance for products that are not on general sale yet. It answers a question surveys can’t: will people in Japan pay for this?',
        photos: [{ key: 'unboxing' }],
        body: [
          'Makuake is a Japanese site where people pay in advance for products that are not on general sale yet. A project runs for a fixed period, and the maker delivers afterwards. For an overseas brand, it answers a question that surveys can’t: will people in Japan pay for this?',
          'The result is also public. Anyone can see how much a project raised and how many people backed it, which helps later when you talk to shops, media and distributors. For how to write and send a Japanese press release, see [PR in Japan for overseas brands](/en/faise-japan/guide/pr-in-japan-for-overseas-brands).',
        ],
        facts: {
          caption: 'Makuake in numbers (members, projects and total as of March 2026)',
          items: [
            { value: '3.4M+', label: 'Registered members', source: 'Makuake', href: 'https://lp-mk-2.makuake.com/article/075' },
            { value: '50,000+', label: 'Projects so far', source: 'Makuake', href: 'https://lp-mk-2.makuake.com/article/075' },
            { value: '¥120 billion+', label: 'Raised in total', source: 'Makuake', href: 'https://lp-mk-2.makuake.com/article/075' },
            { value: '20%', label: 'Fee on the amount raised, before tax', source: 'Makuake legal notice', href: 'https://www.makuake.com/pages/legal/' },
          ],
        },
      },
      {
        h2: 'Can an overseas company apply?',
        gist: 'In some cases, yes. A review comes first, and in principle only companies can list from overseas, not individuals.',
        body: [
          'In some cases, yes. Makuake’s help page for [project owners living overseas](https://mkhelp.makuake.com/hc/ja/articles/13897544711065) says that listing is possible depending on the conditions, and that a review comes first. In principle, only companies can list from overseas, not individuals.',
        ],
        checklist: {
          title: 'What Makuake asks of overseas owners',
          items: [
            'You can edit and manage the project page in Japanese.',
            'You can answer users in Japanese.',
            'You deliver only to addresses in Japan.',
            'The product has the certifications it needs to be sold in Japan, or will have them.',
            'You submit a company registration document and Makuake’s review sheet for overseas projects.',
          ],
        },
        callout: {
          kind: 'point',
          title: 'What this means in practice',
          text: 'You don’t necessarily need a company in Japan, but you do need people who can work in Japanese and a way to deliver inside Japan. Decide who does both before you apply.',
        },
      },
      {
        h2: 'What it costs, and what you receive',
        gist: 'Makuake takes 20% of the money raised, before tax, and only when a project succeeds. Supporters also pay their own 2.2% service charge at checkout.',
        photos: [{ key: 'yen' }],
        body: [
          'Makuake’s [legal notice](https://www.makuake.com/pages/legal/) sets the fee at 20% of the amount supporters pay, before tax. It is charged when a project succeeds. Supporters also pay Makuake their own service charge of 2.2% before tax for each purchase, so your price is not exactly what they see at checkout.',
          'The table shows the arithmetic for an example project. It assumes 10% consumption tax on the fee. Ask your tax adviser how tax applies to a company based outside Japan.',
        ],
        table: {
          caption: 'Example: what is left from ¥5,000,000 raised',
          head: ['Item', 'Amount'],
          rows: [
            ['Amount raised', '¥5,000,000'],
            ['Makuake fee, 20%', '−¥1,000,000'],
            ['Consumption tax on the fee, 10%', '−¥100,000'],
            ['Left for you', '¥3,900,000'],
            ['Still to pay from this', 'Product, import, delivery in Japan, page production, creators and ads'],
          ],
        },
        callout: {
          kind: 'tip',
          title: 'Check one unit before you check the total',
          text: 'Take your early-supporter price, keep 78% of it, then subtract the product, import and delivery cost of one unit. If little is left, the project may be worth doing as a test, but it won’t pay for its own advertising.',
        },
      },
      {
        h2: 'What two real campaigns show',
        fold: ['lessons'],
        gist: 'Two campaigns we have published, side by side. They show how to read a Makuake result, not what yours will be.',
        photos: [{ key: 'caseEarbuds', caption: '¥32.4M raised, 630 supporters' }, { key: 'caseGaming', caption: '¥3.32M raised, 361 supporters' }],
        body: [
          'We have published two finished campaigns: [AI translation earbuds](/en/faise-japan/case-studies/translation-earbuds) and a [gaming power bank](/en/faise-japan/case-studies/gaming-power-bank). Side by side, they show how to read a Makuake result. Two projects are examples, not a rule.',
        ],
        table: {
          caption: 'Two completed Makuake campaigns',
          head: ['', 'Translation earbuds', 'Gaming power bank', 'Difference'],
          rows: [
            ['Amount raised', '¥32.4M', '¥3.32M', 'About 9.8×'],
            ['Backers', '630', '361', 'About 1.7×'],
            ['Average per backer', 'About ¥51,000', 'About ¥9,200', 'About 5.6×'],
            ['Funding goal', 'About ¥300,000', '¥100,000', 'About 3×'],
            ['Share of the goal', '108×', '33×', 'Not worth comparing'],
          ],
        },
        lessons: {
          caption: 'How we read this',
          items: [
            { title: 'Price did more than reach', text: 'The earbuds raised almost ten times as much with fewer than twice the backers. Before you ask how to reach more people, ask what one supporter will spend.' },
            { title: 'Ignore the percentage', text: 'Both goals were low, so both percentages look spectacular. Compare yen and people instead.' },
            { title: 'A few hundred people is a useful answer', text: '361 people paying in advance is evidence you can show to a shop. You don’t need thousands.' },
          ],
        },
      },
      {
        h2: 'The exclusivity rule that surprises brands',
        gist: 'While the project runs, and until every reward is delivered, you can’t sell the same product anywhere else in Japan. Already on Amazon Japan? Then Makuake is probably not your next step.',
        body: [
          'From the start of the project until every reward has been delivered, the same product must not be sold through any other channel in Japan. That covers marketplaces, shops and other crowdfunding sites. If you are already on Amazon Japan, Makuake is probably not your next step.',
          'If a Japanese importer runs the project for you, Makuake’s guide to [selling overseas products](https://lp-mk-2.makuake.com/article/078) adds three conditions, listed below. The first one is a contract, so read it carefully before you sign.',
        ],
        checklist: {
          title: 'When an importer lists your product',
          items: [
            'An exclusive agreement for the Japanese market, with a copy sent to Makuake.',
            'A clear statement on the page that the product is imported.',
            'No sales of the same product elsewhere until delivery is complete. The importer is also expected to act against parallel imports.',
          ],
        },
        callout: {
          kind: 'caution',
          title: 'Before you sign the exclusive agreement',
          text: 'Limit it by product, channel and time. An agreement written for one campaign should not hand over Japan for years. Our guide to [partner models in Japan](/en/faise-japan/guide/exclusive-license-vs-marketing-only-japan) explains the options.',
        },
      },
      {
        h2: 'Documents, review and timing',
        fold: ['list'],
        gist: 'Every project passes three reviews: the company, the delivery plan and the wording of the page. Certification can take longer than the review, so start with the documents.',
        photos: [{ key: 'binder' }],
        body: [
          'Every project passes three reviews: the company, whether the product can really be delivered, and the wording of the page. Makuake says this takes [about two to three weeks once every document is ready](https://lp-mk-2.makuake.com/article/079). Getting certified can take longer than the review itself, so start with the documents.',
          'Makuake’s own advice is to apply when [the final sample is finished and the certifications are in place](https://lp-mk-2.makuake.com/article/080). You can ask earlier, but the real preparation starts at that point. The two guides below cover the most common certificates.',
        ],
        table: {
          caption: 'Extra evidence by product type',
          head: ['Product', 'What Makuake may ask for'],
          rows: [
            ['Electronics', 'Documents for the Electrical Appliance and Material Safety Act (PSE) and the Radio Act (Giteki)'],
            ['Cosmetics and quasi-drugs', 'Licences and approvals under the Pharmaceutical and Medical Device Act'],
            ['Food', 'Licences under the Food Sanitation Act'],
            ['Any imported product', 'The exclusive agreement with the maker'],
          ],
        },
        list: [
          '[PSE and Giteki certification](/en/faise-japan/guide/pse-giteki-japan)',
          '[Launching a beauty brand in Japan](/en/faise-japan/guide/launch-beauty-brand-japan)',
        ],
      },
      {
        h2: 'Choose the project type',
        body: [
          'Makuake offers [two types of project](https://mkhelp.makuake.com/hc/ja/articles/13796227510425). The choice decides what happens if you miss your goal.',
        ],
        table: {
          caption: 'All or Nothing or All in',
          head: ['', 'All or Nothing', 'All in'],
          rows: [
            ['If you miss the goal', 'Supporters are refunded and no fee is charged', 'You receive the money, minus the fee'],
            ['Your duty to deliver', 'Only if the goal is reached', 'Always'],
            ['Choose it when', 'You need a minimum order to produce', 'You will produce anyway'],
          ],
        },
      },
      {
        h2: 'Step by step',
        photos: [{ key: 'crew' }],
        body: ['A listing alone does not bring buyers. Plan the page, the audience and the weeks after the project together.'],
        steps: [
          { title: 'Check that the product qualifies', text: 'New to Japan, legal to sell here, and not on sale in another Japanese channel.' },
          { title: 'Decide who does what in Japan', text: 'Project owner, importer, customer support and delivery. Write one name next to each.' },
          { title: 'Work out one unit', text: 'Early-supporter price, minus the fee, product, import and delivery.' },
          { title: 'Prepare the documents and apply', text: 'Certificates first, because the review can’t finish without them.' },
          { title: 'Write the page for Japan', text: 'Put the idea in the first line and the use in the main picture. Explain who made it and why. A translated product sheet leaves most questions open.' },
          { title: 'Build an audience before day one', text: 'Open a Japanese social account, brief creators, and prepare ads that point to the page. Label every paid or gifted post as advertising.' },
          { title: 'Plan the week after it ends', text: 'Late visitors will look for the product. Decide where they can leave their details until sales can start after delivery.' },
        ],
      },
      {
        h2: 'When Makuake is the wrong choice',
        body: [
          'Makuake is good at one thing: finding out whether people will pay for something new. For other goals, start elsewhere. See [Amazon Japan](/en/faise-japan/guide/sell-on-amazon-japan), or [all the main channels compared](/en/faise-japan/guide/japan-ecommerce-channels-comparison) with their fees.',
        ],
        table: {
          caption: 'Makuake or another channel',
          head: ['If this is true', 'Better first step'],
          rows: [
            ['The product is already sold in Japan', 'Improve that channel first'],
            ['You need sales this month', 'Amazon Japan or your own store'],
            ['People buy it often, at a low price', 'A marketplace such as Amazon, Rakuten or Qoo10'],
            ['Your margin can’t absorb a 20% fee and an early price', 'Your own store, with a small test'],
            ['It is new, needs explaining and has a clear story', 'Makuake'],
          ],
        },
      },
      {
        h2: 'How Faise Japan helps',
        gist: 'We plan and run the marketing around the launch: the Japanese page, the social account, creators, ads and the store that comes next. You keep the product and the stock.',
        photos: [{ key: 'caseGamingResult', caption: 'The finished page of the second campaign above.' }],
        body: [
          'We plan and run the marketing around a Makuake launch: the Japanese page and message, the social account, creators, ads, and the store that comes afterwards. You keep the product and the stock. We don’t act as your importer, and we can discuss external partners for import and certification.',
          'See our [PR and crowdfunding service](/en/faise-japan/services/japan-pr-crowdfunding), the [AI translation earbuds case study](/en/faise-japan/case-studies/translation-earbuds), or [tell us about your product](/en/faise-japan#book) and ask whether Makuake is the right first step.',
          'The Makuake conditions in this guide were checked on its official pages on December 25, 2026, and may change.',
          REG_NOTE,
        ],
      },
    ],
    faq: [
      { q: 'Can a foreign company use Makuake?', a: 'Yes, after a review. Makuake asks for a Japanese page, support in Japanese, delivery within Japan and the certifications the product needs. In principle, only registered companies can list from overseas.' },
      { q: 'What percentage does Makuake take?', a: '20% of the amount supporters pay, before tax, when the project succeeds. With 10% consumption tax on the fee, about 78% is left before product, delivery and advertising costs.' },
      { q: 'How long does it take to launch on Makuake?', a: 'Makuake says the review takes about two to three weeks once every document is ready. Certification, the page and the audience need to be prepared around that, so start with the documents.' },
      { q: 'Can we sell on Amazon Japan during a Makuake project?', a: 'Not the same product. Makuake asks owners not to sell it through other channels from the start of the project until every reward has been delivered.' },
      { q: 'What happens if the project does not reach its goal?', a: 'With All or Nothing, supporters are refunded and no fee is charged. With All in, you receive the money minus the fee and must deliver the product.' },
      { q: 'Does Makuake accept English pages?', a: 'A Japanese page is required, and you must be able to answer users in Japanese.' },
    ],
  },
  {
    slug: 'japan-market-entry',
    goal: 'entry',
    title: 'How to Enter the Japanese Market, Step by Step',
    h1: 'How to enter the Japanese market, step by step',
    description:
      'A step-by-step guide to Japan market entry for overseas consumer brands from Faise Japan: checking product fit, regulations and certification, how to be present in Japan without your own entity, choosing a partner model, localization, the first sales channel, building trust with Japanese creators, budgeting and choosing who helps you.',
    lead: 'You don’t need an office in Japan to start selling here. You do need to make a few decisions in the right order. These eight steps are the ones that matter most for beauty, lifestyle and gadget brands.',
    summary: [
      'You don’t need your own company in Japan to start.',
      'Check the rules for your product **before** you produce or ship anything.',
      'Start with one channel, earn reviews, and only then scale.',
    ],
    published: '2026-11-12',
    updated: '2026-12-28',
    cover: { type: 'typographic' },
    thumbnail: {
      src: '/images/guide/en/thumbs/japan-market-entry.jpg',
      alt: 'Shoppers seen from behind walking along a busy shopping street in Tokyo lined with stores and tall buildings',
      credit: 'Photo: Faheem Ahamad / Pexels',
      sourceLabel: 'Pexels',
      sourceUrl: 'https://www.pexels.com/photo/bustling-tokyo-street-scene-with-shoppers-40248803/',
    },
    sections: [
      {
        h2: '1. The short answer: eight steps, in this order',
        gist: 'Most launches that stall did one step too early: production before certification, exclusive rights before a test, or a translated page with no reviews.',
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
        gist: 'Japanese shoppers research before they buy. They read ingredients, specifications and reviews, and they notice packaging and after-sales support.',
        body: [
          'Japanese consumers tend to research carefully before buying. They read ingredient lists, specifications and reviews, and they notice details such as packaging, instructions and after-sales support. For how shoppers decide before they buy, see [Japanese consumer behavior for overseas brands](/en/faise-japan/guide/japanese-consumer-behavior-overseas-brands).',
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
        gist: 'Most brands don’t start with their own company. But someone in Japan has to import, sell and answer customers, and in some categories hold a license.',
        photos: [{ key: 'traveller' }],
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
        gist: 'Ask every partner two questions: who sells the product in Japan, and who creates the demand? Fees are easier to judge once you know.',
        photos: [{ key: 'businessCards' }],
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
        gist: 'Pick one or two channels where your buyers already shop. Add more once you have reviews and a sales record.',
        photos: [{ key: 'onlineCart' }],
        body: [
          'You do not need every channel on day one. Pick one or two where your buyers already shop, learn from them, and add channels once you have reviews and a sales record.',
          'Each channel has its own rules and fees, so check the official seller pages before you commit. Our detailed guides cover each one. For a side-by-side look at Amazon Japan, Rakuten, Qoo10, Yahoo! Shopping, Makuake and your own store, see [Japan e-commerce and crowdfunding channels compared](/en/faise-japan/guide/japan-ecommerce-channels-comparison). For a step-by-step plan to enter the Japan ecommerce market, read [Japan ecommerce market entry](/en/faise-japan/guide/japan-ecommerce-market-entry).',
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
        gist: 'Expect more lines than you think: certification, import, content, creators, ads and marketplace fees. Some are paid once, others every month.',
        photos: [{ key: 'yen' }],
        body: [
          'A Japan budget has more lines than most brands expect: certification and labeling, import and logistics, localization and content, creator fees, ad spend, marketplace fees and partner fees. Some are one-time, others recur every month.',
          'Agree in advance which numbers you will watch for each channel, and review them on a fixed schedule. Our guide [How much does it cost to enter the Japanese market?](/en/faise-japan/guide/japan-market-entry-cost) breaks down each cost line with links to official sources.',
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
        gist: 'You will meet trading companies, import specialists and marketing agencies. Some cover one step, others combine several. Compare them on what they do each week.',
        photos: [{ key: 'teamLaugh' }],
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
        h2: '12. How Faise Japan helps brands enter Japan',
        gist: 'We run your marketing in Japan from Tokyo: localization, creators, ads and marketplaces. You keep the product, the stock and the sales channels, and you talk to us in English.',
        body: [
          'Faise Japan is a Tokyo-based marketing agency for overseas consumer brands in gadgets, lifestyle and beauty. We work with you in English and do the work in Japanese.',
          'We run your marketing in Japan, and you keep the product, inventory and sales channels. We handle localization, ad creatives and campaigns, and creators, with a network of more than 5,000 Japanese influencers across Instagram, TikTok, YouTube and X. If you need help with logistics, import or certification, we can discuss external partners.',
          'Our CEO, Haruto Fukunaga, brings marketing experience from Sony and from Katana, a Japanese marketing firm, where he led marketing for the Immersive Fort Tokyo theme park.',
          'For [Cyspera, a Swiss skincare brand](/en/faise-japan/case-studies/skincare-launch), we sold more than 10,000 units within six months of launch, handling localization and positioning, the Japanese online store, ad creatives and paid campaigns, and influencer marketing.',
          'If you are considering Japan, [contact us](/en/faise-japan#book). Tell us about your product and your plans, and we will reply within 2 business days. For the work itself, see [Japan market entry strategy](/en/faise-japan/services/japan-market-entry-strategy).',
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
      { q: 'How do we start with Faise Japan?', a: 'To start, send us a message through the contact form on the Faise Japan page. We reply within 2 business days.' },
    ],
  },
  {
    slug: 'influencer-marketing-japan',
    goal: 'promote',
    title: 'Influencer Marketing in Japan: Costs, Platforms & How It Works (2026)',
    h1: 'Influencer marketing in Japan: costs, platforms and how it works',
    description:
      'How influencer marketing in Japan works for overseas brands: what creators charge and why, which platforms to use, how to pick creators, and Japan’s ad-disclosure rule. For brands hiring creators.',
    lead: 'There is no standard price for a Japanese influencer. The fee depends on who the creator is, what they make and where you use it. This guide gives the published ranges, the extra costs and a way to plan a first budget.',
    summary: [
      '**There is no fixed price list.** Published per-post ranges for the same follower tier differ by several times between sources, so treat them as rough references, not quotes.',
      'Five things move the price: **creator size and engagement, platform and format, number of posts, usage rights, and who sits between you and the creator** (talent agency, casting agency, campaign agency).',
      'Budget more than the creator fee: **usage rights for ads, product shipping, agency or casting fees, production and reporting** are often separate lines.',
      'Choose the pricing model to match the goal: fixed fee for a defined post, gifting for early reviews, performance-based for sales-linked pay, and an ambassador deal for long-term trust.',
      '**Posts that are ads must be clearly marked as ads.** Since October 2023, hidden advertising is a violation of Japan’s misleading-representations law, and the advertiser is the party regulated.',
    ],
    summaryVariant: 'cards',
    closing: {
      title: 'Key takeaways',
      items: [
        'Price — No standard list; published ranges are third-party estimates that vary widely',
        'Drivers — Creator size and engagement, platform and format, volume, usage rights, agency layers',
        'Separate lines — Usage rights, exclusivity, shipping, casting or agency fees, production, ad boosting, reporting',
        'Models — Fixed fee, gifting, performance-based, ambassador, or a mix',
        'Rules — Mark ads clearly; keep claims accurate',
      ],
    },
    published: '2026-11-12',
    updated: '2026-12-28',
    cover: { type: 'typographic' },
    thumbnail: {
      src: '/images/guide/en/thumbs/influencer-marketing-japan.jpg',
      alt: 'Smartphone on a tripod with a ring light set up in a home kitchen with a laptop, ready for filming content',
      credit: 'Photo: Anna Shvets / Pexels',
      sourceLabel: 'Pexels',
      sourceUrl: 'https://www.pexels.com/photo/smartphone-on-a-tripod-and-a-laptop-on-a-kitchen-counter-12674084/',
    },
    sections: [
      {
        h2: 'What influencer marketing in Japan means for a brand',
        gist: 'A company pays Japanese creators, or gives them a product, so they introduce it to people in Japan. This page is for the brand that pays.',
        photos: [{ key: 'homeCreator' }],
        body: [
          'Influencer marketing in Japan means a company pays, or gifts a product to, Japanese creators so they introduce it to people in Japan. This page is for the brand making that decision: what it costs, how the fee is set, and which lines are billed separately. It does not explain how a person becomes a creator.',
          'That work is what [Faise Japan](/en/faise-japan) does for overseas brands. Instagram has its own steps in [Instagram marketing in Japan for overseas brands](/en/faise-japan/guide/japanese-instagram-marketing-overseas-brands). A product that became widely known after entering Japan is covered in [how Yogibo won in Japan](/en/faise-japan/guide/yogibo-japan-success-case).',
        ],
      },
      {
        h2: 'What influencer marketing in Japan costs: the public numbers',
        body: [
          'Several agencies and data providers publish per-post ranges for Japan. They are useful for orientation, but they are estimates from vendors that sell influencer services, not market-wide statistics.',
          'The micro-influencer tier (roughly 10,000 to 100,000 followers) shows the problem clearly. Four public guides give four different ranges for one sponsored post.',
        ],
        table: {
          caption: 'Published per-post ranges for micro-influencers (about 10K–100K followers), by source',
          head: ['Source', 'Range for one sponsored post', 'Note'],
          rows: [
            ['StarNgage (July 2026)', '¥30,000–¥200,000', 'Sponsored post; video is listed separately at ¥50,000–¥300,000'],
            ['RePrompt (updated October 2026)', '¥30,000–¥300,000', 'Reference fee per post'],
            ['Rakubo (April 2026, Japanese)', '¥30,000–¥300,000', 'Also cites about ¥2–6 per follower as a common basis'],
            ['Hashi Media (updated January 2026)', '¥100,000–¥400,000', 'Instagram post; TikTok video listed at ¥150,000–¥500,000'],
          ],
        },
        callout: {
          kind: 'point',
          title: 'How to read these numbers',
          text: 'The sources define tiers differently and mix creator fees with agency margins. Use them to sanity-check a proposal, then **ask for every cost line in writing**. We do not publish a price list here because the right figure depends on your product, creators and rights.',
        },
      },
      {
        h2: 'What drives the price of a creator campaign',
        body: [
          'Follower count is only the starting point. Public guides agree that engagement, content format and usage terms can change a quote materially.',
        ],
        table: {
          caption: 'The main cost drivers and what to ask about each',
          head: ['Driver', 'How it affects price', 'What to ask'],
          rows: [
            ['Creator size and engagement', 'Larger and more engaged audiences cost more. Rakubo cites about ¥2–6 per follower as a common basis, and unin cites ¥1–3 per follower as a creator’s own base fee.', 'Average views and saves, not only followers'],
            ['Platform and format', 'A YouTube video usually takes more work than an Instagram Story. Short videos are often priced above feed posts.', 'Which format fits the product?'],
            ['Number of creators and posts', 'More creators means more fees and more coordination.', 'One large creator or many smaller ones?'],
            ['Usage rights', 'Running a post as an ad or on a product page is usually agreed separately.', 'Where, for how long, in which media?'],
            ['Layers between you and the creator', 'Talent agencies, casting agencies and campaign agencies can each add a margin.', 'Who is paid what, and for which work?'],
            ['Timing', 'unin notes that busy periods such as before White Day or Christmas can push fees up.', 'Is the date flexible?'],
          ],
        },
        image: {
          src: '/images/guide/en/influencer-marketing-japan/creator-filming.jpg',
          alt: 'A mirrorless camera on a tripod with its screen showing a woman presenting food in a kitchen, the same woman blurred in the background',
          caption: 'A creator’s fee reflects the work behind the post: planning, filming, editing and the audience they have built.',
          creditText: 'Photo: Mikael Blomkvist / Pexels',
          creditUrl: 'https://www.pexels.com/photo/4152607/',
          width: 1067,
          height: 1600,
        },
      },
      {
        h2: 'Pricing models: fixed fee, gifting, performance-based and ambassador',
        body: [
          'Most Japan campaigns use one of the models below, or a mix. The best model depends on what you want from the campaign.',
        ],
        table: {
          caption: 'Common pricing models for influencer campaigns in Japan',
          head: ['Model', 'How it works', 'Good for', 'Watch out for'],
          rows: [
            ['Fixed fee per post or video', 'You pay an agreed fee for a defined deliverable', 'Reaching a specific audience on a set date', 'Fee is paid whatever the result'],
            ['Gifting and reviews', 'Creators receive the product and post an honest review', 'New products that need early reviews; small creators', 'Not every creator accepts product only; gifted posts still need ad disclosure'],
            ['Performance-based', 'Pay depends on results such as sales through a tracked link or code', 'Brands with a store or marketplace that can track orders', 'Creators choose whether to accept; reporting must be set up first'],
            ['Ambassador or retainer', 'A long-term relationship with a few creators', 'Building trust over time', 'Needs a clear scope and renewal terms'],
            ['Hybrid', 'A fixed fee plus a bonus or commission', 'Balancing certainty and results', 'More contract detail to agree'],
          ],
        },
        callout: {
          kind: 'tip',
          title: 'Gifting is not free of rules',
          text: 'StarNgage notes that small creators, especially nano-influencers, often accept product-only deals for new overseas brands, while more creators now ask for defined cash rates. Whichever route you take, a gifted post can still count as an ad (see the disclosure section below).',
        },
      },
      {
        h2: 'What is usually billed separately',
        body: [
          'A creator fee rarely covers everything. Overseas brands tend to underestimate the lines around it, so ask for them to be listed one by one.',
        ],
        list: [
          '**Usage rights (secondary use):** running a creator’s post as an ad, on your site or in stores. Hashi Media says paid-ad rights typically add 30–100% to the base fee, and Rakubo gives a similar 30–100% range depending on use, period and media.',
          '**Exclusivity:** a commitment not to promote competitors for a period. Hashi Media cites 20–50% depending on duration.',
          '**Casting and agency fees:** selecting creators, briefing, content checks and management. Rakubo cites 10–30% for direction fees and Hashi Media 15–25%. unin describes stacked margins from talent, casting and campaign agencies.',
          '**Product shipping:** samples to creators in Japan, including from overseas stock.',
          '**Production and translation:** filming or editing support if the creator does not handle it, and a Japanese brief.',
          '**Ad boosting:** the media budget to promote the best posts on Instagram, TikTok or YouTube is separate from creator fees.',
          '**Ad-disclosure handling:** checking that posts are clearly labeled and that claims are accurate.',
          '**Reporting:** collecting results and reporting them to you in English.',
        ],
        image: {
          src: '/images/guide/en/influencer-marketing-japan/packing-shipment.jpg',
          alt: 'Hands wrapping a product in tissue paper inside a cardboard shipping box on a wooden table',
          caption: 'Product samples, shipping and the work around the post are separate lines in a realistic budget.',
          creditText: 'Photo: Kampus Production / Pexels',
          creditUrl: 'https://www.pexels.com/photo/7857523/',
          width: 1600,
          height: 1068,
        },
        facts: {
          caption: 'Add-on ranges published by third parties (not Faise Japan prices)',
          items: [
            { value: '+30–100%', label: 'Usage rights for paid ads, on top of the base fee', source: 'Hashi Media', href: 'https://hashimedia.com/influencer-marketing-in-japan-2026/' },
            { value: '+20–50%', label: 'Category exclusivity, depending on duration', source: 'Hashi Media', href: 'https://hashimedia.com/influencer-marketing-in-japan-2026/' },
            { value: '10–30%', label: 'Agency direction fee on top of creator fees', source: 'Rakubo (Japanese)', href: 'https://www.rakubo.co.jp/2026/04/30/influencer-marketing-cost-2026/' },
            { value: '+30–50%', label: 'Managed campaign margin, depending on the service', source: 'unin', href: 'https://unin.agency/en/services/creator-pricing/' },
          ],
        },
      },
      {
        h2: 'Disclosure rules: Japan’s stealth marketing regulation',
        gist: 'Every paid or gifted post must be recognizable as an ad. The rule has applied since October 1, 2023, and the advertiser is responsible.',
        photos: [{ key: 'labelCheck' }],
        body: [
          'Since October 1, 2023, advertising that hides the fact that it is an ad is a violation of Japan’s Act against Unjustifiable Premiums and Misleading Representations. The Consumer Affairs Agency says this covers ads that companies ask or instruct influencers to post, including SNS posts and review posts.',
          'The regulated party is the advertiser, not the influencer. The agency says expressions such as “広告” (ad), “宣伝”, “プロモーション” and “PR”, or a sentence such as “posted with a product provided by Company A”, can make it clear. For video, it considers it desirable to show the label throughout, and a label placed only in a reply thread is often not clear enough.',
          'For violations, the agency can order the advertiser to correct the misleading impression and prevent a recurrence.',
          'For labels, wording and a brief checklist, see [Influencer disclosure rules in Japan](/en/faise-japan/guide/influencer-disclosure-rules-japan). For real campaigns, see [influencer marketing examples in Japan](/en/faise-japan/guide/influencer-marketing-examples-japan).',
        ],
        callout: {
          kind: 'caution',
          title: 'Plan disclosure into the brief and the budget',
          items: [
            'Paid posts and posts based on provided products can both be treated as the advertiser’s own representation.',
            'Put the required label and wording in the brief, and check posts after they go live.',
            'Claims must be accurate, and categories such as cosmetics have their own limits on what can be said.',
          ],
        },
      },
      {
        h2: 'How to plan the budget for a first campaign',
        gist: 'Treat the first campaign as a test. Published suggestions run from ¥50,000–¥300,000 for a few nano-influencers to ¥10–30 million for a full 90-day program.',
        body: [
          'A first campaign is a test. Rakubo suggests that a small test with one to three nano-influencers can run at about ¥50,000–¥300,000, and Hashi Media suggests that a serious 90-day program for a foreign brand needs a much larger budget, ¥10–30 million, with paid amplification layered on top. The gap shows how much depends on scope.',
          'Rather than anchor on a number, work backwards from the goal.',
        ],
        flow: {
          caption: 'A budgeting path for an overseas brand’s first influencer campaign',
          items: [
            { title: 'Set the goal', text: 'Reviews, awareness or sales' },
            { title: 'List the cost lines', text: 'Fees, rights, shipping, agency, ads' },
            { title: 'Run a small test', text: 'A few creators, tracked results' },
            { title: 'Scale what works', text: 'Add creators and ad boosting' },
            { title: 'Reuse the content', text: 'Ads, product pages, retailers' },
          ],
        },
      },
      {
        h2: 'Which platforms matter in Japan',
        photos: [{ key: 'platformPhone' }],
        body: [
          'The main platforms for product discovery in Japan overlap with other markets, but how people use them differs. Choose the platform by your category and who you want to reach.',
        ],
        table: {
          caption: 'How major platforms are typically used for products in Japan',
          head: ['Platform', 'Typical use', 'Good for'],
          rows: [
            ['Instagram', 'Visual discovery, saving posts, short videos', 'Beauty, skincare, lifestyle goods'],
            ['TikTok', 'Short videos that spread quickly', 'Products with a visible effect or a clear “wow” moment'],
            ['YouTube', 'Longer reviews and explanations', 'Gadgets and products that need detailed explanation'],
            ['X', 'Real-time conversation and word of mouth', 'Launches, gadgets, products with a fan community'],
          ],
        },
      },
      {
        h2: 'How to choose Japanese creators',
        gist: 'Follower count is a weak signal. Check whether the creator’s audience matches your buyers, and whether followers trust what they recommend.',
        body: [
          'Follower count alone is a weak signal. What matters is whether the creator’s audience matches your customers and whether followers trust their recommendations. In Japan, careful and honest reviews tend to work better than aggressive selling.',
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
        h2: 'Examples of influencer marketing in Japan',
        gist: 'Posts work best when they show the product in daily life and explain it in detail: a skincare routine, a product at home, a gadget being unboxed.',
        photos: [{ key: 'casePower', caption: 'For a portable power station brand, 100+ creators showed the product in real situations.' }],
        body: [
          'The influencer posts that work best in Japan usually show the product in daily life and explain it in detail. Typical examples include a beauty creator showing a skincare routine and the texture of a product, a lifestyle creator using a product at home or while travelling, and a tech creator unboxing a gadget and explaining its features on YouTube.',
          'One example is the Japan launch of Cyspera, a Swiss skincare brand, which sold more than 10,000 units within six months.',
        ],
        caseStudy: true,
      },
      {
        h2: 'Working with a Japanese influencer marketing agency',
        body: [
          'Without a Japanese team, most overseas brands work with an agency in Japan. A good agency brings its own creator network, briefs creators in Japanese, checks content against Japanese rules and reports results in English.',
          'Ask how many creators they work with in your category, how they choose them, and how they measure sales, not just reach. For the step before that, see [how to find and vet influencers in Japan](/en/faise-japan/guide/find-influencers-in-japan-for-brands). For a broader view, see our guide on how to choose a marketing agency in Japan.',
        ],
        checklist: {
          title: 'Before you brief creators or an agency',
          items: [
            'Your goal for the campaign: reviews, awareness or sales',
            'Which creator fee, rights and agency lines each quote includes',
            'Where and for how long content may be reused as ads',
            'How samples will reach creators in Japan, and who pays shipping',
            'The ad label wording and who checks it',
            'How results will be tracked and reported',
          ],
        },
        image: {
          src: '/images/guide/en/influencer-marketing-japan/review-footage.jpg',
          alt: 'A hand holding a camera’s flip-out screen showing a person on a sofa, with the camera mounted on a tripod',
          caption: 'Agree on what you will review, and when, before filming starts.',
          creditText: 'Photo: Wolf Art / Pexels',
          creditUrl: 'https://www.pexels.com/photo/40057914/',
          width: 1067,
          height: 1600,
        },
      },
      {
        h2: 'Make creator content work beyond the post',
        gist: 'A post fades quickly. Agree from the start that you can reuse it, with the creator’s permission and a clear label.',
        body: [
          'A single post fades quickly. The brands that get the most from Japanese creators plan for the content to be reused, with the creator’s permission and proper disclosure. That is also why usage rights belong in the budget from the start.',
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
        h2: 'How Faise Japan runs influencer marketing in Japan',
        gist: 'We work with a network of more than 5,000 Japanese influencers. We choose them, brief them in Japanese, check every post and report to you in English.',
        photos: [{ key: 'crew' }],
        body: [
          'Faise Japan is a Tokyo-based marketing and influencer agency with a network of more than 5,000 Japanese influencers across Instagram, TikTok, YouTube and X. Our CEO, Haruto Fukunaga, brings marketing experience from Sony and from Katana, where he led marketing for the Immersive Fort Tokyo theme park.',
          'For [Cyspera, a Swiss skincare brand](/en/faise-japan/case-studies/skincare-launch), we cast Japanese influencers and managed their content alongside the Japanese online store and paid ads, and sold more than 10,000 units within six months of launch. That is one launch, not a result we guarantee.',
          'We run your marketing in Japan, and you keep the product, inventory and sales channels. We handle creators together with localization and ads. Most brands work with us as an ongoing monthly partnership, or start with a one-time project (see the [ways to work with us](/en/faise-japan#how-we-work)). Media spend and creator fees are quoted separately. See also [influencer marketing in Japan](/en/faise-japan/influencer-marketing) and our guides on the total cost of entering Japan, marketing in Japan, Makuake and Rakuten.',
          'If you are planning influencer marketing in Japan, [contact us](/en/faise-japan#book). Tell us about your product and your plans, and we will reply within 2 business days.',
        ],
      },
      {
        h2: 'Sources',
        body: [
          'Price figures in this guide are quoted from the third-party sources below, as of December 12, 2026. They are published estimates, not Faise Japan prices, and they change over time.',
        ],
        list: [
          'Consumer Affairs Agency (Japan), Stealth marketing is a violation of the Act against Unjustifiable Premiums and Misleading Representations from October 1, 2023 (Japanese): https://www.caa.go.jp/policies/policy/representation/fair_labeling/stealth_marketing',
          'Consumer Affairs Agency (Japan), Q&A on stealth marketing (Japanese): https://www.caa.go.jp/policies/policy/representation/fair_labeling/faq/stealth_marketing',
          'DLA Piper, Consumer protection in Japan: new law prohibits stealth marketing (July 2023): https://www.dlapiper.com/en/insights/publications/2023/07/consumer-protection-in-japan-new-law-prohibits-stealth-marketing',
          'StarNgage, How much do influencers charge in Japan? Complete rate card (July 2026): https://starngage.com/plus/en-us/blog/how-much-do-influencers-charge-in-japan-complete-rate-card',
          'RePrompt, Influencer marketing costs in Japan: a budget guide for international brands (updated October 2026): https://reprompt.jp/en/japan-market/insights/japan-influencer-cost',
          'Rakubo, Influencer campaign cost benchmarks 2026 (April 30, 2026, Japanese): https://www.rakubo.co.jp/2026/04/30/influencer-marketing-cost-2026/',
          'Hashi Media, Guide to influencer marketing in Japan (updated January 2026): https://hashimedia.com/influencer-marketing-in-japan-2026/',
          'unin, How creator pricing works in Japan: https://unin.agency/en/services/creator-pricing/',
          'Photo credits — Photo: Mikael Blomkvist / Pexels (Pexels License): https://www.pexels.com/photo/4152607/',
          'Photo credits — Photo: Kampus Production / Pexels (Pexels License): https://www.pexels.com/photo/7857523/',
          'Photo credits — Photo: Wolf Art / Pexels (Pexels License): https://www.pexels.com/photo/40057914/',
          'Photo credits — Thumbnail: Anna Shvets / Pexels (Pexels License): https://www.pexels.com/photo/smartphone-on-a-tripod-and-a-laptop-on-a-kitchen-counter-12674084/',
        ],
        callout: {
          kind: 'point',
          title: 'Disclaimer',
          text: REG_NOTE,
        },
      },
    ],
    faq: [
      { q: 'How much do Japanese influencers charge per post?', a: 'There is no standard price. Public guides give very different ranges for the same tier: for micro-influencers (about 10,000–100,000 followers), published figures run from ¥30,000 to ¥400,000 per post depending on the source. Treat these as rough references and ask for a written quote.' },
      { q: 'What costs extra on top of the creator fee?', a: 'Usage rights for ads, exclusivity, product shipping, casting or agency fees, production support, ad-boosting budget and reporting are often separate lines. Ask for each one to be listed.' },
      { q: 'Is gifting enough, or do we need to pay creators?', a: 'Small creators sometimes accept product-only deals, but more creators now ask for defined fees. Either way, a post based on provided products can still count as an ad and should be labeled.' },
      { q: 'Do Japanese influencers need to disclose sponsored posts?', a: 'Yes. Since October 2023, ads that hide the fact that they are ads violate Japan’s misleading-representations law. The advertiser is the regulated party, so label posts clearly with wording such as “PR” or “広告” and keep claims accurate.' },
      { q: 'Should we work with large or small influencers in Japan?', a: 'It depends on the goal. Large creators reach many people quickly, while smaller creators with a close audience can drive trust and detailed reviews. Many launches combine both.' },
      { q: 'Can we run influencer marketing in Japan without a Japanese team?', a: 'Yes, by working with a partner in Japan who handles creator selection, Japanese briefing, content checks and reporting. Faise Japan works with a network of more than 5,000 Japanese influencers across Instagram, TikTok, YouTube and X.' },
    ],
  },
  {
    slug: 'launch-beauty-brand-japan',
    goal: 'industry',
    title: 'How to Launch a Beauty or Skincare Brand in Japan | Faise Japan',
    h1: 'How to launch a beauty or skincare brand in Japan: a step-by-step guide for overseas brands',
    description:
      'A step-by-step guide for overseas beauty and skincare brands entering Japan: who must hold the cosmetics license under the PMD Act, Japanese labels, the 56 permitted cosmetic claims, the stealth marketing rule, reviews and creators, which channels to start with, a launch sequence, a checklist and a case study.',
    lead: 'Japanese shoppers may already be asking for your skincare. But you can’t simply ship cosmetics to Japan and list them. This guide covers the rules, the buyers, the channels and the right order.',
    summary: [
      '**Two tracks run together:** a licensed company in Japan takes responsibility for your cosmetics, while marketing builds reviews and creator proof.',
      '**Claims are limited:** cosmetics may use only a defined list of 56 effect claims, in ads, product pages and creator posts alike.',
      '**Start online, prove demand, then scale:** creators and reviews first, ads on what works, retail later.',
    ],
    summaryVariant: 'cards',
    closing: {
      title: 'Key takeaways',
      items: [
        'Responsibility — A company in Japan with a cosmetics marketing license must stand behind every product',
        'Labels — Japanese labels with the full ingredient list, checked before you print',
        'Claims — Stay within the permitted cosmetic claims and label every sponsored post',
        'Demand — Texture, routine and reviews persuade Japanese buyers more than bold promises',
        'Order — Online first, creators and reviews next, ads on proven content, retail once demand is clear',
      ],
    },
    published: '2026-11-12',
    updated: '2026-12-28',
    cover: { type: 'typographic' },
    thumbnail: {
      src: '/images/guide/en/thumbs/launch-beauty-brand-japan.jpg',
      alt: 'Unbranded skincare products: amber dropper bottles, cream jars with wooden lids and a soap bar arranged on linen in soft daylight',
      credit: 'Photo: Polina (@polina-kovaleva) / Pexels',
      sourceLabel: 'Pexels',
      sourceUrl: 'https://www.pexels.com/photo/photo-of-containers-8101520/',
    },
    sections: [
      {
        h2: '1. What does it take to launch a beauty brand in Japan?',
        body: [
          '**Short answer: two things at once. A licensed company in Japan must take legal responsibility for your products, and your marketing must earn trust from some of the most careful beauty shoppers anywhere.**',
          'Most overseas brands think about the second track first: creators, Instagram, Amazon. But the first track decides whether you can sell at all, whose name is on the label and what you are allowed to say.',
          'We call these the regulatory track and the demand track. They are handled by different people, but they share one plan, because your label, your claims and your launch date all depend on both.',
        ],
        flow: {
          caption: 'Two tracks, one launch',
          items: [
            { title: 'Responsible company', text: 'Who holds the cosmetics license in Japan' },
            { title: 'Formula and label', text: 'Ingredients checked, Japanese label' },
            { title: 'Claims', text: 'What ads and creators may say' },
            { title: 'Proof', text: 'Creators, reviews, product page' },
            { title: 'Sales', text: 'Online first, then wider' },
          ],
        },
        image: {
          src: '/images/guide/en/launch-beauty-brand-japan/unbranded-skincare-bottles.jpg',
          alt: 'Three unbranded soft skincare tubes in pale blue, olive and beige standing on a white table in diagonal sunlight',
          caption: 'Before a bottle reaches a Japanese shopper, a company in Japan has to take responsibility for what is inside it and what its label says.',
          creditText: 'Photo: Hanna Pad / Pexels',
          creditUrl: 'https://www.pexels.com/photo/close-up-shot-of-cosmetic-products-8533222/',
          width: 1600,
          height: 1067,
        },
      },
      {
        h2: '2. Who can legally sell your cosmetics in Japan?',
        gist: 'Only a company in Japan with a cosmetics marketing license (化粧品製造販売業許可) can put imported cosmetics on the market. It takes responsibility for quality and safety.',
        photos: [{ key: 'lab' }],
        body: [
          '**Short answer: only a company that holds a cosmetics marketing license (化粧品製造販売業許可) in Japan can place imported cosmetics on the Japanese market.** That company takes responsibility for the product’s quality and safety.',
          'According to JETRO, Japan’s trade promotion agency, importing and selling cosmetics requires this license, issued by the prefecture where the company’s responsible office is. A separate manufacturing license (化粧品製造業許可) is needed for the site that packages, labels or stores imported cosmetics.',
          'For an overseas brand, the practical question is who that company will be. The options below are general patterns, not legal advice, and the right choice depends on your products and how much control you want in Japan.',
        ],
        table: {
          caption: 'Common ways overseas beauty brands cover the license in Japan',
          head: ['Route', 'How it works', 'Questions to ask'],
          rows: [
            ['A Japanese company that already holds the license', 'It files the paperwork and its name appears on the label as the responsible company', 'Who controls notifications, labels and stock? What happens if you change partners?'],
            ['Your own Japanese company with its own license', 'You set up an entity in Japan and meet the license requirements yourself', 'Do you have the time, staff and qualified people the license requires?'],
            ['A marketing partner alongside the license holder', 'The license holder handles the regulated work; a marketing team builds demand', 'Is it clear who does what, and who approves claims?'],
          ],
        },
        callout: {
          kind: 'point',
          title: 'Cosmetic or quasi-drug?',
          text: 'Products that claim effects beyond what cosmetics may claim can fall into the **quasi-drug (医薬部外品)** category, which needs approval. **Decide the category with a specialist before you plan messages**, because it changes both the paperwork and what you can say.',
        },
      },
      {
        h2: '3. What must your formula and Japanese label include?',
        photos: [{ key: 'whiteBottles' }],
        body: [
          '**Short answer: the formula must meet Japan’s Standards for Cosmetics, and the container needs Japanese labeling that includes the full ingredient list.**',
          'JETRO explains that a cosmetic which meets the Standards for Cosmetics and lists all ingredients does not need individual approval; instead, the license holder notifies the prefecture before sale. The foreign manufacturer’s details are also notified to the Ministry of Health, Labour and Welfare (MHLW).',
          'JETRO also lists what goes on the direct container or packaging, such as the responsible company’s name, the product name and the lot number, and, in principle, all ingredient names. False or misleading labeling is prohibited.',
        ],
        table: {
          caption: 'What to check before your first shipment',
          head: ['Item', 'What to check', 'Who usually handles it'],
          rows: [
            ['Ingredients', 'Every ingredient is allowed under Japan’s Standards for Cosmetics', 'License holder, with your formula data'],
            ['Product notification', 'Filed for each product before sale', 'License holder'],
            ['Foreign manufacturer', 'Your factory’s details notified to MHLW', 'License holder, with your details'],
            ['Japanese label', 'Responsible company, product name, lot number, full ingredient list', 'License holder and the labeling site'],
            ['Product name and copy', 'The Japanese name and package text match what was notified', 'Your team, the license holder and marketing'],
          ],
        },
        callout: {
          kind: 'tip',
          title: 'Fix the Japanese product name early',
          text: 'Your Japanese product name appears on the label, the store page, Amazon and creator briefs. **Agree on it before notification and printing**, so you do not have to change it everywhere later.',
        },
      },
      {
        h2: '4. What can you claim in ads and creator posts?',
        gist: 'You can only claim effects from an official list of 56 items. The same limit applies to ads, product pages and creator posts.',
        photos: [{ key: 'labelCheck' }],
        body: [
          '**Short answer: cosmetics may only use effect claims from a list set by the MHLW, which has had 56 items since 2011, and the same limits apply to ads, product pages and influencer posts.**',
          'The list covers claims such as keeping skin moisturized, preventing dryness or giving skin a smooth feel. Claims beyond it, for example treating a skin condition, are not allowed for cosmetics. This is regulated under the Pharmaceuticals and Medical Devices Act (PMD Act, 薬機法).',
          'Since October 1, 2023, Japan also treats ads that hide the fact that they are ads as a violation of the Act against Unjustifiable Premiums and Misleading Representations. The Consumer Affairs Agency says the advertiser, not the influencer, is the regulated party.',
        ],
        callout: {
          kind: 'caution',
          title: 'Plan claims before you brief anyone',
          items: [
            'Translate your global claims, then check each one against Japanese rules. Many global claims cannot be used as they are.',
            'Write the permitted wording into every creator brief, and check posts before and after they go live.',
            'Label sponsored and gifted posts clearly, for example with “広告” (ad) or “PR”.',
            'Rules depend on the exact product and wording. Have your claims checked by a specialist in Japanese cosmetics regulation before launch.',
          ],
        },
        quote: 'In Japan, the strongest beauty marketing rarely makes big promises. It shows the texture, the routine and real reviews.',
      },
      {
        h2: '5. How do Japanese beauty buyers decide what to try?',
        body: [
          '**Short answer: they research. Ingredients, texture, how a product fits their routine and what other people say all matter before a first purchase.** A public example of that proof-first path is [how Korean cosmetics and VT Cosmetics grew in Japan](/en/faise-japan/guide/korean-cosme-japan-success-case).',
          'Japanese beauty shoppers often discover products through creators they trust on Instagram, TikTok and YouTube, and many read reviews closely, including on review platforms such as @cosme. For a new overseas brand, the first goal is credible proof.',
          'Because claims are limited, content that **shows** works better than content that **promises**: how the texture spreads, how much to use, when in the routine it goes, and how it feels after a week.',
        ],
        list: [
          '**Creators whose skin concerns match your product**, chosen by audience fit and engagement, not follower count alone.',
          '**Texture and how-to content** made in Japanese, for Japanese routines and seasons.',
          '**Early reviews** on your store and marketplace pages, so the first visitors are not looking at an empty page.',
          '**Clear practical detail:** full ingredients in Japanese, size, price in yen and where to buy.',
        ],
        image: {
          src: '/images/guide/en/launch-beauty-brand-japan/cream-on-arm-texture.jpg',
          alt: 'Two raised arms against a grey wall in soft daylight, one hand spreading a dab of white cream along the forearm, sleeves of a salmon robe with a crane pattern',
          caption: 'Showing texture and how a product is used tells Japanese buyers more than bold claims, which cosmetics rules limit anyway.',
          creditText: 'Photo: Thirdman / Pexels (cropped)',
          creditUrl: 'https://www.pexels.com/photo/smearing-arm-with-cream-in-natural-light-7219899/',
          width: 1600,
          height: 2000,
        },
        callout: {
          kind: 'point',
          title: 'Go deeper',
          text: 'Our [guide to influencer marketing in Japan](/en/faise-japan/guide/influencer-marketing-japan) covers fees and what is billed separately, and our [Instagram marketing guide](/en/faise-japan/guide/japanese-instagram-marketing-overseas-brands) explains when to open a Japanese account.',
        },
      },
      {
        h2: '6. Which sales channels should a beauty brand start with?',
        body: [
          '**Short answer: most overseas beauty brands start online, where they can test demand and collect reviews, and move into retail once they have a sales record in Japan.**',
          'Online channels let you learn fast: which products sell, what customers ask and which creator content leads to orders. Retail buyers in Japan will also want to see that record before they give you shelf space.',
          'You do not need every channel on day one. Pick one or two, make the Japanese pages strong, and add the next channel when the first one works. Our guides cover [Japan ecommerce entry](/en/faise-japan/guide/japan-ecommerce-market-entry), [Amazon Japan](/en/faise-japan/guide/sell-on-amazon-japan), [Rakuten Ichiba](/en/faise-japan/guide/sell-on-rakuten-japan) and [Makuake](/en/faise-japan/guide/makuake-japan-launch) in detail.',
        ],
        table: {
          caption: 'Common channels for launching beauty products in Japan',
          head: ['Channel', 'Role in the launch'],
          rows: [
            ['Your own online store', 'Brand experience, customer data and repeat purchases'],
            ['Amazon Japan', 'Broad reach and convenient purchasing; reviews matter'],
            ['Rakuten Ichiba', 'Large marketplace with its own shopper base and campaigns'],
            ['Qoo10', 'Popular with beauty shoppers looking for overseas brands'],
            ['Crowdfunding (Makuake)', 'A pre-sale that can test demand before a general launch'],
            ['Specialty and lifestyle stores', 'Physical presence once you have proof of demand'],
          ],
        },
        figure: { img: 'tokyo', caption: 'Retail usually comes after online sales and reviews have proven demand in Japan.' },
      },
      {
        h2: '7. A launch sequence for beauty brands, step by step',
        gist: 'Settle the legal route first. Then localize, build proof with creators and reviews, and only then scale with ads.',
        body: [
          '**Short answer: secure the regulatory route first, then localize, then build proof with creators and reviews, then scale with ads and more channels.** The pace depends on your products, partners and budget.',
          'The steps overlap in practice. Localization can start while the license holder reviews your formula, and creator casting can start before stock arrives. What matters is that no step depends on an unchecked claim or an unfinished label.',
        ],
        steps: [
          { title: 'Regulatory route', text: 'Choose the license holder, check ingredients, decide cosmetic or quasi-drug, prepare the Japanese label.' },
          { title: 'Localization', text: 'Japanese product names, copy, visuals and a product page written for Japanese questions. See our [localization guide](/en/faise-japan/guide/localize-brand-japan).' },
          { title: 'Proof', text: 'Seed products with fitting creators, collect first reviews, label every sponsored post.' },
          { title: 'Scale', text: 'Run the best creator content as ads, send traffic to a Japanese page, and add a second channel.' },
          { title: 'Support and retail', text: 'Answer customers in Japanese, then approach stores with your sales record. See [customer support in Japan](/en/faise-japan/guide/customer-support-japan-overseas-brands).' },
        ],
        checklist: {
          title: 'Before you launch a beauty brand in Japan',
          items: [
            'You know which company in Japan holds the cosmetics license for your products',
            'Every ingredient has been checked against Japan’s Standards for Cosmetics',
            'You have decided, with a specialist, whether each product is a cosmetic or a quasi-drug',
            'The Japanese label and product name are final before printing',
            'Your claims have been rewritten for Japan and checked by an expert',
            'Creator briefs include permitted wording and ad labeling',
            'There is a Japanese page to send people to: your store, Amazon Japan or Rakuten',
            'Someone can answer customer questions in Japanese',
          ],
        },
        callout: {
          kind: 'point',
          title: 'Budget and planning',
          text: 'Our [market entry guide](/en/faise-japan/guide/japan-market-entry) covers the full step-by-step plan, and our [cost guide](/en/faise-japan/guide/japan-market-entry-cost) shows which cost lines to plan for.',
        },
      },
      {
        h2: '8. Example: how Cyspera launched in Japan',
        gist: 'We led the Japan launch of Cyspera, a Swiss skincare brand. It sold more than 10,000 units within six months.',
        photos: [{ key: 'caseCyspera' }],
        body: [
          '**Short answer: we led the Japan launch of Cyspera, a Swiss skincare brand, and sold more than 10,000 units within six months of launch.**',
          'Faise handled localization and positioning, the Japanese online store, ad creatives and paid campaigns, and influencer marketing. The full story is on our [case study page](/en/faise-japan/case-studies/skincare-launch).',
          'That is one launch, not a result we can promise for every brand. What it shows is how the demand-track work in this guide fits together as one team.',
        ],
        facts: {
          caption: 'The launch at a glance',
          items: [
            { value: '10,000+', label: 'units sold within six months of launch', source: 'Faise Japan case study', href: '/en/faise-japan/case-studies/skincare-launch' },
            { value: '4', label: 'areas Faise handled: localization, online store, ads and influencers', source: 'Faise Japan case study', href: '/en/faise-japan/case-studies/skincare-launch' },
          ],
        },
        caseStudy: true,
        table: {
          caption: 'What Faise did for the brand, mapped to the steps in this guide',
          head: ['Step in this guide', 'What Faise did for the brand'],
          rows: [
            ['Localization', 'Adapted the brand message and product information for Japanese consumers'],
            ['Channel', 'Built and ran the Japanese online store'],
            ['Scale', 'Produced the ad creatives in-house and ran the paid campaigns'],
            ['Proof', 'Cast Japanese influencers and planned and managed their content'],
          ],
        },
      },
      {
        h2: '9. How Faise Japan can help',
        gist: 'Much of our work is with beauty, skincare and fashion brands, and we have supported more than 40 product launches in Japan.',
        photos: [{ key: 'crew' }],
        body: [
          'Faise Japan is a Tokyo-based marketing agency for overseas consumer brands. **Much of our work is with beauty, skincare and fashion brands**, and we have supported more than 40 product launches in Japan.',
          'We work with a network of more than 5,000 Japanese influencers, run Japanese Instagram accounts in-house, shoot ad creatives with our own crew and build Japanese online stores. We also manage Amazon Japan and Rakuten listings and support crowdfunding launches on Makuake. Our CEO, Haruto Fukunaga, brings marketing experience from Sony and from Katana, where he led marketing for the Immersive Fort Tokyo theme park, and spent seven years of his childhood in the United States.',
          'We run your marketing in Japan, and you keep the product, inventory and sales channels. We handle localization, creators, ad creatives and campaigns. If you need help with logistics, import or certification, we can discuss external partners. We are a marketing team, not a law firm, so regulatory decisions should be confirmed with a specialist. To start, [contact us](/en/faise-japan#book). Tell us about your product and your plans, and we will reply within 2 business days. You can also read more on the [Faise Japan page](/en/faise-japan) and on [K-beauty and cosmetics marketing in Japan](/en/faise-japan/industries/k-beauty-cosmetics-marketing).',
        ],
        table: {
          caption: 'Who does what on a beauty launch with Faise Japan',
          head: ['Task', 'Your team', 'Faise Japan'],
          rows: [
            ['Formula data, claims you use globally, approvals', 'Provide and approve', 'Adapt messages for Japan'],
            ['License holder, notifications and labels', 'Decide with the license holder and specialists', 'Plan the marketing around it; we can discuss external partners'],
            ['Japanese product pages and online store', 'Review', 'Localize, build and run'],
            ['Creator casting, Japanese briefs and ad labeling', 'Approve the shortlist', 'Select, brief, check and report'],
            ['Ad creatives and paid campaigns', 'Set budget', 'Shoot, run and improve'],
          ],
        },
      },
      {
        h2: 'Sources',
        body: [
          'Rules in this guide are summarized from the public sources below, as checked on December 17, 2026. Facts about the launch are from our own case study. Rules change, so confirm the current versions before you act.',
        ],
        list: [
          'JETRO, Import procedures for cosmetics: Japan (trade and investment Q&A, last updated August 2025, Japanese): https://www.jetro.go.jp/world/qa/04M-010768.html',
          'Ministry of Health, Labour and Welfare (MHLW), Revision of the scope of cosmetic efficacy claims (Notice 0721-1, July 21, 2011, Japanese): https://www.mhlw.go.jp/web/t_doc?dataId=00tb7518&dataType=1',
          'Consumer Affairs Agency (Japan), Stealth marketing is a violation of the Act against Unjustifiable Premiums and Misleading Representations from October 1, 2023 (Japanese): https://www.caa.go.jp/policies/policy/representation/fair_labeling/stealth_marketing',
          'Faise Japan, Case study: Cyspera sold 10,000+ units in Japan in six months: https://www.faise-inc.com/en/faise-japan/case-studies/skincare-launch',
          'Photo credits — Thumbnail: Polina (@polina-kovaleva) / Pexels (Pexels License): https://www.pexels.com/photo/photo-of-containers-8101520/',
          'Photo credits — Photo: Hanna Pad / Pexels (Pexels License): https://www.pexels.com/photo/close-up-shot-of-cosmetic-products-8533222/',
          'Photo credits — Photo: Thirdman / Pexels (Pexels License, cropped): https://www.pexels.com/photo/smearing-arm-with-cream-in-natural-light-7219899/',
        ],
        callout: {
          kind: 'point',
          title: 'Disclaimer',
          text: REG_NOTE,
        },
      },
    ],
    faq: [
      { q: 'Can we sell cosmetics in Japan without a Japanese company?', a: 'A company in Japan that holds a cosmetics marketing license must take responsibility for placing your products on the market. Many overseas brands work with a Japanese company that already holds the license rather than setting up their own entity. Confirm the right route for your products with a specialist.' },
      { q: 'Do cosmetics labels need to be in Japanese?', a: 'Yes. Cosmetics sold in Japan need Japanese labeling on the container or packaging, including the responsible company’s name, the product name, the lot number and, in principle, the full ingredient list.' },
      { q: 'What can we claim in ads for skincare in Japan?', a: 'Cosmetics can only use effect claims from a list set by the Ministry of Health, Labour and Welfare, which has 56 items. Stronger effect claims may require the product to be approved as a quasi-drug. The same limits apply to product pages and influencer posts, so have claims checked by a specialist.' },
      { q: 'Which channel should a beauty brand start with in Japan?', a: 'Most overseas beauty brands start online, with their own Japanese store, Amazon Japan, Rakuten or Qoo10, to test demand and collect reviews. Retail usually comes once there is a sales record in Japan.' },
      { q: 'Do influencer posts for cosmetics need to be labeled as ads in Japan?', a: 'Yes. Since October 1, 2023, ads that hide the fact that they are ads violate Japan’s Act against Unjustifiable Premiums and Misleading Representations, and the advertiser is the regulated party. Label sponsored and gifted posts clearly, for example with “広告” or “PR”.' },
      { q: 'Can Faise Japan help launch our skincare brand in Japan?', a: 'Yes. We led the Japan launch of Cyspera, a Swiss skincare brand, which sold more than 10,000 units within six months of launch, and we handle localization, Japanese online stores, creators, ads and marketplaces. Regulatory decisions should be confirmed with a specialist. To start, send us a message through the contact form on the Faise Japan page. We reply within 2 business days.' },
    ],
  },
  {
    slug: 'marketing-in-japan',
    goal: 'promote',
    title: 'Marketing in Japan for Overseas Brands: Strategy, Channels & 90-Day Plan',
    h1: 'Marketing in Japan: how overseas brands build a strategy and choose channels for 2027',
    description: 'How to market products in Japan: define your message, compare LINE, YouTube, Instagram and other channels, plan Japanese content, set a test budget and review results over 90 days.',
    lead: 'An effective Japan marketing strategy explains how your product fits into everyday life in Japan, then tests that message with one product, one main promotional channel and one place to buy. Add channels once Japanese shoppers understand the offer and start purchasing.',
    summary: [
      '**Start with the Japanese customer.** Explain the everyday use and how your product differs from local alternatives.',
      '**Choose channels by role.** Use social and video platforms to introduce the product, and LINE or email to bring buyers back.',
      '**Test for 90 days.** Prepare the Japanese sales page, run small tests, and expand only what produces sales.'
    ],
    summaryVariant: 'cards',
    cta: {
      title: 'Planning your 2027 marketing in Japan?',
      body: 'Tell us about your product, your target customer and whether you already sell in Japan. Faise Japan can help you turn these into a first-quarter marketing plan.'
    },
    published: '2026-11-23',
    updated: '2026-12-31',
    cover: {
      type: 'typographic'
    },
    sections: [
      {
        h2: '1. What should a Japan marketing strategy include?',
        body: [
          'A Japan marketing strategy needs four decisions: who the product is for, why that person would choose it over a product already sold in Japan, where to reach them, and where they can buy it. Write these down before moving your overseas campaigns into Japanese.',
          'A photo taken in a large overseas kitchen, for example, may not show how an appliance fits on a Japanese countertop. Show your product in a setting Japanese buyers recognize, and explain how it differs from what they use now.',
          'Compare your product with several alternatives sold to Japanese customers. Read their Japanese product pages and reviews, and note the questions shoppers raise about size, use, price, delivery and support. Those questions become the basis for your message and your content. See [Japanese consumer behavior](/en/faise-japan/guide/japanese-consumer-behavior-overseas-brands) for more on how shoppers evaluate unfamiliar overseas brands.'
        ],
        flow: {
          caption: 'Four steps in a first Japan marketing plan',
          items: [
            {
              title: 'Define the buyer',
              text: 'Choose one customer group and one everyday situation.'
            },
            {
              title: 'Set the message',
              text: 'State the everyday benefit and the difference from alternatives.'
            },
            {
              title: 'Prepare the sale',
              text: 'Open one sales channel with a complete Japanese product page.'
            },
            {
              title: 'Test demand',
              text: 'Reach the buyer through one main promotional channel.'
            }
          ]
        }
      },
      {
        h2: '2. Should you focus on online or offline marketing in Japan?',
        body: [
          'Most new overseas consumer brands can begin online and consider physical stores later. [Dentsu](https://www.dentsu.co.jp/knowledge/ad_cost/2025/index.html) reports that internet advertising reached ¥4,045.9 billion in 2025, up 10.8%. Its share of total advertising spending was 50.2%, exceeding half for the first time.',
          'Purchases have moved online more slowly. The [Ministry of Economy, Trade and Industry (METI)](https://www.meti.go.jp/press/2026/10/20261021001.html) estimates Japan\'s consumer e-commerce market at ¥27.6 trillion in 2025, up 5.5%. Online sales were 9.80% of sales in the physical-goods categories used for that calculation.',
          'The online share also varies by category, at 43.08% for household appliances, audio-visual equipment, PCs and peripherals. Check your own category before dividing effort between e-commerce, pop-ups and retailers.'
        ],
        facts: {
          caption: 'Japan\'s advertising and e-commerce market in 2025',
          items: [
            {
              value: '50.2%',
              label: 'Internet share of total advertising spending in Japan',
              source: 'Dentsu, 2025 advertising data',
              href: 'https://www.dentsu.co.jp/knowledge/ad_cost/2025/index.html'
            },
            {
              value: '¥27.6 trillion',
              label: 'Consumer e-commerce in Japan, up 5.5% year on year',
              source: 'METI, October 2026',
              href: 'https://www.meti.go.jp/press/2026/10/20261021001.html'
            },
            {
              value: '9.80%',
              label: 'Online share of sales in the physical-goods categories covered by METI',
              source: 'METI, October 2026',
              href: 'https://www.meti.go.jp/press/2026/10/20261021001.html'
            },
            {
              value: '43.08%',
              label: 'Online share for household appliances, AV equipment, PCs and peripherals',
              source: 'METI, October 2026',
              href: 'https://www.meti.go.jp/press/2026/10/20261021001.html'
            }
          ]
        }
      },
      {
        h2: '3. Which digital marketing channels should you use in Japan?',
        body: [
          'Choose your first promotional channel by asking how your customers need to discover and understand the product. The table uses a survey of 1,800 people aged 13 to 79 from December 2025, released in June 2026 by [Japan\'s Ministry of Internal Affairs and Communications](https://www.soumu.go.jp/main_content/001079136.pdf). The suggested uses are our recommendations.',
          'Instagram usage was 82.6% among people in their 20s and 36.1% among people in their 60s. YouTube remained at 72.6% among people in their 60s. LINE was used by 92.9% of all respondents, which makes it useful for staying in touch with customers of many ages.',
          'Buyers may also search for your brand after seeing an ad or a video. Read our guide to [online advertising in Japan](/en/faise-japan/guide/online-advertising-japan-overseas-brands) for search and social ad setup.'
        ],
        table: {
          caption: 'Platform usage in Japan and suggested roles (usage data: December 2025)',
          head: [
            'Platform',
            'All ages',
            '20s',
            '60s',
            'Suggested role'
          ],
          rows: [
            [
              'LINE',
              '92.9%',
              '97.7%',
              '92.0%',
              'Customer questions, launch notices and repeat purchases'
            ],
            [
              'YouTube',
              '81.5%',
              '96.3%',
              '72.6%',
              'Longer demonstrations and comparisons; older buyers'
            ],
            [
              'Instagram',
              '54.8%',
              '82.6%',
              '36.1%',
              'Everyday scenes for beauty, fashion, food and home products'
            ],
            [
              'TikTok',
              '36.7%',
              '61.5%',
              '21.2%',
              'Short demonstrations for younger buyers'
            ]
          ]
        },
        callout: {
          kind: 'tip',
          title: 'Match the channel to your starting point',
          text: 'If shoppers already search for your product type, test search ads or a marketplace. If the product is unfamiliar, start with video or social media demonstrations.'
        },
        image: {
          src: '/images/guide/en/marketing-in-japan-2027/laptop-smartphone-desktop.jpg',
          alt: 'Overhead view of a laptop, a smartphone, wired earphones and a bank card on a light gray desk',
          caption: 'Illustrative stock photo. Check your Japanese pages on both phones and computers before sending traffic to them.',
          width: 1600,
          height: 1067,
          creditText: 'Photo: Mikhail Nilov / Pexels (resized)',
          creditUrl: 'https://www.pexels.com/photo/high-angle-shot-of-a-laptop-and-smartphone-on-the-table-6613955/',
          licenseUrl: 'https://www.pexels.com/license/'
        }
      },
      {
        h2: '4. How should you plan content marketing in Japan?',
        body: [
          'Plan Japanese content around the questions customers ask before ordering and after receiving the product.',
          'Start with a Japanese product page, then adapt it into videos, social posts, FAQs and material for distributors. See our [brand localization guide](/en/faise-japan/guide/localize-brand-japan) for advice on wording and visuals.',
          'For beauty products, show where the item fits in an existing routine without adding unapproved efficacy claims. For gadgets, show setup and what is included.'
        ],
        table: {
          caption: 'A Japanese content plan organized by customer question',
          head: [
            'Customer question',
            'Content to prepare',
            'Where to use it'
          ],
          rows: [
            [
              'What is this, and is it for me?',
              'A short demonstration in an everyday Japanese setting',
              'Instagram, TikTok, YouTube and ads'
            ],
            [
              'How is it different from what I use now?',
              'A factual comparison with supported claims',
              'Product page, search landing page and retailer sheets'
            ],
            [
              'What happens if I have a problem?',
              'Delivery, payment, return and contact information',
              'Product page, FAQ and marketplace listing'
            ],
            [
              'How do I get the most from it?',
              'Setup guides, usage tips and care instructions',
              'Email, LINE and customer support'
            ]
          ]
        }
      },
      {
        h2: '5. Where should your marketing send Japanese customers?',
        body: [
          'Send your first campaigns to one main sales channel so you can see which messages lead to orders. Each additional channel needs its own listings, inventory planning, customer support and reviews.',
          '[Amazon Japan](/en/faise-japan/guide/sell-on-amazon-japan) is a candidate when shoppers already search for your type of product. [Rakuten Ichiba](/en/faise-japan/guide/sell-on-rakuten-japan) suits brands that can maintain a detailed shop page and take part in sales events. Your own store gives you direct customer data, but you need to bring visitors to it yourself.',
          'For an unfamiliar product, [Makuake crowdfunding](/en/faise-japan/guide/makuake-japan-launch) can test interest before a wider launch. When we launched [AI translation earbuds on Makuake](/en/faise-japan/case-studies/translation-earbuds), we combined the pre-sale with a Japanese Instagram account and a localized store. The campaign raised ¥32.4M from 630 backers.',
          'Compare Qoo10 and other options in our [Japanese e-commerce channel comparison](/en/faise-japan/guide/japan-ecommerce-channels-comparison).'
        ],
        checklist: {
          title: 'Check your Japanese sales page before buying traffic',
          items: [
            'The opening message explains the everyday benefit and the difference from alternatives.',
            'Size, materials or ingredients, usage instructions and package contents are listed in Japanese.',
            'Price, shipping costs, payment methods, delivery timing and return terms are easy to find.',
            'Customers can ask a question in Japanese.',
            'Product claims have been checked, and purchase tracking has been tested on mobile and desktop.'
          ]
        },
        image: {
          src: '/images/guide/en/marketing-in-japan-2027/delivery-boxes.jpg',
          alt: 'Two cardboard delivery boxes with shipping labels stacked beside a potted plant',
          caption: 'Illustrative stock photo. Delivery timing, shipping costs and returns are part of the offer customers evaluate.',
          width: 1600,
          height: 1067,
          creditText: 'Photo: Polina Tankilevitch / Pexels (resized)',
          creditUrl: 'https://www.pexels.com/photo/delivery-boxes-with-postal-card-details-4440883/',
          licenseUrl: 'https://www.pexels.com/license/'
        }
      },
      {
        h2: '6. How should you budget for marketing in Japan?',
        body: [
          'Split your budget into preparation, customer acquisition and ongoing customer care. Comparing proposals only by advertising fees can hide the cost of producing Japanese content or improving the sales page.',
          'Set a test limit before launch, based on your selling price, gross margin, marketplace fees and shipping costs. Ask each partner for an itemized proposal, and see our [Japan market entry cost guide](/en/faise-japan/guide/japan-market-entry-cost) for other expenses.'
        ],
        table: {
          caption: 'Budget categories for a first Japan marketing test',
          head: [
            'Category',
            'Typical items',
            'Question to settle before approving'
          ],
          rows: [
            [
              'Localization and production',
              'Japanese copy, product photos, videos and sales pages',
              'Can the same assets be reused across shops and ads?'
            ],
            [
              'Customer acquisition',
              'Search ads, social ads, creators and PR',
              'Which audience and message will each test evaluate?'
            ],
            [
              'Sales operations',
              'Marketplace fees, samples, fulfillment, returns and Japanese support',
              'What remains after these costs are deducted from each sale?'
            ]
          ]
        }
      },
      {
        h2: '7. What does a 90-day Japan marketing plan look like?',
        body: [
          'Use the first month to prepare, the second to run small tests and the third to decide what to continue. This schedule is a suggested plan; allow more time if your product needs certification or import arrangements.',
          'Name one person at headquarters who can approve Japanese wording and one person who reviews weekly results.'
        ],
        steps: [
          {
            title: 'Days 1–30: prepare',
            text: 'Review competitors and customer reviews, define one message, check claims, and complete the Japanese sales page. Ask a few Japanese people in your target group what is still unclear.'
          },
          {
            title: 'Days 31–60: test',
            text: 'Run two or three messages through one main channel with paid ads, labeled creator posts or both. Use the same landing page so you can compare the messages.'
          },
          {
            title: 'Days 61–90: decide',
            text: 'Keep the messages that lead to profitable orders and revise or stop the others. Set up follow-up through LINE or email, and decide whether to add a channel in the next quarter.'
          }
        ]
      },
      {
        h2: '8. How do you know whether your marketing in Japan is working?',
        body: [
          'Review purchases and acquisition costs before views, using the same weekly report across your team.',
          'For [Luxora](/en/faise-japan/case-studies/luxora), a Japanese online store for skincare and cosmetics, we worked on the purchase flow, messaging, advertising and retention. Its conversion rate rose from 0.65% to 3.03%, and monthly sales grew from ¥3M to ¥30M in 12 months. This was one project, and results will differ for other products.',
          'If many people watch a video but few click, clarify the offer. If visitors leave the product page, check its price, delivery terms and details before increasing ad spend.'
        ],
        table: {
          caption: 'What to measure and how to respond',
          head: [
            'Metric',
            'What it tells you',
            'First response if it is weak'
          ],
          rows: [
            [
              'Click-through rate',
              'Whether the ad or post makes people want to learn more',
              'Change the opening image or message'
            ],
            [
              'Conversion rate',
              'Whether the Japanese sales page persuades visitors',
              'Add missing details, evidence or clearer delivery terms'
            ],
            [
              'Cost per acquisition',
              'Whether advertising costs fit your margin',
              'Stop weak ads and test a different audience or creative'
            ],
            [
              'Repeat purchases',
              'Whether customers come back after trying the product',
              'Review the product experience and follow-up messages'
            ],
            [
              'Searches for your brand',
              'Whether awareness is carrying beyond the first contact',
              'Check that official Japanese pages are easy to find'
            ]
          ]
        }
      },
      {
        h2: '9. Which advertising rules should overseas brands check?',
        body: [
          'Check product claims and advertising disclosures before anything goes live. Under [Japan\'s Act against Unjustifiable Premiums and Misleading Representations](https://www.caa.go.jp/policies/policy/representation/fair_labeling/representation_regulation), businesses must not mislead consumers about a product\'s quality or the terms of a transaction.',
          'Since October 1, 2023, hidden advertising has also been regulated, including older posts still online. The [Consumer Affairs Agency\'s Q&A](https://www.caa.go.jp/policies/policy/representation/fair_labeling/faq/stealth_marketing/) says the rule applies to advertisers involved in deciding the content; see our [disclosure guide](/en/faise-japan/guide/influencer-disclosure-rules-japan).',
          'Cosmetics have additional restrictions on claims, published by the [Ministry of Health, Labour and Welfare](https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/kenkou_iryou/iyakuhin/koukokukisei/index.html). For online sales, the Consumer Affairs Agency lists [information required in mail-order advertising](https://www.no-trouble.caa.go.jp/what/mailorder/), including price, shipping costs, payment, delivery timing and returns.'
        ],
        callout: {
          kind: 'caution',
          title: 'Review claims with a specialist',
          text: 'This guide is general information, not legal advice. Rules change and depend on the exact product, so confirm the requirements for your product with a specialist or the relevant Japanese authority before you launch.'
        }
      },
      {
        h2: '10. How can Faise Japan help you market your products in Japan?',
        body: [
          '[Faise Japan](/en/faise-japan/services), the Tokyo-based team of Faise Inc., is a comprehensive marketing and business growth partner covering market research, brand marketing, localization, creators, social media, creative production, paid ads, e-commerce and crowdfunding. You keep your products, inventory and pricing.',
          'We can begin with [Japan market entry strategy](/en/faise-japan/services/japan-market-entry-strategy) and [Japanese localization](/en/faise-japan/services/japanese-localization), then run [social media marketing](/en/faise-japan/services/social-media-marketing-japan), [digital advertising](/en/faise-japan/services/japan-ads-management) and [Amazon Japan and Rakuten marketing](/en/faise-japan/services/amazon-japan-rakuten).',
          'Overseas agencies can use our [white-label support](/en/agency-partners).',
          'If your team needs to decide where to start in 2027, bring us your product details and any Japanese sales results you already have. We will use them to discuss which message, promotional channel and sales channel to test first. [Book a free consultation with our Tokyo-based team about your Japan marketing plan](https://www.faise-inc.com/en/faise-japan#book).'
        ]
      },
      {
        h2: 'Sources & photo credits',
        body: [
          'Sources were checked on December 31, 2026 (JST).'
        ],
        list: [
          'Dentsu: [Advertising expenditures in Japan in 2025](https://www.dentsu.co.jp/knowledge/ad_cost/2025/index.html) (Japanese)',
          'METI (October 2026): [Survey on the e-commerce market](https://www.meti.go.jp/press/2026/10/20261021001.html) (Japanese)',
          'Ministry of Internal Affairs and Communications (June 2026): [Survey on information and communications media usage](https://www.soumu.go.jp/main_content/001079136.pdf) (PDF, Japanese)',
          'Consumer Affairs Agency: [Overview of regulations on misleading representations](https://www.caa.go.jp/policies/policy/representation/fair_labeling/representation_regulation) (Japanese)',
          'Consumer Affairs Agency: [Q&A on stealth marketing](https://www.caa.go.jp/policies/policy/representation/fair_labeling/faq/stealth_marketing/) (Japanese)',
          'Consumer Affairs Agency: [Rules for mail-order sales](https://www.no-trouble.caa.go.jp/what/mailorder/) (Japanese)',
          'Ministry of Health, Labour and Welfare: [Pharmaceutical and medical device advertising regulations](https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/kenkou_iryou/iyakuhin/koukokukisei/index.html) (Japanese)',
          'Photo: Ryan McBride / [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Nighttime_on_the_shotengai_%28238464174%29.jpg), [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/). Cropped and resized.',
          'Photo: Mikhail Nilov / [Pexels](https://www.pexels.com/photo/high-angle-shot-of-a-laptop-and-smartphone-on-the-table-6613955/), [Pexels License](https://www.pexels.com/license/). Resized.',
          'Photo: Polina Tankilevitch / [Pexels](https://www.pexels.com/photo/delivery-boxes-with-postal-card-details-4440883/), [Pexels License](https://www.pexels.com/license/). Resized.'
        ]
      }
    ],
    thumbnail: {
      src: '/images/guide/en/thumbs/marketing-in-japan.jpg',
      alt: 'Evening view of a Japanese shopping street lined with small shops, books and produce displays',
      credit: 'Photo: Ryan McBride / Wikimedia Commons, CC BY 2.0 (cropped)',
      sourceLabel: 'Wikimedia Commons',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Nighttime_on_the_shotengai_%28238464174%29.jpg',
      licenseLabel: 'CC BY 2.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/2.0'
    },
    closing: {
      title: 'Your Japan marketing plan in brief',
      items: [
        'Write down who your Japanese customer is, how the product fits into daily life, and how it differs from alternatives.',
        'Prepare one Japanese sales page and choose one main promotional channel for the first test.',
        'Agree on budget categories and weekly metrics before launch, then use 90 days of results to decide what to expand.'
      ],
      variant: 'cards'
    },
    faq: [
      {
        q: 'How do you market a product in Japan as a foreign brand?',
        a: 'Explain how the product fits into everyday life in Japan and how it differs from available alternatives. Prepare a Japanese sales page, test a few messages through one main channel, and expand after you see which messages lead to purchases.'
      },
      {
        q: 'Which social media platform is most used in Japan?',
        a: 'In the government\'s December 2025 survey, 92.9% of respondents used LINE and 81.5% used YouTube. Instagram followed at 54.8%. Choose among them based on your customers and the kind of content your product needs.'
      },
      {
        q: 'How should overseas brands approach content marketing in Japan?',
        a: 'Create Japanese content that answers questions about use, differences from other products, trust, delivery and after-sales support. Reuse the same core explanation on product pages, social media and in materials for retailers or distributors.'
      },
      {
        q: 'How much should a brand budget for marketing in Japan?',
        a: 'The amount depends on the product, channels and amount of content required. Include research, localization, production, media, sales operations and retention, and set a limit for the initial test.'
      }
    ]
  },
  {
    slug: 'choose-marketing-agency-japan',
    goal: 'partner',
    title: 'Marketing Agencies in Japan: How to Choose One',
    h1: 'Marketing agencies in Japan: how to choose one',
    description:
      'How to choose a marketing agency in Japan: which type fits your situation, how to test their case studies, what to own yourself, and a scoring sheet.',
    lead: 'Choose by the job you need done, not by size or client list. Shortlist two or three firms, test one of their case studies in detail, and start with a small paid project. Here are the questions and a scoring sheet.',
    note: 'We are an agency too, so we test our own published results in the same way.',
    summary: [
      'Name the job first. Entering Japan, raising weak sales and running a national campaign need three different kinds of firm.',
      'Test one case study instead of admiring ten logos. Ask for the starting number, the period and what the agency itself did.',
      'Your brand carries the legal risk. Japan’s stealth marketing rule applies to the advertiser, so ask who checks each post before it goes live.',
      'Own the accounts. Ad accounts, social accounts, the store and the customer list should be in your company’s name from day one.',
      'Start with one product and one question, and agree in advance when you will stop.',
    ],
    cta: {
      title: 'Comparing agencies in Japan?',
      body: 'Send us the same brief you send the others. We’ll reply within 2 business days and tell you if another type of firm would suit you better.',
    },
    published: '2026-11-23',
    updated: '2026-12-28',
    cover: { type: 'typographic' },
    thumbnail: {
      src: '/images/guide/en/thumbs/choose-marketing-agency-japan.jpg',
      alt: 'Overhead view of colleagues in a business meeting reviewing printed documents and a laptop at a white table',
      credit: 'Photo: Pavel Danilyuk / Pexels',
      sourceLabel: 'Pexels',
      sourceUrl: 'https://www.pexels.com/photo/people-having-a-meeting-5520320/',
    },
    sections: [
      {
        h2: 'Which type of agency fits your situation',
        photos: [{ key: 'comparePlans' }],
        body: [
          'Most disappointing projects start with the wrong type of firm, not with a bad one. Find your situation in the table first. These are general tendencies, and many firms cover more than one row. If you are choosing a firm to help you start selling in Japan, see [how to choose a Japan market entry agency](/en/faise-japan/guide/japan-market-entry-agency).',
          'Look at where advertisers put their money, too. Internet advertising was 50.2% of all advertising spending in Japan in 2025, according to [Dentsu’s annual estimate](https://www.dentsu.co.jp/knowledge/ad_cost/2025/), and television was about 22%. A brand with a first-year budget rarely needs a firm built around television.',
        ],
        table: {
          caption: 'Your situation and the type of firm that usually fits',
          head: ['Your situation', 'Type to look for', 'Usually a poor fit', 'Ask this first'],
          rows: [
            ['Not in Japan yet, not sure whether to enter', 'Market-entry consultancy', 'Influencer agency', 'Will you tell us if we should not enter?'],
            ['Entering, with no team in Japan', 'Small full-service team for overseas brands', 'Large advertising group', 'Who does the work each week, by name?'],
            ['Selling, but the ads don’t pay back', 'Performance or e-commerce agency', 'PR firm', 'What would you change on our page first?'],
            ['Selling, but nobody knows the brand', 'Brand, social and creator team', 'Search ads specialist', 'What would the first three months of content be?'],
            ['A news story: a launch, an opening, a study', 'PR firm', 'Performance agency', 'Which media, and why would they care?'],
            ['Already large, going national', 'Large advertising agency', 'Small boutique', 'How small a client is too small for you?'],
          ],
        },
        callout: {
          kind: 'tip',
          title: 'Not sure an agency is the answer?',
          text: 'Compare it with hiring in [agency or country manager in Japan](/en/faise-japan/guide/marketing-agency-vs-country-manager-japan). If you need someone to buy and resell your product, you are looking for a [distributor](/en/faise-japan/guide/find-distributor-in-japan), not an agency.',
        },
      },
      {
        h2: 'How to test an agency’s case studies',
        body: [
          'Every agency has impressive numbers. Four questions show what is behind them: what was the starting point, how long did it take, what did the agency do itself, and which number paid the client?',
          'To be fair, here are our own published results put through the same test. If a firm can’t fill in the second and third columns for its best case, treat the first column as advertising.',
        ],
        table: {
          caption: 'Four results from our site, and how to read them',
          head: ['The headline', 'What is behind it', 'What you should ask any agency'],
          rows: [
            ['3,319% of the goal on Makuake', 'The goal was ¥100,000. The campaign raised ¥3.32M from 361 people.', 'How much money, and from how many people?'],
            ['More than 50M views', 'One Reel brought 38.1M of them.', 'What did the typical post get, not the best one?'],
            ['10× monthly sales', 'From ¥3M to ¥30M in 12 months. Conversion rose 4.66×. On our reading, more visits and larger orders explain the rest.', 'What was the starting number, and which change did the most?'],
            ['About 4× the patients', 'From 5 or 6 a month to 21. Good growth from a small base.', 'Is the base large enough to matter to us?'],
          ],
        },
        list: [
          'Read them in full: [gaming power bank](/en/faise-japan/case-studies/gaming-power-bank), [power station](/en/faise-japan/case-studies/power-station), [Luxora](/en/faise-japan/case-studies/luxora) and [Rappoel Clinic](/en/faise-japan/case-studies/seoul-clinic-japanese-patients).',
        ],
      },
      {
        h2: 'Who carries the legal risk',
        gist: 'You do. If a paid post isn’t recognizable as an ad, the authority acts against the advertiser. Creators who were only hired to post are generally outside the rule.',
        photos: [{ key: 'labelCheck' }],
        body: [
          'In Japan, a post that a brand arranged must be recognizable as advertising. Overseas teams often assume the creator or the agency is responsible. The Consumer Affairs Agency’s [official Q&A](https://www.caa.go.jp/policies/policy/representation/fair_labeling/faq/stealth_marketing/) says otherwise: the rule covers the advertiser, and creators who were only hired to post are generally outside it. If a post breaks the rule, the authority can order the advertiser to correct it and to prevent it from happening again.',
          'For cosmetics and health products there is a second layer. The [advertising rules of the Ministry of Health, Labour and Welfare](https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/kenkou_iryou/iyakuhin/koukokukisei/index.html) limit what anyone may claim, including in a creator’s post.',
          'So this is a real selection criterion. Ask to see the checklist the agency uses before a post goes live, and ask who signs it off. Our guide to [disclosure rules in Japan](/en/faise-japan/guide/influencer-disclosure-rules-japan) explains the labels.',
        ],
        callout: {
          kind: 'caution',
          title: 'A weak answer',
          text: '“Our creators know what to do.” The brand will be the one receiving the order, so you need a process, not an assurance.',
        },
      },
      {
        h2: 'What you should own from day one',
        photos: [{ key: 'binder' }],
        body: [
          'Changing agencies is normal. Losing your data when you do it is avoidable. Ad accounts are the most common problem: if the agency creates the account, the history can stay with the agency.',
          'With Google Ads, an agency can work through its own manager account while you keep yours. Google’s help page says that linking an existing account leaves its history intact, and that the manager account [does not get administrative ownership by default](https://support.google.com/google-ads/answer/7456530?hl=en). Ask for that setup, and for the same principle on every other platform.',
        ],
        checklist: {
          title: 'Put these in your company’s name',
          items: [
            'Ad accounts, with the agency added as a partner or manager.',
            'Instagram, X, TikTok, YouTube and LINE accounts.',
            'The online store, marketplace seller accounts and their reviews.',
            'Analytics and the customer list.',
            'Japanese texts, photos and videos, with written usage rights for creator content: how long, which channels, and whether you may edit them.',
          ],
        },
      },
      {
        h2: 'How agencies in Japan charge',
        gist: 'We don’t list prices, because a number without a scope helps nobody. Ask every firm for three separate lines: its own fee, the ad spend and the creator costs.',
        photos: [{ key: 'yen' }],
        body: [
          'We don’t list prices here, because a number without a scope helps nobody. What matters is whether you can compare two proposals. Ask every firm to split its price into three lines: its own fee, the media spend and the creator costs.',
        ],
        table: {
          caption: 'Common fee models and where each one goes wrong',
          head: ['Model', 'Works well when', 'Goes wrong when', 'Agree in writing'],
          rows: [
            ['Monthly fee', 'The work repeats every month', 'Nobody can say what was done last month', 'A list of monthly tasks and hours or outputs'],
            ['Project fee', 'The result is a finished thing, such as a site or a launch', 'Nobody looks after it afterwards', 'What “finished” means and who maintains it'],
            ['Share of ad spend', 'Your spending is large and steady', 'The agency earns more by spending more', 'A target for cost per acquisition'],
            ['Success fee', 'Both sides can see the same sales data', 'The result is defined loosely', 'The exact number, its source and the period'],
            ['Margin on sales', 'The partner buys or sells your product', 'You wanted marketing, not a reseller', 'Term, channels and what happens to accounts at the end'],
          ],
        },
      },
      {
        h2: 'A scoring sheet for your shortlist',
        gist: 'Score each firm 0 to 5 per row and multiply by the weight. Change the weights to match your risk. A firm with a 0 in any row should not go further.',
        body: [
          'Give each firm 0 to 5 for each row and multiply by the weight. The weights are our suggestion for a brand entering Japan with a small team, so change them to match your own risk. A firm that scores 0 in any row should not go further.',
          'Score after the first call, and before you discuss price. Otherwise the cheapest proposal quietly wins.',
        ],
        table: {
          caption: 'Scoring sheet, 100 points in total',
          head: ['What to score', 'Weight', '5 points', '0 points'],
          rows: [
            ['Understands your buyer', '×5', 'Names the objection a Japanese buyer would have to your product', 'Talks about “Japanese culture” in general'],
            ['Tested case study', '×5', 'Gives starting number, period and their own part', 'Shows logos only'],
            ['The people', '×4', 'You met the person who will do the work, in a language you share', 'You met only the sales team'],
            ['Checks before publishing', '×3', 'Shows you the checklist and who signs', '“It has never been a problem”'],
            ['Ownership and exit', '×3', 'Accounts in your name, exit terms in the first draft', 'Avoids the question'],
          ],
        },
      },
      {
        h2: 'Questions for the first call',
        photos: [{ key: 'videoCall' }],
        body: ['Send these in advance to every firm. You learn as much from who prepares as from the answers.'],
        list: [
          'What would stop a Japanese customer from buying this product?',
          'Which one channel would you start with, and which one would you refuse to start now?',
          'Take one case with a product like ours. What was the number on day one, and what did you do yourselves?',
          'Tell us about a project that did not work. What did you change?',
          'Who will write the Japanese, and who will check the claims?',
          'What will we see each month, and which number would make you suggest stopping?',
          'If we leave after six months, what exactly do we keep?',
        ],
      },
      {
        h2: 'Red flags',
        body: [],
        callout: {
          kind: 'caution',
          title: 'Pause if a firm',
          items: [
            'guarantees sales before it has seen your product and your page',
            'offers only to translate what you already have',
            'recommends creators by follower count',
            'gives one total price and won’t split it',
            'insists on opening the ad account in its own name',
            'asks for exclusivity over your brand without saying what it will do in return',
          ],
        },
      },
      {
        h2: 'Start with a small paid project',
        body: [
          'A pilot shows you how a firm works, which no presentation can. Keep it to one product and one question, and pay for it. Free trials get the time that is left over.',
        ],
        steps: [
          { title: 'Write one question', text: 'For example: does this message make Japanese visitors buy? Or: can this firm explain our product better than we do?' },
          { title: 'Send the same brief to each firm', text: 'Same product, same limits, same deadline. Different briefs give you proposals you can’t compare.' },
          { title: 'Keep the scope small', text: 'One rewritten product page and one small ad or creator test is enough to see how they think.' },
          { title: 'Agree on the number and the date', text: 'Choose one number to judge it by and the day you will decide. If the product is not on sale yet, don’t expect the pilot to prove sales.' },
          { title: 'Decide in writing', text: 'Continue, make it smaller or stop. All three are normal results.' },
        ],
        image: {
          src: '/images/japan-launch/shoot.jpg',
          alt: 'A creator filming a product on a smartphone in a Japanese room',
          caption: 'Ask who briefs the creators in Japanese, and who checks each post before it goes live.',
        },
      },
      {
        h2: 'Where Faise Japan fits, and where it doesn’t',
        gist: 'We are a small Tokyo team for overseas brands that want strategy, localization, creators, ads and e-commerce from one partner. We are not the right choice for everyone.',
        photos: [{ key: 'strategyMeeting' }],
        body: [
          'We are the second row of the first table: a small Tokyo team for overseas brands that need strategy, brand marketing, localization, creators, ads and e-commerce from one partner. You talk to us in English, and we do the work in Japanese. You keep your product, stock and sales channels.',
          '**A good fit:** consumer brands in beauty, gadgets and lifestyle that are entering Japan or want to grow sales here.',
          '**Not a good fit:** national television campaigns, brands looking for an importer or a wholesaler, and companies that want a guaranteed sales figure. For import and certification, we can discuss external partners.',
          'You can see [how we work](/en/faise-japan#how-we-work) and [our case studies](/en/faise-japan/case-studies). If you are still building a shortlist, [send us your brief](/en/faise-japan#book) and score us with the same sheet. The planning work is described on [Japan market entry strategy](/en/faise-japan/services/japan-market-entry-strategy). If you are an overseas agency and need a white-label Japan execution partner for a client, see [agency partnerships](/en/agency-partners).',
        ],
      },
    ],
    faq: [
      { q: 'How do I find a marketing agency in Japan for a foreign brand?', a: 'Write down the one problem you need solved, then look for two or three firms that do that work every week for overseas brands. Send all of them the same brief, test one case study each, and start with a small paid project.' },
      { q: 'How much does a marketing agency in Japan cost?', a: 'It depends on the scope, so ask for three separate lines: the agency’s fee, the media spend and the creator costs. Only then can you compare two proposals. We confirm our own costs in a written proposal.' },
      { q: 'Should I choose a large agency or a small one in Japan?', a: 'Choose a large agency for national campaigns and mass media. Choose a small team when you are entering the market and need the same people to handle the message, the page, creators and ads.' },
      { q: 'Do marketing agencies in Japan speak English?', a: 'Some do, but check who. Ask to meet the person who will do the daily work, not only the sales contact, and agree on the language of the reports.' },
      { q: 'Who is legally responsible for influencer posts in Japan?', a: 'For the stealth marketing rule, the advertiser. The Consumer Affairs Agency says that creators who were only hired to post are generally outside the rule. Ask any agency how it checks posts before they go live. This is general information, not legal advice.' },
      { q: 'What is the difference between a marketing agency and a distributor in Japan?', a: 'A distributor buys or sells your product and earns a margin. An agency creates demand and is paid a fee, while you keep the product and the sales channels. Some companies offer both, so ask which role is in the contract.' },
    ],
  },
  {
    slug: 'sell-on-amazon-japan',
    goal: 'sell',
    title: 'How to Sell on Amazon Japan as an Overseas Brand: A Practical Guide | Faise Japan',
    h1: 'How to sell on Amazon Japan as an overseas brand',
    description:
      'A practical guide to selling on Amazon Japan (Amazon.co.jp) as a foreign company: official seller fees, Customs Procedure Agent (ACP) and importer setup, FBA vs. cross-border shipping, Japanese listing localization, Brand Registry, reviews, and launch sequencing.',
    lead: 'Amazon Japan is often the fastest way to test demand here without a Japanese company. Opening the account is easy. This guide covers the harder parts: import, compliance, the listing, reviews and traffic.',
    summary: [
      '**Plan customs before opening the account:** FBA shipments into Japan require a resident Customs Procedure Agent (ACP) or licensed Japanese importer, plus category certifications.',
      '**Localize the listing for Japanese buyers:** Natural Japanese copy, metric specifications, tax-inclusive pricing (10%), and lifestyle sub-images drive conversion.',
      '**Pair Brand Registry with outside traffic:** Amazon ads capture search demand, but new overseas brands usually need Japanese creator content to build initial velocity.',
    ],
    summaryVariant: 'cards',
    closing: {
      title: 'Key takeaways',
      items: [
        'Account & fees — Most overseas brands choose the Professional plan (¥4,900/month excl. tax) to unlock Amazon ads, Featured Offer eligibility, and restricted categories.',
        'Import & compliance — Use a resident ACP (Form C No.7500) for general goods into FBA, a licensed Japanese importer for cosmetics/food, and check PSE/Giteki and METI’s December 2025 Domestic Administrator rule early.',
        'Fulfillment — Local FBA in Japan generally outperforms cross-border shipping on Prime badge, delivery speed, and conversion.',
        'Localization — Write for Japanese shoppers from scratch with complete metric specs, tax-inclusive prices (10% consumption tax), and clear Japanese customer support.',
        'Growth — Enroll in Amazon Brand Registry for A+ Content and Vine, then combine Sponsored Products with Japanese Instagram/TikTok creators rather than relying on Amazon ads alone.',
      ],
    },
    published: '2026-12-05',
    updated: '2026-12-28',
    cover: { type: 'typographic' },
    thumbnail: {
      src: '/images/guide/en/thumbs/sell-on-amazon-japan.jpg',
      alt: 'Hands packing an order, placing tissue-wrapped merchandise into an open cardboard shipping box on a wooden table',
      credit: 'Photo: Kampus Production / Pexels',
      sourceLabel: 'Pexels',
      sourceUrl: 'https://www.pexels.com/photo/close-up-of-person-packing-an-order-into-a-cardboard-box-7857523/',
    },
    sections: [
      {
        h2: '1. What does it cost to sell on Amazon Japan?',
        gist: 'You pay a plan fee, a referral fee by category and, if you use it, fulfillment. Most overseas brands need the **Professional plan at ¥4,900 per month (excluding tax)**.',
        photos: [{ key: 'twoParcels' }],
        body: [
          'Amazon Japan charges a selling plan fee plus category referral fees, and optional Fulfillment by Amazon (FBA) shipping and storage fees. Overseas brands planning to run Amazon ads, qualify for the Featured Offer (top placement on product detail pages), or sell in restricted categories need the **Professional plan at ¥4,900 per month (excluding tax)**.',
          'According to Amazon Japan’s official pricing page, most category **referral fees fall between 5% and 15.4%** of the sale price, depending on the category and price tier. Sales proceeds are dispersed into your registered bank account **every two weeks**, while Amazon charges your credit card for account fees.',
          'FBA fulfillment fees depend on product dimensions and weight. As official reference examples on Amazon.co.jp’s pricing page (standard sizes, tax-inclusive), FBA shipping fees are listed at ¥222 for a smartphone case (¥666), ¥318 for a T-shirt (¥1,650), and ¥358 for a beauty toner (¥990) or coffee pack (¥1,090). Storage fees are billed separately and vary by season and cubic size.',
        ],
        facts: {
          caption: 'Official Amazon Japan (Amazon.co.jp) fee & pricing benchmarks',
          items: [
            {
              value: '¥4,900 / mo',
              label: 'Professional selling plan (excl. tax); required for Amazon ads & Featured Offer',
              source: 'Amazon Japan Pricing',
              href: 'https://sell.amazon.co.jp/en/pricing',
            },
            {
              value: '5% – 15.4%',
              label: 'Typical category referral fee range across most product categories',
              source: 'Amazon Japan Pricing',
              href: 'https://sell.amazon.co.jp/en/pricing',
            },
            {
              value: 'Every 2 weeks',
              label: 'Standard payout cycle into your registered bank account',
              source: 'Amazon Japan Pricing',
              href: 'https://sell.amazon.co.jp/en/pricing',
            },
            {
              value: '10% incl. tax',
              label: 'Consumer prices in Japan must be displayed tax-inclusive (総額表示)',
              source: 'Ministry of Finance',
              href: 'https://www.mof.go.jp/tax_policy/summary/consumption/sougakuhyoji_gaiyou.htm',
            },
          ],
        },
        table: {
          caption: 'Amazon Japan selling plans at a glance',
          head: ['Feature', 'Individual Plan', 'Professional Plan'],
          rows: [
            ['Base fee', '¥100 per unit sold + selling fees', '¥4,900 / month (excl. tax) + selling fees'],
            ['Best for', 'Testing under 49 units/month without ads', 'Active brands scaling on Amazon.co.jp'],
            ['Amazon Advertising (Sponsored Products, etc.)', 'Not available', 'Available'],
            ['Featured Offer (Buy Box) eligibility', 'No', 'Yes'],
            ['Restricted categories & API / bulk reports', 'No', 'Yes'],
          ],
        },
      },
      {
        h2: '2. How do overseas brands handle customs, ACP/IOR, and compliance?',
        gist: 'You don’t need a Japanese company to open an account. But someone in Japan has to handle customs before stock can go into Amazon’s warehouses, and Amazon won’t do it for you.',
        body: [
          'You do not need to incorporate a Japanese company just to open an Amazon.co.jp seller account, but you **cannot ship commercial FBA inventory into Japan without a resident party handling customs**. Amazon Japan will not act as your Importer of Record (IOR).',
          'Under Japan Customs rules, a non-resident business clearing imports into Japan must designate a resident **Customs Procedure Agent** (税関事務管理人, commonly called an **ACP** or Attorney for Customs Procedures) with an address or head office in Japan and notify the customs office in advance using **Customs Form C No.7500** (submitted in duplicate with a proxy contract, company registration documents, and a transaction flow chart). Note that unless the ACP itself holds a Japanese customs brokerage license, a licensed customs broker must still file the import declarations.',
          'An ACP works for many general consumer goods (apparel, bags, non-regulated accessories), but **an ACP alone does not satisfy Japanese product-specific import laws**. Cosmetics and quasi-drugs require a licensed Japanese cosmetics marketing authorization holder under the PMD Act; food, beverages, and supplements require clearance under the Food Sanitation Act; electrical appliances require **PSE** compliance and wireless devices (Bluetooth/Wi-Fi) require **Giteki** certification. See our [PSE and Giteki certification guide](/en/faise-japan/guide/pse-giteki-japan) and [Japan market entry cost guide](/en/faise-japan/guide/japan-market-entry-cost) for deeper breakdowns.',
        ],
        image: {
          src: '/images/guide/en/sell-on-amazon-japan-fulfillment.jpg',
          alt: 'Five plain brown cardboard shipping boxes neatly sealed with tape and stacked on a wooden shelf against a white brick wall',
          caption: 'Before shipping inventory to an Amazon Japan FBA warehouse, confirm who acts as your Customs Procedure Agent (ACP) or licensed importer.',
          creditText: 'Photo: Ayrat / Pexels',
          creditUrl: 'https://www.pexels.com/photo/photograph-of-brown-cardboard-boxes-12354555/',
          licenseUrl: 'https://www.pexels.com/license/',
        },
        callout: {
          kind: 'caution',
          title: 'Important: METI’s December 2025 rule for overseas sellers & regulated goods',
          items: [
            'Since December 25, 2025, METI’s amended Product Safety Acts directly regulate overseas businesses selling PS-mark products (such as PSE electrical items) to Japanese consumers through digital platforms without a domestic importer — requiring METI notification and a Domestic Administrator (国内管理人) in Japan.',
            'Cosmetics, skincare, supplements, food, and medical devices cannot rely on an ACP alone; confirm your licensed Japanese importer before shipping stock.',
            REG_NOTE,
          ],
        },
      },
      {
        h2: '3. Should you use FBA in Japan or ship cross-border (FBM)?',
        photos: [{ key: 'warehouse' }],
        body: [
          'For most overseas consumer brands, **Fulfillment by Amazon (FBA) inside Japan is the stronger option** once you have validated initial product compliance. Japanese online shoppers are accustomed to fast domestic delivery, transparent delivery dates, and frictionless returns.',
          'Fulfillment by Merchant (FBM) from an overseas warehouse avoids upfront FBA prep and Japanese import clearance for bulk stock, which can make sense for an early catalog test or made-to-order items. However, cross-border FBM listings lack the Prime badge, show longer delivery windows, and still require you to provide a Japanese return address or offer returnless/prepaid international returns under Amazon’s policy.',
        ],
        table: {
          caption: 'FBA Japan vs. Cross-border FBM for overseas brands',
          head: ['Factor', 'FBA in Japan', 'Cross-border FBM'],
          rows: [
            ['Prime badge & conversion', 'Eligible for Prime; higher shopper trust', 'No Prime badge; longer estimated delivery'],
            ['Customs & import setup', 'Bulk import via ACP or licensed importer', 'Individual parcel clearance per order'],
            ['Customer returns', 'Handled locally by Amazon Japan', 'Requires a Japan return address or prepaid return solution'],
            ['Upfront inventory risk', 'Stock must be shipped and stored in Japan', 'Lower upfront inventory commitment'],
            ['Best fit', 'Brands serious about ranking and scaling on Amazon.co.jp', 'Early SKU tests or oversized/custom items'],
          ],
        },
      },
      {
        h2: '4. How should you localize your Amazon Japan product listing?',
        gist: 'A machine-translated listing loses sales quickly. Japanese shoppers read the page closely and leave when the wording is awkward or a question stays open.',
        body: [
          'Machine-translating an English Amazon US listing into Japanese is one of the fastest ways to lose conversion on Amazon.co.jp. Japanese shoppers read product pages thoroughly, scrutinize specifications, and often abandon listings whose Japanese sounds awkward or leaves unanswered questions.',
          'Start with Japanese keyword research rather than literal translations: Japanese shoppers mix kanji, katakana, and English brand or category terms differently from US shoppers. Build your title, five bullet points, and backend search terms around the exact phrases Japanese buyers type, while keeping the title clean and readable.',
          'Visual localization matters just as much as text. While the main image must follow Amazon’s white-background rules, Japanese shoppers rely heavily on **annotated sub-images and A+ Content** that show real-life scale, metric dimensions (cm, mm, g, ml), compatibility, what is inside the box, and clear warranty or Japanese support details. Finally, remember that under Japan’s Ministry of Finance total price display rule (**総額表示方式**), consumer-facing prices must be shown **including 10% consumption tax**.',
        ],
        image: {
          src: '/images/guide/en/sell-on-amazon-japan-listing.jpg',
          alt: 'Minimalist wooden-legged white desk with an open laptop, ceramic cup, and two books in soft natural daylight',
          caption: 'Treat your Amazon Japan product page as a Japanese storefront: natural copy, metric specs, and localized sub-images do the heavy lifting.',
          creditText: 'Photo: Letícia Alvares / Pexels',
          creditUrl: 'https://www.pexels.com/photo/modern-workspace-with-laptop-and-books-on-desk-36123565/',
          licenseUrl: 'https://www.pexels.com/license/',
        },
        callout: {
          kind: 'point',
          title: 'Five listing details Japanese Amazon shoppers check immediately',
          items: [
            'Exact metric specifications: size in cm/mm, weight in g/kg, materials, voltage (Japan is 100V, 50Hz/60Hz), and package contents.',
            'Sub-images with concise, native Japanese callouts showing how the product fits into Japanese homes or daily routines.',
            'Tax-inclusive pricing (10% consumption tax) with no surprise fees at checkout.',
            'Clear Japanese-language warranty terms and how to reach customer support in Japanese.',
            'Accurate category compliance marks (e.g., PSE or Giteki) where applicable so shoppers and Amazon compliance teams see them clearly.',
          ],
        },
      },
      {
        h2: '5. How do Brand Registry, early reviews, and Amazon Vine work in Japan?',
        gist: 'Join Amazon Brand Registry before you scale. It is free, but it needs a registered or pending trademark, so file early.',
        photos: [{ key: 'supportSmile' }],
        body: [
          'Enrolling in **Amazon Brand Registry** is free and should be part of your launch plan before you scale spend. It unlocks A+ Content, a dedicated Brand Store, Sponsored Brands ads, and automated IP protection against unauthorized listing edits. Because Brand Registry requires a registered or pending trademark (a Japanese JPO trademark is the most direct path for Amazon.co.jp), start your trademark filing early.',
          'According to Amazon Japan’s Brand Registry page, eligible new brand owners can also access **New Seller Incentives** — listed as up to **10% back on the first ¥7.5 million** in branded sales (then 5% back through the first year up to ¥150 million) plus **one free Amazon Vine enrollment** (stated as a ¥30,000 value), subject to Amazon’s current program terms.',
          'Reviews are decisive on Amazon Japan: a brand-new listing with zero reviews converts poorly even with strong ads. Use **Amazon Vine** for compliant early reviews from trusted Vine Voices, pair it with honest packaging and prompt Japanese customer service, and **never offer discounts, gift cards, or rebates in exchange for reviews** — Amazon enforces review manipulation strictly and can suspend listings or accounts.',
        ],
        quote:
          'Do not pour ad budget into a zero-review, machine-translated Amazon Japan listing. Fix the Japanese page, enroll in Brand Registry and Vine, and send warm traffic only when the page is ready to convert.',
      },
      {
        h2: '6. How do you drive traffic and sequence Amazon Japan with other channels?',
        gist: 'Ads catch people who already search for your category. If nobody knows your brand yet, ads alone get expensive, so bring in traffic from outside Amazon too.',
        body: [
          'Inside Amazon.co.jp, **Sponsored Products** capture shoppers already searching for your category, while **Sponsored Brands** and your **Brand Store** help shoppers browse your full line once they recognize your name. For a new overseas brand with zero search volume in Japan, however, relying on Amazon ads alone often leads to high ad costs because you are bidding only on generic category keywords.',
          'The brands that scale efficiently combine Amazon Japan with **external demand generation**: Japanese Instagram and TikTok creators demonstrating the product in everyday life, PR coverage, or a pre-launch crowdfunding campaign on [Makuake](/en/faise-japan/guide/makuake-japan-launch) that builds early Japanese reviews and social proof before general Amazon sales begin.',
          'Amazon Japan also does not have to be your only marketplace. Many overseas brands start on Amazon.co.jp for faster onboarding and FBA logistics, then add [Rakuten Ichiba](/en/faise-japan/guide/sell-on-rakuten-japan) once they have proven product-market fit and a Japanese partner or entity. For a side-by-side comparison, read our [Amazon Japan vs. Rakuten guide](/en/faise-japan/guide/amazon-japan-vs-rakuten-for-overseas-brands) and our [influencer marketing in Japan guide](/en/faise-japan/guide/influencer-marketing-japan).',
        ],
        flow: {
          caption: 'Recommended Amazon Japan launch sequence for overseas brands',
          items: [
            { title: '1. Compliance & ACP', text: 'Verify PSE/Giteki/PMD rules and appoint ACP or licensed importer' },
            { title: '2. Brand Registry', text: 'File JPO trademark and unlock A+ Content & Brand Store' },
            { title: '3. Localized FBA', text: 'Build native Japanese listing and ship initial stock to FBA' },
            { title: '4. Vine & Creators', text: 'Earn compliant early reviews and seed Japanese creators' },
            { title: '5. Ads & Expansion', text: 'Scale Sponsored Products, then evaluate Rakuten or retail' },
          ],
        },
        steps: [
          {
            title: 'Days 1–30: Compliance, importer setup, and trademark filing',
            text: 'Confirm category regulations, appoint an ACP (Form C No.7500) or licensed Japanese importer, open your Professional Seller Central account, and file your Japanese trademark for Brand Registry.',
          },
          {
            title: 'Days 31–60: Native Japanese listing, FBA prep, and soft launch',
            text: 'Create Japanese keyword-backed copy, localized sub-images, and A+ Content. Ship your first test batch into FBA Japan and enroll eligible hero SKUs in Amazon Vine.',
          },
          {
            title: 'Days 61–90: Creator seeding, Sponsored Products, and iteration',
            text: 'Launch Sponsored Products on focused Japanese keywords, run Japanese Instagram/TikTok creator campaigns that send branded search to Amazon.co.jp, and refine copy and images using real shopper questions and reviews.',
          },
        ],
      },
      {
        h2: '7. Pre-launch checklist for overseas brands entering Amazon Japan',
        body: [
          'Before your first shipment leaves your warehouse, walk through this checklist with your operations and Japan marketing team. Fixing customs, labeling, or copy issues before inventory lands at FBA is far cheaper than resolving stranded stock in Japan.',
        ],
        checklist: {
          title: 'Amazon Japan pre-launch readiness checklist',
          items: [
            'Professional Seller Central account verified (¥4,900/month excl. tax) with bank payout details configured.',
            'Customs Procedure Agent (ACP, Form C No.7500) or licensed Japanese importer confirmed for your product category.',
            'Category compliance checked (PSE/Giteki + METI Domestic Administrator if applicable; PMD Act or Food Sanitation Act for beauty/food).',
            'Japanese trademark filed and Amazon Brand Registry eligibility confirmed.',
            'Product title, bullets, A+ Content, and sub-images written by native Japanese speakers with metric units and 100V compatibility notes where relevant.',
            'Retail prices set tax-inclusive (10% consumption tax) with referral fees, FBA fees, import duties, and ad margin modeled.',
            'Japanese-language customer support and return handling workflow ready from day one.',
            'Early review plan (Amazon Vine) and external traffic plan (Japanese creators, paid social, or Makuake) scheduled to match inventory arrival.',
          ],
        },
        lessons: {
          caption: 'Four principles that separate fast-growing overseas brands on Amazon.co.jp',
          items: [
            {
              title: 'Lead with hero SKUs, not your whole catalog',
              text: 'Concentrating FBA stock, Vine reviews, and creator traffic on 1–3 flagship products builds ranking far faster than spreading budget across 20 SKUs.',
            },
            {
              title: 'Build branded search outside Amazon',
              text: 'Japanese creators and Instagram/TikTok demos create shoppers who search your brand name on Amazon.co.jp, lowering your dependence on expensive generic bids.',
            },
            {
              title: 'Treat Japanese customer support as a conversion lever',
              text: 'Fast, polite Japanese responses prevent 1-star reviews that can stall a new listing for months.',
            },
            {
              title: 'Keep your channel and brand ownership',
              text: 'Owning your Brand Registry account and marketing data gives you leverage whether you stay DTC/marketplace-led or add Japanese retail later.',
            },
          ],
        },
      },
      {
        h2: '8. How Faise Japan helps overseas brands grow on Amazon Japan',
        gist: 'We run your marketing in Japan from Tokyo: localization, creators, ads and marketplaces. You keep the product, the stock and the sales channels, and you talk to us in English.',
        photos: [{ key: 'strategyMeeting' }],
        body: [
          'Faise Japan is a Tokyo-based marketing agency that helps overseas consumer brands in beauty, skincare, gadgets, home appliances, fashion, and lifestyle enter and grow in Japan. You keep your product, inventory, and sales channels; we act as your Tokyo marketing team — handling strategy, localization, Japanese creator campaigns, paid ads, and [Amazon Japan and Rakuten](/en/faise-japan/services/amazon-japan-rakuten) growth. We do not act as an exclusive distributor or buy wholesale inventory, and for customs, ACP, or regulatory filings we coordinate alongside your external specialist partners.',
          'Our creator network spans more than 5,000 Japanese influencers with over 90 million combined followers. For a portable power station brand, we cast 100+ Japanese creators showing the product in everyday life, reaching 50M+ views; for [Cyspera, a Swiss skincare brand](/en/faise-japan/case-studies/skincare-launch), we sold more than 10,000 units within six months of launch. Those are past results, not guarantees. Our CEO, Haruto Fukunaga, brings marketing experience from Sony and from Katana, where he led marketing for the Immersive Fort Tokyo theme park.',
          'If you are preparing to launch or improve your sales on Amazon.co.jp, [contact us](/en/faise-japan#book). Share your product and target timeline, and we will reply within 2 business days. If you already sell in Japan and growth is slow, see [grow sales in Japan](/en/faise-japan/grow-sales-in-japan). You can also explore our [brand localization guide](/en/faise-japan/guide/localize-brand-japan) and [how to enter the Japanese market](/en/faise-japan/guide/japan-market-entry).',
        ],
      },
      {
        h2: '9. Sources',
        body: [
          'This guide is based on the following official Amazon Japan and Japanese government sources, checked on December 23, 2026. Fees, incentive terms, and import regulations can change; always confirm current rules with Amazon Seller Central and a qualified customs or legal specialist.',
        ],
        list: [
          'Amazon Japan, Selling Plans, Referral Fees and FBA Cost Examples (English): https://sell.amazon.co.jp/en/pricing',
          'Amazon Japan, Amazon Brand Registry & New Seller Incentives: https://sell.amazon.co.jp/brand-registry',
          'Japan Customs, FAQ 9601 — Customs Clearance Procedures for Persons Living Abroad (Customs Procedure Agent / Form C No.7500, English): https://www.customs.go.jp/english/c-answer_e/sonota/9601_e.htm',
          'Ministry of Finance Japan, Overview of the Total Price Display System / 総額表示方式 (10% consumption tax inclusive pricing, Japanese): https://www.mof.go.jp/tax_policy/summary/consumption/sougakuhyoji_gaiyou.htm',
          'Ministry of Economy, Trade and Industry (METI), Electrical Appliances and Materials Safety Act / PSE (English): https://www.meti.go.jp/english/policy/economy/consumer/pse/',
          'METI, Amendment to the Four Product Safety Acts bringing overseas businesses under regulation (enforced December 25, 2025, Japanese): https://www.meti.go.jp/product_safety/tokuteiyunyu/tokuteiyunyu.html',
          'Thumbnail photo: Kampus Production / Pexels (Pexels License): https://www.pexels.com/photo/close-up-of-person-packing-an-order-into-a-cardboard-box-7857523/',
          'Body photo 1: Ayrat / Pexels (Pexels License): https://www.pexels.com/photo/photograph-of-brown-cardboard-boxes-12354555/',
          'Body photo 2: Letícia Alvares / Pexels (Pexels License): https://www.pexels.com/photo/modern-workspace-with-laptop-and-books-on-desk-36123565/',
        ],
      },
    ],
    faq: [
      {
        q: 'Can a foreign company sell on Amazon Japan without a Japanese entity?',
        a: 'Yes. Overseas companies can register for an Amazon.co.jp seller account without incorporating in Japan. However, if you use FBA in Japan, you must appoint a resident Customs Procedure Agent (ACP, via Japan Customs Form C No.7500) for general goods, or work with a licensed Japanese importer for regulated categories such as cosmetics, food, supplements, or medical devices.',
      },
      {
        q: 'How much does it cost to sell on Amazon Japan?',
        a: 'According to Amazon Japan’s official pricing page, the Professional selling plan costs ¥4,900 per month (excluding tax), while the Individual plan costs ¥100 per unit sold. Category referral fees are mostly between 5% and 15.4%, and FBA shipping and storage fees are charged separately based on product size and weight.',
      },
      {
        q: 'Can an ACP import cosmetics, skincare, or supplements for Amazon Japan FBA?',
        a: 'No. An ACP handles customs procedures for non-resident importers of general merchandise, but cosmetics, quasi-drugs, food, supplements, and medical devices are governed by Japanese laws (such as the PMD Act and Food Sanitation Act) that require a licensed Japanese importer or marketing authorization holder.',
      },
      {
        q: 'Do I need a Japanese trademark to enroll in Amazon Brand Registry in Japan?',
        a: 'To protect your brand and unlock A+ Content, Brand Store, and Vine on Amazon.co.jp, you need an active registered or pending trademark recognized by Amazon Brand Registry — filing a Japanese trademark with the Japan Patent Office (JPO) is the standard route for brands selling in Japan.',
      },
      {
        q: 'How do I get my first reviews on Amazon Japan safely?',
        a: 'Use Amazon Vine (available to Brand Registered sellers, with one free enrollment currently listed under Amazon Japan’s New Seller Incentives for eligible new brands), ensure your product matches its Japanese description, and provide prompt Japanese customer support. Never offer incentives or rewards in exchange for reviews.',
      },
      {
        q: 'Should an overseas brand start on Amazon Japan or Rakuten Ichiba?',
        a: 'Many overseas brands start on Amazon Japan because onboarding is faster for non-Japanese entities and FBA simplifies domestic fulfillment. Rakuten Ichiba is a major channel with strong loyalty points and repeat buyers, but it typically requires deeper Japanese operational setup or a local partner. Many brands validate demand on Amazon.co.jp first and add Rakuten once traction is clear.',
      },
    ],
  },
  {
    slug: 'localize-brand-japan',
    goal: 'customers',
    title: 'How to Localize Your Brand for Japan: A Practical Guide | Faise Japan',
    h1: 'How to localize your brand for Japan: a practical guide for overseas brands',
    description:
      'A practical guide to brand localization in Japan for overseas consumer brands: Japanese copy and tone, product page details, tax-inclusive pricing, Tokushoho disclosures, Japanese payment methods, stealth marketing rules, local visuals, packaging and a pre-launch checklist.',
    lead: 'A Japanese page can be grammatically correct and still feel foreign. This guide shows what to adapt beyond the words, from claims and prices to packaging and photos, so that people here trust you enough to buy.',
    summary: [
      '**Rewrite instead of translating:** Japanese brand copy is calmer, more specific and ordered around practical proof rather than bold slogans.',
      '**Build deeper product pages:** Japanese shoppers read from top to bottom and expect metric specs, clear usage steps, box contents, shipping fees in yen and an FAQ.',
      '**Match local rules and checkout habits:** show tax-inclusive prices, publish Tokushoho seller disclosures, offer familiar payment options and label every paid creator post.',
      '**Show the product in Japanese daily life:** local photography, Japanese creator reviews and reliable support do more for conversion than extra ad spend.',
    ],
    summaryVariant: 'cards',
    published: '2026-12-05',
    updated: '2026-12-28',
    cover: { type: 'typographic' },
    thumbnail: {
      src: '/images/guide/en/thumbs/localize-brand-japan.jpg',
      alt: 'Three gift boxes wrapped in colourful Japanese furoshiki cloths on a white table in a fabric shop',
      credit: 'Photo: Culture Japon / Wikimedia Commons, CC BY-SA 4.0 (cropped)',
      sourceLabel: 'Wikimedia Commons',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Furoshiki,_traditional_japanese_wrapping_technique_with_cloths_(1).jpg',
      licenseLabel: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    },
    closing: {
      title: 'Key takeaways',
      items: [
        'Copy — Rewrite for Japanese tone and structure; cut unsupported superlatives',
        'Product pages — Give metric specs, clear usage steps, box contents and exact yen shipping fees',
        'Compliance — Show tax-inclusive prices, Tokushoho disclosures and clear PR labels on creator posts',
        'Visuals and proof — Pair local lifestyle imagery with Japanese creator reviews before scaling ads',
        'Sequence — Fix the landing page, checkout and Japanese support before increasing media spend',
      ],
    },
    sections: [
      {
        h2: '1. Why direct translation underperforms in Japan',
        gist: 'Translating the English store and reusing the same photos and ads saves time in the first week. After that it costs you sales on every page.',
        photos: [{ key: 'drugstore' }],
        body: [
          'When an overseas brand launches in Japan, the first instinct is often to translate the existing English storefront, keep the same product photography and run the same performance ads. That saves time in week one, but it creates quiet friction on every screen that follows.',
          'Japanese consumers are generally careful, comparison-oriented buyers. Before ordering from an unfamiliar overseas brand, they check whether the Japanese reads naturally, whether the price already includes consumption tax, who handles returns in Japan and whether real Japanese users have posted about the product.',
          'If any of those signals are missing, shoppers rarely complain — they simply leave the page. **Good localization removes that unspoken doubt** before a buyer has to ask. For the broader launch sequence around channel selection and partners, see [How to enter the Japanese market](/en/faise-japan/guide/japan-market-entry). To understand how shoppers decide before they buy, see [Japanese consumer behavior for overseas brands](/en/faise-japan/guide/japanese-consumer-behavior-overseas-brands). For a detailed example, see [how IKEA adapted its products and service for Japan](/en/faise-japan/guide/ikea-japan-success-case).',
        ],
        facts: {
          caption: 'Three Japan baseline rules and market facts to plan around',
          items: [
            {
              value: 'Tax-inclusive',
              label: 'Consumer prices must display the total price including consumption tax (mandatory under the Consumption Tax Act)',
              source: 'Ministry of Finance Japan',
              href: 'https://www.mof.go.jp/tax_policy/summary/consumption/a_001.htm',
            },
            {
              value: '58.0%',
              label: 'Japan cashless payment ratio in 2025 (credit cards 82.7% of cashless, QR/code payments 10.2%)',
              source: 'METI (March 2026)',
              href: 'https://www.meti.go.jp/press/2025/03/20260331006/20260331006.html',
            },
            {
              value: 'Oct 1, 2023',
              label: 'Stealth marketing became a violation of the Act against Unjustifiable Premiums and Misleading Representations',
              source: 'Consumer Affairs Agency',
              href: 'https://www.caa.go.jp/notice/entry/034365/',
            },
          ],
        },
        table: {
          caption: 'Direct translation vs. Japanese brand localization',
          head: ['Area', 'Direct translation', 'Localized for Japan'],
          rows: [
            ['Copy and tone', 'English headline translated word for word, often loud or abstract', 'Rewritten by a native Japanese copywriter; polite, specific and calm'],
            ['Product page', 'Short bullet list and lifestyle gallery', 'Detailed top-to-bottom explanation: specs in metric, usage, box contents and FAQ'],
            ['Pricing and policies', 'Tax-exclusive price or vague shipping terms', 'Tax-inclusive yen pricing, exact shipping fees and full Tokushoho disclosures'],
            ['Visuals and proof', 'Global studio shots with overseas models only', 'Japanese settings, texture/size context and Japanese creator reviews'],
            ['Customer support', 'English email or slow machine-translated replies', 'Prompt, polite Japanese responses with clear return and warranty terms'],
          ],
        },
      },
      {
        h2: '2. Copy, tone and brand voice in Japanese',
        gist: '“The ultimate.” “Revolutionary.” Lines like these can sound exaggerated in Japanese, above all from a brand nobody knows yet.',
        body: [
          'English direct-to-consumer copy often leans on punchy superlatives — "the ultimate", "revolutionary", "the only one you will ever need". Translated directly into Japanese, those lines can sound exaggerated or untrustworthy, especially when the brand is new to Japan.',
          'Natural Japanese brand copy usually follows a calmer rhythm. It starts with **the concrete everyday problem or occasion**, explains **how the product works in plain terms**, and then backs up the claim with specific details such as materials, origin, measurements or how to use it.',
          'You do not have to erase your brand personality to sound natural in Japan. Decide what stays global — your core design identity, colour palette and product truth — and let a native Japanese copywriter express that voice in the right register of polite Japanese (desu/masu) for your category and audience.',
        ],
        quote: 'In Japan, restraint and specificity usually build more brand authority than bold claims.',
        image: {
          src: '/images/guide/en/localize-brand-japan-tokyo-context.jpg',
          alt: 'Iced coffee glass on a cafe table in Tokyo with a person writing on a tablet in the background',
          caption: 'Effective Japanese brand copy and visuals reflect real local routines rather than imported templates.',
          width: 1600,
          height: 1122,
          creditText: 'Photo: Gu Ko / Pexels',
          creditUrl: 'https://www.pexels.com/photo/iced-coffee-and-woman-writing-at-a-cafe-in-tokyo-31872083/',
        },
        list: [
          '**Write from a Japanese brief, not just an English string sheet:** give the writer your target Japanese buyer, price tier and competing local brands.',
          '**Keep katakana terms readable:** overseas jargon transliterated into long katakana strings slows readers down; explain unfamiliar concepts in plain Japanese.',
          '**Adapt your product name carefully:** check how your brand or SKU name sounds and reads in katakana, and verify trademark availability in Japan before printing packaging.',
          '**Align copy across every touchpoint:** website, Amazon or Rakuten listing, Instagram bio, ad creatives and post-purchase emails should share the same terminology and tone.',
        ],
      },
      {
        h2: '3. Advertising claims and Japan’s stealth marketing rule',
        gist: 'Localizing is also a legal check. Claims that are normal in the US or Europe can break Japanese law if you simply translate them.',
        photos: [{ key: 'labelCheck' }],
        body: [
          'Localization is not only a creative exercise — it is also a compliance check. Claims that are routine in the United States or Europe can breach Japanese law if translated as-is onto a Japanese landing page, ad or creator post.',
          'Under Japan’s **Act against Unjustifiable Premiums and Misleading Representations** (Keihyo-ho), brands must not make claims that give consumers a significantly better impression of quality or price than reality without reasonable substantiation. Words like "No. 1", "best" or "clinically proven" require strict evidence.',
          'Category-specific laws apply on top of that. Beauty, skincare and supplement brands must stay within the **Pharmaceutical and Medical Devices Act (PMD Act)** — see our [beauty and skincare launch guide](/en/faise-japan/guide/launch-beauty-brand-japan) for the 56 permitted cosmetic claims. Electronics and connected gadgets also face **PSE and Giteki** rules, covered in [PSE and Giteki for gadgets sold in Japan](/en/faise-japan/guide/pse-giteki-japan).',
        ],
        callout: {
          kind: 'caution',
          title: 'Do not overlook Japan’s stealth marketing regulation',
          text: 'Since October 1, 2023, the Consumer Affairs Agency treats undisclosed brand-sponsored posts ("stealth marketing") as a violation of the Act against Unjustifiable Premiums and Misleading Representations. Importantly, the legal responsibility sits with the brand, not the creator. Every gifted or paid Japanese influencer post needs a clear, visible disclosure such as PR or 広告 (advertising) that shoppers can immediately recognize.',
        },
      },
      {
        h2: '4. Product pages Japanese shoppers actually trust',
        gist: 'Three bullets and four photos may be enough at home. Shoppers in Japan scroll the whole page and compare the details before they buy.',
        photos: [{ key: 'platformPhone' }],
        body: [
          'One of the biggest structural differences between Western and Japanese e-commerce is information density. On a minimalist English D2C page, three short bullets and four studio photos may be enough. In Japan, shoppers routinely scroll the entire page and compare details before clicking buy.',
          'This applies to your own Shopify or D2C storefront as well as marketplaces like Amazon Japan and Rakuten Ichiba. **Missing details are read as risk.** If a buyer cannot see the exact dimensions in centimetres, what is included in the box or how to care for the item, they will often search for another brand that states it clearly.',
        ],
        table: {
          caption: 'What Japanese buyers check on a product page',
          head: ['Page element', 'What Japanese shoppers expect', 'Common overseas gap'],
          rows: [
            ['Specifications & units', 'Exact metric dimensions (cm/mm), weight (g/kg), volume (ml) and materials', 'Inches/ounces left unconverted, or only rough sizing'],
            ['How to use', 'Step-by-step usage with photos, texture close-ups or short clips', 'Assuming the buyer already knows how to apply or assemble it'],
            ['Size & fit', 'Japanese size equivalents plus garment or item measurements and model height in cm', 'US/EU S-M-L labels without cm charts'],
            ['Box contents & care', 'Everything included in the package, power/voltage notes if relevant, and care instructions', 'Unclear whether cables, refills or adapters are included'],
            ['FAQ & support', 'Plain answers on shipping time, returns, warranty and how to ask questions in Japanese', 'Generic global FAQ written for US shipping zones'],
          ],
        },
      },
      {
        h2: '5. Pricing, tax, Tokushoho disclosures and payment habits',
        body: [
          'Checkout friction kills localized marketing. Even when your Japanese copy and Instagram ads work, shoppers will abandon the cart if pricing looks unfamiliar or mandatory legal disclosures are missing.',
          'First, **show consumer prices including consumption tax**. Under Japan’s Consumption Tax Act, businesses displaying prices to general consumers must use total-price display (sogaku hyoji) — showing the tax-inclusive yen price clearly so buyers do not have to calculate tax at checkout.',
          'Second, **offer payment methods Japanese shoppers actually use**. According to METI’s 2025 cashless payment ratio data (published March 2026), cashless payments reached **58.0%** of consumer spending in Japan, led by credit cards (**82.7%** of cashless volume) followed by QR/code payments (**10.2%**), e-money (**3.7%**) and debit cards (**3.4%**). On Japanese e-commerce, supporting major credit cards alongside familiar local options such as QR/wallet payments (for example PayPay) or convenience-store payment (konbini) reduces drop-off for first-time buyers.',
          'Third, publish a clear **Tokushoho** page (Notation based on the Act on Specified Commercial Transactions). Japanese online shoppers look for this page in the footer to verify that a real business stands behind the store.',
        ],
        callout: {
          kind: 'point',
          title: 'Key items required on a Japanese e-commerce Tokushoho page',
          items: [
            '**Selling price:** shown including consumption tax.',
            '**Shipping and extra fees:** stated as exact yen amounts (e.g. flat rate or by region), not vague wording like "actual cost".',
            '**Payment methods and timing:** when the customer is charged.',
            '**Delivery timing:** when orders ship and arrive.',
            '**Return and cancellation terms:** clearly stated, including who pays return shipping; if returns are limited, that must be explicitly displayed.',
            '**Seller identity:** legal business name, address, phone number and responsible manager name.',
          ],
        },
      },
      {
        h2: '6. Packaging, delivery and Japanese customer support',
        body: [
          'In Japan, localization continues after the customer clicks order. Packaging condition, delivery reliability and post-purchase communication shape whether a first-time buyer leaves a positive review or never returns.',
          'A Japanese-language outer label or insert card — explaining how to open, use and care for the product, plus where to reach support in Japanese — signals that your brand is committed to Japan rather than drop-shipping leftover overseas stock. For categories like cosmetics or electronics, Japanese labels are also a legal requirement before sale.',
          'Just as important is how you handle questions and returns. Japanese shoppers expect prompt, polite, clear replies in natural Japanese and predictable domestic shipping. For a dedicated operational playbook, see [Customer support in Japan for overseas brands](/en/faise-japan/guide/customer-support-japan-overseas-brands).',
        ],
        image: {
          src: '/images/guide/en/localize-brand-japan-packaging.jpg',
          alt: 'Open brown cardboard shipping box on a dark wooden table beside white tape and scissors',
          caption: 'Neat packaging, Japanese usage inserts and predictable domestic delivery are part of brand trust in Japan.',
          width: 1600,
          height: 1067,
          creditText: 'Photo: kaboompics / Pexels',
          creditUrl: 'https://www.pexels.com/photo/cardboard-box-on-dark-wooden-table-near-tape-and-scissors-4498152/',
        },
      },
      {
        h2: '7. Visuals, Japanese Instagram and creator social proof',
        gist: 'Studio photos from overseas can feel distant. Buyers want to see **the product in a Japanese home, routine or outfit**, and to hear from real users.',
        photos: [{ key: 'homeCreator' }],
        body: [
          'Even with spotless Japanese text, a site filled solely with overseas studio photography can feel distant. Japanese buyers want to see **how the product looks in a Japanese home, routine or outfit**, and how real Japanese users describe it in their own words.',
          'You do not need to reshoot your entire global asset library before day one. Start by localizing the highest-impact visuals: your hero banner, key product-page usage shots, ad creatives with clean Japanese typography, and content created by Japanese influencers and early customers.',
          'On social media, Japanese Instagram often acts as a brand’s search engine and trust check. Shoppers who see an ad frequently tap through to your Japanese Instagram profile to check recent posts, tagged creator content and reviews before buying. See our guides to [Instagram marketing in Japan for overseas brands](/en/faise-japan/guide/japanese-instagram-marketing-overseas-brands) and [Influencer marketing in Japan](/en/faise-japan/guide/influencer-marketing-japan) for how to build that layer.',
        ],
        flow: {
          caption: 'How localized visuals and creator proof work together before you scale ads',
          items: [
            { title: 'Positioning & copy', text: 'Define the Japanese use case and rewrite core messaging' },
            { title: 'Product page & rules', text: 'Specs in metric, tax-inclusive yen price, Tokushoho' },
            { title: 'Local visuals & UGC', text: 'Japanese lifestyle shots, Instagram and creator reviews' },
            { title: 'Paid acquisition', text: 'Scale ads using the angles and creatives that convert' },
          ],
        },
      },
      {
        h2: '8. A practical 4-step localization sequence',
        gist: 'Don’t localize everything at once, and don’t skip it either. Pick one to three products and work in four stages.',
        body: [
          'Overseas teams often stall because they try to localize every SKU, brochure and channel at once — or skip localization entirely to launch faster. A staged sequence keeps upfront cost controlled while protecting conversion rate from day one.',
        ],
        steps: [
          {
            title: 'Step 1: Audit your hero SKUs and Japanese positioning',
            text: 'Pick 1 to 3 flagship products for Japan first. Check pricing against local alternatives, verify category regulations (PMD Act, PSE/Giteki, food or alcohol rules) and define the single clearest Japanese use case.',
          },
          {
            title: 'Step 2: Rewrite the landing page and fix checkout basics',
            text: 'Have native Japanese specialists rewrite your brand story, product page and FAQ. Set tax-inclusive yen pricing, exact shipping rates, Tokushoho disclosures and local payment options.',
          },
          {
            title: 'Step 3: Produce Japanese ad creatives and seed creator proof',
            text: 'Create Japanese-context photos and short videos, launch a clean Japanese Instagram presence and work with Japanese creators (with clear PR disclosures) so shoppers find real local posts when they search your brand.',
          },
          {
            title: 'Step 4: Test demand, listen to Japanese questions and refine',
            text: 'Use early customer inquiries, creator comments and conversion data to expand your FAQ, sharpen ad angles and localize packaging inserts before scaling spend or pitching retail.',
          },
        ],
        checklist: {
          title: 'Pre-launch Japan localization checklist',
          items: [
            'Brand story, product pages and ads rewritten by native Japanese copywriters (not raw machine translation)',
            'All claims reviewed against Japan’s misleading-representation rules and any category laws (PMD Act, PSE/Giteki)',
            'Metric specifications, Japanese size charts, usage steps, box contents and FAQ included on every hero SKU page',
            'Prices displayed in yen including consumption tax, with exact shipping fees stated clearly',
            'Tokushoho seller disclosure page, returns policy and Japanese customer support channel live before ads start',
            'Major credit cards plus familiar local payment options enabled at checkout',
            'Japanese-context visuals, Japanese Instagram account and disclosed Japanese creator content ready for brand-name searches',
          ],
        },
      },
      {
        h2: '9. How Faise Japan helps overseas brands localize for Japan',
        gist: 'We are a small Tokyo team that does this work every week, in Japanese for the market and in English for you. You keep the product, the stock and the sales channels.',
        body: [
          '[Faise Japan](/en/faise-japan) is the overseas-facing Japan launch practice of Faise Inc., a Tokyo marketing agency led by founder Haruto Fukunaga (former marketing lead for Immersive Fort Tokyo at Katana Inc., and ex-Sony).',
          'Our Tokyo team handles full-funnel Japan localization and marketing for overseas consumer brands — from rewriting Japanese brand stories, websites and product pages to shooting Japanese ad creatives, running Japanese Instagram accounts, casting Japanese creators and supporting Amazon Japan, Rakuten Ichiba and Makuake launches.',
          'For **Cyspera**, a Swiss skincare brand, Japanese localization and positioning were the foundation of a launch that sold **more than 10,000 units within six months** (see the [Cyspera case study](/en/faise-japan/case-studies/skincare-launch)). The service itself is described on [Japanese localization](/en/faise-japan/services/japanese-localization). If you want to discuss what your brand needs to localize before spending on Japanese ads, [contact us](/en/faise-japan#book).',
        ],
        caseStudy: true,
      },
      {
        h2: '10. Sources',
        body: ['Official Japanese government references and photo credits used in this guide.'],
        list: [
          'Ministry of Finance Japan — FAQ on Total Price Display (Consumption Tax Act): https://www.mof.go.jp/tax_policy/summary/consumption/a_001.htm',
          'Ministry of Economy, Trade and Industry (METI) — 2025 Ratio of Cashless Payment in Japan (published March 31, 2026): https://www.meti.go.jp/press/2025/03/20260331006/20260331006.html',
          'Consumer Affairs Agency (CAA) — Stealth Marketing Regulation under the Act against Unjustifiable Premiums and Misleading Representations (effective October 1, 2023): https://www.caa.go.jp/notice/entry/034365/',
          'Consumer Affairs Agency (CAA) — Act on Specified Commercial Transactions Guide, Mail-Order Advertising Disclosures: https://www.no-trouble.caa.go.jp/what/mailorder/advertising.html',
          'Hero photo: Culture Japon / Wikimedia Commons, CC BY-SA 4.0 (cropped): https://commons.wikimedia.org/wiki/File:Furoshiki,_traditional_japanese_wrapping_technique_with_cloths_(1).jpg (license: https://creativecommons.org/licenses/by-sa/4.0)',
          'Body photo 1: Gu Ko / Pexels (Pexels License): https://www.pexels.com/photo/iced-coffee-and-woman-writing-at-a-cafe-in-tokyo-31872083/',
          'Body photo 2: kaboompics / Pexels (Pexels License): https://www.pexels.com/photo/cardboard-box-on-dark-wooden-table-near-tape-and-scissors-4498152/',
        ],
      },
    ],
    faq: [
      {
        q: 'Is translating my English website enough to sell in Japan?',
        a: 'Usually not. Japanese shoppers expect natural, polite Japanese rewritten for local tone, deeper product details in metric units, tax-inclusive yen prices, Tokushoho seller disclosures and local social proof such as Japanese creator reviews.',
      },
      {
        q: 'Do consumer prices in Japan have to include consumption tax?',
        a: 'Yes. Under Japan’s Consumption Tax Act, businesses showing prices to general consumers must display the total price including consumption tax (sogaku hyoji).',
      },
      {
        q: 'What is a Tokushoho page, and do overseas e-commerce brands need one?',
        a: 'Tokushoho refers to disclosures required under Japan’s Act on Specified Commercial Transactions for mail-order and e-commerce sales. It lists the seller’s name and contact details, tax-inclusive price, exact shipping fees, payment and delivery timing, and return conditions. Japanese shoppers routinely check it to judge whether a store is trustworthy.',
      },
      {
        q: 'How does Japan’s stealth marketing rule affect overseas brands working with Japanese influencers?',
        a: 'Since October 1, 2023, undisclosed brand-sponsored posts violate the Act against Unjustifiable Premiums and Misleading Representations, and the brand itself is held responsible. Every paid or gifted Japanese creator post must carry a clear, visible disclosure such as PR or 広告.',
      },
      {
        q: 'Do I need to localize my entire product catalogue before launching in Japan?',
        a: 'No. Most overseas brands get better results by localizing 1 to 3 flagship SKUs thoroughly — copy, product page, visuals, creator proof and Japanese support — testing conversion, and expanding the catalogue once demand is proven.',
      },
    ],
  },
  {
    slug: 'pse-giteki-japan',
    goal: 'industry',
    title: 'PSE and Giteki Certification in Japan: A Practical Guide for Overseas Brands | Faise Japan',
    h1: 'PSE and Giteki certification in Japan: a practical guide for overseas gadget brands',
    description:
      'A practical guide to Japan’s PSE mark (Electrical Appliances and Materials Safety Act) and Giteki certification (Radio Act) for overseas hardware and electronics brands: Diamond vs. Round PSE, the December 2025 METI rule for overseas sellers, Bluetooth and Wi-Fi rules, marketplace checks, and launch sequencing.',
    lead: 'For gadgets, two marks often decide your launch date in Japan: PSE for electrical products and Giteki for wireless devices. This guide explains both, the December 2025 rule change and how to plan around them.',
    summary: [
      '**PSE covers electrical safety:** 457 product categories under METI’s Electrical Appliances and Materials Safety Act, split into 116 Diamond PSE (third-party tested) and 341 Round PSE (self-confirmed) items.',
      '**Giteki covers radio signals:** Bluetooth, Wi-Fi and other radio devices generally need Technical Regulations Conformity Certification from a Registered Certification Body under MIC’s Radio Act.',
      '**Overseas sellers are directly covered since Dec 2025:** under METI’s amended Product Safety Acts, foreign businesses selling PS-mark items directly to Japanese consumers must notify METI and appoint a Domestic Administrator in Japan.',
      '**Run compliance before marketing spend:** confirm your Bill of Materials, importer role and lab lead times before booking Japanese creators, Makuake launches or paid ads.',
    ],
    summaryVariant: 'cards',
    published: '2026-12-05',
    updated: '2026-12-28',
    cover: { type: 'typographic' },
    thumbnail: {
      src: '/images/guide/en/thumbs/pse-giteki-japan.jpg',
      alt: 'Smartphone connected to a charging cable with wired earphones lying on a wooden table, top view',
      credit: 'Photo: Karolina Grabowska / Kaboompics / Pexels',
      sourceLabel: 'Pexels',
      sourceUrl: 'https://www.pexels.com/photo/charging-smartphone-and-white-earphones-on-wooden-table-4195335/',
    },
    closing: {
      title: 'Key takeaways',
      items: [
        'Audit every SKU and accessory — Chargers, cables and lithium-ion batteries often trigger PSE even when the main device does not',
        'Decide who carries legal responsibility — Confirm your Japanese importer or METI Domestic Administrator before picking sales channels',
        'Do not rely on FCC or CE alone — Foreign test reports help preparation, but Japanese PSE and Giteki marks are still required where applicable',
        'Sequence compliance and marketing — Lock lab schedules first, and prepare Japanese product pages and creator outreach in parallel',
      ],
      variant: 'cards',
    },
    sections: [
      {
        h2: '1. What are PSE and Giteki, and why do they decide your launch date?',
        gist: 'Does it plug into a wall, use a lithium-ion battery or connect over Bluetooth or Wi-Fi? Then you will almost certainly need **PSE**, **Giteki (技適)** or both. Marketplaces block listings without proof.',
        photos: [{ key: 'products' }],
        body: [
          'If your product plugs into a Japanese wall outlet, runs on a lithium-ion battery, or connects over Bluetooth or Wi-Fi, you will almost certainly encounter **PSE** and **Giteki (技適)**. Both are mandatory Japanese conformity schemes enforced at the national level, and Japanese marketplaces routinely block listings that cannot prove compliance.',
          'PSE stands for **Product Safety Electrical Appliance & Material**, administered by the Ministry of Economy, Trade and Industry (METI) under the Electrical Appliances and Materials Safety Act (often called DENAN). Giteki is short for **Gijutsu Kijun Tekigou Shoumei (技術基準適合証明)**, administered by the Ministry of Internal Affairs and Communications (MIC) under Japan’s Radio Act.',
          'Because testing, factory inspections and marking take real lead time, treating certification as an afterthought is one of the fastest ways to delay a Japan launch. Brands that check both schemes early can build Japanese localization and creator plans around a realistic ship date instead of pausing mid-campaign.',
        ],
        facts: {
          caption: 'Key regulatory facts from METI and MIC',
          items: [
            {
              value: '457 items',
              label: 'Electrical product categories regulated under Japan’s DENAN Cabinet Order',
              source: 'METI',
              href: 'https://www.meti.go.jp/english/policy/economy/consumer/pse/',
            },
            {
              value: '116 vs. 341',
              label: 'Category A Specified (Diamond PSE) vs. Category B Non-Specified (Round PSE) items',
              source: 'METI',
              href: 'https://www.meti.go.jp/english/policy/economy/consumer/pse/',
            },
            {
              value: 'Dec 25, 2025',
              label: 'Enforcement date bringing direct overseas sellers under METI’s Four Product Safety Acts',
              source: 'METI',
              href: 'https://www.meti.go.jp/product_safety/tokuteiyunyu/tokuteiyunyu.html',
            },
            {
              value: 'Radio Act',
              label: 'Using uncertified Bluetooth or Wi-Fi radio equipment in Japan can infringe national law',
              source: 'MIC Radio Use Portal',
              href: 'https://www.tele.soumu.go.jp/e/adm/monitoring/illegal/monitoring_qa/purchase/purchase.htm',
            },
          ],
        },
        table: {
          caption: 'PSE (Diamond), PSE (Round) and Giteki at a glance',
          head: ['Scheme', 'Ministry & law', 'Assessment method', 'Typical consumer products'],
          rows: [
            [
              'Diamond PSE (Category A)',
              'METI — Electrical Appliances and Materials Safety Act (116 Specified items)',
              'Third-party conformity assessment by a Registered CAB, plus factory inspection',
              'AC/DC power adapters, extension cords, fuses, certain chargers',
            ],
            [
              'Round PSE (Category B)',
              'METI — Electrical Appliances and Materials Safety Act (341 Non-Specified items)',
              'Self-confirmation of technical compliance and inspection records by notifying business',
              'Mobile batteries (lithium-ion), LED lamps, fans, small kitchen and cooling appliances',
            ],
            [
              'Giteki (Technical Conformity Mark)',
              'MIC — Radio Act (Article 38-2-2 / Construction Design Attestation Article 38-2-24)',
              'Testing and certification by an MIC Registered Certification Body (or MRA-recognized CAB)',
              'Bluetooth earbuds, Wi-Fi cameras, wireless keyboards, smartwatches, IoT sensors',
            ],
          ],
        },
      },
      {
        h2: '2. PSE mark: Diamond PSE vs. Round PSE (and lithium-ion batteries)',
        gist: 'The government lists **457 electrical products** that must meet Japanese standards and carry the PSE mark before they can be sold.',
        body: [
          'Under Japan’s Electrical Appliances and Materials Safety Act, METI designates **457 electrical product items** that must meet Japanese technical standards and display the PSE mark before they can be sold in Japan. Products outside those 457 items are not subject to PSE, though they may still fall under other Japanese safety laws.',
          'The 457 items are divided into two tiers based on hazard risk. **Category A — Specified Electrical Appliances and Materials (116 items)** carry a **diamond-shaped PSE mark** and require conformity assessment from a METI-registered third-party Conformity Assessment Body (CAB), along with factory quality-control checks. Common examples for overseas hardware brands include AC/DC power supply units and extension power cords.',
          '**Category B — Non-Specified Electrical Appliances and Materials (341 items)** carry a **round PSE mark**. For Category B items, the notifying supplier is responsible for confirming that the product meets Japanese technical standards, running required factory inspections, keeping test records and affixing the round PSE mark alongside the notifying supplier’s name.',
          'A category that catches many overseas gadget brands off guard is **portable power banks and lithium-ion secondary batteries**. Under METI’s DENAN guidance, mobile batteries — including lithium-polymer models that use lithium-ion redox chemistry — are regulated as lithium-ion secondary batteries and generally require Round PSE compliance before sale in Japan.',
        ],
        image: {
          src: '/images/guide/en/pse-giteki-japan-powerbank.jpg',
          alt: 'Black portable power bank charging a smartphone via an orange USB cable on a wooden desk',
          caption: 'Portable power banks, lithium-ion batteries and bundled AC/DC power adapters are among the most common items that trigger PSE requirements in Japan.',
          width: 1600,
          height: 900,
          creditText: 'Photo: Eleonora Vokueva / Pexels',
          creditUrl: 'https://www.pexels.com/photo/smartphone-charging-with-power-bank-on-wooden-surface-37475662/',
        },
        callout: {
          kind: 'point',
          title: 'Audit accessories separately from the main gadget',
          text: 'Even if your main device is USB-powered and outside PSE scope, a bundled Japanese wall charger (AC/DC adapter) or removable lithium-ion battery pack inside the box can still require PSE certification. Many overseas brands simplify their first launch by sourcing a PSE-certified Japanese adapter locally or shipping USB-C cable only where appropriate.',
        },
      },
      {
        h2: '3. The December 2025 METI rule change for overseas sellers',
        gist: 'Since December 25, 2025, an overseas company that sells PSE products directly to shoppers in Japan can file on its own, but it must **appoint an administrator in Japan**.',
        photos: [{ key: 'mapDesk' }],
        body: [
          'Historically, METI’s Electrical Appliances and Materials Safety Act placed legal responsibility on a **domestic Japanese manufacturer or importer** — meaning a foreign company without a registered Japanese entity could not file a business notification on its own. Overseas brands selling cross-border often relied on a Japanese importer of record or local distributor.',
          'That framework changed on **December 25, 2025**, when amendments to Japan’s Four Product Safety Acts (including Article 3 of the Electrical Appliances and Materials Safety Act) took effect. Under the amended law, an overseas business that sells PS-mark products directly to Japanese consumers via digital platforms without going through a domestic Japanese importer is now regulated directly as a **Specified Import Business Operator (特定輸入事業者 / Tokutei Yunyu Jigyousha)**.',
          'To sell covered PSE products directly to Japanese consumers under this status, the overseas business must submit a notification to METI, confirm compliance with Japanese technical standards, affix the PSE mark and **appoint a Domestic Administrator (国内管理人 / Kokunai Kanrinin)** located in Japan who can respond to METI inquiries and safety matters. Domestic Japanese importers remain regulated under the existing rules as before.',
        ],
        quote: 'Decide early whether you will sell through a Japanese importer of record or register as a Specified Import Business Operator with a Domestic Administrator — your label text and marketplace documentation depend on it.',
      },
      {
        h2: '4. Giteki certification: Bluetooth, Wi-Fi and wireless devices under Japan’s Radio Act',
        gist: 'Anything that sends radio waves needs the **Giteki mark**: Bluetooth, Wi-Fi, Zigbee, NFC and cellular. In most cases an approved body has to certify it first.',
        body: [
          'Any gadget that transmits radio waves — including **Bluetooth, Wi-Fi, Zigbee, Thread, NFC or cellular modules** — is governed by Japan’s Radio Act, overseen by the Ministry of Internal Affairs and Communications (MIC). Unless an exemption applies, consumer wireless devices must pass technical conformity review by an MIC Registered Certification Body (RCB) and display the **Giteki mark** along with their certification number.',
          'MIC’s Radio Use Portal states clearly that using uncertified radio equipment in Japan can infringe the Radio Act. That makes Giteki a legal requirement not only for selling, but also for **Japanese customers, journalists and influencers who turn your product on in Japan** — a critical point if you plan to seed review units to creators before general availability.',
          'For mass-produced hardware, brands almost always use **Construction Design Attestation (工事設計認証 / Kouji Sekkei Ninshou, Radio Act Article 38-2-24)**, where a sample unit and quality-control documentation are examined for a model series rather than certifying every individual unit one by one.',
          'Can you reuse **FCC (US) or CE (EU) test reports**? Existing reports help your lab prepare, and Japan has Mutual Recognition Agreements (MRAs) covering radio equipment with the **EU (2002), Singapore (2002), the United States (2008) and the United Kingdom (October 2023)**, allowing recognized foreign Conformity Assessment Bodies to issue Japanese Giteki certification. However, FCC or CE approval itself does **not** replace Giteki — you still need Japanese certification and the Giteki mark before sale.',
        ],
        image: {
          src: '/images/guide/en/pse-giteki-japan-wireless.jpg',
          alt: 'Wireless keyboard and white wireless earbuds with charging case on a sunlit wooden desk',
          caption: 'Bluetooth earbuds, wireless keyboards, mice and smart-home devices emit radio signals and generally require Giteki certification before being sold or used in Japan.',
          width: 1600,
          height: 1205,
          creditText: 'Photo: Kate Trifo / Pexels (cropped)',
          creditUrl: 'https://www.pexels.com/photo/a-keyboard-mouse-and-wireless-headphones-on-a-wooden-table-top-4383929/',
        },
        callout: {
          kind: 'tip',
          title: 'Pre-certified modules and where the Giteki mark goes',
          items: [
            '**Check your wireless module first:** if your hardware uses a Bluetooth or Wi-Fi module that already holds Giteki certification, confirm with a certification specialist whether host-level reassessment is needed (changes to antennas, RF layout or metal enclosures often require verification).',
            '**Plan physical or e-labeling early:** MIC notes that the Technical Conformity Mark is typically printed on the identification plate or bottom face of the device. For devices with built-in displays, electronic labeling may be allowed under MIC rules — confirm exact display requirements before finalizing tooling or packaging.',
          ],
        },
      },
      {
        h2: '5. What Amazon Japan, Rakuten and Makuake ask for before you sell',
        photos: [{ key: 'boxes' }],
        body: [
          'Even before customs or government inspectors ask questions, **Japanese sales channels enforce PSE and Giteki checks directly**. If you plan to launch on [Amazon Japan](/en/faise-japan/guide/sell-on-amazon-japan), [Rakuten Ichiba](/en/faise-japan/guide/sell-on-rakuten-japan) or [Makuake](/en/faise-japan/guide/makuake-japan-launch), build document readiness into your go-live checklist.',
          'For covered electrical products, marketplaces commonly request copies of your **METI business notification (届出書)**, third-party conformity certificates (for Diamond PSE items), test or inspection records, and **clear photographs of the physical product label** showing the PSE mark, rated voltage/frequency (Japan uses 100V, 50Hz in eastern Japan and 60Hz in western Japan) and the notifying supplier’s name.',
          'For wireless gadgets, marketplaces and crowdfunding reviewers typically ask for your **Giteki certification number** and proof that the mark will be affixed before shipment to Japanese backers or customers. Missing or mismatched documents can cause a listing to be suppressed right after ads or creator posts drive traffic to the page.',
        ],
        flow: {
          caption: 'Typical compliance flow from hardware review to Japanese marketplace listing',
          items: [
            { title: '1. BOM & radio audit', text: 'Check main unit, battery, charger and RF modules against METI & MIC rules' },
            { title: '2. Entity & role setup', text: 'Confirm Japanese importer of record or METI Domestic Administrator' },
            { title: '3. Testing & certification', text: 'Complete CAB/RCB testing, METI notification and Giteki attestation' },
            { title: '4. Labeling & channel review', text: 'Apply Japanese marks/labels and submit proof to Amazon, Rakuten or Makuake' },
          ],
        },
      },
      {
        h2: '6. How to plan PSE and Giteki into your Japan launch timeline',
        gist: 'Keep two tracks. Don’t announce a date or pay creators before certification is confirmed. Do prepare the Japanese page and the creator shortlist while testing runs.',
        body: [
          'The best way to avoid wasted ad spend is to **separate compliance-gated work from parallel marketing work**. You should not lock a public launch date or pay influencers to post until your certification path and ship date are confirmed, but you can prepare your [Japanese brand localization](/en/faise-japan/guide/localize-brand-japan), product page structure and creator shortlist while lab testing is underway.',
          'If you are still mapping out your broader entry sequence — including channel order and Japanese customer support — pair this guide with our [step-by-step Japan market entry guide](/en/faise-japan/guide/japan-market-entry).',
        ],
        steps: [
          {
            title: 'List every SKU, battery and accessory',
            text: 'Create a single sheet covering the main device, power adapter, cables, lithium-ion battery specs and every wireless frequency (Bluetooth, Wi-Fi, NFC).',
          },
          {
            title: 'Confirm applicable schemes with a specialist lab',
            text: 'Ask an accredited testing lab or compliance consultant which items fall under Diamond PSE, Round PSE, Giteki, or other Japanese safety rules, and whether existing FCC/CE reports reduce test scope.',
          },
          {
            title: 'Lock in your responsible party in Japan',
            text: 'Decide who will be named on the METI notification and product label — a Japanese importer/distributor, your own Japan subsidiary, or a Domestic Administrator under the December 2025 rule.',
          },
          {
            title: 'Run testing and Japanese localization in parallel',
            text: 'While samples are in the lab, rewrite product pages into natural Japanese, prepare metric specs, draft Japanese manuals and warranty terms, and build your creator shortlist.',
          },
          {
            title: 'Verify physical labels before mass shipment',
            text: 'Inspect pre-shipment photos of the PSE mark, Giteki number, Japanese rating plate and packaging inserts so marketplace reviews pass smoothly before ads or creator posts go live.',
          },
        ],
        checklist: {
          title: 'Pre-launch PSE & Giteki readiness checklist',
          items: [
            'Every SKU, power adapter, cord and lithium-ion battery has been checked against METI’s 457 PSE items.',
            'Product voltage and frequency compatibility for Japan (100V, 50/60Hz) has been verified.',
            'All Bluetooth, Wi-Fi and other radio functions have a confirmed Giteki certification path.',
            'The responsible party in Japan (importer of record or METI Domestic Administrator) is agreed in writing.',
            'Physical product labels and packaging artwork include the required PSE mark, notifying business name and Giteki mark/number.',
            'Japanese-language user manual and safety warnings are reviewed by a native Japanese speaker.',
            'Compliance documents and label photos are ready for Amazon Japan, Rakuten or Makuake review.',
            'Creator seeding and paid ad schedules are timed after compliance and inventory arrival are confirmed.',
          ],
        },
      },
      {
        h2: '7. Common pitfalls overseas hardware brands run into',
        gist: 'Most delays are avoidable. They happen when teams assume US or EU rules carry over, or when marketing starts before anyone has checked the accessories and labels.',
        body: [
          'Most compliance delays in Japan are preventable. They rarely come from exotic technical failures; they happen when teams assume US or EU rules carry over unchanged, or when marketing starts before the hardware team checks accessories and labeling.',
          REG_NOTE,
        ],
        callout: {
          kind: 'caution',
          title: 'Five mistakes that delay Japan hardware launches',
          items: [
            '**Assuming FCC or CE approval is enough:** US and European marks do not authorize sale or radio use in Japan. Confirm Japanese PSE and Giteki requirements separately.',
            '**Forgetting bundled chargers or batteries:** Shipping an uncertified wall adapter or lithium-ion battery pack inside the box can hold up customs clearance or marketplace approval even when the main gadget is exempt.',
            '**Seeding uncertified wireless units to Japanese reviewers:** Under Japan’s Radio Act, operating uncertified radio equipment in Japan can be illegal — confirm Giteki status (or any applicable MIC special experimental procedure) before sending demo units.',
            '**Overlooking the December 2025 Domestic Administrator rule:** Overseas sellers shipping PSE items directly to Japanese consumers via online platforms can no longer ignore METI notification obligations.',
            '**Mismatched label and notification details:** The notifying supplier name printed next to the PSE mark on the product must match the official METI filing, or marketplace compliance teams may reject the listing.',
          ],
        },
      },
      {
        h2: '8. How Faise Japan helps gadget and hardware brands launch in Japan',
        gist: 'We run the marketing while your specialists handle PSE, Giteki and import, so the Japanese launch material is ready when the certificate is.',
        photos: [{ key: 'caseEarbuds' }],
        body: [
          'Faise Japan is a Tokyo-based marketing agency that helps overseas consumer brands in gadgets, lifestyle and beauty enter and grow in Japan. You keep your product, inventory and sales channels; we run your Japan marketing — localization, Japanese creator campaigns, paid ads, and [Amazon Japan and Rakuten](/en/faise-japan/services/amazon-japan-rakuten) growth. We do not act as an exclusive distributor or buy wholesale inventory, and for PSE, Giteki and import procedures we can coordinate with external specialist partners while preparing your Japanese launch assets in parallel.',
          'Our creator network spans more than 5,000 Japanese influencers with over 90 million combined followers. For a portable power station brand, we cast 100+ Japanese creators showing the product in everyday life, reaching 50M+ views; for [Cyspera, a Swiss skincare brand](/en/faise-japan/case-studies/skincare-launch), we sold more than 10,000 units within six months of launch. Those are past results, not guarantees. Our CEO, Haruto Fukunaga, brings marketing experience from Sony and from Katana, where he led marketing for the Immersive Fort Tokyo theme park.',
          'If you are preparing a hardware launch in Japan, [contact us](/en/faise-japan#book). Share your product and target timeline, and we will reply within 2 business days. For launch marketing after certification, see [PR and crowdfunding](/en/faise-japan/services/japan-pr-crowdfunding) and the [portable power station case study](/en/faise-japan/case-studies/power-station). You can also explore our [Anker Japan case study](/en/faise-japan/guide/anker-japan-success-case) and our [Japan market entry cost guide](/en/faise-japan/guide/japan-market-entry-cost).',
        ],
      },
      {
        h2: '9. Sources',
        body: [
          'This guide is based on the following official Japanese government sources, checked on December 21, 2026. Regulatory requirements can change and depend on exact product specifications; always confirm with a qualified certification body or legal specialist.',
        ],
        list: [
          'Ministry of Economy, Trade and Industry (METI), Electrical Appliances and Materials Safety Act (English overview — 457 items, 116 Specified / 341 Non-Specified): https://www.meti.go.jp/english/policy/economy/consumer/pse/',
          'METI, Amendment to the Four Product Safety Acts bringing overseas businesses under regulation (enforced December 25, 2025, Japanese): https://www.meti.go.jp/product_safety/tokuteiyunyu/tokuteiyunyu.html',
          'METI, FAQ on Mobile Batteries under the Electrical Appliances and Materials Safety Act (Japanese): https://www.meti.go.jp/policy/consumer/seian/denan/mlb_faq.html',
          'Ministry of Internal Affairs and Communications (MIC) Radio Use Portal, Technical Conformity Mark and the purchase and use of radio equipment (English): https://www.tele.soumu.go.jp/e/adm/monitoring/illegal/monitoring_qa/purchase/purchase.htm',
          'MIC Radio Use Portal, Technical Regulations Conformity Certification System & Mutual Recognition Agreements (English): https://www.tele.soumu.go.jp/e/sys/equ/tech/',
          'Thumbnail photo: Karolina Grabowska / Kaboompics / Pexels (Pexels License): https://www.pexels.com/photo/charging-smartphone-and-white-earphones-on-wooden-table-4195335/',
          'Body photo 1: Eleonora Vokueva / Pexels (Pexels License): https://www.pexels.com/photo/smartphone-charging-with-power-bank-on-wooden-surface-37475662/',
          'Body photo 2: Kate Trifo / Pexels (Pexels License, cropped): https://www.pexels.com/photo/a-keyboard-mouse-and-wireless-headphones-on-a-wooden-table-top-4383929/',
        ],
      },
    ],
    faq: [
      {
        q: 'Do Bluetooth and Wi-Fi products need Giteki certification in Japan?',
        a: 'Generally yes. Bluetooth, Wi-Fi and most other radio-emitting consumer devices are regulated under Japan’s Radio Act and require Technical Regulations Conformity Certification (Giteki) from an MIC Registered Certification Body (or MRA-recognized foreign CAB) plus the Giteki mark before they can be sold and used in Japan.',
      },
      {
        q: 'What is the difference between the diamond and round PSE marks?',
        a: 'Under METI’s Electrical Appliances and Materials Safety Act, the diamond PSE mark applies to 116 Specified Electrical Appliances and Materials (Category A, such as AC/DC power adapters and extension cords) that require third-party conformity assessment by a registered body. The round PSE mark applies to 341 Non-Specified items (Category B, such as mobile batteries and LED lamps) where the notifying supplier confirms conformity itself and keeps inspection records.',
      },
      {
        q: 'Can we use our FCC or CE test reports to sell in Japan?',
        a: 'FCC and CE approvals do not replace Japanese PSE or Giteki marks. However, existing test data can help a lab prepare, and Japan’s Mutual Recognition Agreements (with the EU, Singapore, the US and the UK) allow recognized overseas Conformity Assessment Bodies to issue Giteki certification to Japanese technical standards.',
      },
      {
        q: 'How does the December 2025 METI rule change affect overseas e-commerce sellers?',
        a: 'Since December 25, 2025, foreign businesses that sell PS-mark products directly to Japanese consumers through digital platforms without a domestic Japanese importer are regulated directly as Specified Import Business Operators (特定輸入事業者). They must submit a notification to METI, ensure compliance with Japanese technical standards, affix the PSE mark and appoint a Domestic Administrator (国内管理人) in Japan.',
      },
      {
        q: 'Do portable power banks and bundled chargers need PSE certification?',
        a: 'Often yes. Under METI guidance, portable mobile batteries (lithium-ion and lithium-polymer secondary batteries) generally fall under Round PSE, while AC/DC wall adapters typically fall under Diamond PSE. Always check bundled chargers, cables and batteries separately from the main device.',
      },
      {
        q: 'Should we complete PSE and Giteki before launching on Makuake or Amazon Japan?',
        a: 'Confirm your certification path and lead time before announcing any launch date. Amazon Japan and Rakuten require compliance documentation and product label photos to keep listings active, and Makuake projects for electrical or wireless gadgets must ensure compliant products are delivered to Japanese backers.',
      },
    ],
  },
  {
    slug: 'japan-ecommerce-market-entry',
    goal: 'sell',
    title: 'Japan Ecommerce Market Entry: How Overseas Brands Start Selling Online',
    h1: 'Japan ecommerce market entry: how overseas brands can start selling online',
    description: 'How to enter the Japan ecommerce market as an overseas brand: choose a first sales channel, set up importing and delivery, launch a 90-day pilot, and decide when to scale. Updated with official METI data.',
    lead: 'For most overseas consumer brands, the practical way into Japan’s ecommerce market is a focused pilot: one or two hero products, one primary sales channel and a Japanese-language page. Agree before launch on what results would justify adding inventory and more channels.',
    summary: ['Match your first channel to how Japanese shoppers are likely to discover your product.', 'Decide who imports, who sells, who ships and who handles returns before opening a store.', 'Calculate your margin per order, including fees, fulfillment, returns and customer acquisition.', 'Run a 90-day pilot and expand only when conversion and order economics hold up.'],
    summaryVariant: 'cards',
    cta: {
      title: 'Planning your first online sales in Japan?',
      body: 'Send us your product, current markets and preferred launch timing. We will help you work out which channel to pilot and what to prepare before the first order.',
    },
    published: '2026-12-14',
    updated: '2026-12-29',
    cover: {
      type: 'typographic',
    },
    thumbnail: {
      src: '/images/guide/en/thumbs/japan-ecommerce-market-entry.jpg',
      alt: 'Hands resting on a plain brown cardboard delivery box on a beige surface',
      credit: 'Photo: Ron Lach / Pexels (cropped)',
      sourceLabel: 'Pexels',
      sourceUrl: 'https://www.pexels.com/photo/9594416/',
    },
    sections: [
      {
        h2: '1. How big is the Japan ecommerce market for your product category?',
        body: ['Japan’s consumer ecommerce market reached **¥27.6 trillion in 2025**, up 5.5% from the previous year, according to the [Ministry of Economy, Trade and Industry](https://www.meti.go.jp/press/2026/10/20261021001.html). Of this, merchandise ecommerce was ¥15.8233 trillion.', '**Category differences.** Electronics brands will compete with detailed specifications and reviews online. If your category still sells mainly in stores, plan links from online campaigns to pop-ups or retail shelves.', 'Shipping orders directly from abroad can be a useful first test with limited inventory. METI estimated that Japanese consumers spent ¥455.3 billion in 2025 on cross-border purchases from businesses in the United States and China combined.', 'Before choosing a channel, search for your product category in Japanese on a search engine and on Amazon Japan. Record competing prices and recurring questions in reviews. Our [Japanese consumer behavior guide](/en/faise-japan/guide/japanese-consumer-behavior-overseas-brands) covers the checks shoppers make before buying an unfamiliar overseas brand.'],
        facts: {
          caption: 'Japan consumer ecommerce in 2025 (METI)',
          items: [
            {
              value: '9.80%',
              label: 'Share of merchandise sales made online',
              source: 'METI, October 2026',
              href: 'https://www.meti.go.jp/press/2026/10/20261021001.html',
            },
            {
              value: '43.08%',
              label: 'Online share for household appliances, AV equipment, PCs and peripherals',
              source: 'METI, October 2026',
              href: 'https://www.meti.go.jp/press/2026/10/20261021001.html',
            },
            {
              value: '31.73%',
              label: 'Online share for household goods, furniture and interior products',
              source: 'METI, October 2026',
              href: 'https://www.meti.go.jp/press/2026/10/20261021001.html',
            },
          ],
        },
      },
      {
        h2: '2. Which Japanese ecommerce channel should you start with?',
        body: ['**Choose the first channel based on how customers will discover your product.** A product people already search for needs a different starting point from a product that requires explanation. The table below is our planning guidance; for fees and eligibility details, see the separate [Japan e-commerce and crowdfunding channels comparison](/en/faise-japan/guide/japan-ecommerce-channels-comparison).', '**Selling without a Japanese subsidiary.** Starting without a Japanese subsidiary is possible in some cases, but eligibility depends on the platform and on where your company is registered. Rakuten, for example, runs a [portal inviting overseas merchants](https://www.rakuten.co.jp/ec/sellonjapan/) to sell on Rakuten Ichiba. Confirm your own eligibility with each platform before committing to a launch date.', 'Read the detailed guides for [selling on Amazon Japan](/en/faise-japan/guide/sell-on-amazon-japan), [selling on Rakuten Ichiba](/en/faise-japan/guide/sell-on-rakuten-japan) and [launching on Makuake](/en/faise-japan/guide/makuake-japan-launch). If you are torn between marketplaces, our [Amazon Japan vs Rakuten comparison](/en/faise-japan/guide/amazon-japan-vs-rakuten-for-overseas-brands) helps narrow the choice.'],
        table: {
          caption: 'Choosing a first channel by launch situation',
          head: ['Your situation', 'First channel to consider', 'What the pilot should teach you'],
          rows: [
            ['Shoppers already search for this product type', 'Amazon Japan', 'Whether your listing and price win against alternatives'],
            ['You want a branded shop and promotions inside a Japanese mall', 'Rakuten Ichiba', 'Whether your team can manage the shop and repeat purchases'],
            ['New beauty brand supported by social content', 'Qoo10 Japan', 'Whether social content leads to marketplace sales'],
            ['New product that needs a story', 'Makuake crowdfunding', 'Whether Japanese backers will pay, and why'],
            ['Existing audience or direct-to-consumer brand', 'Your own Japanese online store', 'Whether acquisition and repeat sales are profitable'],
          ],
        },
      },
      {
        h2: '3. Who should sell, import and deliver your products?',
        body: ['**Settle the operating model before you choose a logistics provider.** The sales channel tells you where customers buy. The operating model tells you who owns the customer relationship, who is responsible for imports and who keeps the margin.', '**Import and product checks.** According to [Japan Customs](https://www.customs.go.jp/english/summary/import.htm), imported goods must be declared and receive an import permit. A person living abroad who needs to carry out customs procedures must first designate a [Customs Procedure Agent](https://www.customs.go.jp/english/c-answer_e/sonota/9601_e.htm) in Japan.', 'Check product rules before producing packaging or shipping stock. Electrical products may need the PSE safety mark, and wireless devices need giteki (技適), the Japanese technical conformity mark; see our [PSE and giteki guide](/en/faise-japan/guide/pse-giteki-japan). Cosmetics and skincare have separate requirements, covered in [launching a beauty brand in Japan](/en/faise-japan/guide/launch-beauty-brand-japan).', 'If you prefer a local seller, read [how to find a distributor or importer in Japan](/en/faise-japan/guide/find-distributor-in-japan) and compare [license, marketing-only and distributor models](/en/faise-japan/guide/exclusive-license-vs-marketing-only-japan). When making that comparison, decide how much control you need over pricing and customer relationships.'],
        table: {
          caption: 'Three operating models for selling online in Japan',
          head: ['Model', 'How it works', 'Main trade-off'],
          rows: [
            ['Ship cross-border to each customer', 'Customers order from your overseas or marketplace store and receive parcels from abroad', 'Less inventory committed in Japan; longer delivery and more complicated returns'],
            ['Sell directly from stock in Japan', 'Your company imports and holds stock, fulfilling orders itself or through a fulfillment service', 'More control over pricing and data; you take on importing, inventory and local support'],
            ['Sell through a Japanese distributor', 'A Japanese importer or distributor buys or represents your products', 'Local infrastructure from the start; less direct control over channels, pricing and customer data'],
          ],
        },
        image: {
          src: '/images/guide/en/japan-ecommerce-market-entry/fulfillment-warehouse.jpg',
          alt: 'Aisle of shelves stocked with books inside an online retail fulfillment warehouse',
          caption: 'Decide where inventory will sit, and how returns will be handled, before sending stock to Japan. Photo taken in a fulfillment warehouse in Spain.',
          width: 1600,
          height: 989,
          creditText: 'Photo: Álvaro Ibáñez / Wikimedia Commons (CC BY 2.0, resized)',
          creditUrl: 'https://commons.wikimedia.org/wiki/File:Amazon_Espa%C3%B1a_por_dentro_(16).jpg',
          licenseUrl: 'https://creativecommons.org/licenses/by/2.0',
        },
        callout: {
          kind: 'caution',
          title: 'Confirm regulations for your product',
          text: 'This guide is general information, not legal advice. Rules change and depend on the exact product, so confirm the requirements for your product with a specialist or the relevant Japanese authority before you launch.',
        },
      },
      {
        h2: '4. How do you set a Japanese price that leaves a profit?',
        body: ['**Work backwards from the price a Japanese customer will pay, and subtract every cost of getting one order to that customer.** Converting your home-market price into yen usually misses costs. Use your own quotes for freight, duties, storage and returns rather than a generic estimate.', 'Platform costs differ in structure. [Amazon Japan](https://sell.amazon.co.jp/en/pricing) lists an Individual plan at ¥100 per unit sold and a Professional plan at ¥4,900 per month, plus referral fees that it says are mostly between 5% and 15.4%, depending on the category. Fulfillment is charged separately.', '[Makuake](https://www.makuake.co.jp/4307/) charges a fee of 20% excluding tax on the amount raised, with no initial fee; payment processing is included. For a crowdfunding pilot, also budget for manufacturing, shipping rewards and the marketing that brings people to the project page.', 'Separate one-time setup costs, such as compliance checks, Japanese pages, photography and the first inventory shipment, from recurring costs like platform fees, support and advertising. Set a spending limit for the pilot in advance; our [Japan market entry cost guide](/en/faise-japan/guide/japan-market-entry-cost) covers the broader budget.'],
        flow: {
          caption: 'Building a per-order margin estimate',
          items: [
            {
              title: 'Japanese selling price',
              text: 'What the customer pays, separating consumption tax',
            },
            {
              title: 'Landed product cost',
              text: 'Product, freight, duties and import handling',
            },
            {
              title: 'Selling and delivery costs',
              text: 'Platform fees, fulfillment, shipping and returns',
            },
            {
              title: 'Customer acquisition',
              text: 'Advertising, creators and promotions per order',
            },
            {
              title: 'Contribution per order',
              text: 'What remains to cover setup and fixed costs',
            },
          ],
        },
      },
      {
        h2: '5. What must your Japanese product page show before launch?',
        body: ['**Write the Japanese product page around the questions a first-time buyer will ask.** Explain who the product is for, how to use it, its size in metric units, what is in the box, and when it will arrive. A direct translation of your home-market page often leaves these questions unanswered.', 'Japan’s [Act on Specified Commercial Transactions](https://www.no-trouble.caa.go.jp/what/mailorder/) (特定商取引法, often shortened to tokushoho) sets out information that mail-order advertisements must include, as explained by the Consumer Affairs Agency. The [Ministry of Finance](https://www.mof.go.jp/tax_policy/summary/consumption/sougakuhyoji_gaiyou.htm) also requires taxable businesses showing prices to consumers to display the total price including consumption tax.', '**Returns.** Under the same law, a mail-order customer can withdraw or cancel within eight days from receiving the goods and return them at the customer’s shipping cost, unless the seller has displayed its own return terms in advance. Publish your terms before launch, and prepare a return address and process that your support team can actually use.', 'Run a test order on a mobile phone from the first click through checkout and delivery tracking. For more detail, see [how to localize your brand for Japan](/en/faise-japan/guide/localize-brand-japan) and [customer support in Japan](/en/faise-japan/guide/customer-support-japan-overseas-brands).'],
        checklist: {
          title: 'Pre-launch checklist for a Japanese online store or listing',
          items: ['Japanese title, description, specifications and images checked by a native reviewer', 'Product claims checked against Japanese rules for the category', 'Tax-inclusive price, shipping charges and other buyer costs', 'Payment timing and methods, and expected delivery timing', 'Seller name, address and telephone number', 'Return and cancellation terms', 'Japanese customer support and warranty contact', 'Tracking for product views, add-to-cart and completed orders'],
        },
        image: {
          src: '/images/guide/en/japan-ecommerce-market-entry/online-checkout.jpg',
          alt: 'A person’s hands holding a payment card while using a laptop to shop online',
          caption: 'Check the full buying journey, from the product page to payment confirmation, before sending paid traffic.',
          width: 1600,
          height: 1067,
          creditText: 'Photo: Bogdan Hoyaux / European Commission / Wikimedia Commons (CC BY 4.0, resized)',
          creditUrl: 'https://commons.wikimedia.org/wiki/File:P059743-366398.jpg',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0',
        },
      },
      {
        h2: '6. How do you run a 90-day Japan ecommerce pilot?',
        body: ['**Treat the first 90 days as a structured test with a decision at the end.** The schedule below is a suggested plan. Regulated products may need a longer preparation period before this timeline starts.', '**Finding the first buyers.** Plan demand generation at the same time as the store, because a new listing has no Japanese sales history or reviews. Marketplace and search ads can reach people already looking for the product, while creator content and social ads introduce the brand to others. See [online advertising in Japan](/en/faise-japan/guide/online-advertising-japan-overseas-brands).', 'For [Cyspera, a Swiss skincare brand](/en/faise-japan/case-studies/skincare-launch), Faise Japan handled positioning and localization, the Japanese online store, advertising and creators, while Cyspera handled shipping. Cyspera sold more than 10,000 units in Japan within six months of launch.', 'Other products start elsewhere: for [AI translation earbuds](/en/faise-japan/case-studies/translation-earbuds), we combined a Makuake pre-sale that raised ¥32.4 million with Japanese Instagram content and a localized store. For a [Korean beauty brand selling on Qoo10](/en/faise-japan/case-studies/k-beauty-viral-reels), we appointed a creator as ambassador and planned a following social media series.'],
        steps: [
          {
            title: 'Days 1–30: Prepare',
            text: 'Choose one or two hero products, confirm import and compliance arrangements, publish the Japanese pages and place a test order.',
          },
          {
            title: 'Days 31–60: Launch and learn',
            text: 'Open the primary channel with creator content, social media and a limited paid test, sending campaigns to the same main product page.',
          },
          {
            title: 'Days 61–90: Improve and decide',
            text: 'Improve pages where visitors leave, review margin, returns and repeat purchases, and decide whether to expand, adjust or stop.',
          },
        ],
        callout: {
          kind: 'point',
          title: 'Label sponsored content',
          text: 'Since October 1, 2023, stealth marketing has been regulated under Japan’s Act against Unjustifiable Premiums and Misleading Representations, according to the [Consumer Affairs Agency](https://www.caa.go.jp/policies/policy/representation/fair_labeling/stealth_marketing/). Make paid or sponsored creator posts clearly identifiable as advertising, and rely on genuine customer feedback for reviews. See [influencer disclosure rules in Japan](/en/faise-japan/guide/influencer-disclosure-rules-japan).',
        },
      },
      {
        h2: '7. When should you add another channel or scale up?',
        body: ['**Add a channel when the first one shows repeatable sales at an acceptable margin and your team can support more volume.** Diagnose the weak point before increasing the budget. Low sales can come from too few visitors, an unconvincing page or delivery problems, and each needs a different fix.', '**Improving an existing store.** If you already sell in Japan, fixing conversion may come before opening another storefront. For [Luxora, a Japanese skincare and cosmetics online store](/en/faise-japan/case-studies/luxora), we worked on the purchase flow, messaging, advertising and retention. Its conversion rate rose from 0.65% to 3.03%.', 'When you expand, give each new channel a specific job, keep prices consistent and assign one owner to inventory. A public hardware example that began with crowdfunding is [how EcoFlow won in Japan](/en/faise-japan/guide/ecoflow-japan-success-case).'],
        table: {
          caption: 'Pilot diagnostics: what to check and what to do',
          head: ['What you observe', 'Likely area to investigate', 'Next action'],
          rows: [
            ['Few visitors reach the product page', 'Discovery and traffic', 'Test new search terms, creator content or ad messages'],
            ['Visitors arrive but few add to cart', 'Offer, price, product explanation or trust', 'Rewrite the page, add usage images and clarify the value'],
            ['Shoppers add to cart but do not pay', 'Shipping charges, delivery time or checkout', 'Review checkout, payment options and how costs are displayed'],
            ['Orders arrive but profit is low', 'Fees, fulfillment, discounts or acquisition cost', 'Adjust price, bundles or channel mix'],
          ],
        },
      },
      {
        h2: '8. Should you run Japan ecommerce yourself or hire a local partner?',
        body: ['**Run the pilot in-house if you have Japanese-speaking staff who can manage listings, campaigns and customer questions every day.** A local partner is an alternative when headquarters cannot follow those tasks closely. Compare selection criteria in [how to choose a marketing agency in Japan](/en/faise-japan/guide/choose-marketing-agency-japan).', 'Whichever route you choose, agree in writing who owns the seller accounts, inventory, creative assets and customer data. Ask which pilot tasks each candidate covers and which remain with logistics or regulatory specialists.'],
      },
      {
        h2: '9. How can Faise Japan support your Japan ecommerce launch?',
        body: ['Faise Japan is the Tokyo-based marketing and business growth partner of Faise Inc. for overseas consumer brands. One team covers market research, brand positioning, localization, creators, social media, ad creative, paid media and ecommerce conversion. You keep your products, inventory and pricing, and we work with you in English.', 'Depending on your stage, start with [Japan market entry strategy](/en/faise-japan/services/japan-market-entry-strategy), [Amazon Japan and Rakuten marketing](/en/faise-japan/services/amazon-japan-rakuten), [Japanese localization](/en/faise-japan/services/japanese-localization) or [PR and crowdfunding](/en/faise-japan/services/japan-pr-crowdfunding). Overseas agencies that need a local execution team can also work with our [white-label partner team](/en/agency-partners).'],
        callout: {
          kind: 'tip',
          title: 'Planning a Japan ecommerce pilot?',
          text: 'Tell us which products you want to launch, where you sell them today and whether you already have stock or a partner in Japan. Faise Japan will discuss a first channel and a pilot plan with you. [Book a free consultation on your Japan ecommerce launch](https://www.faise-inc.com/en/faise-japan#book).',
        },
      },
      {
        h2: 'Sources & photo credits',
        body: ['Sources checked December 29, 2026. Platform fees and rules change, so confirm current details before launch.', 'Ministry of Economy, Trade and Industry: [Results of the FY2025 E-Commerce Market Survey](https://www.meti.go.jp/press/2026/10/20261021001.html) (October 21, 2026; updated November 11, 2026) and [full report PDF](https://www.meti.go.jp/files/000006536.pdf)', 'Japan Customs: [Import Procedures](https://www.customs.go.jp/english/summary/import.htm) and [FAQ 9601, Customs Procedure Agent](https://www.customs.go.jp/english/c-answer_e/sonota/9601_e.htm)', 'Consumer Affairs Agency: [Mail-order sales under the Act on Specified Commercial Transactions](https://www.no-trouble.caa.go.jp/what/mailorder/) and [stealth marketing regulation](https://www.caa.go.jp/policies/policy/representation/fair_labeling/stealth_marketing/)', 'Ministry of Finance: [Overview of total price display](https://www.mof.go.jp/tax_policy/summary/consumption/sougakuhyoji_gaiyou.htm)', 'Amazon Japan: [Selling plans, referral fees and fulfillment costs](https://sell.amazon.co.jp/en/pricing)', 'Rakuten Ichiba: [Portal for overseas merchants](https://www.rakuten.co.jp/ec/sellonjapan/)', 'Makuake, Inc.: [Notice of fee revision for project creators](https://www.makuake.co.jp/4307/)', 'Photos (no AI-generated images): Thumbnail by [Ron Lach / Pexels](https://www.pexels.com/photo/9594416/), [Pexels License](https://www.pexels.com/license/), cropped; warehouse by [Álvaro Ibáñez / Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Amazon_Espa%C3%B1a_por_dentro_%2816%29.jpg), [CC BY 2.0](https://creativecommons.org/licenses/by/2.0), resized; online checkout by [Bogdan Hoyaux / European Commission / Wikimedia Commons](https://commons.wikimedia.org/wiki/File:P059743-366398.jpg), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0), resized. The use of these photos does not imply endorsement by the photographers or by the European Commission.'],
      },
    ],
    closing: {
      title: 'Key takeaways',
      items: ['Start with a small product range on one primary channel.', 'Settle importing, delivery, returns and account ownership before launch.', 'Measure contribution per order, then use the pilot to decide your next step.'],
      variant: 'cards',
    },
    faq: [
      {
        q: 'What is the best way to enter the Japan ecommerce market?',
        a: 'For most overseas consumer brands, a focused pilot is the practical approach: start with one or two products on one primary channel, prepare a Japanese product page and bring in visitors through content and ads. Expand after reviewing conversion, margin, returns and customer feedback.',
      },
      {
        q: 'Can a foreign company sell products online in Japan without a Japanese subsidiary?',
        a: 'Some channels accept overseas sellers; Rakuten Ichiba, for example, invites overseas merchants to sell there. Each platform sets its own conditions. If you are based abroad and need to carry out customs procedures in Japan, check the requirement to designate a Customs Procedure Agent.',
      },
      {
        q: 'Should an overseas brand start with Amazon Japan or Rakuten?',
        a: 'Amazon Japan is usually a suitable starting point for products people find by searching and compare by specifications. Rakuten Ichiba suits brands that want to build their own shop inside a Japanese mall and can manage Japanese store content and promotions.',
      },
      {
        q: 'How much does it cost to start selling online in Japan?',
        a: 'Costs depend on the channel, product and fulfillment setup. Budget for setup, inventory and importing, platform fees, delivery and returns, and marketing. For example, Amazon Japan lists a Professional selling plan at ¥4,900 per month plus referral fees, with fulfillment charged separately.',
      },
      {
        q: 'Does Faise Japan buy inventory or act as a distributor?',
        a: 'No. Faise Japan provides marketing and ecommerce growth support for overseas brands. Brands keep their products, inventory and pricing. Importing, logistics and certification arrangements should be agreed separately with the appropriate providers.',
      },
    ],
  },
  {
    slug: 'marketing-agency-vs-country-manager-japan',
    goal: 'partner',
    title: 'Marketing Agency in Japan vs Country Manager: Which to Choose?',
    h1: 'Marketing agency in Japan vs hiring a country manager',
    description:
      'Should an overseas brand hire a marketing agency in Japan or a Japan country manager? What each one does, how they differ on cost structure, speed and risk, and when a staged approach (agency first, hire later) makes sense.',
    lead: 'An agency is usually the faster, lower-commitment way to learn what works in Japan. A country manager makes sense once there is enough business to manage. We are an agency, so we also say where hiring is better.',
    summary: [
      'An agency gives you **a team from day one**. A country manager gives you **one person who knows your brand deeply**.',
      'No sales in Japan yet? Usually start with an agency, and hire once demand is proven.',
      'Already selling at scale? A country manager who directs agencies is often the right next step.',
    ],
    published: '2026-12-15',
    updated: '2026-12-28',
    cover: { type: 'typographic' },
    thumbnail: { src: '/images/guide/en/thumbs/marketing-agency-vs-country-manager-japan.jpg', alt: 'Two business people comparing two plans by a window over Tokyo' },
    sections: [
      {
        h2: '1. The short answer: agency first, country manager when demand is proven',
        gist: 'A country manager is one person who owns your business in Japan. An agency is a team that does a defined part of the marketing. One decides, the other delivers.',
        photos: [{ key: 'businessCards' }],
        body: [
          'A Japan country manager is one person, usually based in Tokyo, who owns your brand’s business in Japan: partners, sales channels, budget and results. A marketing agency in Japan is a team that plans and runs marketing for you, such as influencer campaigns, Japanese content, PR and ads. The two are not direct substitutes. A country manager decides what to do and who does it. An agency does a defined part of the work.',
          'If you have no sales in Japan yet and are not sure which channel or message will work, an agency lets you test with a small, time-boxed scope before you make a permanent hire. If you already sell in Japan and the work is now coordinating several partners, a country manager is often worth the commitment. Many brands do both in sequence.',
        ],
      },
      {
        h2: '2. What each option actually gives you',
        photos: [{ key: 'charts' }],
        table: {
          caption: 'Agency vs country manager at a glance',
          head: ['', 'Marketing agency in Japan', 'Country manager'],
          rows: [
            ['What you get', 'A team: strategy, Japanese content, creators, PR, ads, marketplace operations (varies by firm)', 'One person who owns Japan results and directs partners'],
            ['Speed to start', 'Weeks, if the firm already has creators and templates', 'Months: search, hiring, onboarding, and a legal and payroll set-up'],
            ['Cost structure', 'One-time, monthly, per creative or performance-based fees, plus ad spend', 'A long-term fixed commitment, plus the budget for the work they commission'],
            ['Commitment', 'Can be a short pilot with a written scope', 'Long-term; hard to reverse'],
            ['Breadth of skills', 'Several specialists, but only in the firm’s service areas', 'One person’s experience, which may not cover creators, PR and ads equally'],
            ['Control and brand depth', 'Depends on how closely you work with the firm', 'High: dedicated to your brand, in your team’s time zone and chat'],
          ],
        },
        body: [
          'Neither is better in the abstract. The question is which risk you would rather carry first: paying for a team before you know what works, or hiring a person before you know what to ask them to build.',
        ],
      },
      {
        h2: '3. When a marketing agency in Japan is the better first step',
        body: ['An agency usually fits when:'],
        list: [
          'You have no Japan sales yet, or only a few, and need to find out which channel and message work.',
          'Your product needs Japanese creator content, localization and a launch plan more than it needs daily management.',
          'You cannot yet justify a permanent hire, or you do not want to set up an entity in Japan.',
          'You want to test quickly with a defined scope, such as a single product launch, and decide afterwards.',
        ],
      },
      {
        h2: '4. When a country manager is the better step',
        body: ['A country manager usually fits when:'],
        list: [
          'You already sell in Japan and the work is now coordinating distributors, marketplaces, agencies and customer support.',
          'Japan is a long-term market for your company, with budget to match.',
          'You need someone who can negotiate with Japanese retailers and partners in person on your behalf.',
          'You are comfortable setting goals for, and managing, a senior hire from abroad.',
        ],
        callout: {
          kind: 'caution',
          title: 'Watch for the single point of failure',
          text: 'A country manager is one person. If they leave, the knowledge and relationships leave too, so keep brand assets, accounts, partner contracts and creator relationships in your company’s name and well documented. The same applies to an agency: make sure you own the accounts and content it creates.',
        },
      },
      {
        h2: '5. How the two work together',
        gist: 'Many brands do best with both. The manager owns the plan and the budget, and the agency runs the marketing. Changing agencies later is easier too.',
        photos: [{ key: 'teamLaugh' }],
        body: [
          'The strongest set-up for many brands is both: a country manager who owns the plan and the budget, and an agency that executes the marketing. The manager brings brand depth and decision-making. The agency brings creators, a production team and daily operations. This split also makes it easier to change agencies later, because the manager holds the strategy.',
          'If you are not ready to hire, a good agency can act as your interim Japan lead: one named contact, a written plan and a regular review. Then, when volume justifies it, you hire a manager who inherits a documented plan rather than a blank page.',
        ],
      },
      {
        h2: '6. Questions to answer before you decide',
        body: [],
        ordered: true,
        list: [
          'Do we have Japan sales yet, and what do we need to learn first?',
          'Who will make decisions about Japan in our company, and how quickly can they reply?',
          'What is the first 90-day goal, and can a short pilot test it?',
          'Which work needs to be done in Japanese every day, such as customer messages, pages and creator coordination, and who will do it?',
          'Which accounts, content and contracts must sit in our company’s name from the start?',
        ],
      },
      {
        h2: '7. How Faise Japan fits',
        gist: 'We are a small Tokyo team that does this work every week, in Japanese for the market and in English for you. You keep the product, the stock and the sales channels.',
        body: [
          'Faise Japan is a Tokyo-based marketing team for overseas brands. One bilingual team handles Japanese creators, localization, PR and crowdfunding, paid media, and Amazon, Rakuten and online store marketing. We run your marketing in Japan, and you keep the product, inventory and sales channels. If you need help with logistics, import or certification, we can discuss external partners. In our network are more than 5,000 Japanese influencers with 90M+ combined followers, and we have supported 40+ product launches in Japan.',
          'For [Cyspera, a Swiss skincare brand](/en/faise-japan/case-studies/skincare-launch), we led the Japan launch, covering localization, the Japanese online store, ads and influencers, and sold more than 10,000 units within six months of launch. If you are weighing an agency against a hire, [ask us](/en/faise-japan#book) what we would do in your first 90 days. For the planning work, see [Japan market entry strategy](/en/faise-japan/services/japan-market-entry-strategy). For how to compare agencies, see [Marketing agencies in Japan: how to choose](/en/faise-japan/guide/choose-marketing-agency-japan) and [what to look for in an English-speaking agency](/en/faise-japan/guide/english-speaking-marketing-agency-japan).',
        ],
        caseStudy: true,
      },
    ],
    faq: [
      { q: 'Should I hire a marketing agency in Japan or a country manager?', a: 'If you have little or no Japan business yet, start with a marketing agency on a small, defined scope, because it is faster and easier to reverse. Hire a country manager once there is enough Japan business to manage, and let them direct the agency or agencies.' },
      { q: 'What is the difference between a marketing agency and a country manager in Japan?', a: 'A country manager is one person who owns your Japan business, including partners, channels, budget and results. A marketing agency is a team that carries out defined marketing work such as influencer campaigns, Japanese content, PR and ads. One decides and coordinates, the other executes.' },
      { q: 'Do I need a legal entity in Japan to hire a country manager?', a: 'Employing someone in Japan generally requires a Japanese entity or an employer of record service. Confirm the exact set-up with a legal or HR specialist. An agency can start without any entity on your side.' },
      { q: 'Can a marketing agency act as my Japan lead?', a: 'Yes, for a time. A good agency can act as your day-to-day Japan contact with a written plan and regular reviews. Make sure you own the accounts and content, so a later in-house hire inherits a documented plan.' },
      { q: 'How does Faise Japan work with overseas brands?', a: 'You keep the product, inventory and sales channels, and our Tokyo team runs the marketing. You can start with a one-time project or an ongoing monthly partnership. We work in English.' },
    ],
  },
  {
    slug: 'customer-support-japan-overseas-brands',
    goal: 'customers',
    title: 'Customer Support in Japan for Overseas Brands: What to Set Up Before Launch',
    h1: 'Customer support in Japan for overseas brands',
    description:
      'How should an overseas brand handle customer support in Japan? Why Japanese-language support matters, which channels to cover, what to prepare for returns and questions, and how to turn support messages into better listings and products.',
    lead: 'Support shapes your reviews and repeat sales in Japan from the first order. You need three things: a contact point that answers in Japanese, a written returns policy, and a habit of fixing pages when people ask.',
    note: 'This is general guidance, not legal advice.',
    summary: [
      'Plan for Japanese-language support before launch: a named contact, a Japanese email or form, and clear answers for the questions shoppers ask most.',
      'Decide in writing how returns, exchanges, defects and warranty work, and say so on the product page in Japanese.',
      'Marketplace channels such as Amazon Japan and Rakuten have their own message systems and expectations, so check each one’s rules before you list.',
      'Read support messages and reviews every week. The same question asked three times is a product page that needs fixing.',
    ],
    published: '2026-12-16',
    updated: '2026-12-28',
    cover: { type: 'typographic' },
    thumbnail: { src: '/images/guide/en/thumbs/customer-support-japan-overseas-brands.jpg', alt: 'A customer support specialist with a headset at a desk in Tokyo' },
    sections: [
      {
        h2: '1. The short answer: answer in Japanese, set the policy first, and learn from every message',
        gist: 'Answer in Japanese, in the channel where people bought. Decide who does it before the first sale, not after the first complaint.',
        photos: [{ key: 'support' }],
        body: [
          'Customer support in Japan means answering shoppers in Japanese, in the channel where they bought, with a clear policy for returns, exchanges and defects. For an overseas brand without a Japanese team, the practical options are a bilingual partner, an agency that handles messages for you, or a distributor that takes the whole function. Whatever you choose, decide it before the first sale, not after the first complaint.',
          'Support also connects directly to marketing. When people ask the same question again and again, it usually means the product page is missing something. When people write about the same defect, it shows up later in reviews. So treat support as an input to your listings and your product, not only as a cost.',
        ],
      },
      {
        h2: '2. What to prepare before launch',
        body: ['A short checklist covers most of what a new brand needs:'],
        ordered: true,
        list: [
          'A named owner for Japanese support, with a clear back-up for days off.',
          'A Japanese contact route that suits your channel: marketplace messages, an email address or a form on your own store.',
          'A written policy for returns, exchanges, defective items and warranty, in Japanese, shown on the product page.',
          'Answers for the questions you expect first: how to use the product, what is in the box, compatibility, ingredients or materials, and delivery timing.',
          'A reply-time target that your team can actually meet, and a way to track open questions.',
          'A route from support to the people who can change the product page, packaging or product.',
        ],
      },
      {
        h2: '3. Which channels to cover',
        table: {
          caption: 'Where overseas brands usually meet Japanese customers',
          head: ['Channel', 'How questions arrive', 'What to check first'],
          rows: [
            ['Amazon Japan', 'Through Amazon’s messaging and review system', 'Amazon’s current seller rules, and who answers messages in Japanese'],
            ['Rakuten Ichiba', 'Through the shop’s own contact route and the marketplace’s tools', 'Rakuten’s current merchant requirements for contact and response'],
            ['Your own online store', 'Email, a form or chat that you set up', 'Japanese contact page, return policy and delivery information'],
            ['Social media', 'Comments and direct messages', 'Who watches them, and what you reply publicly vs privately'],
            ['Retailers and distributors', 'Through the partner', 'Who handles customer questions, and how issues reach you'],
          ],
        },
        body: [
          'Marketplace rules change, so confirm the current requirements on each platform’s official seller pages before you rely on this table.',
        ],
      },
      {
        h2: '4. Returns, defects and warranty: say it plainly',
        gist: 'Say what can be returned, by when, who pays the shipping and how you handle a defect. Use the same words on every channel.',
        photos: [{ key: 'openBox' }],
        body: [
          'Shoppers in Japan compare options carefully and read product pages closely before buying. A page that explains returns, defects and warranty in clear Japanese reduces hesitation and reduces repeat questions. State what can be returned, within what time, who pays for shipping, and how a defect is handled. Keep the wording the same on every channel. For the wider picture of how shoppers decide, see [Japanese consumer behavior for overseas brands](/en/faise-japan/guide/japanese-consumer-behavior-overseas-brands).',
          'For gadgets, add the practical details people look for: what is in the box, compatible devices and the support contact. If your product needs certification before sale, see our guide to [PSE and Giteki certification basics](/en/faise-japan/guide/pse-giteki-japan).',
        ],
        callout: {
          kind: 'caution',
          title: 'Check the legal and platform details',
          text: REG_NOTE,
        },
      },
      {
        h2: '5. Turn support messages into better listings',
        gist: 'Keep a weekly log: the question, how often it came up and what you changed. If the same question appears three times, answer it on the product page.',
        photos: [{ key: 'notesLaptop' }],
        body: [
          'Every message tells you something. Keep a simple weekly log with three columns: the question, how many times it was asked, and what you changed. If the same question appears three times, add the answer to the product page, the images or the FAQ. If the same defect appears, raise it with your product team with examples.',
          'Do the same with reviews, which are a public version of the same feedback. Our [guide to localizing your brand for Japan](/en/faise-japan/guide/localize-brand-japan) covers the product-page side. For the launch-announcement side, see [PR in Japan for overseas brands](/en/faise-japan/guide/pr-in-japan-for-overseas-brands). For how a large gadget brand used reviews and in-house support to improve products, see [How Anker won in Japan](/en/faise-japan/guide/anker-japan-success-case).',
        ],
      },
      {
        h2: '6. In-house, partner or distributor: who should answer?',
        gist: 'A small team can answer through a bilingual partner. High volume may need its own staff. With a distributor, write down who answers and who keeps the customer records.',
        photos: [{ key: 'warehouse' }],
        body: [
          'There is no single right answer. A small team with a clear product can often answer in Japanese through a bilingual partner. A brand with high volume may need dedicated staff. In an exclusive distribution model, the distributor usually carries the function, so write down in the contract who answers customers, who handles returns and what happens to customer records and reviews if the agreement ends. Our [guide to exclusive license, marketing-only and distributor models](/en/faise-japan/guide/exclusive-license-vs-marketing-only-japan) lists the contract questions to ask.',
        ],
      },
      {
        h2: '7. How Faise Japan fits',
        gist: 'We run your marketing in Japan from Tokyo: localization, creators, ads and marketplaces. You keep the product, the stock and the sales channels, and you talk to us in English.',
        body: [
          'Faise Japan is a Tokyo-based marketing team for overseas brands. One bilingual team handles Japanese creators, localization, PR and crowdfunding, paid media, and Amazon, Rakuten and online store marketing. We run your marketing in Japan, and you keep the product, inventory and sales channels. If you need help with logistics, import or certification, we can discuss external partners. In our network are more than 5,000 Japanese influencers with 90M+ combined followers, and we have supported 40+ product launches in Japan.',
          'Want a second opinion on your Japan setup? Send us your product with the form below, and we will reply within 2 business days. Product-page work is described on [Japanese localization](/en/faise-japan/services/japanese-localization). If the store is already live, see [grow sales in Japan](/en/faise-japan/grow-sales-in-japan). A published store result is [Luxora](/en/faise-japan/case-studies/luxora).',
        ],
        caseStudy: true,
      },
    ],
    faq: [
      { q: 'Do I need Japanese-language customer support to sell in Japan?', a: 'Yes, in practice. Shoppers expect answers in Japanese, and unanswered questions often turn into negative reviews. You can use a bilingual partner, an agency or a distributor, but someone must answer in Japanese in the channel where the customer bought.' },
      { q: 'Can an agency handle customer support in Japan for my brand?', a: 'Some can. At Faise Japan, customer support stays with your team, and we can discuss external partners if you need one. Confirm exactly who answers, how fast, and who owns customer records before you sign.' },
      { q: 'What should a Japanese return policy include?', a: 'State what can be returned, within what period, who pays for shipping, and how defective items and warranty claims are handled, in clear Japanese on the product page. Confirm the legal and marketplace requirements for your product with a specialist.' },
      { q: 'How do customer support and reviews affect sales in Japan?', a: 'Shoppers read product pages and reviews closely before buying. Fast, clear answers and fixes for repeated issues improve the page and the reviews that future buyers read.' },
      { q: 'How do I start with Faise Japan?', a: 'To start, send us a message through the contact form on the Faise Japan page. We reply within 2 business days.' },
    ],
  },
  {
    slug: 'find-influencers-in-japan-for-brands',
    goal: 'promote',
    title: 'How to Find Influencers in Japan for Your Brand: Where to Look and How to Vet Them',
    h1: 'How to find influencers in Japan for your brand',
    description:
      'How can an overseas brand find influencers in Japan? Where to look, how to check audience fit and trust, what to ask creators and agencies, and a short vetting checklist before you brief anyone.',
    lead: 'You can search the platforms yourself, use a marketplace or hire an agency. Finding names is easy. The real work is checking them. This guide shows where to look, how to vet creators and what to write in the brief.',
    summary: [
      'There are three routes: **search yourself, use a creator marketplace, or work with an agency that has a Japanese network.** The fewer Japanese-speaking people on your side, the more an agency helps.',
      'Vet on **audience fit, trust and content style**, not follower count. Look at comments and saves, and at whether past product posts feel natural.',
      'Match the platform to the product: Instagram for beauty and lifestyle, TikTok for products with a visible effect, YouTube for gadgets that need explaining, X for launches and fan communities.',
      'Put the ad label, usage rights and claims limits in the brief. **The advertiser, not the creator, is the regulated party** under Japan’s stealth marketing rule.',
    ],
    published: '2026-12-17',
    updated: '2026-12-28',
    cover: { type: 'typographic' },
    thumbnail: { src: '/images/guide/en/thumbs/find-influencers-in-japan-for-brands.jpg', alt: 'A marketer sorting portrait photos into a shortlist at a cafe table' },
    sections: [
      {
        h2: '1. The short answer: three ways to find Japanese influencers',
        gist: 'There are three ways. Searching yourself is cheap but slow without Japanese. Marketplaces give you a list. An agency adds judgment, briefing and checks.',
        photos: [{ key: 'phoneCoffee' }],
        body: [
          'You can find influencers in Japan by searching Instagram, TikTok, YouTube and X yourself, by using a creator marketplace or platform, or by hiring an agency that already works with Japanese creators. Searching yourself is cheap but slow, and hard without Japanese. Marketplaces give you a list but little vetting. An agency adds judgment, Japanese briefing and checks, at the cost of an extra layer.',
        ],
        table: {
          caption: 'Three routes to Japanese creators',
          head: ['Route', 'Good for', 'Watch out for'],
          rows: [
            ['Search the platforms yourself', 'A small test with a few creators, if someone on your team reads Japanese', 'Slow. Hard to judge audience quality and tone without Japanese'],
            ['Creator marketplace or platform', 'Browsing many creators and comparing profiles', 'You still brief, check content and handle disclosure yourself'],
            ['Agency with a Japanese network', 'Overseas brands with no Japanese team, or launches that need many creators', 'An added layer, so ask what is included and how creators are chosen'],
          ],
        },
      },
      {
        h2: '2. Decide who you are looking for first',
        gist: 'Write down three things before you open an app: who buys, where they discover products, and what the post should do.',
        photos: [{ key: 'notesLaptop' }],
        body: [
          'Write down three things before you open any platform: who buys the product in Japan, which platform they use to discover products, and what you want the post to do (early reviews, awareness or sales). The answers narrow a search of thousands of creators to a short list of types.',
          'Genres matter more than size at this stage. Our network covers beauty, gadgets, travel, fashion, cooking, food, lifestyle, parenting and sports, and a creator who is strong in one genre is not automatically a fit for another.',
        ],
      },
      {
        h2: '3. Match the platform to the product',
        body: ['The same creator can look very different across platforms. Choose by how your product is discovered:'],
        table: {
          caption: 'How platforms are typically used for products in Japan',
          head: ['Platform', 'Typical use', 'Good for'],
          rows: [
            ['Instagram', 'Visual discovery, saving posts, short videos', 'Beauty, skincare, lifestyle goods'],
            ['TikTok', 'Short videos that spread quickly', 'Products with a visible effect or a clear “wow” moment'],
            ['YouTube', 'Longer reviews and explanations', 'Gadgets and products that need detailed explanation'],
            ['X', 'Real-time conversation and word of mouth', 'Launches, gadgets, products with a fan community'],
          ],
        },
      },
      {
        h2: '4. How to vet a Japanese influencer',
        photos: [{ key: 'ringLight' }],
        body: [
          'Follower count is a weak signal. These checks tell you more, and you can do most of them by reading profiles for ten minutes:',
        ],
        ordered: true,
        list: [
          '**Audience fit:** do the age, interests and lifestyle of the audience match your customer?',
          '**Trust:** do comments and saves show followers act on recommendations, or are they mostly emoji and generic praise?',
          '**Content style:** does the creator explain products in detail, or only show them? In Japan, careful and honest reviews tend to work better than aggressive selling.',
          '**Track record:** do past product posts look natural rather than scripted, and are earlier ads labeled as ads?',
          '**Category conflicts:** has the creator promoted a direct competitor recently? Ask about exclusivity if it matters.',
          '**Brand safety:** read recent posts and comments for anything that clashes with your brand.',
        ],
        callout: {
          kind: 'tip',
          title: 'Ask for views and saves, not only followers',
          text: 'Ask the creator, or the agency, for average views and saves on recent product posts. Those numbers show what the audience actually does.',
        },
      },
      {
        h2: '5. What to put in the brief',
        gist: 'Keep it short, in Japanese, and leave room for the creator’s own words. Always include the ad label, the claims that are not allowed, and how you may reuse the content.',
        photos: [{ key: 'productShoot' }],
        body: [
          'A good brief is short, in Japanese, and leaves the creator room to speak in their own words. It should state the product points Japanese buyers care about, the required ad label and wording, which claims are not allowed (cosmetics and health products have their own limits), where and for how long the content may be reused as ads, and the delivery date. Our [influencer marketing guide](/en/faise-japan/guide/influencer-marketing-japan) explains usage rights, pricing models and the stealth marketing rule in detail, and our [influencer disclosure rules guide](/en/faise-japan/guide/influencer-disclosure-rules-japan) covers labels step by step.',
        ],
        checklist: {
          title: 'Before you brief anyone',
          items: [
            'Your goal: reviews, awareness or sales',
            'Platform and format that fit the product',
            'A short list of creators checked on audience fit, trust and style',
            'The ad label wording and who checks posts after they go live',
            'Usage rights: where and for how long content can be reused',
            'How samples reach Japan and who tracks results',
          ],
        },
        callout: {
          kind: 'caution',
          title: 'Disclosure is the advertiser’s responsibility',
          text: 'Since October 2023, ads that hide the fact that they are ads violate Japan’s Act against Unjustifiable Premiums and Misleading Representations, and the advertiser is the regulated party. Gifted products can also count. ' + REG_NOTE,
        },
      },
      {
        h2: '6. What a large creator campaign looked like for us',
        gist: 'For a portable power station brand, we cast 100+ creators who showed it in everyday Japanese life. Together they reached 50M+ views. This is a past result, not a guarantee.',
        photos: [{ key: 'casePower' }],
        body: [
          'For a portable power station brand, we cast 100+ creators who showed the product in everyday Japanese life, reaching 50M+ views. For [Cyspera, a Swiss skincare brand](/en/faise-japan/case-studies/skincare-launch), we sold more than 10,000 units within six months of launch. These are past results, not guarantees, and the right mix of creators depends on your product. After the posts, the best ones can be reused as ads and on product pages; see [Instagram marketing in Japan for overseas brands](/en/faise-japan/guide/japanese-instagram-marketing-overseas-brands) for how creators, ads and your own account fit together. For four real campaigns, see [influencer marketing examples in Japan](/en/faise-japan/guide/influencer-marketing-examples-japan).',
        ],
      },
      {
        h2: '7. How Faise Japan helps',
        gist: 'Our network has more than 5,000 Japanese influencers. We choose for audience fit, brief in Japanese, check the labels and report to you in English.',
        body: [
          'Faise Japan is a Tokyo-based marketing agency for overseas brands. Our network includes more than 5,000 Japanese influencers with 90M+ combined followers across Instagram, TikTok, YouTube and X, and we have supported 40+ product launches in Japan. We choose creators for audience fit, brief them in Japanese, check content and ad labels, and report to you in English. You can hire us for influencer marketing alone or as part of a full launch. See [influencer marketing in Japan](/en/faise-japan/influencer-marketing) and [how to choose a marketing agency in Japan](/en/faise-japan/guide/choose-marketing-agency-japan).',
          'Want to discuss your product and the Japanese market? Send us a message with the form below.',
        ],
        caseStudy: true,
      },
    ],
    faq: [
      { q: 'How do I find influencers in Japan for my brand?', a: 'Search Instagram, TikTok, YouTube and X yourself, use a creator marketplace, or work with an agency that has a Japanese creator network. Then vet creators on audience fit, trust and content style before you brief them.' },
      { q: 'How do I check whether a Japanese influencer is a good fit?', a: 'Check that the audience matches your customers, that comments and saves show followers act on recommendations, that past product posts look natural, and that earlier ads were labeled. Ask for average views and saves on recent product posts.' },
      { q: 'Do I need to speak Japanese to work with Japanese influencers?', a: 'Not if you work with a partner in Japan who briefs creators in Japanese, checks content and reports in English. If you search yourself, someone should read Japanese to judge comments and tone.' },
      { q: 'Which platform is best for influencer marketing in Japan?', a: 'It depends on the product. Instagram suits beauty and lifestyle, TikTok suits products with a visible effect, YouTube suits gadgets that need explanation, and X suits launches and fan communities.' },
      { q: 'Do Japanese influencers have to label sponsored posts?', a: 'Yes. Since October 2023, hidden advertising violates Japan’s misleading-representations law, and the advertiser is the regulated party. Put the label wording in the brief and check posts after they go live.' },
      { q: 'How do I start with Faise Japan?', a: 'To start, send us a message through the contact form on the Faise Japan page. We reply within 2 business days.' },
    ],
  },
  {
    slug: 'find-distributor-in-japan',
    goal: 'entry',
    title: 'How to Find a Distributor or Importer in Japan: What to Check Before You Sign',
    h1: 'How to find a distributor or importer in Japan',
    description:
      'How can an overseas brand find a distributor or importer in Japan? Where to look, how distributors and importers differ, what to check before you sign (exclusivity, minimums, term, marketing duties) and when to build demand yourself first.',
    lead: 'You can approach wholesalers directly, meet buyers at trade shows, ask for introductions, or test demand first and let distributors come to you. This guide shows where to look and what to check before you give anyone exclusive rights.',
    note: 'This guide does not give prices or legal advice.',
    summary: [
      'A **distributor** buys and resells your product. An **importer** clears customs and handles compliance. Ask who does what.',
      'Look at trade shows, trade bodies, direct contact and inbound interest after a test sale.',
      'Before you sign, settle exclusivity, term, minimum purchases and **who does the marketing**.',
    ],
    published: '2026-12-18',
    updated: '2026-12-28',
    cover: { type: 'typographic' },
    thumbnail: { src: '/images/guide/en/thumbs/find-distributor-in-japan.jpg', alt: 'Two business people talking in a warehouse aisle' },
    sections: [
      {
        h2: '1. The short answer: where overseas brands find Japanese distributors',
        photos: [{ key: 'businessCards' }],
        body: [
          'Overseas brands usually find a Japanese distributor or importer through one of four routes. None is a shortcut, and most brands use more than one.',
        ],
        table: {
          caption: 'Four ways to find a distributor or importer in Japan',
          head: ['Route', 'Good for', 'Watch out for'],
          rows: [
            ['Direct outreach to trading companies and wholesalers', 'Brands with a clear category and a short, Japanese-language pitch', 'Many replies never come. A cold email in English is easy to ignore'],
            ['Trade shows and buyer meetings', 'Meeting several buyers in one visit and seeing how they talk about your category', 'Interest at a booth is not a commitment. Follow up in writing'],
            ['Introductions through trade bodies and existing partners', 'Trust. A warm introduction is read; a cold one often is not', 'Slow, and the introducer may know only part of the market'],
            ['Test first, then let partners come to you', 'Brands with limited budgets, or unsure which channel fits', 'You must run the test yourself or with a marketing partner'],
          ],
        },
      },
      {
        h2: '2. Distributor, importer, agent: know which role you are hiring',
        gist: 'A distributor buys your stock and resells it. An importer handles customs and compliance. An agent sells without buying. Write the role into the contract, not just the label.',
        photos: [{ key: 'boxes' }],
        body: [
          'These words are used loosely, so write down the role in the contract rather than the label. A distributor buys stock from you and resells it, taking inventory and sales risk. An importer brings goods into Japan, handles customs and is responsible for the product meeting Japanese rules, such as labeling and, for electronics, certification (see [PSE and Giteki for gadgets](/en/faise-japan/guide/pse-giteki-japan)). An agent sells on your behalf without buying the goods. A single company can be several of these, but each role carries different duties and risks.',
          'Ask each candidate plainly: who is the importer of record, who holds the stock, who answers customers, and who is responsible if a product has to be recalled or returned. For after-sales, see [customer support in Japan for overseas brands](/en/faise-japan/guide/customer-support-japan-overseas-brands).',
        ],
      },
      {
        h2: '3. Prepare before you reach out',
        body: ['A short, Japanese-ready pack makes a cold approach far more likely to get an answer:'],
        checklist: {
          title: 'What to have ready',
          items: [
            'One page in Japanese: what the product is, who buys it and why it is different',
            'Product specifications, certifications you hold and any you still need for Japan',
            'Your sales so far in other markets, described honestly',
            'Which channels you want (retail, ecommerce, specialty stores) and which you do not',
            'The terms you can offer: exclusivity scope, territory and term',
            'Who on your side can answer questions quickly',
          ],
        },
      },
      {
        h2: '4. What to check before you sign',
        photos: [{ key: 'binder' }],
        body: ['Distribution agreements are where overseas brands most often give away more than they meant to. Check these points with a lawyer who knows Japanese contracts:'],
        ordered: true,
        list: [
          '**Exclusivity scope:** which products, channels and territory are exclusive? Is your own website or Amazon store excluded?',
          '**Term and renewal:** how long is the deal, and can you leave if targets are missed?',
          '**Minimum purchases and targets:** what does the distributor commit to, and what happens if it does not deliver?',
          '**Marketing duties:** who creates consumer demand, and who pays for it?',
          '**Pricing control:** who sets the retail price and handles discounts?',
          '**Assets and data:** who owns the Japanese product pages, social accounts, reviews and customer data when the agreement ends?',
          '**Compliance and recalls:** who holds the licenses and is responsible for after-sales and recalls?',
        ],
        callout: {
          kind: 'caution',
          title: 'Exclusive rights are hard to take back',
          text: 'Granting exclusivity before you have seen Japanese demand for the product can lock you in with a partner that is good at logistics but not at building a brand. ' + REG_NOTE,
        },
      },
      {
        h2: '5. A distributor moves stock; who creates the demand?',
        gist: 'A distributor can get you onto the shelf. Shoppers still need a reason to pick you up, and they look for reviews and posts first.',
        photos: [{ key: 'shopShelves' }],
        body: [
          'A distributor with strong retail relationships can get your product onto shelves, but shoppers still need a reason to pick it up. Japanese consumers often research a new brand through reviews, social posts and marketplace ratings before they buy, so a product with no Japanese content tends to sit. That is why many brands pair a distributor or importer with a separate marketing partner, or test demand first.',
          'Our guide on [Japan partner models: license, marketing, or distributor](/en/faise-japan/guide/exclusive-license-vs-marketing-only-japan) compares who sells and who creates demand in each model. For examples of how distributors and brands split the work, see [how Yogibo won in Japan](/en/faise-japan/guide/yogibo-japan-success-case) and [how Cocalero won in Japan](/en/faise-japan/guide/cocalero-japan-success-case), both built from public sources; Faise had no part in either.',
        ],
      },
      {
        h2: '6. When to test demand before choosing a distributor',
        gist: 'Not sure it will sell? Test first. For an AI translation earbuds brand, a crowdfunding pre-sale raised ¥32.4M from 630 supporters. Numbers like that help you negotiate.',
        photos: [{ key: 'caseEarbuds' }],
        body: [
          'If you are unsure the product will sell in Japan, a low-commitment test gives you evidence to negotiate with. A Japanese crowdfunding pre-sale, an Amazon Japan listing or Rakuten shop, and a small group of Japanese creators each show real Japanese interest. For an AI translation earbuds brand from mainland China, we ran a Japanese crowdfunding pre-sale that raised ¥32.4M (10,800% of goal, 630 backers). Results like this are past outcomes, not guarantees, but they show how a test can turn into leverage. See [how to choose the best way into the Japan ecommerce market](/en/faise-japan/guide/japan-ecommerce-market-entry).',
        ],
      },
      {
        h2: '7. How Faise Japan helps',
        gist: 'We are not a trading company and don’t buy your stock. We run the marketing next to your distributor, in Japanese, and report to you in English.',
        body: [
          'Faise Japan is a Tokyo-based marketing team for overseas brands, with 40+ product launches supported in Japan and a network of more than 5,000 Japanese influencers. We are not a trading company and do not buy your stock. We run the marketing alongside your distributor. If you need help with logistics, import or certification, we can discuss external partners. We work in English and respond within 2 business days.',
          'If you want to talk through your plan before you approach distributors, send us a message with the form below. For the marketing plan itself, see [Japan market entry strategy](/en/faise-japan/services/japan-market-entry-strategy). A published crowdfunding test is the [AI translation earbuds case study](/en/faise-japan/case-studies/translation-earbuds).',
        ],
        caseStudy: true,
      },
    ],
    faq: [
      { q: 'How do I find a distributor in Japan?', a: 'Approach Japanese trading companies and wholesalers directly, meet buyers at trade shows, ask trade bodies and existing partners for introductions, or test demand first so that distributors come to you. Prepare a short Japanese one-pager before you reach out.' },
      { q: 'What is the difference between a distributor and an importer in Japan?', a: 'A distributor buys your product and resells it. An importer clears customs and is responsible for compliance such as labeling and certification. One company can do both, so write the roles into the contract.' },
      { q: 'Do I need an exclusive distributor in Japan?', a: 'Not always. Exclusivity can secure commitment, but it is hard to undo. Scope it by product, channel, territory and term, and consider testing demand before you grant it.' },
      { q: 'What should a Japan distribution agreement cover?', a: 'Exclusivity scope, term and renewal, minimum purchases, marketing duties, pricing control, ownership of accounts, content and customer data, and responsibility for compliance and recalls. Have a lawyer who knows Japanese contracts review it.' },
      { q: 'Will a distributor market my product in Japan?', a: 'Not necessarily. Many distributors focus on trade and logistics. Decide who will create consumer demand, whether you, the distributor or a marketing partner, before you sign.' },
      { q: 'Does Faise Japan act as a distributor?', a: 'No. We do not buy, hold or resell stock. We run Japan marketing alongside your distributor, and you keep the product and the sales channels.' },
    ],
  },
  {
    slug: 'japan-market-entry-agency',
    goal: 'partner',
    title: 'Best Japan Market Entry Agency: How to Shortlist and Compare One (2026)',
    h1: 'How to choose the best Japan market entry agency',
    description:
      'How can an overseas brand pick the best Japan market entry agency? A scorecard to shortlist firms, what a market entry agency should deliver in the first 30 and 90 days, and how it differs from a consultant or a trading company.',
    lead: 'No agency is best for every brand. Look for one that has handled launches like yours, works in English and agrees a written scope. This guide gives you a scorecard and shows what you should get in 30 and 90 days.',
    summary: [
      'Compare firms on **six points**, and collect the answers in writing.',
      'After **30 days** you should have a plan. After **90 days** you should have real data from Japan.',
      'Ask for a small pilot before any long or exclusive contract.',
    ],
    published: '2026-12-19',
    updated: '2026-12-28',
    cover: { type: 'typographic' },
    thumbnail: { src: '/images/guide/en/thumbs/japan-market-entry-agency.jpg', alt: 'Three colleagues planning around a map of Japan' },
    sections: [
      {
        h2: '1. What a Japan market entry agency does, and what it does not',
        gist: 'A market entry agency helps you start selling in Japan: it checks the fit, adapts the message, runs a first test and builds the pages that follow. Import and certification stay with specialists.',
        photos: [{ key: 'traveller' }],
        body: [
          'A Japan market entry agency is a firm that helps a foreign brand start selling in Japan. In practice that means checking whether the product fits Japanese buyers, localizing the message, running a first test through creators, a marketplace or crowdfunding, and building the content and listings that follow. The agency usually does the marketing work; import, certification and logistics are handled with partners.',
          'It differs from two neighbors. A consultant mainly advises: you receive analysis and a plan, and someone else runs it. A trading company or distributor buys your product and resells it; see [how to find a distributor or importer in Japan](/en/faise-japan/guide/find-distributor-in-japan). Many brands use an agency for demand and a distributor for logistics, so decide which job you are hiring for first. Our broader comparison of partner types is in [Marketing agencies in Japan: how to choose](/en/faise-japan/guide/choose-marketing-agency-japan), and if language is your main concern, see [what to look for in an English-speaking marketing agency in Japan](/en/faise-japan/guide/english-speaking-marketing-agency-japan).',
        ],
      },
      {
        h2: '2. A six-point scorecard for shortlisting',
        photos: [{ key: 'charts' }],
        body: [
          'Score each firm from 1 to 5 on the points below, using the same questions for everyone. The numbers matter less than the written answers you collect.',
        ],
        table: {
          caption: 'Scorecard for comparing Japan market entry agencies',
          head: ['Criterion', 'What to ask', 'A good answer sounds like'],
          rows: [
            ['Stage fit', 'Do you work with brands that have no Japan sales yet?', 'Specific steps for a first test, not only scale-up campaigns'],
            ['Category experience', 'Which product categories have you launched here?', 'Described outcomes by category, with no invented numbers'],
            ['Who does the work', 'Which tasks are yours, which are subcontracted?', 'A clear split, with named roles and a Japanese-language team'],
            ['English reporting', 'How will we hear from you, and how often?', 'Plain English updates on a fixed rhythm, and replies within days'],
            ['Fees and scope', 'What is in the fee and what is billed separately?', 'Fee, media and creator costs on separate lines, with a review date'],
            ['Assets and exit', 'Who owns accounts, content and data if we stop?', 'You own them. No lock-in without a written reason'],
          ],
        },
      },
      {
        h2: '3. What the first 30 and 90 days should look like',
        body: [
          'A credentials deck tells you little. What you can compare is what each firm commits to deliver, and by when.',
        ],
        checklist: {
          title: 'Reasonable deliverables from a market entry agency',
          items: [
            'Within 30 days: a written view of product fit for Japan, including regulatory points that need checking (for example PSE or Giteki for gadgets, or claims rules for cosmetics)',
            'Within 30 days: a recommended first channel and a small, time-boxed test scope',
            'Within 30 days: Japanese product copy or pages ready for review, not machine-translated text',
            'Within 90 days: Japanese consumer data from the test, such as creator content results, marketplace listing performance or pre-sale interest',
            'Within 90 days: a recommendation on what to scale, what to stop and what a distributor or partner would need to see',
          ],
        },
      },
      {
        h2: '4. How the fee and the scope should be written',
        gist: 'Fees come in many shapes. Whatever the shape, get a written scope: what you receive, in what order, and when you decide whether to continue.',
        photos: [{ key: 'binder' }],
        body: [
          'Agencies charge in a few shapes: one-time project fees, monthly retainers, fees per creative, or performance-based fees. Media and creator costs are often separate. Whatever the shape, insist on a written scope that says what is delivered, in what order, and when you will decide whether to continue. Be careful with any offer that bundles marketing with exclusive rights before the product has been tested; see [Japan partner models: license, marketing, or distributor](/en/faise-japan/guide/exclusive-license-vs-marketing-only-japan).',
          'If you are weighing an agency against a permanent hire, see [marketing agency in Japan vs hiring a country manager](/en/faise-japan/guide/marketing-agency-vs-country-manager-japan).',
        ],
        callout: {
          kind: 'caution',
          title: 'Treat guaranteed sales as a warning',
          text: 'No honest firm can guarantee sales in Japan before someone has reviewed the product, the price and the competition. ' + REG_NOTE,
        },
      },
      {
        h2: '5. Run a small pilot before a long contract',
        gist: 'Test with a pilot: one product, one question, a fixed length and no exclusivity. One of ours, a crowdfunding pre-sale for AI translation earbuds, raised ¥32.4M from 630 supporters.',
        photos: [{ key: 'caseEarbuds' }],
        body: [
          'The cleanest test is a pilot: one product, one question to answer, a fixed length, a fee and a creator or media budget on separate lines, and no exclusivity. A pilot can answer, for example, whether Japanese creators in a given genre respond to the product, or whether a crowdfunding pre-sale draws interest. For an AI translation earbuds brand from mainland China, we ran a Japanese crowdfunding pre-sale that raised ¥32.4M (10,800% of goal, 630 backers). That is a past result, not a promise, but it shows what a well-scoped test can reveal.',
          'To see how the first channel is chosen, read [the best way to enter the Japan ecommerce market](/en/faise-japan/guide/japan-ecommerce-market-entry).',
        ],
      },
      {
        h2: '6. How Faise Japan fits, and where it does not',
        gist: 'We work in English, know consumer brands and have supported 40+ launches. We don’t buy your stock, and we are not a legal or tax adviser.',
        body: [
          'Faise Japan is a Tokyo-based marketing agency for overseas consumer brands, with 40+ product launches supported in Japan and a network of more than 5,000 Japanese influencers across genres including beauty, gadgets, travel, fashion, cooking, food, lifestyle, parenting and sports. We work in English and respond within 2 business days. We are not a trading company and do not buy your stock, and we are not a legal or tax adviser.',
          'To compare us with other agencies, send us a message with the form below. We reply within 2 business days. The planning work is described on [Japan market entry strategy](/en/faise-japan/services/japan-market-entry-strategy). A published launch result is [Cyspera](/en/faise-japan/case-studies/skincare-launch).',
        ],
        caseStudy: true,
      },
    ],
    faq: [
      { q: 'What is a Japan market entry agency?', a: 'A firm that helps an overseas brand start selling in Japan by testing demand, localizing the offer, running creator, marketplace or crowdfunding tests and building Japanese content. A consultant advises, and a trading company buys and resells stock.' },
      { q: 'How do I choose the best Japan market entry agency?', a: 'Score each firm on stage fit, category experience, who does the work, English reporting, how fees and scope are written, and who owns assets after you leave. Ask every firm the same questions and compare written answers.' },
      { q: 'What should a market entry agency deliver in the first 90 days?', a: 'In 30 days, a written view of product fit, a recommended first channel and a test scope. By 90 days, real Japanese consumer data from the test and a recommendation on what to scale or stop.' },
      { q: 'How do Japan market entry agencies charge?', a: 'Common shapes are a one-time project fee, a monthly retainer, a fee per creative or a performance-based fee. Media and creator costs are often separate. Ask for each on its own line.' },
      { q: 'Is a market entry agency the same as a distributor?', a: 'No. A distributor buys your product and resells it. An agency works on demand and marketing, usually alongside a distributor or importer. Decide which job you need first.' },
      { q: 'How do I start with Faise Japan?', a: 'To start, send us a message through the contact form on the Faise Japan page. We reply within 2 business days.' },
    ],
  },
  // ───────────────────────────────────────────────────────────────
  {
    slug: 'blue-bottle-coffee-japan-success-case',
    goal: 'cases',
    title: 'How Blue Bottle Coffee Won in Japan: Lessons for Overseas Brands',
    h1: 'How Blue Bottle Coffee won in Japan: lessons for overseas brands',
    description:
      'How Oakland-founded Blue Bottle Coffee grew in Japan from its first overseas cafe in Kiyosumi-Shirakawa (2015) to its 10th anniversary. Five reusable Japan market entry lessons from public press releases and leadership interviews, analyzed by Faise Japan.',
    lead: 'In February 2015, nearly 100 people lined up in a quiet Tokyo warehouse district for a cup of coffee from Oakland. This case study shows how Blue Bottle turned one shop into a lasting Japanese brand.',
    note: 'Faise Inc. has no relationship or affiliation with Blue Bottle Coffee or Blue Bottle Coffee Japan LLC.',
    summary: [
      'The first cafe outside the US opened in a quiet part of Tokyo on **February 6, 2015**.',
      'The company came on its own, without a license partner, to protect the taste.',
      '**Decide what you will never change. Then give the local team real freedom with the rest.**',
    ],
    summaryVariant: 'cards',
    closing: {
      title: 'Key takeaways',
      items: [
        'Product core — Keep the qualities that define your brand (such as roast profile and craft) instead of diluting them to chase a generic "Japanese taste"',
        'Market entry structure — Choose a partner or operating model that protects your brand philosophy rather than defaulting to the fastest licensing deal',
        'PR and messaging — Prioritize depth of understanding over short-term media volume so launch curiosity turns into repeat fans',
        'Neighborhood and community — Respect local history and build goodwill with nearby residents and creators before chasing mass buzz',
        'Localized formats — Hold firm on the "what" (brand purpose) while letting local operators invent Japan-first "how" formats—from reservation courses to at-home SKUs',
      ],
    },
    published: '2026-12-20',
    updated: '2026-12-28',
    cover: { type: 'typographic' },
    thumbnail: {
      src: '/images/guide/en/thumbs/blue-bottle-coffee-japan-success-case.jpg',
      alt: 'Blue Bottle Coffee Kobe Cafe exterior in Japan with a wooden A-frame sign showing the blue bottle logo',
      credit: 'Photo: Kazuyuki N / Wikimedia Commons, CC BY-SA 4.0 (resized)',
      sourceLabel: 'Wikimedia Commons',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:KOBE_CAFE.jpg',
      licenseLabel: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    },
    sections: [
      {
        h2: '1. Blue Bottle Coffee in Japan at a glance',
        photos: [{ key: 'coffeeCup' }],
        body: [
          '**Short answer: Blue Bottle Coffee built a durable brand in Japan by entering through its own subsidiary, keeping its core coffee standards unchanged, choosing neighborhood-rooted locations over pure hype, and letting its Japan team invent locally tailored experiences and at-home products.**',
          'Founded in 2002 in Oakland, California by James Freeman, Blue Bottle Coffee made Japan its very first international market when it opened the Kiyosumi-Shirakawa Roastery & Cafe in Tokyo on February 6, 2015. In 2025, the brand celebrated its 10th anniversary in Japan, and as of December 2026 its official Japan cafe directory lists locations across Tokyo, Kanagawa, Gunma, Nagoya, Kyoto, Osaka, Kobe, and Fukuoka.',
          'Many overseas food, beverage, and lifestyle brands open in Tokyo with a loud first month and quietly disappear two years later. Blue Bottle avoided that boom-and-bust trap—and the decisions its founder and Japan leadership documented in public interviews offer a rare, concrete playbook for any overseas brand planning a [Japan market entry](/en/faise-japan/guide/japan-market-entry).',
        ],
        facts: {
          caption: 'Blue Bottle Coffee in Japan: verified public milestones',
          items: [
            {
              value: '2002',
              label: 'Founded by James Freeman in Oakland, California',
              source: 'Blue Bottle Coffee Japan 10th Anniversary release (PR TIMES, Jan 2025)',
              href: 'https://prtimes.jp/main/html/rd/p/000000101.000048883.html',
            },
            {
              value: 'Feb 6, 2015',
              label: 'Opened first overseas location: Kiyosumi-Shirakawa Roastery & Cafe in Tokyo',
              source: 'Blue Bottle Coffee Japan Press Release (Feb 2015)',
              href: 'https://store.bluebottlecoffee.jp/pages/press-releases-2015',
            },
            {
              value: 'Sep 2017',
              label: 'Nestlé acquired a 68% stake, bringing Blue Bottle into the Nestlé Group',
              source: 'Blue Bottle Coffee Japan Press Release (Sep 2017)',
              href: 'https://store.bluebottlecoffee.jp/pages/press-releases-2017',
            },
            {
              value: 'Mar 2018',
              label: 'Opened Kyoto Cafe (8th store in Japan, 1st in Kansai) in a renovated 100+ year old machiya townhouse',
              source: 'Blue Bottle Coffee Japan Press Release (Feb 2018)',
              href: 'https://store.bluebottlecoffee.jp/pages/press-releases-2018',
            },
          ],
        },
      },
      {
        h2: '2. Why Japan came first—and why Blue Bottle turned down licensing deals',
        gist: 'Japan was not a random choice. The founder was inspired by Japanese coffeehouses, and he opened his own company here so that no partner could water down the product.',
        body: [
          '**Short answer: Japan was not a random export target; founder James Freeman was directly inspired by Japanese kissaten (喫茶店, traditional coffeehouses) and chose a wholly owned subsidiary so local partners could not water down the product.**',
          'According to Blue Bottle Coffee Japan’s official 6th anniversary blog, Freeman toured Tokyo’s traditional kissaten in 2008 and came away deeply influenced by their craft, attention to detail, and hospitality. In a February 2015 interview with ITmedia Business Online, he explained that Japan’s high standards for service and hospitality made it the natural place to grow Blue Bottle’s business.',
          'Before launching in 2015, Blue Bottle received numerous licensing inquiries from Japanese companies. Yet Freeman told CafeSnap in 2017 that the company deliberately set up its own Japanese subsidiary (Blue Bottle Coffee Japan LLC) instead of licensing the brand, so it could keep serving the coffee it believed in.',
          'Former Blue Bottle Coffee Japan head Saki Igawa elaborated in a 2022 Forbes JAPAN interview: many licensing pitches started with variations of "If you want this to become a hit in Japan, you should change this part." Without understanding the brand’s essence, premature localization would have turned Blue Bottle into just another coffee chain.',
        ],
        quote:
          'We believed that entering Japan—with its strong spirit of service and hospitality—would help Blue Bottle Coffee’s business grow. — Founder James Freeman (ITmedia Business Online, 2015)',
        callout: {
          kind: 'point',
          title: 'Why your entry structure shapes your brand',
          text: '**Who operates your brand in Japan determines whether your product core survives contact with the market.** If you do not open a subsidiary, make sure your partner agreement clearly defines what is non-negotiable before signing.',
        },
      },
      {
        h2: '3. Timeline: from Kiyosumi-Shirakawa to a 10-year Japan footprint',
        body: [
          '**Short answer: Blue Bottle built its Japanese presence in deliberate layers—first proving the physical cafe experience, then adding online beans, expanding to Kansai, and finally launching Japan-first formats and at-home products.**',
          'Looking at the official press releases from 2015 through 2025, notice how little the brand rushed. Online retail came more than a year after the first cafe; its first Kansai store arrived three years in; and its Japan-first instant coffee launched nearly five years after debut.',
        ],
        steps: [
          {
            title: 'February 2015 — First overseas cafe in Kiyosumi-Shirakawa, Tokyo',
            text: 'Opened Kiyosumi-Shirakawa Roastery & Cafe on February 6, 2015. Nearly 100 people lined up on opening morning.',
          },
          {
            title: 'April 2016 — Japan online store launches',
            text: 'Began shipping whole coffee beans online within 48 hours of roasting, extending the cafe ritual into customers’ homes.',
          },
          {
            title: 'September 2017 — Nestlé Group partnership',
            text: 'Announced that Nestlé would acquire a 68% stake, giving Blue Bottle backing for longer-term global and Japanese expansion.',
          },
          {
            title: 'March 2018 — Kansai debut in Kyoto',
            text: 'Opened Kyoto Cafe near Nanzenji (its 8th Japanese store) inside a renovated traditional machiya townhouse over 100 years old.',
          },
          {
            title: 'October 2019 — Flagship renewal and Japan-first instant coffee',
            text: 'Reopened Kiyosumi-Shirakawa as a flagship cafe under the theme "from trend to culture," and launched Blue Bottle Instant Coffee in Japan ahead of global markets.',
          },
          {
            title: 'March–April 2021 — Japan-led innovations and collaborations',
            text: 'Opened the reservation-only coffee course floor "The Lounge -Kyoto-" (world’s first course menu for the brand) and partnered with NIGO®’s HUMAN MADE alongside the Shibuya Cafe launch.',
          },
          {
            title: '2022–2025 — Coffee Truck, nationwide footprint, and 10th anniversary',
            text: 'Launched the Blue Bottle Coffee Truck in Toyosu Park (2022), reached 25 Japanese cafes by September 2022 (Forbes JAPAN), and celebrated 10 years in Japan in February 2025.',
          },
        ],
        image: {
          src: '/images/guide/blue-bottle-coffee-japan-success-case/kiyosumi-shirakawa-opening-2015.jpg',
          alt: 'Customers lining up outside Blue Bottle Coffee Kiyosumi-Shirakawa Roastery and Cafe in Tokyo during its opening weekend in February 2015, surrounded by congratulatory flower stands',
          caption: 'Opening weekend at Blue Bottle Coffee Kiyosumi-Shirakawa Roastery & Cafe in Tokyo (February 8, 2015)',
          width: 1600,
          height: 1067,
          creditText: 'Photo: Nesnad / Wikimedia Commons (CC BY-SA 3.0, resized)',
          creditUrl: 'https://commons.wikimedia.org/wiki/File:Bluebottlejapan-opening-outsidebuilding-feb8-2015.jpg',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
        },
      },
      {
        h2: '4. Five reasons Blue Bottle Coffee resonated in Japan',
        body: [
          '**Short answer: Blue Bottle combined five disciplined habits—holding its taste standards, trading viral hype for deep storytelling, putting neighborhood communities first, separating "what" from "how," and turning cafe fans into at-home buyers.**',
          '**Lesson 1: Keep your core product standards instead of chasing "average Japanese taste"**',
          'When Blue Bottle entered Japan, lighter specialty roasts were still unfamiliar to mainstream drinkers used to traditional dark-roasted coffee. Rather than altering its roast profile to blend in, the brand kept its flavor standards intact and focused on helping customers understand why it tasted that way. Trying to please everyone on day one often erases the exact reason early adopters care about an overseas brand.',
          '**Lesson 2: Choose deep storytelling over engineered viral hype**',
          'Before joining Blue Bottle, Saki Igawa had handled PR for another US food brand’s Japan debut (Auntie Anne’s in 2010), where a huge initial media boom led to fast brand fatigue. Drawing on that experience, she explained in Forbes JAPAN and ProSharing that Blue Bottle deliberately avoided flashy buzz stunts and set PR KPIs around **quality and depth of coverage** rather than raw clip counts. Even with lines out the door on opening day, Freeman later credited the Japan team for refusing to let Blue Bottle become a passing trend.',
          '**Lesson 3: Build "community first" in every neighborhood**',
          'Igawa described Blue Bottle’s store philosophy as "community first"—asking how each cafe fits into its street’s history and daily life. Instead of inviting press first, the team welcomed local residents ahead of media coverage and hosted neighborhood gatherings like farmers markets. Ahead of the Kiyosumi-Shirakawa opening, local neighbors even coordinated with a nearby kimono shop to dress visiting US team members in kimono for the pre-opening reception. That same respect shaped Kyoto Cafe’s renovation of a 100-year-old machiya (京町屋).',
          '**Lesson 4: Protect the "what," and let Japan design the "how"**',
          'One of the most useful management lines from Igawa’s Forbes JAPAN interview is what she told founder James Freeman: **"Tell me the what, and I will figure out the how."** When headquarters suggested removing milk-based drinks so customers would focus on pure coffee, the Japan team knew milk drinks made up a large share of local sales. Rather than rejecting the goal—or breaking the menu—they created **The Lounge -Kyoto-** in March 2021, a reservation-only upstairs space offering the brand’s first coffee course menu anywhere in the world. That same Japan-led creativity produced dedicated coffee vending machines and the 2021 collaboration with NIGO®’s HUMAN MADE.',
        ],
        flow: {
          caption: 'Protecting the "what" while localizing the "how" (from Forbes JAPAN)',
          items: [
            { title: 'The "what"', text: 'Share the depth of specialty coffee' },
            { title: 'Local reality', text: 'Milk drinks drive a major share of Japan sales' },
            { title: 'The "how"', text: 'Reservation-only lounge in Kyoto Cafe' },
            { title: 'Result', text: 'World’s first Blue Bottle coffee course' },
          ],
        },
        callout: {
          kind: 'tip',
          title: 'How to apply "what vs. how" to localization',
          text: 'Write down your non-negotiable brand core on one page, then let your Japanese marketing and retail team adapt formats, price tiers, and channels. See our [Japan brand localization guide](/en/faise-japan/guide/localize-brand-japan) for a step-by-step framework.',
        },
      },
      {
        h2: '5. Turning a cafe visit into an everyday at-home habit',
        body: [
          '**Short answer: Once cafes established trust and word of mouth, Blue Bottle expanded into lower-friction, repeatable formats—online roasted beans, Japan-first instant coffee, and mobile coffee trucks—so fans could buy the brand between cafe visits.**',
          'A flagship experience is powerful for discovery, but physical stores alone limit how often customers can interact with your brand. In April 2016, Blue Bottle opened its Japanese online store shipping beans within 48 hours of roasting. In October 2019, it went a step further by launching **Blue Bottle Instant Coffee in Japan first**, ahead of global markets, giving busy Japanese consumers an easy way to bring the brand home.',
          'Notice the sequence: **experience first, convenience second.** If Blue Bottle had launched an instant coffee jar on supermarket shelves in 2015 with no brand story behind it, it would have competed purely on price. Because Japanese consumers already associated the blue bottle logo with craft pour-over cafes, the at-home products carried that trust automatically.',
          'On the corporate side, Blue Bottle entered the Nestlé Group in September 2017 (68% stake), and in March 2026 Nikkei reported that Centurium Capital agreed to acquire Blue Bottle’s cafe operations from Nestlé. Through those ownership shifts, the Japanese consumer brand built over the past decade has continued operating across major Japanese regions.',
        ],
        flow: {
          caption: 'From flagship experience to everyday touchpoints (from public releases)',
          items: [
            { title: 'Flagship cafes', text: 'Hand-poured discovery (2015–)' },
            { title: 'Online store', text: 'Beans shipped within 48h of roast (2016)' },
            { title: 'Instant coffee', text: 'Launched first in Japan (2019)' },
            { title: 'Coffee Truck', text: 'Pop-up reach in Toyosu Park (2022)' },
          ],
        },
        image: {
          src: '/images/guide/blue-bottle-coffee-japan-success-case/paper-cup-blue-bottle.jpg',
          alt: 'A kraft paper coffee cup with the blue bottle logo resting on a minimalist table at Blue Bottle Coffee in Shinjuku, Tokyo',
          caption: 'Blue Bottle Coffee cup at the Shinjuku cafe in Tokyo (February 2025)',
          width: 1600,
          height: 1067,
          creditText: 'Photo: GoToVan / Wikimedia Commons (CC BY 2.0, resized)',
          creditUrl: 'https://commons.wikimedia.org/wiki/File:Blue_Bottle_Coffee,_Shinjuku,_Tokyo,_Japan_Feb_21_2025.jpg',
          licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
        },
      },
      {
        h2: '6. Translating Blue Bottle’s five moves to your overseas brand',
        gist: 'You don’t need a roastery or a Japanese company to use these ideas. They work for beauty, fashion, lifestyle and gadget brands too.',
        body: [
          '**Short answer: You do not need a roastery or a wholly owned subsidiary to use Blue Bottle’s playbook—the same five principles apply directly to beauty, fashion, lifestyle, and consumer gadget brands entering Japan online or via retail.**',
          'Whether you are launching through Japanese e-commerce, Instagram and creators, pop-ups, or retail partners, use the table below to map each Blue Bottle move onto a concrete decision for your own brand.',
        ],
        lessons: {
          caption: 'Five reusable lessons for overseas brands entering Japan',
          items: [
            {
              title: '1. Guard your product core',
              text: 'Define the 2–3 qualities that make your product distinct and refuse to dilute them during early Japan localization.',
            },
            {
              title: '2. Match partner incentives to brand building',
              text: 'Choose an operating model where your Japan partner profits from long-term brand equity, not just fast discounting.',
            },
            {
              title: '3. Earn depth before chasing reach',
              text: 'Seed thoughtful Japanese creators and media who explain your story well before spending heavily on mass awareness.',
            },
            {
              title: '4. Win a specific scene or community first',
              text: 'Focus your early budget on one tight community, neighborhood, or niche where word of mouth can compound.',
            },
            {
              title: '5. Add lower-friction SKUs after trust is built',
              text: 'Lead with your flagship hero product, then introduce trial sizes, refills, or everyday formats for repeat purchase.',
            },
          ],
        },
        table: {
          caption: 'How to adapt Blue Bottle Coffee’s Japan moves to your brand',
          head: ['Area', 'What Blue Bottle Coffee did', 'Question to ask for your Japan launch'],
          rows: [
            [
              'Product core',
              'Kept its specialty roast standards instead of switching to conventional dark roasts',
              'Which product traits are non-negotiable, and which parts (packaging, guides, sizing) should adapt?',
            ],
            [
              'Entry structure',
              'Turned down licensing deals that pushed premature changes; built a dedicated Japan team',
              'Does our Japan partner share our brand vision, or are they only optimizing for short-term volume?',
            ],
            [
              'PR & creators',
              'Measured PR by depth of storytelling rather than raw impression volume',
              'Are our Japanese influencers and press explaining why our product is different, or just posting ads?',
            ],
            [
              'Community',
              'Invited neighbors before press and designed cafes around local history',
              'Which specific Japanese community or subculture will genuinely care about us first?',
            ],
            [
              'Channel & SKU expansion',
              'Proved the cafe experience first, then added 48h online beans and Japan-first instant coffee',
              'Once a Japanese buyer tries our hero product, what makes their second and third purchase effortless?',
            ],
          ],
        },
        callout: {
          kind: 'caution',
          title: 'What NOT to copy blindly',
          text: 'Opening a wholly owned Japanese subsidiary and flagship retail stores requires heavy upfront capital, local hiring, real estate leases, and years of runway. Most overseas consumer brands—especially in beauty, fashion, and gadgets—get better risk-adjusted results by validating Japanese demand first through localized e-commerce, Japanese Instagram, influencer campaigns, or crowdfunding (such as Makuake) before committing to fixed retail overhead.',
        },
      },
      {
        h2: '7. Pre-launch checklist: applying these lessons before you enter Japan',
        body: [
          '**Short answer: Use this 10-point checklist to separate your non-negotiable brand core from the local formats, messaging, and channels your Japan launch should test first.**',
        ],
        checklist: {
          title: '10 questions to answer before launching in Japan',
          items: [
            'Have you written down the 2–3 product or brand qualities that must NOT change in Japan?',
            'Have you identified which parts of the experience (packaging copy, usage instructions, bundle sizes, payment methods) SHOULD be localized?',
            'Does your entry model (license, marketing partner or distributor) give you clear control over brand positioning?',
            'Are you measuring your first Japan campaign by repeat intent and story comprehension—not just one-week vanity views?',
            'Have you picked one focused Japanese community, niche, or city scene to win first instead of targeting "all of Japan"?',
            'Do your Japanese landing page and product descriptions explain why your brand exists in natural Japanese—not literal translation?',
            'Have you selected Japanese influencers who actually fit your category and can explain your product authentically?',
            'Do you have a clear hero SKU to build initial trust before expanding your full catalog?',
            'Have you mapped a second touchpoint (official EC, Amazon/Rakuten, subscription, or gift format) for repeat buyers?',
            'Are your compliance, import, and labeling checks (such as food sanitation, cosmetics/PMD Act, or radio/electrical marks) confirmed with qualified specialists?',
          ],
        },
      },
      {
        h2: '8. How Faise Japan can help you launch in Japan',
        gist: 'We run your marketing in Japan from Tokyo: localization, creators, ads and marketplaces. You keep the product, the stock and the sales channels, and you talk to us in English.',
        photos: [{ key: 'strategyMeeting' }],
        body: [
          '**Short answer: If you want to build real Japanese demand without the upfront cost of a subsidiary or flagship stores, Faise Japan handles Japanese localization, influencer campaigns, paid ads, and full-funnel growth from Tokyo.**',
          '[Faise Japan](/en/faise-japan) is a Tokyo-based marketing partner for overseas consumer brands, led by founder Haruto Fukunaga (former marketing lead at Katana for Immersive Fort Tokyo, ex-Sony). We specialize in translating what makes an overseas brand special—your "what"—into Japanese creative, creator partnerships, and purchase funnels—the "how"—that Japanese buyers actually trust.',
          'For example, in our [Japan launch of Cyspera, a Swiss skincare brand](/en/faise-japan/case-studies/skincare-launch), we handled localization, official e-commerce, paid ads and influencer marketing, helping the brand sell **10,000+ units in Japan within six months of launch**. For a first launch plan, see [Japan market entry strategy](/en/faise-japan/services/japan-market-entry-strategy).',
          'There are three ways to start:',
        ],
        list: [
          '**A one-time project**: research, localized creative testing and a first campaign, for brands exploring Japan.',
          '**An ongoing partnership**: you sell through your own store, Amazon Japan, Rakuten or distributor, and our Tokyo team runs strategy, creators (a network of 5,000+ Japanese influencers), paid ads and conversion work.',
          '**A simple first step**: [contact us](/en/faise-japan#book). Tell us about your product and your plans, and we will reply within 2 business days.',
        ],
        takeaways: {
          title: 'More Japan market entry case studies',
          items: [
            '[How Cocalero Won in Japan: Lessons for Overseas Brands](/en/faise-japan/guide/cocalero-japan-success-case)',
            '[How Anker Won in Japan: Lessons for Overseas Brands](/en/faise-japan/guide/anker-japan-success-case)',
            '[How Yogibo Won in Japan: Lessons for Overseas Brands](/en/faise-japan/guide/yogibo-japan-success-case)',
            '[How Kleiner Feigling Won in Japan: Lessons for Overseas Brands](/en/faise-japan/guide/kleiner-feigling-japan-success-case)',
            '[How Häagen-Dazs Won in Japan: Lessons for Overseas Brands](/en/faise-japan/guide/haagen-dazs-japan-success-case)',
          ],
        },
      },
      {
        h2: '9. Sources and image credits',
        body: [
          'This case study is based exclusively on public press releases, official brand blogs, and reputable media interviews verified as of December 20, 2026. Faise Inc. is not affiliated with Blue Bottle Coffee or Blue Bottle Coffee Japan LLC.',
        ],
        list: [
          '[Blue Bottle Coffee Japan Press Release: Kiyosumi-Shirakawa Roastery & Cafe Opening (Feb 3, 2015)](https://store.bluebottlecoffee.jp/pages/press-releases-2015)',
          '[Blue Bottle Coffee Japan Press Release: Online Store Opening (Apr 2016)](https://store.bluebottlecoffee.jp/pages/press-releases-2016)',
          '[Blue Bottle Coffee Japan Press Release: Joining the Nestlé Group (Sep 15, 2017)](https://store.bluebottlecoffee.jp/pages/press-releases-2017)',
          '[Blue Bottle Coffee Japan Press Release: Kyoto Cafe Opening (Feb 2018)](https://store.bluebottlecoffee.jp/pages/press-releases-2018)',
          '[Blue Bottle Coffee Japan Press Releases: Kiyosumi-Shirakawa Flagship Cafe & Japan-First Instant Coffee (2019)](https://store.bluebottlecoffee.jp/pages/press-releases-2019)',
          '[Blue Bottle Coffee Japan Press Releases: The Lounge -Kyoto- & HUMAN MADE Collaboration (2021)](https://store.bluebottlecoffee.jp/pages/press-releases-2021)',
          '[Blue Bottle Coffee Japan Official Blog: 6 YEAR ANNIVERSARY! (Feb 6, 2021)](https://store.bluebottlecoffee.jp/blogs/blog/6-year-anniversary)',
          '[Blue Bottle Coffee Japan LLC: 10th Anniversary in Japan (PR TIMES, Jan 21, 2025)](https://prtimes.jp/main/html/rd/p/000000101.000048883.html)',
          '[Blue Bottle Coffee Japan Official Cafe Directory](https://store.bluebottlecoffee.jp/pages/cafes)',
          '[ITmedia Business Online: Founder James Freeman on Why Entering Japan Was Essential (Feb 12, 2015)](https://www.itmedia.co.jp/makoto/articles/1502/12/news027.html)',
          '[CafeSnap: Interview with James Freeman and Bryan Meehan (Oct 6, 2017)](https://news.cafesnap.me/article/929)',
          '[Forbes JAPAN: Behind Blue Bottle’s Japan Expansion — Interview with Saki Igawa (Sep 13, 2022)](https://forbesjapan.com/articles/detail/49824)',
          '[ProSharing: Former Blue Bottle Coffee Japan Head on Three Brand Strategy Secrets (Nov 14, 2023)](https://circu.co.jp/pro-sharing/mag/article/13309/)',
          '[Nikkei: Centurium Capital Agrees to Acquire Blue Bottle Coffee Cafe Operations from Nestlé (Mar 5, 2026)](https://www.nikkei.com/article/DGXZQOGM054UC0V00C26A3000000/)',
          'Thumbnail photo: [Kazuyuki N / Wikimedia Commons](https://commons.wikimedia.org/wiki/File:KOBE_CAFE.jpg) ([CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), resized)',
          'Kiyosumi-Shirakawa opening photo: [Nesnad / Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Bluebottlejapan-opening-outsidebuilding-feb8-2015.jpg) ([CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/), resized)',
          'Shinjuku paper cup photo: [GoToVan / Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Blue_Bottle_Coffee,_Shinjuku,_Tokyo,_Japan_Feb_21_2025.jpg) ([CC BY 2.0](https://creativecommons.org/licenses/by/2.0/), resized)',
        ],
      },
    ],
    faq: [
      {
        q: 'When and where did Blue Bottle Coffee open its first store in Japan?',
        a: 'Blue Bottle Coffee opened its first location outside the United States on February 6, 2015, in Kiyosumi-Shirakawa (Koto-ku, Tokyo), combining a roastery and cafe in a renovated warehouse.',
      },
      {
        q: 'Why did Blue Bottle Coffee enter Japan with a subsidiary instead of a franchise or license?',
        a: 'In public interviews with CafeSnap and Forbes JAPAN, founder James Freeman and former Japan head Saki Igawa explained that licensing proposals often pushed early product changes to chase quick popularity. Operating a wholly owned subsidiary let them protect their coffee standards and brand experience.',
      },
      {
        q: 'Did Blue Bottle Coffee change its coffee taste for Japanese consumers?',
        a: 'No. Rather than shifting its roast profile to match conventional Japanese dark-roast expectations, Blue Bottle kept its core flavor standards intact and focused on communicating its craft while localizing how experiences and formats were delivered.',
      },
      {
        q: 'Do overseas brands need to open physical stores in Japan to succeed like Blue Bottle?',
        a: 'Not necessarily. While physical cafes were central to a coffee brand, most overseas beauty, fashion, and gadget brands validate Japanese demand more efficiently through localized e-commerce, Japanese Instagram, influencer campaigns, or Makuake crowdfunding before investing in retail stores.',
      },
      {
        q: 'How can Faise Japan help an overseas brand enter Japan?',
        a: 'Faise Japan helps overseas brands localize their positioning and run Japanese Instagram, influencer marketing (a network of 5,000+ Japanese creators), paid ads, and e-commerce growth from Tokyo. Contact us at faise-inc.com/en/faise-japan#book and we reply within 2 business days.',
      },
    ],
  },
  {
    slug: 'pr-in-japan-for-overseas-brands',
    goal: 'promote',
    title: 'PR in Japan for Overseas Brands: How to Write and Send a Japanese Press Release',
    h1: 'PR in Japan for overseas brands',
    description:
      'How does an overseas brand do PR in Japan? What a Japanese press release needs, when to send it, how distribution works, what to do about coverage, and how PR connects to your store, Amazon Japan and ads.',
    lead: 'A translated global press release rarely works in Japan. Editors look for a local reason to care, a date and a place to buy. This guide shows what to write, when to send it and how to turn coverage into sales.',
    note: 'This is general guidance, not a promise of coverage.',
    summary: [
      'Write the release in Japanese from a Japan-specific angle. A translated global announcement usually gives editors no reason to run it.',
      'Put the news, the product, the launch date and where people can buy it in the first lines, with clear product images and contact details.',
      'Plan a sequence, not one release: a teaser, the launch and later milestones such as new products, reviews or sales results you can state truthfully.',
      'PR is not a sales channel on its own. Point every release and article to a Japanese page where people can buy, and support it with creators and ads.',
    ],
    published: '2026-12-20',
    updated: '2026-12-25',
    cover: { type: 'typographic' },
    thumbnail: { src: '/images/guide/en/thumbs/pr-in-japan-for-overseas-brands.jpg', alt: 'Journalists facing a bottle on a podium at a small press event' },
    sections: [
      {
        h2: '1. The short answer: a Japanese angle, a Japanese release and a place to buy',
        gist: 'Three things have to line up: an angle that matters in Japan, a release in natural Japanese, and a live page where people can buy.',
        photos: [{ key: 'screens' }],
        body: [
          'PR in Japan works when three things line up: a news angle that matters to Japanese readers, a release written in natural Japanese, and a live page where an interested reader can buy or sign up. Missing any one of them wastes the coverage. A release that tells a global story but links to an English store, for example, sends curious readers away.',
          'Nobody can promise coverage. Editors choose what they run. What you control is how clear, relevant and easy to use your material is, and what you do once it is published. The rest of this guide covers those parts.',
        ],
      },
      {
        h2: '2. Find the angle before you write',
        photos: [{ key: 'stickyWall' }],
        body: ['The angle is the reason a Japanese reader should care this month. Ask these questions before anyone writes a word:'],
        ordered: true,
        list: [
          'What is new for Japan? A first launch, a new product, a new size or a Japan-only edition is news. A global anniversary usually is not.',
          'What problem does the product solve for people in Japan, in terms they already use?',
          'Is there proof you can state truthfully: sales elsewhere, awards, test results, or early demand from a Japanese pre-sale?',
          'Is there a season or event that makes the timing natural?',
          'Who is the release for: trade media, consumer media, creators, or buyers at retailers? Each needs a slightly different emphasis.',
        ],
      },
      {
        h2: '3. What a Japanese press release needs',
        gist: 'Only claim what you can prove. For cosmetics, supplements and electrical devices the wording rules are strict, so check them before you write.',
        table: {
          caption: 'The parts of a release that editors and buyers look for',
          head: ['Part', 'What to include', 'Common mistake'],
          rows: [
            ['Headline', 'The news and the product in one clear line, in Japanese', 'A translated slogan with no news in it'],
            ['First paragraph', 'Who, what, when and where to buy', 'Starting with the company history'],
            ['Product detail', 'Specifications, sizes, colors, ingredients or materials as relevant, in Japanese units and wording', 'Leaving English specifications untranslated'],
            ['Images', 'Clean product images and, where useful, use-scene images that editors may reuse', 'Low-resolution or text-heavy images'],
            ['Company and contact', 'A Japanese contact for press questions and a clear company description', 'No one who can answer in Japanese'],
            ['Where to buy', 'A Japanese store, Amazon Japan, Rakuten or retailer page that is ready on the day', 'A link that is not live yet'],
          ],
        },
        body: [
          'Keep claims you can support. If the product is a cosmetic, a supplement or an electrical device, the wording and the legal requirements are strict, so check them before writing. Our guides to [launching a beauty brand in Japan](/en/faise-japan/guide/launch-beauty-brand-japan) and [PSE and Giteki certification](/en/faise-japan/guide/pse-giteki-japan) cover the main ones.',
        ],
      },
      {
        h2: '4. Timing and distribution: a sequence, not a single release',
        gist: 'Plan a short series, not one release: a teaser, the launch on the day people can buy, then news when there is something real to say.',
        photos: [{ key: 'planningDesk' }],
        body: [
          'Most launches work better as a short sequence. A teaser release builds early interest and gives a pre-sale or waiting list something to point to. The launch release goes out on the day the product can be bought. Milestone releases follow when there is something real to say, such as a new product, a retailer listing or results from a pre-sale.',
          'Japanese press releases are usually sent through a Japanese release-distribution service and sometimes directly to editors you have a reason to contact. Distribution does not replace a good angle, but it puts the release where Japanese media and buyers look for new products. The service, plan and timing depend on your launch, so decide them with your Japanese partner.',
        ],
      },
      {
        h2: '5. Connect PR to the rest of the launch',
        gist: 'Interest from coverage lasts a short time. The Japanese page, the answers to questions and the store listing must be ready before the release goes out.',
        photos: [{ key: 'storeScreen' }],
        body: [
          'Coverage lifts interest for a short time. To turn it into sales, the page behind it has to be ready. Before any release goes out, check that your [localized store and product pages](/en/faise-japan/guide/localize-brand-japan) are live, that [customer questions can be answered in Japanese](/en/faise-japan/guide/customer-support-japan-overseas-brands), and that your [Amazon or Rakuten listing](/en/faise-japan/guide/sell-on-amazon-japan) matches the release.',
          'Then add the channels that keep people coming. Creators who show the product to their followers, and ads that reuse the best content, carry the interest after the news cycle ends. For gadgets and new categories, a pre-sale on a Japanese crowdfunding platform can give PR a clear story and early buyers: see our [guide to testing the Japan market with crowdfunding](/en/faise-japan/guide/makuake-japan-launch).',
        ],
      },
      {
        h2: '6. What we have seen',
        gist: 'A pre-sale for an AI translation earbuds brand raised ¥32.4M from 630 supporters. The news and the place to buy arrived together, and that is the lesson.',
        photos: [{ key: 'caseEarbuds' }],
        body: [
          'In our own work, a Japan pre-sale for an AI translation earbuds brand raised ¥32.4M from 630 backers, 108 times its goal. We supported it alongside a Japanese Instagram account and a localized online store, so the buzz had somewhere to go. It is described in our [translation earbuds case study](/en/faise-japan/case-studies/translation-earbuds). The lesson for PR is that the news and the place to act should arrive together.',
        ],
      },
      {
        h2: '7. How Faise Japan fits',
        gist: 'We find the angle, write and distribute the Japanese release and connect it to creators, ads and your store, from one bilingual team.',
        body: [
          'Faise Japan is a Tokyo-based marketing agency for overseas brands. For PR we find the launch angle, write and distribute Japanese press releases, and, when it fits the product, run a crowdfunding pre-sale. The same bilingual team handles influencer marketing, website and social localization, performance marketing and Amazon, Rakuten and online store operations. In our network are more than 5,000 Japanese influencers with 90M+ combined followers, and we have supported 40+ product launches in Japan. See the [PR and crowdfunding service](/en/faise-japan/services/japan-pr-crowdfunding) for how it works.',
          'Want to discuss what to set up first for your product, and whether PR makes sense now? Send us a message with the form below.',
        ],
        caseStudy: true,
      },
    ],
    faq: [
      { q: 'How do I do PR in Japan as an overseas brand?', a: 'Find a Japan-specific news angle, write the press release in natural Japanese with the news, launch date and place to buy in the first lines, and distribute it through a Japanese channel. Make sure your Japanese store or listing is live before it goes out.' },
      { q: 'Can I just translate my global press release into Japanese?', a: 'Rarely. Editors and buyers in Japan look for a local reason to care. A translated global release usually lacks that, so it is better to rewrite it around what is new and useful for Japan.' },
      { q: 'Will a press release guarantee media coverage in Japan?', a: 'No. Editors decide what they publish and nobody can guarantee coverage. You improve your chances with a clear angle, good images, accurate Japanese and a contact who can answer questions.' },
      { q: 'How many press releases should a Japan launch have?', a: 'Usually a short sequence: a teaser, a launch release on the day people can buy, and milestone releases when there is real news to share, such as a new product or pre-sale results.' },
      { q: 'Does Faise Japan write and send Japanese press releases?', a: 'Yes. We write Japanese press releases, distribute them in Japan and connect them to your store, Amazon Japan, Rakuten, creators and ads. Contact us at faise-inc.com/en/faise-japan#book.' },
    ],
  },
  {
    slug: 'influencer-disclosure-rules-japan',
    goal: 'promote',
    title: 'Influencer Disclosure Rules in Japan: What Overseas Brands Must Label (Stealth Marketing Rule)',
    h1: 'Influencer disclosure rules in Japan',
    description:
      'What are the influencer disclosure rules in Japan? How the stealth marketing rule works for overseas brands, which posts need a label, wording that works, and a checklist for the brief and for posts after they go live.',
    lead: 'In Japan, an influencer post that is really an ad must say so, and the brand is responsible, not the influencer. This guide shows which posts count, which labels are clear and how to check a campaign from abroad.',
    note: 'This is general information, not legal advice.',
    summary: [
      'Since **October 1, 2023**, advertising that hides the fact that it is advertising violates Japan’s Act against Unjustifiable Premiums and Misleading Representations.',
      'The rule covers posts a company **asks or instructs** an influencer to make. **The advertiser is the regulated party**, so a brand abroad is responsible too.',
      'Use a clear label such as “広告”, “PR” or “プロモーション”, or a sentence such as “posted with a product provided by Company A”. Do not bury it among hashtags or in a reply.',
      'Put the wording in the Japanese brief, check posts after they go live, and keep a record. Product claims for cosmetics and health goods have their own limits.',
    ],
    published: '2026-12-21',
    updated: '2026-12-28',
    cover: { type: 'typographic' },
    thumbnail: { src: '/images/guide/en/thumbs/influencer-disclosure-rules-japan.jpg', alt: 'Hands holding a phone showing a cream jar, next to a checklist' },
    sections: [
      {
        h2: '1. The short answer: label every ad, and the brand is responsible',
        gist: 'Did you pay for the post, supply the product or tell the creator what to say? Then treat it as an ad and label it. The rule has applied since October 1, 2023.',
        photos: [{ key: 'phoneStudio' }],
        body: [
          'If your brand pays for an influencer post, supplies the product for it, or tells the creator what to say, treat it as an ad and label it as one. Japan’s Consumer Affairs Agency says that, since October 1, 2023, ads that hide the fact that they are ads are a violation of the Act against Unjustifiable Premiums and Misleading Representations.',
          'The rule applies to the advertiser. The creator may be well meaning and still post without a label, and the problem is then yours. That is why disclosure belongs in the brief and in your post-live check, not in the creator’s good judgment.',
        ],
      },
      {
        h2: '2. Which influencer posts count as ads',
        gist: 'The test is simple: is this really your company’s message? If you asked for the post, it probably is, even if no money changed hands.',
        photos: [{ key: 'shortlist' }],
        body: [
          'The Consumer Affairs Agency says the rule covers ads that a company asks or instructs a third party, such as an influencer, to post, including social media posts and review posts. The test is whether the content is, in substance, the company’s own message. Whether money changed hands is only part of that.',
        ],
        table: {
          caption: 'Typical situations and how to treat them',
          head: ['Situation', 'Treat it as an ad?', 'What to do'],
          rows: [
            ['You pay a creator to post about your product', 'Yes', 'Label it clearly and put the wording in the brief'],
            ['You send a free product and ask for a post', 'Yes, it can be treated as the company’s representation', 'Label it, for example “posted with a product provided by Company A”'],
            ['A creator buys your product and posts without any request from you', 'Generally no, because it is not your message', 'No label is needed, but do not repost it as your own ad without checking usage rights'],
            ['You reuse a creator’s post as a paid ad', 'Yes', 'Keep the label and agree reuse rights in advance'],
          ],
        },
        callout: {
          kind: 'caution',
          title: 'When in doubt, label',
          text: 'The line between a gift and a request can be thin. If you asked for the post or told the creator what to say, label it. ' + REG_NOTE,
        },
      },
      {
        h2: '3. Wording that makes an ad clear',
        gist: 'Clear labels include “広告”, “宣伝”, “プロモーション” and “PR”. In a video, keep the label visible throughout. A label hidden in a reply is often not enough.',
        photos: [{ key: 'ringLight' }],
        body: [
          'The Consumer Affairs Agency says expressions such as “広告” (ad), “宣伝”, “プロモーション” and “PR”, or a sentence such as “posted with a product provided by Company A”, can make it clear that a post is an ad. For video, it considers it desirable to show the label throughout. A label placed only in a reply thread is often not clear enough.',
        ],
        list: [
          'Put the label at the start of the caption or on screen, where a reader sees it without tapping “more”.',
          'Use plain Japanese. “PR” or “広告” is easier to see than a long sentence.',
          'Do not hide it inside a block of hashtags, and do not write it in a color or size that disappears into the background.',
          'On Instagram, use the paid partnership label as well when it applies. Platform rules are separate from Japanese law, and you need to meet both.',
        ],
      },
      {
        h2: '4. What to do when you run a campaign from abroad',
        body: ['This is the routine we use at Faise Japan, and a brand running a campaign alone can copy it:'],
        steps: [
          { title: 'Write the label into the Japanese brief', text: 'State the exact wording and where it goes, and say that posts without it cannot go live.' },
          { title: 'Agree what you may reuse', text: 'If a post will become an ad, state it in the brief so the label and usage rights carry over.' },
          { title: 'Check the draft or the live post', text: 'Read the caption and watch the video from the start. Confirm the label, the claims and the product name.' },
          { title: 'Keep a record', text: 'Save the brief, the approved wording and a screenshot of each live post, so you can show what was agreed and done.' },
        ],
      },
      {
        h2: '5. Claims are a separate problem',
        gist: 'A label only says that it is an ad. What the post claims is a separate matter, and cosmetics and health products have strict limits. Check claims before posting.',
        photos: [{ key: 'pinkJars' }],
        body: [
          'Disclosure only tells readers it is an ad. What the post says is limited by other rules. Cosmetics and health products have their own limits on what can be said about effects, and the content must not mislead. Have claims checked before posts go live. Our [guide to launching a beauty brand in Japan](/en/faise-japan/guide/launch-beauty-brand-japan) explains the claims side for skincare and cosmetics.',
        ],
      },
      {
        h2: '6. What happens if a post is not labeled',
        gist: 'The authority can order the advertiser to correct the post and stop it happening again. For a new brand, losing people’s trust is the bigger risk.',
        body: [
          'The Consumer Affairs Agency can order the advertiser to correct the misleading impression and to prevent a recurrence. Beyond any formal step, an unlabeled campaign can damage trust with the very audience you want to win, because Japanese readers notice when an ad poses as a personal opinion. For a new brand with no local reputation, that is the larger risk.',
        ],
      },
      {
        h2: '7. How we handle disclosure at Faise Japan',
        gist: 'We write the label into every Japanese brief, check each post before and after it goes live, and report to you in English.',
        photos: [{ key: 'crew' }],
        body: [
          'We brief creators in Japanese, write the label into every brief, check content and ad labels before and after posts go live, and report to you in English. Our network includes more than 5,000 Japanese influencers with 90M+ combined followers, and we have supported 40+ product launches in Japan, including a [portable power station campaign](/en/faise-japan/case-studies/power-station) with 100+ creators and 50M+ views. See [influencer marketing in Japan](/en/faise-japan/influencer-marketing), [how to find influencers in Japan](/en/faise-japan/guide/find-influencers-in-japan-for-brands) for vetting, and [influencer marketing in Japan: costs and platforms](/en/faise-japan/guide/influencer-marketing-japan) for costs, platforms and usage rights.',
          'Not sure whether your planned campaign meets the rule? Tell us about the plan with the form below.',
        ],
        caseStudy: true,
      },
      {
        h2: 'Sources',
        body: [
          'The rules in this guide are taken from the sources below, as checked on December 21, 2026. Rules change, so confirm the current versions before you act.',
        ],
        list: [
          'Consumer Affairs Agency (Japan), Stealth marketing is a violation of the Act against Unjustifiable Premiums and Misleading Representations from October 1, 2023 (Japanese): https://www.caa.go.jp/policies/policy/representation/fair_labeling/stealth_marketing',
          'Consumer Affairs Agency (Japan), Q&A on stealth marketing (Japanese): https://www.caa.go.jp/policies/policy/representation/fair_labeling/faq/stealth_marketing',
          'Instagram Help Center, Get started with branded content on Instagram: https://help.instagram.com/1123581461537025',
        ],
      },
    ],
    faq: [
      { q: 'Do influencers in Japan have to disclose sponsored posts?', a: 'Yes. Since October 1, 2023, advertising that hides the fact that it is advertising violates Japan’s Act against Unjustifiable Premiums and Misleading Representations. The rule applies to the advertiser, so the brand should put the label into the brief and check posts.' },
      { q: 'Who is responsible for the label, the influencer or the brand?', a: 'The advertiser. The Consumer Affairs Agency treats the company that asks or instructs the post as the regulated party, so an overseas brand is responsible even if the creator makes the post.' },
      { q: 'Does a free product count as an ad in Japan?', a: 'It can. If you provided the product and asked for a post, the post can be treated as the company’s representation. A sentence such as “posted with a product provided by Company A” can make that clear.' },
      { q: 'What label should a Japanese influencer use?', a: 'The Consumer Affairs Agency lists expressions such as “広告”, “宣伝”, “プロモーション” and “PR” as examples that can make an ad clear. Put it where readers see it first, and show it throughout a video.' },
      { q: 'What happens if an influencer post is not labeled?', a: 'The Consumer Affairs Agency can order the advertiser to correct the misleading impression and prevent a recurrence. It can also damage trust with the audience you are trying to win.' },
      { q: 'Does Faise Japan check ad labels for overseas brands?', a: 'Yes. We write the label into the Japanese brief and check content and labels before and after posts go live. Contact us at faise-inc.com/en/faise-japan#book.' },
    ],
  },
  {
    slug: 'amazon-japan-vs-rakuten-for-overseas-brands',
    goal: 'sell',
    title: 'Amazon Japan vs Rakuten: Which Should an Overseas Brand Start With?',
    h1: 'Amazon Japan vs Rakuten: which should an overseas brand start with?',
    description:
      'Amazon Japan vs Rakuten for overseas brands: how the two marketplaces differ, what each requires of a foreign seller, the published fees to compare, which one suits which product, and when your own Japanese store should come first.',
    lead: 'Start with Amazon if people find your product by searching and comparing specifications. Start with Rakuten if you want a branded shop and can run it in Japanese every day. This guide compares both.',
    note: 'Fees and conditions come from the official pages named in the sources and can change, so confirm them before you decide.',
    summary: [
      'On **Amazon**, the product page is the center. On **Rakuten**, it is your shop.',
      'Both accept overseas companies. Rakuten asks for much more Japanese in daily work.',
      'Many brands start with one and add the other once pages and reviews are in place.',
    ],
    published: '2026-12-22',
    updated: '2026-12-28',
    cover: { type: 'typographic' },
    thumbnail: { src: '/images/guide/en/thumbs/amazon-japan-vs-rakuten-for-overseas-brands.jpg', alt: 'Two different parcels side by side on a doorstep in Tokyo' },
    sections: [
      {
        h2: '1. The short answer: which marketplace first',
        gist: 'Go where your buyers already look. Amazon is usually the faster start. Rakuten gives you more room for your brand, and asks for more daily work in Japanese.',
        photos: [{ key: 'platformPhone' }],
        body: [
          'Pick the marketplace where your buyers already look for your kind of product. If shoppers search for the product by type and compare specifications, Amazon Japan is usually the faster start. If your brand needs room to tell a story, run campaigns and build a shop of its own, Rakuten Ichiba fits better, and it asks more of you each day in Japanese.',
          'Most overseas brands we meet should not open both in the same week. One marketplace done well, with a strong Japanese listing and a first set of real reviews, beats two thin shops.',
        ],
      },
      {
        h2: '2. How the two marketplaces differ',
        gist: 'On Amazon, the product page is the center, and several sellers can share it. On Rakuten, you run your own shop inside a mall.',
        photos: [{ key: 'onlineCart' }],
        body: [
          'On Amazon Japan the product listing is the center, and many sellers can share one product page. On Rakuten Ichiba each merchant runs its own shop inside the mall, with its own storefront, product pages, shop policies and promotions. Rakuten’s overseas-merchant FAQ describes its approach as brand-focused: a brand can build a customized official shop that serves both for sales and for brand awareness.',
        ],
        table: {
          caption: 'Amazon Japan and Rakuten Ichiba side by side',
          head: ['Question', 'Amazon Japan', 'Rakuten Ichiba'],
          rows: [
            ['What is the center?', 'The product listing', 'Your shop'],
            ['Best for', 'Products bought by search, with clear specs', 'Brands that want their own shop, brand pages and campaigns'],
            ['Route for overseas companies', 'Seller account; an importer of record is needed if you use Amazon’s fulfillment in Japan', 'Direct contract (eligible countries) or a Rakuten service partner'],
            ['Japanese language', 'Listing and support in natural Japanese', 'Highly proficient Japanese for setup, support, page upkeep, orders, returns and campaigns; Rakuten’s merchant system, RMS, is Japanese only'],
            ['Operating effort', 'Medium: listing, reviews, ads and fulfillment', 'High: your own shop, pages and campaigns'],
            ['Who bears the shipping', 'Handled through fulfillment or your own logistics', 'Rakuten lists shipping as the overseas business’s responsibility'],
          ],
        },
      },
      {
        h2: '3. What each one requires of a foreign seller',
        gist: 'Both accept overseas companies. On Amazon, stock in Japan needs an importer. Rakuten has its own conditions for each country and contract.',
        photos: [{ key: 'boxes' }],
        body: [
          'Amazon Japan: overseas companies can sell on Amazon.co.jp. If you use Amazon’s fulfillment in Japan, someone has to act as the importer of record and handle customs, duties and consumption tax on import. Many overseas brands work with a Japanese partner for this rather than setting up their own entity. Check early whether the product needs certification such as PSE or Giteki; see [PSE and Giteki in Japan](/en/faise-japan/guide/pse-giteki-japan).',
          'Rakuten Ichiba: Rakuten says a Japanese entity is not required for the direct route, which is open to companies in a list of eligible countries and regions. Companies elsewhere can contract through a Rakuten service partner. Rakuten also lists logistics to Japanese customers, compliance with Japanese law, foreign-exchange risk and a qualified credit report as requirements, and states that onboarding takes about one and a half months from application to shop opening. See [how to sell on Rakuten Ichiba](/en/faise-japan/guide/sell-on-rakuten-japan) for the detail.',
        ],
      },
      {
        h2: '4. Fees to compare (check the current pages)',
        gist: 'Amazon’s Professional plan costs ¥4,900 a month before tax, plus a referral fee that is mostly 5% to 15.4%. Rakuten’s fees depend on the contract.',
        photos: [{ key: 'yen' }],
        body: [
          'Amazon publishes two seller plans: the Individual plan at ¥100 per unit sold, and the Professional plan at ¥4,900 a month excluding tax, whichever number of units you sell. On top of that Amazon charges a referral fee by category, which it says is mostly between 5% and 15.4%. Fulfillment and advertising are separate.',
          'Rakuten’s fees for the direct contract include a registration fee, a monthly fixed fee on an annual contract, sales-based system fees, a Rakuten Super Points fee and a system enhancement fee. Service-partner costs vary by partner. Because fees differ by plan and change over time, build your budget from each marketplace’s current page, not from a blog. The larger costs on both are usually Japanese content, advertising, operations and logistics. Our [cost guide](/en/faise-japan/guide/japan-market-entry-cost) lists the cost lines.',
        ],
      },
      {
        h2: '5. When your own Japanese store should come first',
        gist: 'Your own store gives you full control, but nobody arrives unless you bring them. It works as a first channel only if you already have an audience or an ad budget.',
        photos: [{ key: 'storeScreen' }],
        body: [
          'A marketplace brings shoppers who are already searching. An own store gives you the customer relationship and full control of the story, but nobody arrives unless you bring them. That makes it a good first channel only when you already have an audience, an ad budget in Japan or creator content ready to send traffic. Otherwise most brands run a marketplace first, then add the own store. Our [Japan ecommerce entry guide](/en/faise-japan/guide/japan-ecommerce-market-entry) compares all the routes.',
        ],
      },
      {
        h2: '6. A simple way to decide',
        body: ['Answer these in order:'],
        ordered: true,
        list: [
          'Do shoppers search for your product by type and compare specs? Lean to Amazon Japan.',
          'Is the brand story and a branded shop the point, and can someone run it in Japanese daily? Lean to Rakuten Ichiba.',
          'Is your product certified for Japan and is the importer settled? If not, fix that before either.',
          'Will you bring traffic through creators and ads? If yes, an own store becomes realistic as well.',
          'Add the second marketplace only after the first has pages and reviews that work.',
        ],
      },
      {
        h2: '7. What matters more than the choice: demand and pages',
        gist: 'Neither marketplace sends buyers to a brand nobody knows. Natural Japanese pages, real reviews, ads and creators are what move sales.',
        photos: [{ key: 'homeCreator' }],
        body: [
          'Neither marketplace sends buyers to a brand nobody knows. Japanese product pages that read naturally, first real reviews, marketplace ads and creator content that sends interested buyers to the page are what move sales. Never offer rewards for reviews; it breaks marketplace rules and damages trust. Sponsored creator posts must be labeled; see our [disclosure rules guide](/en/faise-japan/guide/influencer-disclosure-rules-japan). The [Amazon Japan guide](/en/faise-japan/guide/sell-on-amazon-japan) covers listing setup.',
        ],
      },
      {
        h2: '8. How Faise Japan helps',
        gist: 'We write the Japanese listings, run Amazon and Rakuten, make the ads and cast the creators. You keep the product, the stock and the sales channels.',
        body: [
          'Faise Japan writes Japanese listings, runs [Amazon Japan and Rakuten](/en/faise-japan/services/amazon-japan-rakuten), produces ad creatives, runs paid campaigns and casts Japanese creators from a network of more than 5,000 influencers with 90M+ combined followers. You keep the product, inventory and sales channels. For [Cyspera, a Swiss skincare brand](/en/faise-japan/case-studies/skincare-launch), we sold more than 10,000 units within six months of launch. If you already sell on these marketplaces and growth is slow, see [grow sales in Japan](/en/faise-japan/grow-sales-in-japan).',
          'Not sure which marketplace fits your product? Tell us about the product with the form below.',
        ],
        caseStudy: true,
      },
      {
        h2: 'Sources',
        body: [
          'The marketplace conditions summarized here follow the official pages below and our guides to each marketplace, as of December 2026. They change, so confirm the current versions before you act.',
        ],
        list: [
          'Amazon Japan seller site (plans and referral fees): https://sell.amazon.co.jp',
          'Rakuten, How to open a shop on Rakuten and the overseas-merchant FAQ: https://global.rakuten.com',
        ],
      },
    ],
    faq: [
      { q: 'Should an overseas brand sell on Amazon Japan or Rakuten first?', a: 'Start where your buyers already look. Amazon Japan suits products bought by search with clear specifications. Rakuten Ichiba suits brands that want their own shop and can run it in Japanese. Many brands start with one marketplace and add the other once pages and reviews are in place.' },
      { q: 'Can a foreign company sell on Amazon Japan and Rakuten without a Japanese entity?', a: 'Overseas companies can sell on Amazon.co.jp, and Rakuten says a Japanese entity is not required for its direct contract in eligible countries. Companies in other countries can use a Rakuten service partner. Amazon fulfillment needs an importer of record.' },
      { q: 'Which is cheaper, Amazon Japan or Rakuten?', a: 'It depends on plan, category and sales. Amazon lists a Professional plan at ¥4,900 a month excluding tax plus referral fees of mostly 5% to 15.4%. Rakuten lists registration, monthly and sales-based fees. Check both current pages, and remember content, ads and operations usually cost more.' },
      { q: 'Does Rakuten require Japanese language skills?', a: 'Yes. Rakuten says highly proficient Japanese is required for store setup, customer support, page upkeep, order and return management and campaigns, and its merchant system RMS is provided only in Japanese.' },
      { q: 'Should we open our own Japanese online store instead?', a: 'Only first if you can bring the traffic yourself through an audience, ads or creators. A marketplace brings shoppers who already search. Most brands add an own store after a marketplace is working.' },
      { q: 'Can Faise Japan run Amazon Japan and Rakuten for our brand?', a: 'Yes. We write Japanese listings, run both marketplaces, make ad creatives and cast creators. You keep product, inventory and sales channels. Contact us at faise-inc.com/en/faise-japan#book.' },
    ],
  },
  {
    slug: 'english-speaking-marketing-agency-japan',
    goal: 'partner',
    title: 'English-Speaking Marketing Agency in Japan: What to Look For (2026)',
    h1: 'English-speaking marketing agency in Japan: what to look for',
    description:
      'How to choose an English-speaking marketing agency in Japan: why English on the sales call is not enough, what should be in English and what must be in Japanese, a checklist of questions, and red flags for overseas brands.',
    lead: 'English on the sales call is not enough. You need English for strategy, approvals and reports, and native Japanese for everything your customers see. This guide shows how to test both before you sign.',
    summary: [
      'Split the work in two: **you** deal with the agency in English, and **Japanese buyers** deal with your brand in Japanese. A good agency does both well.',
      'Ask for English in four places: the plan, the approval step for Japanese copy, the weekly or monthly report, and the contract.',
      'Ask for Japanese in the places buyers see: product pages, creator briefs, ad copy, press releases and customer replies. Machine translation alone is a red flag.',
      'Test with a small paid pilot and a written scope, not with a credentials deck.',
    ],
    published: '2026-12-23',
    updated: '2026-12-28',
    cover: { type: 'typographic' },
    thumbnail: { src: '/images/guide/en/thumbs/english-speaking-marketing-agency-japan.jpg', alt: 'A marketer in Tokyo on a video call with overseas colleagues' },
    sections: [
      {
        h2: '1. The short answer: English for you, Japanese for your buyers',
        gist: 'You need two things: a team you can talk to without a translator, and a team whose Japanese is good enough for shoppers to trust.',
        photos: [{ key: 'teamLaugh' }],
        body: [
          'When an overseas brand searches for an English-speaking marketing agency in Japan, the real need is usually two separate things. First, a team you can talk to without a translator, who explains what is happening in plain English and reports in a format your head office understands. Second, a team whose Japanese is good enough to write creator briefs, product pages and ads that Japanese shoppers trust.',
          'These are different skills, and some firms are strong at only one. A foreign-run consultancy may write clear English reports but outsource the Japanese. A Japanese agency may write excellent Japanese and have no one who can explain the plan to you. Ask which side the firm is strong on, and who covers the other.',
        ],
      },
      {
        h2: '2. What should be in English, and what must be in Japanese',
        photos: [{ key: 'laptopDesk' }],
        body: ['Use this split as a test when you compare firms.'],
        table: {
          caption: 'Where each language belongs',
          head: ['Work item', 'Language', 'What to ask'],
          rows: [
            ['Strategy, plan and priorities', 'English', 'Is the plan written in English, with the reasoning, not only the tasks?'],
            ['Approval of Japanese copy', 'English summary of Japanese text', 'Will you get a plain-English explanation of what the Japanese says and why?'],
            ['Reports', 'English', 'Is there a regular written report with the same metrics each time?'],
            ['Contract and scope', 'English (check the legal status of each version)', 'Which language version governs if they differ?'],
            ['Product pages, ads, creator briefs, press releases', 'Japanese', 'Who writes the Japanese, and is it a native writer rather than a translation tool?'],
            ['Customer messages and creator communication', 'Japanese', 'Who replies, and how fast?'],
          ],
        },
        callout: {
          kind: 'caution',
          title: 'Translated copy is not localized copy',
          text: 'Japanese that is grammatically correct can still sound foreign, over-claim, or break advertising rules. Ask to see a sample of Japanese copy the firm wrote and have a Japanese-speaking colleague or contact read it.',
        },
      },
      {
        h2: '3. Questions to ask in the first call',
        photos: [{ key: 'notesLaptop' }],
        body: ['Ask every firm the same questions and compare the written answers.'],
        list: [
          'Who will I speak to week to week, and is that person fluent in English?',
          'Who writes the Japanese, and are they an employee or a freelancer?',
          'How do you explain Japanese copy to me before it goes live?',
          'What does a typical English report contain, and how often do I get it?',
          'How long do you take to answer messages? (We reply within 2 business days at Faise Japan, and say so up front.)',
          'Which parts of the work do you outsource, and to whom?',
          'Who owns the creative, listings and accounts if we stop working together?',
        ],
      },
      {
        h2: '4. Red flags',
        body: ['Stop and ask more questions when you see any of these.'],
        list: [
          'Only one person speaks English, and that person is the salesperson.',
          'Samples are all in English, with no Japanese examples you can have checked.',
          'The firm promises sales or rankings before anyone has reviewed your product.',
          'Reports are screenshots with no explanation of what changed or why.',
          'A long contract is required before any small test.',
        ],
      },
      {
        h2: '5. Time zones and ways of working',
        gist: 'Tokyo is ahead of Europe and the Americas, so live calls are short. Agree on a fixed weekly slot, a shared log of decisions and what can be settled by message.',
        photos: [{ key: 'tokyoBay' }],
        body: [
          'Tokyo is ahead of Europe and the Americas, so live calls are short and need planning. Ask for a fixed weekly or biweekly call slot, a shared written log of decisions, and a clear rule on which questions can be answered by message. Japanese partners often prefer to settle details in writing, so a firm that gives you written summaries after each call is working the way Japanese partners expect.',
        ],
      },
      {
        h2: '6. Run a small pilot first',
        gist: 'Run a short paid pilot with one product and one channel. Check four things: a clear plan, natural Japanese, an honest report, and whether they tell you what to stop.',
        photos: [{ key: 'meeting' }],
        body: [
          'The cheapest way to test English and Japanese quality together is a short, paid, written pilot with one product and one channel. Judge it on four things: whether the English plan was clear, whether the Japanese output read naturally to a native reader, whether the report explained results honestly, and whether the firm told you what it would stop doing. See [how to choose a Japan market entry agency](/en/faise-japan/guide/japan-market-entry-agency) for the scorecard and the 30/90-day deliverables, and [marketing agencies in Japan: how to choose](/en/faise-japan/guide/choose-marketing-agency-japan) for the types of partner. If you are also weighing an agency against a permanent hire, see [Marketing agency in Japan vs hiring a country manager](/en/faise-japan/guide/marketing-agency-vs-country-manager-japan).',
        ],
      },
      {
        h2: '7. How Faise Japan works with overseas brands',
        gist: 'Calls, messages and reports are in English. The work itself is done in Japanese. You don’t need a Japanese company or anyone who speaks Japanese.',
        body: [
          'Faise Japan is a Tokyo-based, founder-led marketing team for overseas consumer brands. Calls, messages and reports are in English, and the work itself, from creator briefs to product pages, is done in Japanese. You do not need a Japanese subsidiary or a Japanese-speaking team. We have supported 40+ product launches in Japan and work with a network of more than 5,000 Japanese influencers with 90M+ combined followers. You keep the product, the inventory and the sales channels; we run the marketing. We are not a trading company and do not buy your stock.',
          'If you want to see how we communicate before you commit, send us a message with the form below. We reply in English. For an overview of the team and how we work, see [Faise Japan](/en/faise-japan). For a first launch plan, see [Japan market entry strategy](/en/faise-japan/services/japan-market-entry-strategy). Overseas agencies that need a Japan execution partner can use [agency partnerships](/en/agency-partners). A published launch result is [Cyspera](/en/faise-japan/case-studies/skincare-launch).',
        ],
        caseStudy: true,
      },
    ],
    faq: [
      { q: 'What is an English-speaking marketing agency in Japan?', a: 'A Japan-based marketing firm that communicates with overseas brands in English, covering strategy, approvals and reporting, while writing the customer-facing content in native Japanese.' },
      { q: 'Is English on the sales call enough?', a: 'No. Ask who you will speak to after you sign, who writes the Japanese, and how Japanese copy is explained to you in English before it goes live.' },
      { q: 'Do I need to speak Japanese to work with a Japan agency?', a: 'Not if the agency works in English. At Faise Japan, calls, messages and reports are in English, and the creator briefs, product pages and ads are done in Japanese.' },
      { q: 'How can I check the quality of an agency’s Japanese?', a: 'Ask for a sample of Japanese copy the firm wrote and have a Japanese-speaking colleague or contact read it. Look for natural wording and claims that follow advertising rules, not only correct grammar.' },
      { q: 'Should I choose a foreign-run agency or a Japanese agency?', a: 'Either can work. Ask each who covers the other language, who does the Japanese writing, and who stays your day-to-day contact. The test is the full workflow, not the nationality of the owner.' },
      { q: 'How do I start with Faise Japan?', a: 'Send us a message through the contact form on the Faise Japan page. We reply within 2 business days.' },
    ],
  },
  {
    slug: 'japanese-consumer-behavior-overseas-brands',
    goal: 'customers',
    title: 'Japanese Consumer Behavior: How Shoppers Decide to Buy an Overseas Brand',
    h1: 'Japanese consumer behavior: how shoppers decide to buy an overseas brand',
    description:
      'How do Japanese consumers decide to buy from an overseas brand? The checks shoppers make before ordering, why reviews, price display, packaging and support matter, how discovery and purchase are separate steps, and what to prepare before launch.',
    lead: 'Shoppers in Japan tend to check before they buy: does the Japanese read naturally, is tax included, who handles returns, has anyone here used it? This guide turns those checks into a plan for your page.',
    note: 'These are patterns we have seen, not rules that hold for every shopper or category.',
    summary: [
      '**Discovery and purchase are separate steps.** People often see a product on Instagram or a creator’s video, then check reviews, the product page and a marketplace before they buy.',
      '**Shoppers rarely complain; they leave.** A missing yen price with tax, unclear returns or stiff Japanese copy ends the visit without any message to you.',
      '**Reviews, packaging and small details matter.** Anker’s Japan team treated strict Japanese reviews as a to-do list, including packaging problems such as a crushed box.',
      '**Prepare the page, the checkout and the support before spending on awareness.** Then use Japanese creators and ads to send interested people to a page that is ready.',
    ],
    published: '2026-12-24',
    updated: '2026-12-28',
    cover: { type: 'typographic' },
    thumbnail: { src: '/images/guide/en/thumbs/japanese-consumer-behavior-overseas-brands.jpg', alt: 'A shopper comparing two skincare bottles in a drugstore' },
    sections: [
      {
        h2: '1. The short answer: Japanese shoppers check first, then buy',
        gist: 'You win by removing doubt, not by being louder. People want signs that the brand is real, the product is as described and someone in Japan will answer.',
        photos: [{ key: 'ceramics' }],
        body: [
          'Japanese consumers are generally careful, comparison-oriented buyers, so an overseas brand wins by removing doubt rather than by being louder. Before they order from a brand they do not know, shoppers look for signs that the brand is real, that the product is as described, and that someone in Japan will answer if something goes wrong.',
          'That is why the same product can sell well in one country and stall in Japan with an identical ad budget. The product is not the problem. The page, the proof and the after-sales promise around it do not yet answer the questions a Japanese shopper silently asks.',
        ],
      },
      {
        h2: '2. From first sight to purchase: the path usually has several stops',
        photos: [{ key: 'station' }],
        body: [
          'Instagram is still a place for discovery, not the whole sales journey. People see a product there, then check reviews, product pages and marketplaces before they buy. Plan for each stop, because a weak one loses the shopper that the earlier ones won.',
        ],
        table: {
          caption: 'The shopper’s path and what to prepare at each stop',
          head: ['Stop', 'What the shopper is asking', 'What to prepare'],
          rows: [
            ['See it', 'What is this, and is it for someone like me?', 'Japanese creator content and ads that show the product in daily life, with the right label on every paid post'],
            ['Check it', 'Do real Japanese people use it?', 'Reviews, creator posts and a Japanese account that looks active and consistent'],
            ['Read the page', 'Is it clear, complete and priced fairly?', 'Natural Japanese copy, metric specs, box contents, yen price including tax, exact shipping fees'],
            ['Trust the seller', 'Who handles returns and problems?', 'Seller disclosures, a clear return and warranty policy, a Japanese contact point'],
            ['Pay', 'Can I pay the way I usually do?', 'Familiar payment options; Japan’s cashless payment ratio was 58.0% in 2025, with credit cards 82.7% of cashless payments (METI)'],
            ['Use and share', 'Was it as described?', 'Packaging, manual and product quality that match the page, plus a way to hear complaints'],
          ],
        },
      },
      {
        h2: '3. Why shoppers rarely complain and simply leave',
        gist: 'When something feels off, people rarely write to ask. They close the page. All you see is a lower conversion rate, and it is easy to blame the ad.',
        photos: [{ key: 'laptopDesk' }],
        body: [
          'When something feels off, such as a price shown without tax, stiff Japanese or no word on returns, shoppers rarely write to ask. They close the tab. You see this only as a lower conversion rate, which is easy to blame on the ad.',
          'So treat the product page as the first piece of customer service. Our [guide to localizing your brand for Japan](/en/faise-japan/guide/localize-brand-japan) lists what to fix: rewriting rather than translating, deeper product pages, tax-inclusive prices, seller disclosures and local visuals.',
        ],
      },
      {
        h2: '4. Reviews and small details carry weight',
        gist: 'Reviews settle the doubt, and small details count. Anker’s team in Japan found that ratings can drop for something as simple as a crushed box.',
        photos: [{ key: 'openBox' }],
        body: [
          'Reviews are where the doubt gets settled. Nikkei xTrend reports that Anker’s Japan team tracks the share of reviews at three stars or below against four stars and above on each Amazon product page, and that its Japan lead said ratings can drop for reasons unrelated to quality, such as a crushed box. It is one brand’s experience, but it shows how closely Japanese reviewers read the details. Our [Anker case study](/en/faise-japan/guide/anker-japan-success-case) has the full account.',
          'For a new overseas brand the practical point is to get the first real reviews on the page where people buy, not to chase a number. Never offer rewards for reviews; it breaks marketplace rules and damages trust. See [Amazon Japan vs Rakuten](/en/faise-japan/guide/amazon-japan-vs-rakuten-for-overseas-brands) for where to collect them.',
        ],
      },
      {
        h2: '5. Trust signals, in the order shoppers look for them',
        body: ['These are the signals we check first on a product page before we spend on traffic:'],
        ordered: true,
        list: [
          'Japanese that reads naturally, written by a native speaker, with calm and specific claims instead of loud superlatives.',
          'A price in yen that includes consumption tax, and shipping fees stated exactly.',
          'Real Japanese users: reviews, creator posts, photos taken in Japanese settings.',
          'A named seller with the required disclosures, a visible return and warranty policy, and a Japanese contact point. See [customer support in Japan for overseas brands](/en/faise-japan/guide/customer-support-japan-overseas-brands).',
          'Packaging and manuals that match the page and are written in Japanese.',
        ],
      },
      {
        h2: '6. Social proof works, but only when it is labeled and real',
        gist: 'Posts from real people build trust, but anything you pay for or supply must be labeled as an ad. The brand is responsible, not the creator.',
        photos: [{ key: 'homeCreator' }],
        body: [
          'Japanese creators bring reach and trust, and their content can then work on your account, in ads and on product pages. Content from creators you pay or supply must be labeled as an ad. Since October 1, 2023, advertising that hides the fact that it is advertising violates Japan’s Act against Unjustifiable Premiums and Misleading Representations, and the advertiser is the regulated party. Read our [disclosure rules guide](/en/faise-japan/guide/influencer-disclosure-rules-japan), and use [how to find influencers in Japan](/en/faise-japan/guide/find-influencers-in-japan-for-brands) to choose creators whose audience fits your product.',
        ],
      },
      {
        h2: '7. Give people something to try, photograph or choose',
        gist: 'Yogibo let people sit on the sofa. Kleiner Feigling made small bottles people love to photograph. Both gave shoppers something to do before they bought.',
        photos: [{ key: 'shoppingStreet' }],
        body: [
          'Two public cases show the same idea from different sides. Yogibo put its stress on where Japanese consumers would first experience the product and where they would buy it, and grew awareness spending in step with distribution. Kleiner Feigling’s colorful 20 ml miniature bottles and wide range of flavors gave people something to photograph and choose between. Both are described in our guides on [Yogibo](/en/faise-japan/guide/yogibo-japan-success-case) and [Kleiner Feigling](/en/faise-japan/guide/kleiner-feigling-japan-success-case), based on public sources. For two further Japan case studies, see [How Häagen-Dazs won in Japan](/en/faise-japan/guide/haagen-dazs-japan-success-case) and [How IKEA won in Japan](/en/faise-japan/guide/ikea-japan-success-case).',
          'For your own launch, ask: where will a Japanese shopper first touch the product, and what would they want to show a friend?',
        ],
      },
      {
        h2: '8. A pre-launch check you can run this week',
        body: ['Open your Japanese product page on a phone and answer these. Any “no” is the first thing to fix:'],
        checklist: {
          title: 'Japanese shopper check',
          items: [
            'A native Japanese speaker confirms the copy reads naturally, not translated.',
            'The yen price shows tax and the shipping fee is exact.',
            'Specs are in metric units and the box contents are listed.',
            'Return, warranty and the seller’s details are visible without searching.',
            'There is at least one place where real Japanese users have said something about the product.',
            'Someone reads support messages and reviews every week and can change the page or the product.',
          ],
        },
      },
      {
        h2: '9. How Faise Japan helps',
        gist: 'We rewrite product pages in Japanese, cast creators, run ads and marketplaces, and report to you in English. You keep the product and the sales channels.',
        body: [
          'Faise Japan rewrites product pages in Japanese, casts creators from a network of more than 5,000 Japanese influencers with 90M+ combined followers, runs ads and marketplaces, and reports to you in English. You keep the product, inventory and sales channels. For [Cyspera, a Swiss skincare brand](/en/faise-japan/case-studies/skincare-launch), we led the Japan launch and sold more than 10,000 units within six months of launch. Page work is described on [Japanese localization](/en/faise-japan/services/japanese-localization). If you already sell in Japan, see [grow sales in Japan](/en/faise-japan/grow-sales-in-japan).',
          'Want to know how your product page reads to a Japanese shopper? Tell us about the page with the form below.',
        ],
        caseStudy: true,
      },
      {
        h2: 'Sources',
        body: [
          'The facts above come from our own guides and the sources below, as checked in December 2026. Patterns of consumer behavior are generalizations and vary by category and shopper.',
        ],
        list: [
          'METI (Japan), 2025 cashless payment ratio (March 2026): https://www.meti.go.jp/press/2025/03/20260331006/20260331006.html',
          'Consumer Affairs Agency (Japan), Stealth marketing is a violation of the Act against Unjustifiable Premiums and Misleading Representations from October 1, 2023 (Japanese): https://www.caa.go.jp/policies/policy/representation/fair_labeling/stealth_marketing',
          'Nikkei xTrend on Anker Japan’s review tracking, as summarized in our Anker case study: https://www.faise-inc.com/en/faise-japan/guide/anker-japan-success-case',
        ],
      },
    ],
    faq: [
      { q: 'How do Japanese consumers decide to buy from an overseas brand?', a: 'They tend to check before they buy: whether the Japanese reads naturally, whether the price includes tax, who handles returns, and whether real Japanese users have posted about the product. Discovery on social media is usually followed by checks on reviews, the product page and a marketplace.' },
      { q: 'Why do Japanese shoppers leave a page without writing to the seller?', a: 'When something feels unclear, such as a price without tax, stiff Japanese or no return policy, shoppers rarely ask. They leave, and you see it only as a lower conversion rate. Fixing the page is the first piece of customer service.' },
      { q: 'How important are reviews in Japan?', a: 'Very. Nikkei xTrend reports that Anker’s Japan team tracks the share of reviews at three stars or below on each Amazon page, and ratings can drop for reasons such as a crushed box. Get real reviews on the page where people buy, and never offer rewards for them.' },
      { q: 'Do Japanese consumers use credit cards online?', a: 'Yes. Japan’s cashless payment ratio was 58.0% in 2025, and credit cards made up 82.7% of cashless payments, according to METI. Offer the payment options your category’s shoppers expect.' },
      { q: 'Do sponsored influencer posts need a label in Japan?', a: 'Yes. Since October 1, 2023, advertising that hides the fact that it is advertising violates Japan’s Act against Unjustifiable Premiums and Misleading Representations. The advertiser is the regulated party, so put the label in the brief.' },
      { q: 'Can Faise Japan check how our product page reads to a Japanese shopper?', a: 'Yes. Localizing product pages is part of our work. Tell us about the page and your goals at faise-inc.com/en/faise-japan#book.' },
    ],
  },
  {
    slug: 'influencer-marketing-examples-japan',
    goal: 'promote',
    title: 'Influencer Marketing Examples in Japan: 4 Campaigns and What They Show',
    h1: 'Influencer marketing examples in Japan: 4 campaigns and what they show',
    description:
      'Influencer marketing examples in Japan from real campaigns: creator-led ads that cut CPA by 28%, one ambassador and 7 Reels that passed 100M views, monthly creator visits for a Seoul clinic, and creators inside a full skincare launch. What each shows and how to apply it.',
    lead: 'The best campaigns we ran in Japan had one thing in common: the creator content was part of a bigger plan, not a one-off post. Here are four of them, with the numbers we have published.',
    note: 'Client names stay confidential except Rappoel Clinic, Cyspera and Luxora. The results are examples from those brands, not promises for yours.',
    summary: [
      '**Creator videos can become ads.** The best ones brought a CPA 28% below the brand’s previous ads.',
      '**One face repeated beats many single posts.** Seven Reels, 100M+ views, #3 overall on Qoo10 Japan.',
      '**Regular visits keep stories fresh.** A clinic in Seoul went from 5–6 to 21 Japanese patients.',
    ],
    published: '2026-12-25',
    updated: '2026-12-28',
    cover: { type: 'typographic' },
    thumbnail: { src: '/images/guide/en/thumbs/influencer-marketing-examples-japan.jpg', alt: 'Creators filming a skincare scene in a bright studio' },
    sections: [
      {
        h2: '1. The short answer: what good influencer marketing in Japan looks like',
        gist: 'A creator’s post is a moment. It starts to sell when you turn it into an ad, repeat it as a series or connect it to a store that is ready.',
        body: [
          'In the campaigns below, influencer marketing in Japan worked when creators showed the product in a believable daily situation and the brand had a plan for that content afterward: ads, a series, a store page or a booking path. A creator post on its own is a moment. The same post turned into an ad, repeated across a series, or connected to a ready store becomes part of a sales system.',
          'The table compares the four examples. Each row uses figures already published on our case study pages.',
        ],
        table: {
          caption: 'Four influencer marketing examples in Japan, compared',
          head: ['Example', 'What we did with creators', 'Published result', 'What it shows'],
          rows: [
            ['Portable power station (consumer electronics, mainland China)', 'Cast 100+ creators to show the product in real situations, from car camping to home backup; ran the best videos as paid social ads', 'CPA 28% below previous ads; 50M+ total views; 38.1M views on one Reel', 'Creator content can become your best ad creative'],
            ['K-beauty brand (South Korea)', 'Appointed one entertainment creator as ambassador and planned 7 Reels around that person as one launch', '100M+ views across 7 Reels; #3 overall on Qoo10 Japan', 'A face plus a series builds awareness from zero'],
            ['Rappoel Clinic, Seoul', 'Run the clinic’s Japanese Instagram and send 5–7 creators every month', 'Japanese patients from 5–6 to 21 (about 4×)', 'Ongoing visits keep proof recent'],
            ['Cyspera (skincare, Switzerland)', 'Cast Japanese creators and planned and managed their content inside a launch that also covered positioning, store and ads', '10,000+ units sold within six months', 'Creators work best inside a joined-up launch'],
          ],
        },
      },
      {
        h2: '2. Example 1: creator videos turned into ads (portable power station)',
        gist: 'A technical product is hard to sell with specifications. So 100+ creators showed this power station in real life, from car camping to home backup. Total views passed 50M.',
        photos: [{ key: 'casePower' }],
        body: [
          'A technical product is hard to sell with specifications alone. For a portable power station from mainland China, we cast 100+ Japanese creators who showed it in real situations, from car camping to home backup. One Reel reached 38.1M views, and total views passed 50M.',
          'The important step came next. We ran the best of those creator videos as paid social ads, and the CPA came in 28% below the brand’s previous ads. The creators found out which situations resonated, and the ad budget only backed what had already proved itself. Read the full account in the [power station case study](/en/faise-japan/case-studies/power-station).',
          'Use it when: the product needs a believable use case before people understand why they want it. Check first that your contracts allow reuse of creator content as ads; see [how to find influencers in Japan](/en/faise-japan/guide/find-influencers-in-japan-for-brands) for what to put in the brief.',
        ],
      },
      {
        h2: '3. Example 2: one ambassador and seven Reels (K-beauty brand)',
        gist: 'A Korean beauty brand was unknown in Japan. We chose one creator as its face and planned seven Reels around that person at the same time.',
        photos: [{ key: 'caseQoo10' }],
        body: [
          'A Korean beauty brand that was unknown in Japan needed awareness quickly in a crowded category. Instead of buying many one-off posts, we appointed one creator as the face of the brand in Japan and planned a series of seven Reels around that person at the same time. We chose an entertainment creator to reach people beyond the usual beauty audience.',
          'The Reels opened with an odd visual and a cliffhanger line, showed the product in a way viewers did not expect, and let the creator’s humor carry the message. Seven Reels from one creator gave the audience several chances to meet the product. The series reached 100M+ views, with 22.8M on a single Reel, and the brand ranked #3 overall on Qoo10 Japan. See the [K-beauty case study](/en/faise-japan/case-studies/k-beauty-viral-reels).',
          'Use it when: nobody knows your brand yet. Decide what the creator will do next before you appoint them, not after.',
        ],
      },
      {
        h2: '4. Example 3: a steady monthly rhythm (Rappoel Clinic, Seoul)',
        gist: 'Patients worry about language and aftercare before they book abroad. So 5–7 Japanese creators visit Rappoel Clinic in Seoul every month and share their experience in Japanese.',
        photos: [{ key: 'caseRappoel' }],
        body: [
          'Patients from Japan often worry about language and aftercare before they book a clinic abroad. For Rappoel Clinic in Seoul we run a Japanese Instagram account, which reached 20K followers, and send 5–7 Japanese creators to visit every month. They share their own treatment experience in Japanese.',
          'Because the visits never stop, there is always a recent first-hand account for a prospective patient to read. Japanese patients grew from 5–6 to 21, about 4×. This is a service business, so treat it as a model for any offer where trust and a first-hand story matter. The [Rappoel Clinic case study](/en/faise-japan/case-studies/seoul-clinic-japanese-patients) has the details.',
          'Use it when: buyers need reassurance before they act and the story must stay current. Healthcare and cosmetic claims have strict rules in Japan, so confirm the wording with a specialist.',
        ],
      },
      {
        h2: '5. Example 4: creators inside a full launch (Cyspera and Luxora)',
        gist: 'For Cyspera, creators were one part of the launch, next to the product pages and the ads. It sold 10,000+ units within six months.',
        photos: [{ key: 'caseCyspera', caption: 'Cyspera' }, { key: 'caseLuxora', caption: 'Luxora' }],
        body: [
          'For Cyspera, a Swiss skincare brand, we led the Japan launch across positioning, product pages, in-house ads and Japanese creators, and sold 10,000+ units within six months. Creators were one part of one story that every touchpoint told the same way. See the [Cyspera case study](/en/faise-japan/case-studies/skincare-launch).',
          'For Luxora, a Japanese online skincare store, creator casting sat beside Meta ads, a rebuilt purchase flow, upsell and LINE and email retention. Monthly revenue grew from ¥3M to ¥30M in 12 months. Because several levers moved at once, we do not credit the growth to creators alone. Our [Luxora case study](/en/faise-japan/case-studies/luxora) lists everything that changed.',
          'Use it when: you already sell in Japan, or plan to. Creator content that lands on a weak page or a slow checkout wastes the attention it earned.',
        ],
      },
      {
        h2: '6. What the four examples have in common',
        body: ['Looking across the campaigns, five habits repeat. Copy these before you copy any tactic:'],
        ordered: true,
        list: [
          'Show the product in a believable daily situation, not a spec sheet.',
          'Plan what happens to the content afterward: ads, a series, a store page.',
          'Prefer repetition from a few well-chosen creators over a single post from many.',
          'Keep the cadence going so there is always something recent to find.',
          'Make sure the page, price and support are ready before the traffic arrives. See [Japanese consumer behavior](/en/faise-japan/guide/japanese-consumer-behavior-overseas-brands).',
        ],
      },
      {
        h2: '7. Before you copy any of this: the rules',
        gist: 'Label every post you pay for or supply a product for. The rule has applied since October 1, 2023, and the brand is responsible.',
        photos: [{ key: 'labelCheck' }],
        body: [
          'In Japan, a post you paid for or supplied a product for must be labeled as an ad. Since October 1, 2023, advertising that hides the fact that it is advertising violates the Act against Unjustifiable Premiums and Misleading Representations, and the advertiser is the regulated party. Our [disclosure rules guide](/en/faise-japan/guide/influencer-disclosure-rules-japan) covers the label wording and the checks.',
          'For costs, platforms and how a campaign runs end to end, see [influencer marketing in Japan: costs, platforms and how it works](/en/faise-japan/guide/influencer-marketing-japan).',
        ],
      },
      {
        h2: '8. How Faise Japan helps',
        gist: 'We cast the creators, brief them in Japanese, check the labels, put ads behind the best videos and report to you in English.',
        photos: [{ key: 'crew' }],
        body: [
          'Faise Japan casts creators from a network of more than 5,000 Japanese influencers with 90M+ combined followers, briefs them in Japanese, checks ad labels and content, runs the paid media behind the best videos and reports to you in English. You keep the product, inventory and sales channels. Scope and cost are confirmed in a written proposal; media spend and creator fees are quoted separately. See [influencer marketing in Japan](/en/faise-japan/influencer-marketing) for how a campaign is run.',
          'Want to see which of these examples fits your product? Tell us about it with the form below.',
        ],
        caseStudy: true,
      },
    ],
    faq: [
      { q: 'What are good examples of influencer marketing in Japan?', a: 'Four published examples from Faise Japan: a portable power station with 100+ creators and a 28% lower CPA, a K-beauty brand with one ambassador and 7 Reels that passed 100M views, Rappoel Clinic in Seoul with monthly creator visits, and Cyspera’s skincare launch with 10,000+ units sold in six months. Results belong to those brands and categories.' },
      { q: 'Can creator videos be used as ads in Japan?', a: 'Yes, if the usage rights are agreed in advance. For the portable power station, the best creator videos ran as paid social ads and the CPA came in 28% below the brand’s previous ads. Put the rights, period and platforms in the brief.' },
      { q: 'Is one ambassador better than many creators?', a: 'It depends on the goal. For a K-beauty brand unknown in Japan, one ambassador and a planned series of 7 Reels gave the audience repeated chances to meet the product. For a product that needs many use cases, casting 100+ creators worked better. Match the approach to the question you need answered.' },
      { q: 'Do influencer posts need a label in Japan?', a: 'Yes. Since October 1, 2023, advertising that hides the fact that it is advertising violates Japan’s Act against Unjustifiable Premiums and Misleading Representations. The advertiser is the regulated party, so put the label in the brief.' },
      { q: 'Will we get the same results as these examples?', a: 'Not necessarily. Results depend on the product, category, price, page, ad budget and timing, and several of these campaigns combined creators with other work. Use them to learn what to test, not as a forecast.' },
      { q: 'How do we start influencer marketing in Japan with Faise Japan?', a: 'Send a message through the contact form at faise-inc.com/en/faise-japan#book with your product and goals. We confirm scope and cost in a written proposal.' },
    ],
  },
  {
    slug: 'korean-cosme-japan-success-case',
    goal: 'cases',
    title: 'How Korean Cosmetics & VT Cosmetics Won in Japan: Lessons for Overseas Brands',
    h1: 'How Korean cosmetics won in Japan: VT Cosmetics case study and lessons for overseas brands',
    description:
      'South Korea overtook France as Japan’s top source of imported cosmetics in 2022 and held a 30.8% share in 2025. Using VT COSMETICS as a case study, Faise Japan breaks down five reusable Japan market entry lessons from public interviews and press releases.',
    lead: 'Ten years ago, Korean skincare was a niche in Japan. Today it has the best shelves in the drugstore. This case study follows VT COSMETICS from handing out flyers in Tokyo in 2018 to 20,000+ shops.',
    note: 'Faise Inc. has no relationship or affiliation with VT COSMETICS or VT JAPAN Inc. Nothing in this article makes any cosmetic or medical efficacy claim.',
    summary: [
      'South Korea overtook France in 2022 and held **30.8%** of Japan’s cosmetics imports in 2025.',
      'VT COSMETICS came to Japan in **2017** and is now in **20,000+ shops**.',
      'What worked: honest reviews, products sent to many creators, and patient visits to shops.',
    ],
    summaryVariant: 'cards',
    closing: {
      title: 'Key takeaways',
      items: [
        'Market priority — Treating Japan as a serious primary market—not an afterthought—shapes product decisions, local staffing, and retail credibility',
        'Reviews and creators — Combining everyday consumer giveaways (~100 shoppers) with micro- and mega-influencers builds social proof that Japanese buyers trust',
        'Retail buyer transparency — Sharing marketing plans, budgets, home-market sales, and real reviews helps earn shelf space at Japanese variety stores and drugstores',
        'Daily-habit localization — Adapting formats to Japanese routines (like a 30-sheet low-waste boxed mask) turns a trend into a repeat purchase',
        'Compounding trust — Once shoppers trust one hero line, pop-up sampling and local co-development make it far easier to introduce unfamiliar new formats',
      ],
    },
    published: '2026-12-22',
    updated: '2026-12-28',
    cover: { type: 'typographic' },
    thumbnail: {
      src: '/images/guide/en/thumbs/korean-cosme-japan-success-case.jpg',
      alt: 'Minimalist white skincare cream containers arranged beside a green leaf on a neutral stone tray',
      credit: 'Photo: PNW Production / Pexels',
      sourceLabel: 'Pexels',
      sourceUrl: 'https://www.pexels.com/photo/leaf-and-cream-containers-8490221/',
    },
    sections: [
      {
        h2: '1. K-Beauty in Japan by the numbers: from niche trend to #1 import category',
        body: [
          '**Short answer: Korean cosmetics moved from a youth-driven niche to the largest imported cosmetics category in Japan, overtaking France in 2022 and expanding tenfold on major variety-store shelves.**',
          'For decades, France dominated Japan’s imported cosmetics market on the strength of heritage prestige brands. According to Jiji.com (September 2024), South Korea surpassed France for the first time in 2022 on a value basis and retained the top position in 2023. Figures from the Japan Cosmetic Importers Association reported by Syogyo Online (March 2026) show South Korea stayed #1 in full-year 2025 at **¥141.77 billion (+5.6% year on year)**, representing **30.8%** of Japan’s ¥446.07 billion in cosmetics imports.',
          'Adoption moved from early-adopter Gen Z shoppers into the mainstream. An Intage survey cited by Jiji.com found that **19.9% of Japanese women** bought Korean cosmetics in 2023, rising to roughly **one in three** among teens and women in their twenties. Retail assortment followed demand: @DIME reported in May 2024 that at Loft—one of Japan’s most influential lifestyle and beauty variety chains—Korean cosmetics SKU count in FY2023 reached **10x** its FY2020 level, while sales share grew **5x**.',
        ],
        facts: {
          caption: 'Korean cosmetics in Japan (public data)',
          items: [
            {
              value: '2022',
              label: 'Year South Korea first overtook France as Japan’s #1 cosmetics import origin by value',
              source: 'Jiji.com (Sep 2024)',
              href: 'https://www.jiji.com/jc/v8?id=20240912world',
            },
            {
              value: '30.8%',
              label: 'South Korea’s share of Japan’s 2025 cosmetics imports (¥141.77B, +5.6% YoY)',
              source: 'Syogyo Online (Mar 2026)',
              href: 'https://syogyo.jp/news/2026/03/post_043406',
            },
            {
              value: '19.9%',
              label: 'Share of Japanese women who purchased Korean cosmetics in 2023 (approx. 1 in 3 among teens & 20s)',
              source: 'Intage / Jiji.com (Sep 2024)',
              href: 'https://www.jiji.com/jc/v8?id=20240912world',
            },
            {
              value: '10x',
              label: 'Growth in Korean cosmetics SKUs at Loft in FY2023 vs. FY2020 (sales share up 5x)',
              source: '@DIME (May 2024)',
              href: 'https://dime.jp/genre/1782562/',
            },
          ],
        },
        image: {
          src: '/images/guide/en/korean-cosme-japan-success-case-bottles.jpg',
          alt: 'Three minimalist amber glass skincare bottles with pump, spray, and dropper tops arranged on a white marble surface',
          caption: 'Korean skincare brands expanded across Japan’s e-commerce platforms, variety stores, and drugstores by pairing accessible pricing with daily-use formats (illustrative photo).',
          width: 1600,
          height: 1067,
          creditText: 'Photo: Monstera Production / Pexels',
          creditUrl: 'https://www.pexels.com/photo/bottles-of-cosmetic-products-placed-on-white-surface-6621461/',
        },
      },
      {
        h2: '2. Why VT COSMETICS is a useful case study for overseas brands',
        gist: 'VT put Japan first, before the K-beauty boom peaked. Sales in Japan were ¥700 million in 2020, and by 2026 its products were in 20,000+ shops.',
        photos: [{ key: 'shopShelves' }],
        body: [
          '**Short answer: VT COSMETICS prioritized Japan before the K-Beauty boom peaked, turning Japan into its largest single market and scaling from ¥700 million in 2020 Japan sales to 20,000+ physical stores by 2026.**',
          'Many overseas founders assume K-Beauty brands succeeded in Japan simply because of K-Pop tailwinds. VT COSMETICS shows a much more methodical playbook. While many Korean peers focused heavily on China, AFPBB News (September 2023) and Mynavi News (September 2024) report that VT deliberately prioritized Japan—entering in **2017** with sales in Ginza and establishing a Japanese subsidiary the same year (WWDJAPAN, March 2023; the local operating entity renamed from VT CUBE JAPAN Inc. to VT JAPAN Inc. in March 2026).',
          'Public reporting shows rapid growth once the groundwork took hold. WWDJAPAN reported in March 2023 that VT’s Japan revenue rose from **¥700 million in 2020** to **¥3 billion in 2021** and **¥6 billion in 2022**, making Japan its largest market at roughly **70% of its ¥9.5 billion total 2022 revenue**. Separately, Mynavi News cited Hana Securities analyst data showing Japan sales growing from **KRW 10.5 billion in FY2020** to **KRW 125 billion in FY2023** (note that sources report on different accounting bases and currencies). In a December 2026 Topdaily interview, VT CEO Jeong Cheol noted that VT Cosmetics’ total revenue reached **KRW 409.1 billion in 2025**, with distribution across **20,000+ major Japanese retail stores** including Loft, Plaza, Welcia, Matsumoto Kiyoshi, and Don Quijote.',
        ],
        table: {
          caption: 'VT COSMETICS in Japan: key public milestones and profile',
          head: ['Item', 'What public sources report'],
          rows: [
            ['Brand', 'VT COSMETICS, a South Korean skincare brand'],
            ['Japan entry & local entity', 'Started selling in Ginza in 2017 (Mynavi News); established Japanese subsidiary in 2017 (WWDJAPAN), renamed to VT JAPAN Inc. in March 2026'],
            ['Hero lines', 'CICA line (including CICA Daily Soothing Mask) and Reedle Shot line (50% of cosmetics sales in 2026 per Topdaily)'],
            ['Japan sales (WWDJAPAN)', '¥700M (2020) → ¥3B (2021) → ¥6B (2022); Japan accounted for 70% of ¥9.5B total sales in 2022'],
            ['Japan sales (Hana Securities via Mynavi)', 'KRW 10.5B (FY2020) → KRW 125B (FY2023)'],
            ['Physical retail footprint (2026)', '20,000+ major stores in Japan including Loft, Plaza, Welcia, Matsumoto Kiyoshi, Don Quijote (Topdaily), plus DAISO Japan (37 SKUs from Dec 2025)'],
          ],
        },
        steps: [
          { title: '2017 — Japan entry & subsidiary', text: 'Launched initial sales in Ginza and established a Japanese subsidiary before the mainstream K-Beauty wave.' },
          { title: '2018 — Ground-level learning', text: 'With low awareness, staff handed out flyers and samples directly to learn what Japanese shoppers actually wanted.' },
          { title: '2020–2022 — CICA breakout', text: 'Having introduced the CICA line early in Japan, daily-use formats scaled Japan sales from ¥700M to ¥6B (WWDJAPAN).' },
          { title: '2023 — Reedle Shot & local co-development', text: 'Reedle Shot drove major Qoo10 Mega Discount (+97.1% YoY) and Rakuten Super Sale (+109.1% YoY) spikes; launched a co-developed line with MASH Beauty Lab.' },
          { title: '2025–2026 — Mass retail & 20,000+ stores', text: 'Launched 37 SKUs at DAISO Japan in December 2025 (¥100–¥500 excl. tax) and reached 20,000+ major Japanese retail doors.' },
        ],
      },
      {
        h2: '3. Five strategic moves behind VT’s growth in Japan',
        gist: 'Five moves repeat in the public interviews: be online and offline at once, collect everyday reviews, show retailers proof, fit daily habits, and let people try.',
        photos: [{ key: 'whiteBottles' }],
        body: [
          '**Short answer: Public interviews point to five repeatable moves—building local online and offline dialogue simultaneously, seeding everyday reviews alongside creators, pitching retailers with transparent proof, adapting formats to Japanese daily habits, and using pop-up trials to bridge into new categories.**',
          '**Move 1: Commit to both online feedback loops and offline retail dialogue.** According to Mynavi News, VT used its Japanese online channels to prioritize product trial and honest consumer reviews, feeding candid feedback back into product planning. At the same time, establishing a Japanese subsidiary allowed the team to tailor proposals to each offline retail channel’s specific audience rather than sending one generic pitch deck from headquarters.',
          '**Move 2: Combine everyday consumer seeding with micro- and mega-influencers.** Rather than relying only on top-tier beauty celebrities, VT ran giveaway campaigns on X (formerly Twitter) and Instagram for roughly **100 everyday consumers**, asking them to try products and share honest impressions. Alongside this, VT gifted regularly starting with micro-influencers (tens of thousands to ~100,000 followers) up to mega-influencers (500,000+ followers)—sometimes reaching out a month before launch—and intentionally included non-beauty creators in areas like cooking and fitness to reach broader everyday shoppers.',
        ],
        table: {
          caption: 'VT’s online seeding and creator approach in Japan (from Mynavi News interview)',
          head: ['Audience tier', 'Reported approach'],
          rows: [
            ['Everyday consumers', 'Giveaway campaigns on X and Instagram (~100 recipients) asking for honest product impressions'],
            ['Micro-influencers', 'Regular gifting starting with creators who have tens of thousands to ~100k followers'],
            ['Mega-influencers', 'Regular gifting extended to creators with 500k+ followers'],
            ['Category scope & timing', 'Broad lifestyle niches (such as cooking and fitness, not beauty-only); outreach sometimes began 1 month before launch'],
          ],
        },
        callout: {
          kind: 'caution',
          title: 'Compliance note for overseas brands in Japan',
          text: 'Whenever you gift products or pay creators in exchange for posts in Japan, clear advertising disclosure (such as “PR”) is legally required under Japan’s October 2023 stealth marketing regulations. See our [Japan influencer disclosure rules guide](/en/faise-japan/guide/influencer-disclosure-rules-japan) before running seeding campaigns.',
        },
      },
      {
        h2: '4. Winning physical shelves, daily habits, and the second act',
        body: [
          '**Short answer: Online buzz alone rarely secures Japanese retail shelves. VT paired persistent store visits and transparent data pitches with daily-use packaging and hands-on pop-ups for unfamiliar products.**',
          '**Move 3: Show Japanese retail buyers proof—not just product brochures.** In 2018, even after a BTS model tie-up and fragrance pop-ups began lifting awareness, VT was still relatively unknown in Japan. According to Mynavi News, VT’s sales representatives visited physical stores repeatedly and openly shared their **marketing strategy, budget, Korean sales performance, and real consumer reviews**. Japanese retail buyers evaluate whether a brand will move off the shelf without discounting; transparent demand plans lower their perceived risk.',
          '**Move 4: Design around Japanese daily habits.** VT expanded its CICA lineup around a simple everyday habit—“1 Day 1 CICA” (「1日1CICA」)—rather than reserving masks for special occasions. Its **30-sheet boxed mask** resonated with Japanese routines by combining daily convenience with minimal packaging waste, positioned broadly across genders and age groups from teens to fifties.',
          '**Move 5: Compound trust into new categories and price tiers.** When VT introduced **Reedle Shot** in 2023, demand surged across Qoo10 Mega Discount (+97.1% YoY) and Rakuten Super Sale (+109.1% YoY), selling out at some online shops (AFPBB News). Because the spicule-based format was unfamiliar to many shoppers, VT hosted a **pop-up in Shin-Okubo** so customers could speak directly with staff and test it in person (Mynavi News). Trust earned from CICA also opened doors to a **spring 2023 co-developed natural skincare line with MASH Beauty Lab** (sold at Biople and Cosme Kitchen, WWDJAPAN) and a **December 2025 debut at DAISO Japan** with 37 SKUs priced at ¥100–¥500 excluding tax (VT press release).',
        ],
        flow: {
          caption: 'How VT compounded awareness into nationwide retail (synthesized from public interviews)',
          items: [
            { title: 'Flyers & reviews', text: 'Direct sampling + ~100-person SNS giveaways' },
            { title: 'Creator breadth', text: 'Micro to mega creators across lifestyle niches' },
            { title: 'Transparent retail pitch', text: 'Shared budgets, Korea sales & reviews with buyers' },
            { title: 'Daily-habit hero', text: '30-sheet low-waste CICA mask built trust' },
            { title: 'New lines & doors', text: 'Shin-Okubo pop-up, MASH co-dev, DAISO & 20k+ stores' },
          ],
        },
        quote: 'In Japan, retail buyers rarely say yes to a product pitch alone—they say yes when you show them the marketing budget, social proof, and daily-use reason shoppers will come back.',
        image: {
          src: '/images/guide/en/korean-cosme-japan-success-case-botanical.jpg',
          alt: 'Minimalist white skincare pump bottle resting on marble beside fresh green botanical leaves',
          caption: 'Turning a single botanical-inspired line into a daily routine helped create repeatable purchase habits and opened doors for subsequent launches (illustrative photo).',
          width: 1600,
          height: 1067,
          creditText: 'Photo: Ann poan / Pexels',
          creditUrl: 'https://www.pexels.com/photo/bottle-of-nourishing-cream-on-white-table-5798000/',
        },
      },
      {
        h2: '5. Five reusable lessons for overseas consumer brands entering Japan',
        gist: 'You don’t have to be a Korean skincare company to use these lessons. They also work for wellness, food and lifestyle brands.',
        body: [
          '**Short answer: You do not need to be a Korean skincare company—or open a Japanese subsidiary on day one—to apply VT’s playbook. The underlying mechanics apply to beauty, wellness, food, and lifestyle brands alike.**',
          'Whether you sell skincare from Europe, supplements from the US, or lifestyle goods from Australia, Japanese shoppers and retail buyers look for the same signals of reliability. Here are five lessons you can apply directly to your launch sequence:',
        ],
        lessons: {
          caption: 'Five Japan market entry lessons from Korean cosmetics & VT',
          items: [
            {
              title: '1. Treat Japan as a primary test, not a leftover channel',
              text: 'Winning demanding Japanese consumers forces higher product and messaging clarity that later strengthens global positioning.',
            },
            {
              title: '2. Build review volume before chasing mass retail',
              text: 'Japanese shoppers check reviews on X, Instagram, @cosme, Qoo10, and Rakuten before trying an unfamiliar foreign brand.',
            },
            {
              title: '3. Look beyond niche-only influencers',
              text: 'Pairing micro-creators with everyday lifestyle accounts helps a product cross from early adopters into mainstream daily use.',
            },
            {
              title: '4. Arm retail buyers with demand evidence',
              text: 'Bring home-market traction, Japanese review volume, and a clear marketing budget when pitching Loft, Plaza, or drugstore buyers.',
            },
            {
              title: '5. Use hands-on trial for unfamiliar concepts',
              text: 'When a product requires explanation, short pop-ups or trial sizes remove hesitation far faster than banner ads alone.',
            },
          ],
        },
        checklist: {
          title: 'Pre-launch checklist for overseas beauty & consumer brands in Japan',
          items: [
            'Verify Japanese regulatory and import requirements (such as Pharmaceutical and Medical Device Act cosmetics manufacturing/marketing license, ingredient review, and Japanese-language labeling) with qualified specialists before shipping inventory.',
            'Audit your product copy for Japanese advertising rules—avoid prohibited medical or efficacy claims.',
            'Prepare compliant “PR” disclosure guidelines for every gifted or paid Japanese influencer campaign.',
            'Choose your first online proof channel (official Japanese D2C, Qoo10, Rakuten Ichiba, or Amazon Japan) to accumulate Japanese reviews before pitching physical stores.',
            'Define one clear “daily-use” hook that makes sense inside a Japanese household routine.',
          ],
        },
        callout: {
          kind: 'tip',
          title: 'Related reading for beauty brands',
          text: 'Planning a skincare or cosmetics launch? Read our step-by-step [guide to launching a beauty or skincare brand in Japan](/en/faise-japan/guide/launch-beauty-brand-japan) and our [Japanese Instagram marketing guide for overseas brands](/en/faise-japan/guide/japanese-instagram-marketing-overseas-brands).',
        },
      },
      {
        h2: '6. How Faise Japan can help you launch in Japan',
        gist: 'We run your marketing in Japan from Tokyo: localization, creators, ads and marketplaces. You keep the product, the stock and the sales channels, and you talk to us in English.',
        photos: [{ key: 'caseQoo10', caption: 'A Qoo10 campaign we ran for a K-beauty brand.' }],
        body: [
          '**Short answer: You do not need to open a Tokyo subsidiary on day one to run a disciplined Japan launch. Faise Japan handles Japanese localization, influencer campaigns, paid ads, and full-funnel e-commerce growth from Tokyo.**',
          '[Faise Japan](/en/faise-japan) is a Tokyo-based marketing partner for overseas consumer brands, led by founder Haruto Fukunaga (former marketing lead at Katana for Immersive Fort Tokyo, ex-Sony). We help overseas brands build real Japanese social proof—across Japanese Instagram, creator seeding, paid acquisition, and marketplace or D2C conversion—so you can validate demand before committing to heavy fixed overhead.',
          'For example, in our [Japan launch of Cyspera, a Swiss skincare brand](/en/faise-japan/case-studies/skincare-launch), we handled Japanese localization, official e-commerce, paid ads and influencer marketing, helping the skincare brand sell **10,000+ units in Japan within six months of launch**. For beauty and cosmetics work in Japan, see [K-beauty and cosmetics marketing](/en/faise-japan/industries/k-beauty-cosmetics-marketing). Faise Inc. has no relationship with VT COSMETICS.',
          'There are three ways to start:',
        ],
        list: [
          '**A one-time project**: Japan market research, localized creative testing, and an initial seeding or paid campaign for brands validating demand.',
          '**An ongoing growth partnership**: you sell through your own store, Amazon Japan, Rakuten, or a local distributor while our Tokyo team runs strategy, Japanese influencers, paid ads, and conversion optimization.',
          '**A simple first step**: [contact us](/en/faise-japan#book). Tell us about your product and your plans, and we will reply within 2 business days.',
        ],
        takeaways: {
          title: 'More Japan market entry case studies',
          items: [
            '[How Blue Bottle Coffee Won in Japan: Lessons for Overseas Brands](/en/faise-japan/guide/blue-bottle-coffee-japan-success-case)',
            '[How Cocalero Won in Japan: Lessons for Overseas Brands](/en/faise-japan/guide/cocalero-japan-success-case)',
            '[How Anker Won in Japan: Lessons for Overseas Brands](/en/faise-japan/guide/anker-japan-success-case)',
            '[How Yogibo Won in Japan: Lessons for Overseas Brands](/en/faise-japan/guide/yogibo-japan-success-case)',
            '[How Kleiner Feigling Won in Japan: Lessons for Overseas Brands](/en/faise-japan/guide/kleiner-feigling-japan-success-case)',
          ],
        },
      },
      {
        h2: 'Sources & photo credits',
        body: [
          'All facts and figures in this article are compiled from public interviews, press releases, and industry reporting (verified December 22, 2026). Faise Inc. has no affiliation with VT COSMETICS or VT JAPAN Inc., and this article does not make any product efficacy claims.',
        ],
        list: [
          '[Mynavi News: Behind VT’s Buzz Strategy for CICA and Reedle Shot (Sep 18, 2024, Japanese)](https://news.mynavi.jp/article/20240918-3020071/)',
          '[WWDJAPAN: VT and MASH Beauty Lab Co-Develop Skincare Line; VT Japan Sales Trajectory (Mar 17, 2023, Japanese)](https://www.wwdjapan.com/articles/1532161)',
          '[AFPBB News (KOREA WAVE): Prioritizing Japan Over China — VT Sales Surge on Qoo10 and Rakuten (Sep 26, 2023, Japanese)](https://www.afpbb.com/articles/-/3483356)',
          '[Topdaily: VT CEO Jeong Cheol Interview on Brand Awareness, Revenue, and 20,000+ Japanese Stores (Dec 14, 2026, English)](https://en.topdaily.kr/articles/16033)',
          '[VT COSMETICS: First Product Lineup at DAISO Japan — 37 SKUs (PR TIMES, Dec 3, 2025, Japanese)](https://prtimes.jp/main/html/rd/p/000000101.000096821.html)',
          '[VT COSMETICS Official Notice: Company Name Change to VT JAPAN Inc. (Mar 16, 2026, Japanese)](https://vtcosmetics.jp/article/%E3%81%8A%E7%9F%A5%E3%82%89%E3%81%9B/1/5009/)',
          '[Jiji.com: Why Korean Cosmetics Surpassed France in Japan’s Cosmetics Imports (Sep 16, 2024, Japanese)](https://www.jiji.com/jc/v8?id=20240912world)',
          '[Syogyo Online: 2025 Japan Cosmetics Imports Reach ¥446.07B; South Korea #1 at 30.8% Share (Mar 13, 2026, Japanese)](https://syogyo.jp/news/2026/03/post_043406)',
          '[@DIME: Loft Korean Cosmetics SKUs Up 10x vs. 2020 (May 9, 2024, Japanese)](https://dime.jp/genre/1782562/)',
          'Thumbnail photo: [PNW Production / Pexels](https://www.pexels.com/photo/leaf-and-cream-containers-8490221/) (Pexels License, cropped to 1600×900)',
          'Body photo 1: [Monstera Production / Pexels](https://www.pexels.com/photo/bottles-of-cosmetic-products-placed-on-white-surface-6621461/) (Pexels License)',
          'Body photo 2: [Ann poan / Pexels](https://www.pexels.com/photo/bottle-of-nourishing-cream-on-white-table-5798000/) (Pexels License)',
        ],
      },
    ],
    faq: [
      {
        q: 'How big are Korean cosmetics in Japan today?',
        a: 'According to Jiji.com, South Korea surpassed France in 2022 as Japan’s #1 source of imported cosmetics by value. Data from the Japan Cosmetic Importers Association reported by Syogyo Online shows South Korea held #1 in 2025 at ¥141.77 billion (+5.6% YoY), or 30.8% of Japan’s cosmetics imports.',
      },
      {
        q: 'When did VT COSMETICS enter Japan and how did it start?',
        a: 'VT COSMETICS began selling in Ginza and established its Japanese subsidiary in 2017 (Mynavi News; WWDJAPAN). In its early phase around 2018, when brand awareness was low, staff handed out flyers and samples directly while gathering online reviews and visiting physical retailers.',
      },
      {
        q: 'What marketing tactics helped VT COSMETICS grow in Japan?',
        a: 'Public interviews with Mynavi News and AFPBB News highlight combining everyday consumer giveaways (~100 people on X and Instagram) with micro- and mega-influencer gifting across lifestyle niches, pitching retail buyers transparently with marketing budgets and Korean sales data, focusing on daily-use packaging like a 30-sheet boxed mask, and running a Shin-Okubo pop-up so shoppers could test unfamiliar new launches in person.',
      },
      {
        q: 'What compliance rules should overseas cosmetics brands check before launching in Japan?',
        a: 'Cosmetics sold in Japan are regulated under the Pharmaceutical and Medical Device Act (PMD Act), requiring proper licensing/notification, ingredient review, and Japanese-language labeling—confirm specifics with qualified regulatory specialists. In addition, influencer gifting or paid posts must carry clear advertising disclosure (such as “PR”) under Japan’s October 2023 stealth marketing rules.',
      },
      {
        q: 'Is Faise Japan affiliated with VT COSMETICS?',
        a: 'No. Faise Inc. (Faise Japan) has no relationship or affiliation with VT COSMETICS or VT JAPAN Inc. This case study is an independent analysis based solely on public interviews, press releases, and industry reporting.',
      },
    ],
  },
  {
    slug: 'ecoflow-japan-success-case',
    goal: 'cases',
    title: 'How EcoFlow Won in Japan: Lessons for Overseas Brands',
    h1: 'How EcoFlow won in Japan: crowdfunding-to-retail case study and lessons for overseas brands',
    description:
      'EcoFlow entered Japan in 2019 through a record-setting ¥280M+ Makuake campaign and grew into roughly a 30% share of Japan’s portable power station market. Faise Japan breaks down five reusable Japan launch lessons from public press releases and interviews.',
    lead: 'Seven years ago, few homes in Japan had a portable power station. EcoFlow started with a Makuake campaign in 2019 and reached roughly 30% of the market. Here is the order it followed.',
    note: 'Faise Inc. has no relationship, involvement or affiliation with EcoFlow Technology or EcoFlow Technology Japan Inc.',
    summary: [
      'Three Makuake campaigns: **¥280M+**, then over **¥500M**, then **¥100M in under 6 hours**.',
      'A Japanese company and support were ready from the first day.',
      'Shops followed the proof. EcoFlow now has roughly **30%** of the market.',
    ],
    summaryVariant: 'cards',
    closing: {
      title: 'Key takeaways',
      items: [
        'Crowdfunding as market proof — Makuake validates demand, generates Japanese reviews, and gives retail buyers concrete sales evidence',
        'Local support from day one — Setting up official Japan after-sales service and authorized dealer terms early removes the biggest friction for high-ticket hardware',
        'Evolving use-case positioning — Moving from outdoor camping to disaster preparedness (bousai) and everyday electricity savings steadily expands the addressable audience',
        'Physical localization — Compact form factors and features tuned to Japanese household appliances matter in smaller Japanese living spaces',
        'Long-term credibility — Municipal disaster-relief agreements and candid local investment build trust that paid ads alone cannot buy',
      ],
    },
    published: '2026-12-24',
    updated: '2026-12-28',
    cover: { type: 'typographic' },
    thumbnail: {
      src: '/images/guide/en/thumbs/ecoflow-japan-success-case.jpg',
      alt: 'Two camping tents pitched on a grassy hillside at sunrise with morning mist over a distant forest',
      credit: 'Photo: Đỗ Minh Hà Tuấn / Pexels',
      sourceLabel: 'Pexels',
      sourceUrl: 'https://www.pexels.com/photo/serene-sunrise-camping-near-misty-forest-29709715/',
    },
    sections: [
      {
        h2: '1. EcoFlow in Japan by the numbers: from crowdfunding test to ~30% market share',
        gist: 'Three record-breaking Makuake campaigns between 2019 and 2021 proved the demand. Online shops and electronics stores followed.',
        photos: [{ key: 'tokyoBay' }],
        body: [
          '**Short answer: EcoFlow used three consecutive record-breaking Makuake campaigns between 2019 and 2021 to prove Japanese demand, then converted that momentum into nationwide e-commerce, mass retail, and roughly a 30% share of Japan’s portable power station market.**',
          'Founded in Shenzhen in 2017 by former DJI engineers, EcoFlow Technology entered Japan in November 2019 with no local brand recognition. Rather than waiting years for traditional distribution, the company launched its flagship **EFDELTA** portable power station on Japanese crowdfunding platform **Makuake** specifically as a test-marketing campaign.',
          'The response reshaped the platform’s leaderboard. According to Makuake and EcoFlow press releases, EFDELTA passed ¥58 million in five days, crossed ¥170 million by late December 2019, and closed above **¥280 million**—Makuake’s highest total at the time. A year later, the **RIVER 600 series** topped **¥500 million** to break the record again, and in July 2021 **DELTA Pro** reached **¥100 million within six hours**, setting Makuake’s fastest ¥100 million milestone.',
          'Crucially, EcoFlow did not stay a crowdfunding-only brand. In an April 2026 Business Insider Japan Brand Studio interview, Japan Country Manager Paul Liu stated that after establishing a dedicated Japan organization in 2020 and expanding across online marketplaces, electronics mass retailers, home centers, and corporate channels, EcoFlow maintained **nearly annual double-digit growth from 2020 to 2024** and grew to roughly **30% of Japan’s portable power station market**.',
        ],
        facts: {
          caption: 'EcoFlow in Japan (publicly reported figures)',
          items: [
            {
              value: '¥280M+',
              label: 'EFDELTA first Makuake campaign total (Nov 2019 – Jan 2020), then an all-time Makuake record',
              source: 'Makuake (Jul 2021)',
              href: 'https://www.makuake.co.jp/2330/',
            },
            {
              value: '¥500M+',
              label: 'RIVER 600 series Makuake total (launched Aug 2020), setting a second all-time Makuake record',
              source: 'Makuake (Jul 2021)',
              href: 'https://www.makuake.co.jp/2330/',
            },
            {
              value: 'Under 6 hrs',
              label: 'Time for DELTA Pro to pass ¥100M on Makuake (Jul 2021), fastest in platform history at the time',
              source: 'EcoFlow / PR TIMES (Jul 2021)',
              href: 'https://prtimes.jp/main/html/rd/p/000000018.000050601.html',
            },
            {
              value: '~30%',
              label: 'Reported share of Japan’s portable power station market after nearly annual double-digit growth (2020–2024)',
              source: 'Business Insider Japan Brand Studio (Apr 2026)',
              href: 'https://www.businessinsider.jp/article/2604-ecoflow-technology-japan-portable-power-station/',
            },
          ],
        },
      },
      {
        h2: '2. The launch timeline: how EcoFlow sequenced Japan from 2019 to 2026',
        body: [
          '**Short answer: EcoFlow followed a disciplined sequence—test demand on Makuake with local after-sales support ready, roll into general e-commerce and electronics retail within months, localize hardware, and deepen public-sector and corporate trust.**',
          'Many overseas hardware brands treat Japanese crowdfunding as an isolated cash-flow event and stall once rewards ship. EcoFlow’s public press releases show a very different playbook: **every crowdfunding launch was wired directly into local support, dealer recruitment, and general retail**.',
          'When EFDELTA went live on Makuake on November 15, 2019, EcoFlow Technology Japan simultaneously announced an **authorized dealer and retailer program** and promised that Makuake backers would receive the same official after-sales support as general retail buyers. Three months after the campaign closed, EcoFlow opened general pre-orders across its Japanese website, electronics mass retailers, and online shops.',
        ],
        steps: [
          {
            title: 'Nov 2019 — Makuake debut + Japan dealer program',
            text: 'Launched EFDELTA (1,260Wh, 1,600W output, ~2-hour recharge) on Makuake as test marketing. Passed ¥58M in 5 days aided by Japanese YouTuber reviews, while EcoFlow Technology Japan launched its authorized dealer program and official local support.',
          },
          {
            title: 'Apr–Jun 2020 — Transition to general retail & EC',
            text: 'After closing EFDELTA above ¥280M on Makuake, opened general pre-orders in April 2020 and began general sales in June across its official Japanese site, electronics retailers, and online shops.',
          },
          {
            title: 'Aug 2020 – Jul 2021 — Repeat Makuake hits for new tiers',
            text: 'Used Makuake again to launch modular RIVER 600 (¥500M+) and home-backup DELTA Pro (¥100M in under 6 hours), expanding awareness from campers to serious home-backup buyers.',
          },
          {
            title: '2022–2024 — Battery shift, retail scale, and bousai wave',
            text: 'Introduced LFP (lithium iron phosphate) portable power stations in Japan in 2022 for longer cycle life, expanded across electronics stores, home centers, and B2B, and met surging disaster-preparedness demand after the January 2024 Noto Peninsula earthquake.',
          },
          {
            title: 'Dec 2024 – Apr 2026 — Municipal agreements and everyday energy',
            text: 'Signed a disaster-equipment lending agreement with Koto City, Tokyo (Dec 2024). By its 7th anniversary in Japan (Apr 2026), positioned products around everyday power-saving home infrastructure while investing across branding, product, service, and channels.',
          },
        ],
        table: {
          caption: 'EcoFlow’s three milestone Makuake campaigns in Japan (public releases)',
          head: ['Launch', 'Product', 'Key Japanese positioning', 'Publicly reported result'],
          rows: [
            ['Nov 2019', 'EFDELTA', '1,260Wh capacity, 1,600W output, ~2-hour fast recharge; camping & outage backup', '¥280M+ (Makuake all-time record at the time)'],
            ['Aug 2020', 'RIVER 600 series', 'Modular, lighter portable power for outdoor and flexible home use', '¥500M+ (second Makuake all-time record)'],
            ['Jul 2021', 'DELTA Pro', 'High-capacity portable home battery, expandable with extra batteries & EV-station charging', '¥50M in 30 min; ¥100M in under 6 hrs (fastest ¥100M then)'],
          ],
        },
        image: {
          src: '/images/guide/en/ecoflow-japan-success-case-1.jpg',
          alt: 'Two compact orange portable solar charging panels resting outdoors in natural sunlight',
          caption: 'Early Japanese adoption centered on outdoor and off-grid power before broadening into household disaster readiness.',
          creditText: 'Photo: Nothing Ahead / Pexels',
          creditUrl: 'https://www.pexels.com/photo/portable-solar-panels-on-dried-earth-surface-38601664/',
        },
      },
      {
        h2: '3. How EcoFlow rode three waves of Japanese demand',
        gist: 'EcoFlow did not stay in one hobby. It spoke to three groups in turn: campers, families preparing for disasters, and homes trying to save electricity.',
        photos: [{ key: 'campsite', caption: 'Camping came first.' }, { key: 'waterTanks', caption: 'Then preparing for disasters.' }],
        body: [
          '**Short answer: Rather than locking itself into a single hobby niche, EcoFlow widened its Japanese messaging across three consecutive waves—outdoor camping, disaster preparedness (bousai), and everyday household electricity savings.**',
          'In the Business Insider Japan Brand Studio interview (April 2026), Paul Liu explained that when EcoFlow entered Japan, demand was driven primarily by **outdoor leisure and car camping**, which boomed during the pandemic as consumers looked for socially distanced activities. Early backer comments on Makuake reflected both sides of the pitch: running a hair dryer at a campsite alongside peace of mind for all-electric homes during typhoons.',
          'The decisive shift came after the **January 2024 Noto Peninsula earthquake**. Disaster preparedness had always been a secondary reason to buy, but heightened public awareness triggered a sharp jump in bousai demand. According to Liu, the buyer demographic broadened well beyond middle-aged and older male gadget and camping enthusiasts to include **women, younger households, and corporate backup buyers**.',
          'By 2026, EcoFlow began framing portable power stations as **everyday home energy and power-saving infrastructure**—giving Japanese households a reason to use the unit daily rather than leaving it in a closet waiting for an outage.',
        ],
        flow: {
          caption: 'How EcoFlow’s Japanese demand narrative expanded over time',
          items: [
            { title: '1. Outdoor & camping', text: 'Pandemic camping & van-life boom; early YouTuber reviews and Makuake enthusiasts' },
            { title: '2. Disaster readiness (bousai)', text: 'Post-2024 Noto earthquake surge; wider adoption by families, women, younger buyers, and companies' },
            { title: '3. Everyday home energy', text: 'Compact units positioned for daily electricity savings and household energy resilience' },
          ],
        },
        quote:
          'Winning a niche in Japan gets your first ¥100 million; connecting your product to an everyday Japanese anxiety or habit is what builds a nationwide category.',
      },
      {
        h2: '4. Product localization, trust, and what EcoFlow says is still unfinished',
        gist: 'It adapted the hardware to smaller Japanese homes, signed disaster agreements with local governments, and still says it has more to localize.',
        body: [
          '**Short answer: EcoFlow adapted its hardware for smaller Japanese homes and high-wattage household appliances, built institutional trust through municipal disaster agreements, and still openly acknowledges that Japan requires deeper localization.**',
          'Western portable power stations are often engineered for large suburban garages, RVs, and pickup trucks. As Paul Liu noted in April 2026, **Japanese living spaces are typically much smaller than US homes**, so bulky hardware faces immediate pushback. EcoFlow gathered direct feedback from Japanese users and introduced more compact models suited to apartments and tight storage spaces.',
          'Technical features were also framed around concrete Japanese household realities. EcoFlow brought **LFP (lithium iron phosphate) batteries** to Japan in 2022 for longer lifespan and fast recharging, and highlighted its proprietary **X-Boost** algorithm—explaining in plain terms that even a compact 500W-rated unit like the DELTA 3 1000 Air can run 800W appliances such as a hair dryer or rice cooker during a blackout.',
          'To reinforce trust beyond consumer ads, EcoFlow invested in public-sector credibility. In **December 2024**, EcoFlow Technology Japan signed a formal **disaster-equipment lending agreement with Koto City, Tokyo** under its "EcoFlow Power For All" CSR program, aligning the brand with local community resilience.',
          'Just as instructive is EcoFlow’s own candor. At its 7th-anniversary Japan briefing covered by ITmedia PC USER in April 2026, EcoFlow Japan’s sales leadership stated that despite global strength, the company **had not yet achieved an unassailable #1 position in Japan** and still needed deeper localization and patent work—committing to expand investment across four pillars: **branding, product, service, and sales channels**.',
        ],
        image: {
          src: '/images/guide/en/ecoflow-japan-success-case-2.jpg',
          alt: 'Bright modern minimalist apartment living room with clean neutral furniture and natural daylight',
          caption: 'In compact Japanese homes, footprint, weight, and everyday usefulness determine whether a hardware product moves past early adopters.',
          creditText: 'Photo: Lisa Anna / Pexels',
          creditUrl: 'https://www.pexels.com/photo/interior-of-a-modern-minimalist-apartment-19889118/',
        },
      },
      {
        h2: '5. Five reusable lessons for overseas hardware and consumer brands',
        gist: 'You don’t need EcoFlow’s budget to follow the same order: test with crowdfunding, get after-sales support right, then build proof in shops.',
        body: [
          '**Short answer: You do not need EcoFlow’s R&D budget to apply the same Japan market entry architecture—validate with crowdfunding and creators, lock in Japanese after-sales trust early, and build retail proof step by step.**',
          'Whether you sell consumer electronics, smart-home gadgets, outdoor gear, or high-ticket lifestyle products, five lessons from EcoFlow’s Japan trajectory transfer directly to an overseas brand’s launch plan.',
        ],
        lessons: {
          caption: 'Five Japan market entry lessons from EcoFlow',
          items: [
            {
              title: '1. Treat Makuake as a retail proof engine, not a one-off sale',
              text: 'EcoFlow used Makuake to measure demand, collect public Japanese buyer comments, and create headline numbers that made electronics retailers and distributors take notice.',
            },
            {
              title: '2. Pair crowdfunding with Japanese creator demos',
              text: 'EcoFlow’s November 2019 press release specifically credited Japanese YouTuber reviews for accelerating early backer growth. High-ticket hardware needs hands-on Japanese video proof, not just translated spec sheets.',
            },
            {
              title: '3. Solve after-sales support before pitching stores',
              text: 'Japanese buyers and retail chains hesitate on overseas electronics if warranty and repair paths look unclear. Offering official Japanese support to Makuake backers from day one removes a major trust barrier.',
            },
            {
              title: '4. Localize around Japanese living spaces and daily appliances',
              text: 'Translate specs into Japanese life: does it fit in a Tokyo closet, and will it run a rice cooker or hair dryer in a blackout? Concrete household scenarios outperform raw technical jargon.',
            },
            {
              title: '5. Plan for a multi-year channel and category climb',
              text: 'Even after seven years and ~30% market share, EcoFlow still invests simultaneously in branding, product, service, and retail channels. Expect Japan to reward steady compounding rather than a single launch spike.',
            },
          ],
        },
        checklist: {
          title: 'Pre-launch checklist for overseas hardware & gadget brands entering Japan',
          items: [
            'Verify mandatory Japanese safety and wireless compliance early (PSE for AC/battery products, Giteki for Bluetooth/Wi-Fi).',
            'Decide whether a Makuake pre-sale fits your product to build initial Japanese reviews, PR hooks, and retail proof.',
            'Line up hands-on Japanese YouTube, Instagram, and TikTok creators before your campaign or marketplace launch goes live.',
            'Publish a clear Japanese-language warranty, return, and customer support flow before driving paid traffic.',
            'Translate product benefits into Japanese household scenarios (apartment footprint, quiet operation, disaster backup, or daily savings).',
          ],
        },
        callout: {
          kind: 'tip',
          title: 'Related guides for hardware and crowdfunding launches in Japan',
          text: 'Planning a gadget or electronics launch? Read our guides on [launching on Makuake as an overseas brand](/en/faise-japan/guide/makuake-japan-launch), [PSE and Giteki certification in Japan](/en/faise-japan/guide/pse-giteki-japan), and [selling on Amazon Japan as an overseas brand](/en/faise-japan/guide/sell-on-amazon-japan).',
        },
      },
      {
        h2: '6. How Faise Japan can help you run a similar Japan launch',
        gist: 'We act as your marketing team in Tokyo for crowdfunding, creators, ads, localization and online sales. You keep control of the product and the channels.',
        photos: [{ key: 'caseEarbuds', caption: 'For an AI translation earbuds brand, a crowdfunding pre-sale raised ¥32.4M.' }],
        body: [
          '**Short answer: You do not need to build a full Tokyo subsidiary before proving demand. Faise Japan acts as your local marketing team in Tokyo—handling Japanese crowdfunding PR, creator campaigns, paid media, localization, and e-commerce growth while you keep full control of your product and channels.**',
          '[Faise Japan](/en/faise-japan) is a founder-led marketing partner in Tokyo for overseas consumer brands, led by founder Haruto Fukunaga (former Executive Director of Marketing at Katana for Immersive Fort Tokyo, ex-Sony). We do not buy inventory or lock brands into exclusive distributor agreements; instead, we run the Japanese marketing engine that turns a great product into local demand.',
          'Our hands-on work in Japan includes hardware, gadgets, and crowdfunding launches—such as a [portable power station creator campaign](/en/faise-japan/case-studies/power-station) that coordinated **100+ Japanese creators, generated 50M+ views, and lowered CPA by 28%**, an [AI translation earbuds crowdfunding pre-sale](/en/faise-japan/case-studies/translation-earbuds) that raised **¥32.4M from 630 backers**, and the [Cyspera launch](/en/faise-japan/case-studies/skincare-launch) that sold **10,000+ units within six months**. For that launch work, see [PR and crowdfunding](/en/faise-japan/services/japan-pr-crowdfunding).',
          'There are two ways overseas brands work with us:',
        ],
        list: [
          '**3-Month Japan Growth Plan:** One team plans and runs your marketing in Japan. Month 1 is strategy and set-up, month 2 is execution and month 3 is optimization. The mix depends on your stage, goals and budget.',
          '**Project-Based Services:** A single service, scoped and quoted per project, such as a creator campaign, a Japanese product page, a press release or a crowdfunding launch.',
        ],
        callout: {
          kind: 'point',
          title: 'Talk to us about your Japan launch',
          text: 'Share your product and current Japan status on our [Faise Japan page](/en/faise-japan#book). We will reply within 2 business days.',
        },
      },
      {
        h2: '7. Sources and photo credits',
        body: [
          'All facts and figures in this article are drawn from publicly available Japanese press releases and media interviews:',
        ],
        list: [
          'Makuake, Inc. press release (Dec 26, 2019): [Portable power station EFDELTA sets Makuake all-time funding record](https://www.makuake.co.jp/1289/)',
          'Makuake, Inc. press release (Jul 21, 2021): [EcoFlow DELTA Pro sets fastest ¥100M record in 6 hours on Makuake; cites EFDELTA ¥280M+ and RIVER 600 ¥500M+](https://www.makuake.co.jp/2330/)',
          'EcoFlow Technology Japan Inc. / PR TIMES (Nov 21, 2019): [EFDELTA Japan debut on Makuake, ¥58M in 5 days, YouTuber reviews, and authorized dealer program](https://prtimes.jp/main/html/rd/p/000000002.000050601.html)',
          'EcoFlow Technology Japan Inc. / PR TIMES (Apr 23, 2020): [EFDELTA general retail and EC pre-orders following ¥280M+ crowdfunding](https://prtimes.jp/main/html/rd/p/000000005.000050601.html)',
          'EcoFlow Technology Japan Inc. / PR TIMES (Oct 26, 2020): [RIVER 600 series surpasses ¥400M on Makuake](https://prtimes.jp/main/html/rd/p/000000008.000050601.html)',
          'EcoFlow Technology Japan Inc. / PR TIMES (Jul 21, 2021): [EcoFlow DELTA Pro breaks ¥100M in under 6 hours on Makuake](https://prtimes.jp/main/html/rd/p/000000018.000050601.html)',
          'EcoFlow Technology Japan Inc. / PR TIMES (Dec 23, 2024): [Disaster-equipment lending agreement with Koto City, Tokyo](https://prtimes.jp/main/html/rd/p/000000151.000050601.html)',
          'Business Insider Japan Brand Studio (Apr 23, 2026): [Interview with EcoFlow Japan Country Manager Paul Liu on market share, bousai shift, LFP, X-Boost, and compact localization](https://www.businessinsider.jp/article/2604-ecoflow-technology-japan-portable-power-station/)',
          'ITmedia PC USER (Apr 1, 2026): [EcoFlow Japan 7th-anniversary briefing on local positioning and four growth pillars](https://www.itmedia.co.jp/pcuser/articles/2604/01/news072.html)',
          'Photos (all Pexels License, free for commercial use): Thumbnail by [Đỗ Minh Hà Tuấn / Pexels](https://www.pexels.com/photo/serene-sunrise-camping-near-misty-forest-29709715/); Body 1 by [Nothing Ahead / Pexels](https://www.pexels.com/photo/portable-solar-panels-on-dried-earth-surface-38601664/); Body 2 by [Lisa Anna / Pexels](https://www.pexels.com/photo/interior-of-a-modern-minimalist-apartment-19889118/).',
        ],
      },
    ],
    faq: [
      {
        q: 'How did EcoFlow first enter the Japanese market?',
        a: 'EcoFlow entered Japan in November 2019 by launching its EFDELTA portable power station on Japanese crowdfunding platform Makuake as a test-marketing campaign. It raised over ¥280 million while EcoFlow Technology Japan simultaneously launched an authorized dealer program and local after-sales support.',
      },
      {
        q: 'Why did Makuake work so well for EcoFlow in Japan?',
        a: 'Makuake attracts Japanese early adopters willing to pre-order innovative hardware, and EcoFlow paired its campaigns with hands-on Japanese YouTuber reviews and clear local warranty support. The record totals—¥280M+ for EFDELTA, ¥500M+ for RIVER 600, and ¥100M in under 6 hours for DELTA Pro—created strong social proof for later retail and e-commerce expansion.',
      },
      {
        q: 'What changed EcoFlow’s customer base in Japan after 2024?',
        a: 'According to Japan Country Manager Paul Liu in an April 2026 Business Insider Japan Brand Studio interview, disaster-preparedness (bousai) demand surged after the January 2024 Noto Peninsula earthquake. That expanded buyers beyond middle-aged and older male outdoor and gadget enthusiasts to include women, younger households, and corporate backup buyers.',
      },
      {
        q: 'Do overseas hardware brands need certifications before selling electronics in Japan?',
        a: 'Yes. Products with AC power, rechargeable lithium-ion batteries, or wireless modules typically require Japanese compliance such as PSE (Electrical Appliances and Materials Safety Act) and Giteki (technical conformity for Bluetooth/Wi-Fi). Always confirm exact requirements with a qualified compliance specialist before shipping inventory.',
      },
      {
        q: 'Was Faise Japan involved in EcoFlow’s Japan launch?',
        a: 'No. Faise Inc. has no relationship, involvement, or affiliation with EcoFlow Technology or EcoFlow Technology Japan Inc. This article is an independent analysis based solely on public press releases and media interviews. If you are an overseas brand planning your own Japan launch, you can send us a message on the Faise Japan page.',
      },
    ],
  },
  {
    slug: 'japan-ecommerce-channels-comparison',
    goal: 'sell',
    title: 'Japan E-Commerce & Crowdfunding Channels Compared (2026–2027 Reference Matrix)',
    h1: 'Japan e-commerce and crowdfunding channels compared: 2026–2027 reference matrix for overseas brands',
    description:
      'Side-by-side comparison of Amazon Japan, Rakuten Ichiba, Qoo10 Japan, Yahoo! Shopping, Makuake, and Shopify D2C using METI’s FY2025 e-commerce survey and verified 2026–2027 official platform fee schedules.',
    lead: 'Which channel first: Amazon, Rakuten, Qoo10, Yahoo! Shopping, Makuake or your own store? This guide puts the official fees and entry rules of all six next to each other, including Rakuten’s 2027 change.',
    summary: [
      'Japan’s online shopping market reached **¥27.6 trillion in 2025**, but only **9.8%** of goods are bought online.',
      'Amazon and Qoo10 are the easiest to join from abroad. Rakuten and Yahoo! ask for more.',
      'Rakuten’s standard plan goes from ¥65,000 to **¥90,000 a month** in February 2027.',
    ],
    summaryVariant: 'cards',
    closing: {
      title: 'Key takeaways',
      items: [
        'Start with channel fit, not platform hype — Match your first channel to entity status, category penetration, and whether you need demand validation (Makuake) or search capture (Amazon Japan).',
        'Model 2027 fees before signing annual contracts — Rakuten’s February 2027 monthly fee revision and Yahoo! Shopping’s ¥10,000 monthly fee materially change breakeven volume for early-stage stores.',
        'Treat marketplaces as traffic engines and D2C as margin capture — Most overseas brands struggle on standalone Shopify stores in Japan until marketplaces, influencers, or crowdfunding build branded search.',
        'Verify compliance and logistics first — PSE/Giteki, cosmetics/PMDA rules, Japanese customer support, and domestic fulfillment (FBA or 3PL) determine whether a channel scales smoothly.',
      ],
    },
    published: '2026-12-25',
    updated: '2026-12-28',
    cover: { type: 'typographic' },
    thumbnail: {
      src: '/images/guide/en/thumbs/japan-ecommerce-channels-comparison.jpg',
      alt: 'Daytime aerial view of the Tokyo skyline with Tokyo Skytree rising above commercial and residential districts under a clear blue sky',
      credit: 'Photo: Rin Gakusho / Pexels',
      sourceLabel: 'Pexels',
      sourceUrl: 'https://www.pexels.com/photo/cityscape-of-tokyo-20378121/',
    },
    sections: [
      {
        h2: '1. Japan e-commerce market benchmarks (METI FY2025 official data)',
        gist: 'Start with the size of the market. These are the official figures from Japan’s Ministry of Economy, Trade and Industry for 2025, published in October 2026.',
        body: [
          'Before comparing individual sales channels, overseas decision-makers need a reliable baseline for the size and maturity of Japan’s online retail market. Japan’s Ministry of Economy, Trade and Industry (METI) publishes the definitive annual benchmark in its E-Commerce Market Survey (released October 21, 2026 and updated November 11, 2026 for calendar year 2025).',
          'According to METI, Japan’s domestic B2C e-commerce market expanded to **¥27.6 trillion in 2025** (up 5.5% from ¥26.1 trillion in 2024 and ¥24.8 trillion in 2023). Overall B2C merchandise EC penetration (EC-ka-ritsu) stood at **9.80%**, meaning more than 90% of retail goods still move offline—yet online share is already mature in electronics, home goods, and media.',
          'METI also tracks consumer-to-consumer (C2C) e-commerce, which reached **¥2.687 trillion in 2025** (+6.34% YoY). For overseas brands, that secondary market matters because Japanese shoppers frequently check resale value and peer reviews before buying unfamiliar foreign brands.',
        ],
        facts: {
          caption: 'Official Japan e-commerce benchmarks (CY2025, METI FY2025 Survey)',
          items: [
            {
              value: '¥27.6 trillion',
              label: 'Japan domestic B2C-EC market size (+5.5% YoY)',
              source: 'METI FY2025 E-Commerce Market Survey',
              href: 'https://www.meti.go.jp/press/2026/10/20261021001.html',
            },
            {
              value: '9.80%',
              label: 'B2C merchandise EC penetration rate (+0.02 pt YoY)',
              source: 'METI FY2025 E-Commerce Market Survey',
              href: 'https://www.meti.go.jp/press/2026/10/20261021001.html',
            },
            {
              value: '¥560.1 trillion',
              label: 'Japan domestic B2B-EC market size (45.9% EC ratio)',
              source: 'METI FY2025 E-Commerce Market Survey',
              href: 'https://www.meti.go.jp/press/2026/10/20261021001.html',
            },
            {
              value: '¥2.687 trillion',
              label: 'Japan domestic C2C-EC market size (+6.34% YoY)',
              source: 'METI FY2025 E-Commerce Market Survey',
              href: 'https://www.meti.go.jp/press/2026/10/20261021001.html',
            },
          ],
        },
        table: {
          caption: 'Top B2C merchandise e-commerce categories and high-penetration sectors in Japan (CY2025, METI)',
          head: ['Category', '2025 Market Size / Penetration', 'Strategic Implication for Overseas Brands'],
          rows: [
            ['Food, beverages & alcohol', '¥3.3332 trillion (largest merchandise segment)', 'High repeat potential, but strict Japanese food labeling, import inspection, and shelf-life rules apply.'],
            ['Apparel & fashion accessories', '¥2.8941 trillion', 'Size localization, fit imagery, and hassle-free domestic returns are decisive for conversion.'],
            ['Home appliances, AV, PCs & peripherals', '¥2.8829 trillion | 43.08% EC penetration', 'Strongest online readiness for hardware; Makuake-to-Amazon paths work well once PSE/Giteki compliance is cleared.'],
            ['Household goods, furniture & interior', '¥2.6258 trillion | 31.73% EC penetration', 'High EC adoption; compact sizing for Japanese apartments and local warranty support improve reviews.'],
            ['Books, video & music software', '57.93% EC penetration (highest ratio)', 'Demonstrates high Japanese consumer comfort with online ordering when product specs are standardized.'],
          ],
        },
        image: {
          src: '/images/guide/en/japan-ecommerce-channels-comparison/tokyo-bay-skyline.jpg',
          alt: 'Aerial daylight view of Tokyo’s commercial bayfront district and Tokyo Bay under a clear blue sky',
          caption: 'Japan’s ¥27.6 trillion B2C e-commerce market sits alongside a massive offline retail economy—making channel sequencing critical for overseas entrants.',
          width: 1600,
          height: 1068,
          creditText: 'Photo: Kuma Jio / Pexels',
          creditUrl: 'https://www.pexels.com/photo/aerial-urban-view-of-tokyo-skyline-31416353/',
          licenseUrl: 'https://www.pexels.com/license/',
        },
      },
      {
        h2: '2. Master comparison matrix: 6 Japan e-commerce & crowdfunding channels (2026–2027)',
        gist: 'Six channels, six different ways of charging, and different rules on who may sell.',
        photos: [{ key: 'onlineCart' }],
        body: [
          'Overseas brands entering Japan typically evaluate six core online channels: **Amazon Japan**, **Rakuten Ichiba**, **Qoo10 Japan**, **Yahoo! Shopping**, **Makuake**, and **Direct D2C (Shopify)**. Each operates under a distinct commercial model, entity rulebook, and customer acquisition dynamic.',
          'The matrix below compiles verified fee structures and overseas-seller eligibility directly from each platform’s official documentation as of late December 2026, including Rakuten Ichiba’s confirmed February 2027 fee revision. All yen figures exclude Japanese consumption tax unless noted.',
        ],
        table: {
          caption: 'Japan e-commerce & crowdfunding channel comparison matrix (verified official schedules, 2026–2027)',
          head: ['Channel', 'Fixed Monthly Fee', 'Sales / Referral Commission', 'Overseas Entity Without Japan Subsidiary?', 'Best-Fit Stage & Category'],
          rows: [
            [
              'Amazon Japan',
              '¥4,900/mo (Professional, excl. tax) or ¥100/unit (Individual)',
              'Mostly 5%–15.4% by category (excl. tax); FBA shipping & storage separate',
              'Yes — overseas companies can register directly (Importer of Record required for FBA imports)',
              'First evergreen storefront for search-driven categories: gadgets, home, beauty, supplements',
            ],
            [
              'Rakuten Ichiba',
              'Through Jan 2027: ¥25,000–¥130,000/mo; From Feb 1, 2027: ¥34,000–¥181,000/mo (excl. tax)',
              'System usage fee + payment/point fees vary by plan & sales volume',
              'Limited — Ichiba Basic Shop Open Plan (¥90,000/mo from Feb 2027) supports eligible overseas merchants; other plans require Japan-incorporated entity',
              'Scale-up channel for brands ready to invest in Japanese store design, point campaigns, and repeat buyers',
            ],
            [
              'Qoo10 Japan (eBay Japan)',
              '¥0 initial / ¥0 monthly fixed fee',
              '6%–10% by category (includes card payment fee; consumption tax applies to fee)',
              'Yes — open to overseas companies and individuals (excluding OFAC-sanctioned regions); supports overseas bank payouts',
              'Beauty, K-beauty, fashion, lifestyle, and Mega-Wari (Mega Sale) promotional campaigns',
            ],
            [
              'Yahoo! Shopping Japan',
              '¥0 initial / ¥10,000/mo system usage fee',
              'Store point cost + payment processing (e.g., ~3% for PayPay Card/Balance) + affiliate/campaign fees',
              'No — official FAQ specifies Japan-registered legal entities only (even when shipping from overseas)',
              'Incremental domestic reach for brands with a Japanese subsidiary or local retail distributor',
            ],
            [
              'Makuake (Crowdfunding)',
              '¥0 initial / ¥0 monthly fixed fee',
              '20% of total pre-order amount (excl. tax; includes payment processing)',
              'Possible via approved overseas application or Japanese partner; strict legal, safety & curator review applies',
              'Pre-launch test marketing for innovative hardware, design goods, and new-to-Japan products',
            ],
            [
              'Direct D2C (e.g., Shopify)',
              'Basic $29–$39/mo, Grow $89–$105/mo, Advanced $359–$399/mo (USD)',
              'Payment processing fees (e.g., from 2.5%–2.9% + fixed fee depending on plan/gateway)',
              'Yes — global storefront possible, but local payment methods & Japanese legal notices (Tokushoho) are needed',
              'Brand storytelling and margin capture once paid ads, influencers, or marketplaces create branded demand',
            ],
          ],
        },
        callout: {
          kind: 'caution',
          title: 'Three 2026–2027 fee changes that break outdated Japan launch spreadsheets',
          items: [
            '**Rakuten Ichiba’s February 1, 2027 monthly fee hike:** On September 17, 2026, Rakuten Group announced higher monthly fixed fees across every store plan (up roughly 36%–39%), while making CSV bulk product editing (previously ¥10,000/month) free starting January 2027.',
            '**Yahoo! Shopping is no longer ¥0/month:** While initial setup remains ¥0, Yahoo! Shopping’s official store-opening guide now lists a ¥10,000 monthly system usage fee in addition to payment and point costs.',
            '**Makuake’s 20% commission rate:** Since July 2024 applications, Makuake’s standard fee is 20% (excl. tax, payment fee included), up from the legacy 18.2% figure still quoted in older blog posts.',
          ],
        },
      },
      {
        h2: '3. Deep dive on Rakuten Ichiba’s February 2027 fee revision',
        gist: 'Planning for 2027? Use Rakuten’s new rates. The basic store fees change on **Monday, February 1, 2027**.',
        photos: [{ key: 'yen' }],
        body: [
          'Because Rakuten Ichiba is frequently shortlisted alongside Amazon Japan, overseas brands budgeting for 2027 should use Rakuten’s newly published rates rather than legacy agency decks. On September 17, 2026, Rakuten Group announced a revision to Basic Store Fees effective **Monday, February 1, 2027**, citing infrastructure costs and new AI merchant tools including Rakuten AI for RMS.',
          'Crucially for overseas companies, Rakuten’s notice reiterates that **plans other than the Ichiba Basic Shop Open Plan are available to Japan-incorporated businesses only**. For a foreign brand opening directly without a Japanese subsidiary, the baseline fixed fee moves from ¥65,000/month to **¥90,000/month (excl. tax)**—or ¥1.08 million per year before ads, creative production, or fulfillment.',
        ],
        table: {
          caption: 'Rakuten Ichiba monthly fixed fee (Basic Store Fee) revision schedule — effective Feb 1, 2027 (excl. tax)',
          head: ['Store Plan', 'Through Jan 31, 2027', 'From Feb 1, 2027', 'Overseas Entity Eligibility'],
          rows: [
            ['Ichiba Basic Shop Open Plan', '¥65,000 / month', '¥90,000 / month', 'Available to eligible overseas merchants'],
            ['Ganbare! Plan', '¥25,000 / month', '¥34,000 / month', 'Japan-incorporated businesses only'],
            ['Standard Plan', '¥65,000 / month', '¥90,000 / month', 'Japan-incorporated businesses only'],
            ['Mega Shop Plan', '¥130,000 / month', '¥181,000 / month', 'Japan-incorporated businesses only'],
          ],
        },
        callout: {
          kind: 'tip',
          title: 'Transitional billing rule for accounts opened before February 2027',
          text: 'Per Rakuten’s September 17, 2026 notice, merchants whose accounts open between February 1, 2026 and January 31, 2027 continue paying the pre-revision fee during the transitional period from February 1 to May 31, 2027, with the revised fee applying from June 1, 2027 onward. For deeper platform tactics, see our [Rakuten Ichiba guide for overseas brands](/en/faise-japan/guide/sell-on-rakuten-japan) and [Amazon Japan vs. Rakuten comparison](/en/faise-japan/guide/amazon-japan-vs-rakuten-for-overseas-brands).',
        },
      },
      {
        h2: '4. Recommended channel sequence for overseas brands entering Japan',
        gist: 'The biggest mistake is opening three marketplaces and an online store at the same time. Each one needs its own content, calendar and customer service.',
        body: [
          'The biggest mistake foreign founders make is launching on three marketplaces plus a localized Shopify site simultaneously. Each Japanese platform demands its own creative conventions, customer-service workflows, promotional calendar, and review flywheel.',
          'Across the Japan market-entry cases we analyze—from hardware brands like [EcoFlow using Makuake as a launchpad](/en/faise-japan/guide/ecoflow-japan-success-case) to [Korean cosmetics brands scaling via Qoo10 and social proof](/en/faise-japan/guide/korean-cosme-japan-success-case)—the strongest performers sequence channels deliberately rather than spreading budget thin.',
        ],
        flow: {
          caption: 'Typical 4-stage Japan e-commerce channel progression for overseas brands',
          items: [
            { title: '1. Validate', text: 'Makuake (for novel hardware/design) or focused Amazon/Qoo10 test' },
            { title: '2. Capture Search', text: 'Amazon Japan with FBA, localized A+ content, and initial reviews' },
            { title: '3. Scale Malls', text: 'Qoo10 Mega-Wari or Rakuten Ichiba once unit economics are proven' },
            { title: '4. Own & Expand', text: 'Shopify D2C + Japanese retail distribution backed by EC sales data' },
          ],
        },
        quote: 'Japanese marketplaces are not interchangeable storefronts; they are distinct stages of demand creation, search capture, and loyalty retention.',
        steps: [
          {
            title: 'Step 1: Check entity & compliance constraints first',
            text: 'If you do not have a Japanese subsidiary (KK/GK) or local distributor, Yahoo! Shopping and Rakuten’s domestic plans are off the table on day one. Start with channels that accept overseas entities (Amazon Japan, Qoo10 Japan, Shopify, or Makuake with an approved structure) while confirming product regulations such as [PSE and Giteki certification](/en/faise-japan/guide/pse-giteki-japan) or cosmetics import rules.',
          },
          {
            title: 'Step 2: Match your category to shopper intent',
            text: 'New-to-Japan gadgets, home tech, and distinctive lifestyle products often generate early proof and PR through [Makuake crowdfunding](/en/faise-japan/guide/makuake-japan-launch). Beauty, skincare, and trend-driven fashion frequently gain faster initial traction on **Qoo10 Japan** paired with Instagram/TikTok creators. Search-led everyday goods usually start on [Amazon Japan](/en/faise-japan/guide/sell-on-amazon-japan).',
          },
          {
            title: 'Step 3: Solve domestic fulfillment before buying media',
            text: 'Japanese shoppers expect fast, trackable domestic shipping and clean packaging. Using **Fulfillment by Amazon (FBA)** or a vetted Japanese 3PL reduces delivery anxiety and protects review scores far more effectively than increasing ad spend on slow cross-border shipping.',
          },
          {
            title: 'Step 4: Pair your storefront with external Japanese demand',
            text: 'No Japanese marketplace automatically hands traffic to an unknown overseas brand. Plan a coordinated launch combining [Japanese influencer marketing](/en/faise-japan/guide/influencer-marketing-japan), Instagram content, and platform-native ads so early shoppers arrive with social proof.',
          },
        ],
        image: {
          src: '/images/guide/en/japan-ecommerce-channels-comparison/ecommerce-shipping-boxes.jpg',
          alt: 'Five plain brown cardboard shipping boxes neatly stacked on a light wooden shelf against a white brick wall',
          caption: 'Clean domestic fulfillment, predictable delivery timelines, and Japanese-language customer support directly protect marketplace review scores.',
          width: 1600,
          height: 1067,
          creditText: 'Photo: Ayrat / Pexels',
          creditUrl: 'https://www.pexels.com/photo/photograph-of-brown-cardboard-boxes-12354555/',
          licenseUrl: 'https://www.pexels.com/license/',
        },
      },
      {
        h2: '5. Four structural realities overseas brands often underestimate',
        photos: [{ key: 'warehouse' }],
        body: [
          'Even with accurate fee tables, international teams regularly miscalculate what it takes to convert Japanese online shoppers. These four operational realities apply across every channel in the matrix.',
        ],
        lessons: {
          caption: 'Core operational realities of Japan e-commerce',
          items: [
            {
              title: 'Standalone D2C rarely works without trust anchors',
              text: 'Japanese consumers hesitate to enter credit card details on an unfamiliar foreign Shopify site. Having an official Amazon Japan, Qoo10, or Makuake presence—plus Japanese-language reviews—dramatically lowers perceived risk.',
            },
            {
              title: 'Page density and visual proof beat minimal copy',
              text: 'On Rakuten, Qoo10, and Makuake especially, shoppers expect rich vertical product pages showing dimensions, materials, usage steps, comparison charts, and warranty terms in natural Japanese.',
            },
            {
              title: 'Promotional calendars drive huge sales spikes',
              text: 'Rakuten Super Sale, Qoo10 Mega-Wari, Amazon Prime Day, and Black Friday concentrate buyer attention. Inventory planning and creator seeding should be scheduled weeks ahead of those tentpole events.',
            },
            {
              title: 'Japanese customer service is a conversion lever',
              text: 'Prompt, polite Japanese responses to pre-purchase questions, shipping inquiries, and warranty claims directly influence star ratings—which in turn govern organic rank across Amazon, Rakuten, and Qoo10.',
            },
          ],
        },
      },
      {
        h2: '6. Pre-launch Japan e-commerce channel readiness checklist',
        gist: 'Go through these ten points before you open an account. If more than three are open, fix those first.',
        body: [
          'Before opening a seller account or signing an agency retainer, run your product and team through this 10-point readiness check. If more than three items are unresolved, address those gaps before paying fixed monthly platform fees.',
        ],
        checklist: {
          title: '10-point Japan EC & crowdfunding readiness checklist',
          items: [
            '**Entity & Importer of Record (IOR):** Confirm whether you will sell via an overseas entity, a Japan subsidiary, or a local partner/IOR.',
            '**Regulatory & safety clearance:** Verify PSE/Giteki (electronics/wireless), PMDA/cosmetics importer licensing (beauty), or Food Sanitation Act labeling (food/supplements) before shipping stock.',
            '**Landed-cost & 2027 fee model:** Include customs duty, 10% consumption tax, domestic 3PL/FBA fees, platform referral/point fees, and Rakuten’s Feb 2027 fixed fee if applicable.',
            '**Hero SKU selection:** Focus initial launch budget on 1–5 hero SKUs with clear differentiation rather than translating a 100-SKU catalog.',
            '**Native Japanese localization:** Translate and culturally adapt titles, search keywords, vertical infographics, packaging inserts, and warranty cards (never raw machine translation).',
            '**Domestic fulfillment plan:** Confirm FBA prep or Japanese 3PL warehouse terms, return address in Japan, and standard 1–3 day delivery coverage.',
            '**Payment & Tokushoho compliance:** Ensure local payment methods (credit cards, convenience store / Konbini, PayPay, carrier billing where supported) and Japanese Commercial Transactions Act disclosures are ready.',
            '**Japanese customer support workflow:** Define response SLAs, polite Japanese templates, and defect/return handling before the first order arrives.',
            '**External traffic & social proof plan:** Line up Japanese Instagram/TikTok/YouTube creators and platform ad budgets to seed initial reviews during launch month.',
            '**Channel-to-retail roadmap:** Decide how early Makuake, Amazon, or Qoo10 sales data will be packaged later for Japanese offline retail buyers or distributors.',
          ],
        },
        takeaways: {
          title: 'Need a tailored channel plan for your category?',
          items: [
            'Faise Japan (Faise Inc., Tokyo) supports overseas brands with **Japan market-entry strategy, Amazon Japan / Rakuten / Makuake launch support, Japanese Instagram management, influencer casting and campaigns, and paid media**.',
            'Led by founder Haruto Fukunaga (formerly Executive Director of Marketing at Katana Marketing for Immersive Fort Tokyo, and previously in sales and retail marketing at Sony), our team helps foreign brands choose the right first channel and build full-funnel demand in Japan.',
            'Review our [Japan e-commerce market entry guide](/en/faise-japan/guide/japan-ecommerce-market-entry), see [Amazon Japan and Rakuten marketing](/en/faise-japan/services/amazon-japan-rakuten) and [grow sales in Japan](/en/faise-japan/grow-sales-in-japan), explore [Faise Japan services](/en/faise-japan), or [get in touch](/en/faise-japan#book) to discuss your category and timeline. A published store result is [Luxora](/en/faise-japan/case-studies/luxora).',
          ],
        },
      },
      {
        h2: '7. Sources and official references',
        body: [
          'All market statistics, fee schedules, and eligibility rules in this reference guide are compiled exclusively from official primary sources verified in December 2026. Platform terms and fees are subject to change; confirm live schedules with each platform before signing contracts.',
        ],
        list: [
          'Ministry of Economy, Trade and Industry (METI), "Results of FY2025 E-Commerce Market Survey" (令和7年度電子商取引に関する市場調査, published October 21, 2026; updated November 11, 2026): https://www.meti.go.jp/press/2026/10/20261021001.html',
          'Amazon Japan Seller Central, "Selling Plans, Shipping Fees and Cost Calculator" (official English pricing page, accessed December 2026): https://sell.amazon.co.jp/en/pricing',
          'Rakuten Group, Inc., "Notice of New Rakuten Ichiba Initiatives and Monthly Fixed Fee (Basic Store Fee) Revision" (September 17, 2026, effective February 1, 2027): https://www.rakuten.co.jp/ec/sellinjapan/ichiba_notice_202608',
          'Rakuten Ichiba, "Sell on Japan’s #1 Online Shopping Mall" (official overseas merchant portal, accessed December 2026): https://www.rakuten.co.jp/ec/sellonjapan/',
          'Qoo10 Japan (eBay Japan) — Qoo10 University, "Fees / Cost" and "FAQ" (official seller fee schedule and overseas registration FAQ, accessed December 2026): https://university.qoo10.jp/cost/ and https://university.qoo10.jp/faq/',
          'LY Corporation — Yahoo! Shopping Business, "Store Opening Introduction" and "FAQ" (official ¥10,000 monthly system fee and Japan-registered entity requirement, accessed December 2026): https://business-ec.yahoo.co.jp/shopping/introduction/ and https://business-ec.yahoo.co.jp/shopping/question/',
          'Makuake, Inc., "Notice of Fee Revision for Project Creators" (手数料改定のお知らせ, June 21, 2024; 20% excl. tax effective July 22, 2024 applications): https://www.makuake.co.jp/4307/',
          'Shopify, "Shopify Pricing Plans" (official pricing page, accessed December 2026): https://www.shopify.com/jp/pricing',
          'Photography credits (all Pexels License, https://www.pexels.com/license/): Rin Gakusho (Tokyo skyline thumbnail, https://www.pexels.com/photo/cityscape-of-tokyo-20378121/), Kuma Jio (Tokyo bayfront aerial, https://www.pexels.com/photo/aerial-urban-view-of-tokyo-skyline-31416353/), and Ayrat (cardboard shipping boxes, https://www.pexels.com/photo/photograph-of-brown-cardboard-boxes-12354555/).',
        ],
      },
    ],
    faq: [
      {
        q: 'Which Japanese e-commerce platform is easiest for an overseas company without a Japan subsidiary?',
        a: 'Amazon Japan and Qoo10 Japan are the most accessible marketplaces for foreign entities without a Japanese subsidiary. Amazon Japan allows overseas registration directly (¥4,900/month excl. tax for Professional, plus category referral fees of mostly 5%–15.4%, though an Importer of Record is needed to ship inventory into FBA). Qoo10 Japan charges ¥0 monthly fixed fees and 6%–10% category commissions and accepts overseas companies directly.',
      },
      {
        q: 'How much does Rakuten Ichiba cost for overseas brands in 2027?',
        a: 'According to Rakuten Group’s September 17, 2026 notice, monthly fixed fees increase effective February 1, 2027. The Ichiba Basic Shop Open Plan—the plan available to eligible overseas merchants—rises from ¥65,000 to ¥90,000 per month (excl. tax), alongside variable system usage, payment, and point fees. Domestic plans (Ganbare! ¥34,000, Standard ¥90,000, Mega Shop ¥181,000 from Feb 2027) require a Japan-incorporated business.',
      },
      {
        q: 'Is Yahoo! Shopping Japan still free to open and run?',
        a: 'Initial store opening remains ¥0, but Yahoo! Shopping’s official business site lists a ¥10,000 monthly system usage fee after opening, plus payment processing fees (around 3% for PayPay Card/Balance), store point costs, and affiliate/campaign fees. In addition, Yahoo! Shopping’s official FAQ states that only Japan-registered legal entities can open a store.',
      },
      {
        q: 'When should an overseas brand launch on Makuake instead of going straight to Amazon Japan?',
        a: 'Makuake works best for innovative, story-driven, or new-to-Japan products—especially consumer hardware, design goods, and functional lifestyle items—where pre-order validation, PR coverage, and early Japanese reviews matter. Makuake charges ¥0 upfront and 20% (excl. tax, including payment fees) of total pre-orders, making it a strong test-marketing launchpad before moving into Amazon Japan and offline retail.',
      },
      {
        q: 'Should an overseas brand launch in Japan with a standalone Shopify D2C store?',
        a: 'Usually not as your only day-one channel. Because Japanese shoppers are cautious about buying unfamiliar foreign brands on standalone websites, most overseas brands perform better by first establishing trust and reviews on Amazon Japan, Qoo10 Japan, or Makuake, then layering in a Japanese Shopify store once branded search and repeat demand grow.',
      },
      {
        q: 'How big is Japan’s B2C e-commerce market according to official government data?',
        a: 'According to METI’s FY2025 E-Commerce Market Survey (published October 2026), Japan’s domestic B2C e-commerce market reached ¥27.6 trillion in 2025 (+5.5% YoY), with an overall merchandise EC penetration rate of 9.80%. Penetration is substantially higher in books/media (57.93%), home appliances and PCs (43.08%), and household goods and furniture (31.73%).',
      },
    ],
  },
  {
    slug: 'gong-cha-japan-success-case',
    goal: 'cases',
    title: 'How Gong cha Won in Japan: Lessons for Overseas Brands',
    h1: 'How Gong cha won in Japan: post-boom repositioning, digital UX, and retail lessons for overseas brands',
    description:
      'Taiwanese tea café brand Gong cha entered Japan in 2015, survived the end of the 2019 tapioca boom, and grew to 200+ stores and 30.12 million annual visits. Faise Japan breaks down five reusable Japan market entry lessons from public press releases and interviews.',
    lead: 'When Japan’s 2019 tapioca boom faded during COVID-19, many bubble-tea chains shrank or exited. Taiwanese tea brand Gong cha did the opposite: it grew to more than 200 stores and 30.12 million annual customer visits in Japan. Here is how it built durable demand.',
    note: 'Faise Inc. has no relationship, involvement, or affiliation with Gong cha or Gong cha Japan Co., Ltd.',
    summary: [
      'Entered Tokyo’s Harajuku–Omotesando district in **September 2015** and scaled past **200 stores in Japan** by its 2025 10th anniversary.',
      'Annual customer visits rose roughly **1.7× from 2019 to 2024**, reaching **30.12 million**, with a stated target of **60 million by 2028**.',
      'Sustained growth by anchoring as an **everyday specialty tea café**, removing ordering friction via **LINE mobile order & kiosks**, and adding **Seven-Eleven bottled tea** with Kirin Beverage.',
    ],
    summaryVariant: 'cards',
    closing: {
      title: 'Key takeaways',
      items: [
        'Anchor in a durable category, not a passing fad — Reclaiming its identity as an everyday specialty tea café let Gong cha keep growing after the 2019 tapioca boom ended.',
        'Build repeat behavior into the product itself — Adjustable sweetness, ice levels, and toppings turn a one-time novelty into a personalized daily habit.',
        'Remove queue and language friction digitally — Five-language self-order kiosks (~100 stores) and LINE-linked mobile ordering serve both Japanese regulars and inbound tourists.',
        'Capture first-party loyalty early — Unifying stamps into the My Gong cha program generated over 550,000 sign-ups within two weeks of launch.',
        'Use convenience stores for nationwide brand trial — Partnering with Kirin Beverage for Seven-Eleven exclusive PET bottles (21,956 stores) introduces the brand far beyond café trade areas.',
      ],
    },
    published: '2026-12-26',
    updated: '2026-12-26',
    cover: { type: 'typographic' },
    thumbnail: {
      src: '/images/guide/en/thumbs/gong-cha-japan-success-case.jpg',
      alt: 'Gong cha storefront inside a Japanese shopping mall with illuminated Gong cha signage, menu boards, and orderly red stanchions',
      credit: 'Photo: KKPCW / Wikimedia Commons (CC BY-SA 4.0)',
      sourceLabel: 'Wikimedia Commons',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Gong_cha_iias_Kasugai.jpg',
    },
    sections: [
      {
        h2: '1. Overview: from a 2015 Harajuku debut to 200+ stores and 30.12 million annual visits',
        gist: 'Gong cha’s Japan trajectory shows how an overseas consumer brand can turn a wave of viral attention into a multi-year repeat business.',
        body: [
          'Gong cha originated in Kaohsiung, Taiwan, in 2006, inspired by the historical tradition of presenting rare, high-quality tea to the emperor. After opening its first overseas store in Hong Kong in 2009, the brand expanded across Asia, Oceania, and North America, reaching roughly 1,000 stores globally by 2015.',
          'To enter Japan, Gong cha Japan Co., Ltd. was established on March 25, 2015, and opened its first Japanese store in Tokyo’s Harajuku–Omotesando area on September 27, 2015. The opening release emphasized fresh Taiwanese tea leaves such as Alishan oolong, strict brewing standards—including discarding brewed tea after four hours—and customizable sweetness, ice, and toppings at everyday café prices.',
          'During Japan’s 2019 tapioca boom, peak lines stretched up to three hours and accelerated store openings. When the boom subsided and COVID-19 hit in 2020–2021, sales dropped sharply, yet the brand rebuilt momentum: it reached 100 domestic stores in 2021 and surpassed 200 stores in Japan by its 10th anniversary in 2025, alongside more than 2,000 stores across roughly 30 countries worldwide.',
        ],
        facts: {
          items: [
            {
              value: 'Sept 27, 2015',
              label: 'First Japan store opened in Harajuku–Omotesando (21 indoor seats, 8 outdoor)',
              source: 'Gong cha Japan PR TIMES (2015)',
              href: 'https://prtimes.jp/main/html/rd/p/000000001.000014867.html',
            },
            {
              value: '200+ stores',
              label: 'Japan store network at the 2025 10th anniversary (up from 100 in 2021)',
              source: 'Gong cha Japan Brand Story',
              href: 'https://www.gongcha.co.jp/brand/',
            },
            {
              value: '30.12M visits',
              label: 'Annual Japan store visits in 2024 (~1.7× vs. 2019); 2028 target is 60M',
              source: 'Gong cha Japan PR TIMES (2025)',
              href: 'https://prtimes.jp/main/html/rd/p/000000319.000048503.html',
            },
            {
              value: '550,000+ members',
              label: 'My Gong cha loyalty registrations within 2 weeks of its May 2025 launch',
              source: 'Gong cha Japan PR TIMES (2025)',
              href: 'https://prtimes.jp/main/html/rd/p/000000319.000048503.html',
            },
          ],
        },
      },
      {
        h2: '2. The four phases of Gong cha’s Japan expansion (2015–2026)',
        gist: 'Public timelines and executive interviews show a clear sequence: flagship validation in Tokyo, regional hub expansion, post-boom repositioning, and omnichannel scale.',
        body: [
          'For overseas brands studying [how to enter the Japanese market](/en/faise-japan/guide/japan-market-entry), Gong cha’s decade in Japan is useful precisely because it was not a smooth straight line. Like many foreign lifestyle and beverage brands—including [Blue Bottle Coffee](/en/faise-japan/guide/blue-bottle-coffee-japan-success-case)—it started with a single culturally visible Tokyo neighborhood before scaling nationwide. For another overseas brand case study, see [How POP MART won in Japan](/en/faise-japan/guide/pop-mart-japan-success-case).',
          'What sets Gong cha apart is how it handled the post-hype trough. In a June 2025 PRESIDENT Online essay, President Jun Tsunoda (who joined in 2021 after leading Subway Japan) described arriving when the tapioca boom had ended and pandemic restrictions had pushed sales down. Rather than chasing another short-term dessert trend, leadership consolidated headquarters teams onto one floor in Shinbashi and aligned the organization around a single identity: a specialty tea café brand.',
        ],
        steps: [
          {
            title: 'Phase 1 (2015): Flagship entry in Harajuku–Omotesando',
            text: 'Established Gong cha Japan Co., Ltd. (March 2015) and launched a 29-seat flagship near Meiji-Jingumae Station (September 2015) with opening-week giveaways for the first 100 guests per day.',
          },
          {
            title: 'Phase 2 (2018–2021): Regional hubs and 100-store milestone',
            text: 'Expanded into Osaka, Nagoya, and Fukuoka in 2018, leveraged the 2019 tapioca boom to accelerate store openings, and reached 100 domestic stores in 2021.',
          },
          {
            title: 'Phase 3 (2021–2024): Post-boom reset as an everyday tea café',
            text: 'Re-aligned internal positioning around brewed specialty tea rather than tapioca sweets, filling the whitespace in Japan’s coffee-heavy café market and lifting annual visits ~1.7× between 2019 and 2024.',
          },
          {
            title: 'Phase 4 (2024–2026): Omnichannel trial, digital UX, and concept stores',
            text: 'Launched Kirin Beverage × Seven-Eleven bottled teas (2024 onward), rolled out 5-language kiosks, LINE mobile order, My Gong cha (550,000+ sign-ups in two weeks), and new Harajuku/Omiya/Akihabara concept stores (2025).',
          },
        ],
        table: {
          caption: 'How Gong cha Japan evolved from the 2019 boom era to its 2024–2026 growth model (based on public releases and CEO essay)',
          head: ['Dimension', '2019 boom-era perception', '2024–2026 operating model'],
          rows: [
            ['Brand positioning', 'Seen by many consumers as a trendy tapioca / dessert shop', 'Explicitly positioned as an everyday specialty tea café ("お茶しよう")'],
            ['Primary traffic driver', 'Viral queues (up to 3-hour waits at peak)', 'Repeat visits (30.12M/year in 2024) + U22 youth pricing + seasonal teas'],
            ['Ordering & queue UX', 'In-person counter ordering', '5-language self-order kiosks (~100 stores) + LINE-notified mobile order'],
            ['Customer retention', 'Paper stamp cards / ad-hoc repeat visits', 'Unified My Gong cha digital loyalty ("Leaf Program", 550K+ in 2 weeks)'],
            ['Store format', 'Standard counter-led tea shops', 'Standard shops plus "Gong cha Red" concept stores with merch & food'],
            ['Off-premise trial', 'Storefront visits only', 'Seven-Eleven exclusive PET bottles via Kirin Beverage (21,956 stores)'],
          ],
        },
        image: {
          src: '/images/guide/en/gong-cha-japan-success-case/kanayama-storefront.jpg',
          alt: 'Gong cha Japan storefront at Asunal Kanayama facing a commercial walkway, with Mobile Order QR signage and separate order and pickup lanes',
          caption: 'A Gong cha storefront in Japan (Asunal Kanayama) showing clear order/pickup lanes and Mobile Order signage—designed to keep high-footfall queues moving smoothly.',
          width: 1600,
          height: 1205,
          creditText: 'Photo: HQA02330 / Wikimedia Commons (CC BY-SA 4.0, resized)',
          creditUrl: 'https://commons.wikimedia.org/wiki/File:Gong-cha-Asunal-Kanayama.jpg',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
        },
      },
      {
        h2: '3. Why Gong cha kept growing after the tapioca boom ended',
        gist: 'Four structural choices stand out from public disclosures: category whitespace, habit-forming customization, frictionless digital UX, and nationwide convenience-store trial.',
        body: [
          'First, Gong cha leaned into genuine category whitespace. As President Tsunoda noted in PRESIDENT Online, Japan has an abundance of coffee-led café chains but far fewer everyday specialty tea café chains. By framing its brand around Japan’s familiar everyday phrase "ocha shiyou" ("let’s grab tea / hang out over tea") and maintaining strict tea-brewing quality at accessible prices, Gong cha avoided being boxed into a one-season dessert fad.',
          'Second, product customization turned first-time buyers into habitual regulars. From its 2015 debut, Gong cha offered around 20 tea-based drinks—milk teas, straight teas, and fruit teas—paired with selectable sweetness, ice levels, and toppings such as pearls, aloe, or milk foam. In a market where [Japanese consumer behavior](/en/faise-japan/guide/japanese-consumer-behavior-overseas-brands) rewards personal fit and detail, letting customers dial in "my exact order" encourages repeat visits and natural social-media sharing.',
          'Third, Gong cha systematically removed operational friction. In its May 2025 10th-anniversary release, the company reported deploying 5-language self-order kiosks across roughly 100 stores nationwide alongside smartphone mobile ordering that sends pickup alerts directly via LINE. It also unified paper and digital points into the My Gong cha fan program on May 15, 2025—attracting roughly 200,000 registrations on day one and surpassing 550,000 members by May 28.',
          'Fourth, Gong cha extended brand discovery far beyond its 200+ cafés. Starting in 2024, Gong cha partnered with Kirin Beverage to release ready-to-drink (RTD) PET-bottle teas exclusively at Seven-Eleven stores across Japan (21,956 stores as of July 2026). Limited-time releases such as *Gong cha Alishan Oolong Grape Tea Ade* (400ml, ¥188 excl. tax, September 2026) let millions of convenience-store shoppers taste the brand for the first time at a low price point.',
        ],
        flow: {
          items: [
            {
              title: 'Mass trial (CVS)',
              text: 'Kirin Beverage × Seven-Eleven PET bottles introduce Gong cha across 21,956 stores.',
            },
            {
              title: 'Café discovery',
              text: 'Mall, station-area, and concept stores turn curiosity into a freshly brewed cup.',
            },
            {
              title: 'Personalization',
              text: 'Sweetness, ice, and topping choices build an individual repeat "my order."',
            },
            {
              title: 'Digital retention',
              text: 'LINE mobile order, 5-language kiosks, My Gong cha, and U22 discounts lock in habit.',
            },
          ],
        },
        image: {
          src: '/images/guide/en/gong-cha-japan-success-case/customized-milk-tea.jpg',
          alt: 'A Gong cha iced chocolate milk tea with milk foam and tapioca pearls resting on a Japanese receipt listing Syrup Regular, Ice Zero, Pearl, and Milk foam',
          caption: 'A Gong cha drink with its Japanese order receipt showing itemized customization (Syrup/Regular, Ice/Zero, Pearl, Milk foam)—a core driver of repeat ordering.',
          width: 1600,
          height: 2125,
          creditText: 'Photo: Coffeenigai / Wikimedia Commons (CC0, resized)',
          creditUrl: 'https://commons.wikimedia.org/wiki/File:%E8%B2%A2%E8%8C%B6%E3%83%BB%E6%B0%97%E3%81%8C%E5%88%A9%E3%81%8F%E3%82%BF%E3%83%94%E3%82%AA%E3%82%AB%EF%BC%88%E5%B9%B9%E5%BC%A5%E3%82%B9%E3%83%9A%E3%82%B7%E3%83%A3%E3%83%AB%E3%83%BB%E5%B9%B9%E5%BC%A5%E3%82%A2%E3%83%AC%E3%83%B3%E3%82%B8%EF%BC%89.jpg',
          licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/deed.en',
        },
      },
      {
        h2: '4. Five reusable lessons for overseas brands entering or scaling in Japan',
        gist: 'You do not need 200 retail stores to apply Gong cha’s playbook. The same principles apply directly to D2C, beauty, consumer goods, and e-commerce brands.',
        body: [
          'Most overseas brands reading this are not opening brick-and-mortar cafés. Yet Gong cha’s post-boom survival and growth highlight five strategic rules that apply equally to skincare, cosmetics, gadgets, food, and lifestyle brands planning [marketing in Japan](/en/faise-japan/guide/marketing-in-japan).',
          'In particular, notice how Gong cha paired strong product fundamentals with Japanese-native digital infrastructure (LINE notifications, localized concept messaging, and convenience-store distribution). Translating a global brand book is rarely enough; durable growth comes from [localizing your brand positioning and customer journey for Japan](/en/faise-japan/guide/localize-brand-japan).',
        ],
        lessons: {
          items: [
            {
              title: '1. Define your category beyond the initial viral hook',
              text: 'Viral attention (like a boom or hit SKU) opens the door, but lasting revenue requires an everyday category role that still makes sense 24 months later.',
            },
            {
              title: '2. Pair a visible flagship moment with operational discipline',
              text: 'Harajuku–Omotesando gave Gong cha cultural credibility, while strict tea-freshness standards and repeatable store operations made franchise expansion possible.',
            },
            {
              title: '3. Meet Japanese customers on LINE and remove purchase friction',
              text: 'Integrating mobile order alerts and loyalty with LINE—Japan’s default messaging app—reduces drop-off and turns casual visitors into reachable repeat buyers.',
            },
            {
              title: '4. Build structured loyalty and youth-acquisition loops',
              text: 'Programs like My Gong cha (550,000+ sign-ups in two weeks) and ENJOY U22 discounts systematically refresh the customer base instead of relying solely on paid acquisition.',
            },
            {
              title: '5. Create a low-friction mass-trial tier',
              text: 'Just as Seven-Eleven PET bottles let non-visitors sample Gong cha for ¥188, D2C brands can use trial sizes, marketplaces, or retail pop-ups to widen top-of-funnel discovery.',
            },
          ],
        },
        checklist: {
          title: 'Pre-launch & post-hype durability checklist for overseas marketing leaders',
          items: [
            'Can you state your everyday category role in Japan in one sentence without relying on a temporary trend?',
            'Does your initial Tokyo or online launch build proof that supports your next channel (retail, marketplaces, or franchise partners)?',
            'Have you designed a low-friction first purchase (trial SKU, starter set, or flagship hero item) for skeptical Japanese first-time buyers?',
            'Is LINE or another Japan-native CRM loop built into your post-purchase flow to capture repeat buyers?',
            'Do you have a seasonal calendar (limited-edition flavors, colors, or bundles) to give existing customers a reason to return every quarter?',
          ],
        },
        callout: {
          kind: 'point',
          title: 'Why many overseas brands stall in Year 2 in Japan',
          text: 'Initial PR or influencer buzz can create a launch spike, but without clear everyday positioning, localized UX, and a repeat-purchase loop (such as LINE CRM or seasonal drops), acquisition costs climb as soon as the novelty wears off.',
        },
      },
      {
        h2: '5. How Faise Japan helps overseas brands build durable growth in Japan',
        gist: 'Faise Japan supports overseas consumer brands as a Tokyo-based marketing partner—from positioning and localization to creators, paid media, PR, and e-commerce.',
        body: [
          'Faise Inc. had no involvement in Gong cha’s Japan expansion. Our team at [Faise Japan](/en/faise-japan/services) works with overseas consumer brands—including beauty and skincare, gadgets, lifestyle, and D2C companies—that hold their own products, inventory, and sales channels and want a dedicated Tokyo marketing team to build sustainable demand.',
          'Depending on your stage, we support [Japanese brand localization](/en/faise-japan/services/japanese-localization), [Japanese influencer and creator campaigns](/en/faise-japan/influencer-marketing) backed by a network of 5,000+ domestic creators, [paid social and search ads](/en/faise-japan/services/japan-ads-management), [PR and crowdfunding launches](/en/faise-japan/services/japan-pr-crowdfunding), and [Amazon Japan and Rakuten growth](/en/faise-japan/services/amazon-japan-rakuten).',
          'You can review verified client outcomes on our [case studies page](/en/faise-japan/case-studies)—including [Cyspera (Swiss skincare, 10,000+ units sold in six months)](/en/faise-japan/case-studies/skincare-launch) and [Luxora (10× monthly e-commerce revenue in 12 months)](/en/faise-japan/case-studies/luxora). Import licensing, inventory purchasing, and exclusive distribution remain outside our scope, and we coordinate with specialist partners where needed.',
        ],
        callout: {
          kind: 'tip',
          title: 'Planning a Japan launch—or rebuilding momentum after an initial spike?',
          text: 'If you want to position your overseas brand for durable repeat demand in Japan—across localization, creators, paid media, PR, or e-commerce—[book a free consultation with our Tokyo-based team](https://www.faise-inc.com/en/faise-japan#book).',
        },
      },
      {
        h2: 'Sources & photo credits',
        body: [
          'This independent case study was compiled strictly from the following public primary sources (verified December 26, 2026). Faise Inc. has no relationship, involvement, or affiliation with Gong cha or Gong cha Japan Co., Ltd.; all trademarks belong to their respective owners.',
          'Gong cha Japan Co., Ltd. (Sept 3, 2015): [Taiwanese tea specialty brand "Gong cha" grand opening in Harajuku–Omotesando on Sept 27](https://prtimes.jp/main/html/rd/p/000000001.000014867.html) (PR TIMES)',
          'Gong cha Japan Official Website: [Brand Story & Japan expansion timeline](https://www.gongcha.co.jp/brand/) and [Company Profile](https://www.gongcha.co.jp/company/)',
          'Gong cha Japan Co., Ltd. (May 28, 2025): [10th Anniversary in Japan — "New Chapter Gong cha", 30.12M annual visits, concept stores, 5-language kiosks, LINE mobile order, and My Gong cha](https://prtimes.jp/main/html/rd/p/000000319.000048503.html) (PR TIMES)',
          'Jun Tsunoda, President of Gong cha Japan (June 27, 2025): [Why Gong cha surged after the tapioca boom ended](https://president.jp/articles/-/98418) (PRESIDENT Online)',
          'Gong cha Japan Co., Ltd. & Kirin Beverage Co., Ltd. (Sept 15, 2026): [Seven-Eleven exclusive PET bottle tea launch and 2024 partnership overview (21,956 stores as of July 2026)](https://prtimes.jp/main/html/rd/p/000000431.000048503.html) (PR TIMES)',
          'Photos (all Wikimedia Commons, free commercial licenses, no AI-generated images): Thumbnail by [KKPCW / Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Gong_cha_iias_Kasugai.jpg) ([CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0), resized); Body 1 by [HQA02330 / Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Gong-cha-Asunal-Kanayama.jpg) ([CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0), resized); Body 2 by [Coffeenigai / Wikimedia Commons](https://commons.wikimedia.org/wiki/File:%E8%B2%A2%E8%8C%B6%E3%83%BB%E6%B0%97%E3%81%8C%E5%88%A9%E3%81%8F%E3%82%BF%E3%83%94%E3%82%AA%E3%82%AB%EF%BC%88%E5%B9%B9%E5%BC%A5%E3%82%B9%E3%83%9A%E3%82%B7%E3%83%A3%E3%83%AB%E3%83%BB%E5%B9%B9%E5%BC%A5%E3%82%A2%E3%83%AC%E3%83%B3%E3%82%B8%EF%BC%89.jpg) ([CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/deed.en), resized).',
        ],
      },
    ],
    faq: [
      {
        q: 'When and where did Gong cha first enter Japan?',
        a: 'Gong cha Japan Co., Ltd. was established on March 25, 2015, and opened its first Japanese store in Tokyo’s Harajuku–Omotesando district on September 27, 2015, near Meiji-Jingumae and Harajuku stations.',
      },
      {
        q: 'Why did Gong cha keep growing after Japan’s 2019 tapioca boom ended?',
        a: 'According to Gong cha Japan’s 10th-anniversary press release and President Jun Tsunoda’s 2025 PRESIDENT Online essay, the company deliberately repositioned itself away from being a temporary tapioca or sweets shop and back to its core identity as an everyday specialty tea café—backed by customizable orders, digital queue reduction, loyalty programs, and convenience-store bottled teas.',
      },
      {
        q: 'How many Gong cha stores and annual customers are in Japan?',
        a: 'Gong cha’s official brand story reports reaching 100 Japanese stores in 2021 and surpassing 200 stores in Japan by its 10th anniversary in 2025. Its May 2025 press release reported 30.12 million annual customer visits in 2024 (about 1.7× the 2019 level) and set a target of 60 million annual visits by 2028.',
      },
      {
        q: 'How does Gong cha use Seven-Eleven and digital ordering in Japan?',
        a: 'Since 2024, Gong cha has partnered with Kirin Beverage to sell ready-to-drink PET-bottle teas exclusively at Seven-Eleven stores nationwide (21,956 stores as of July 2026) to drive mass trial. In its cafés, it deployed 5-language self-order kiosks across roughly 100 stores, LINE-notified mobile ordering, and the My Gong cha loyalty program (550,000+ members in its first two weeks).',
      },
      {
        q: 'Was Faise Japan involved in Gong cha’s Japan expansion?',
        a: 'No. Faise Inc. has no relationship, involvement, or affiliation with Gong cha or Gong cha Japan Co., Ltd. This article is an independent analysis based solely on public press releases and published interviews. Overseas brands looking for Japan marketing support can book a consultation on the Faise Japan page.',
      },
    ],
  },
  {
    slug: 'online-advertising-japan-overseas-brands',
    goal: 'promote',
    title: 'Online Advertising in Japan for Overseas Brands: Platforms, Setup and a First Paid Test',
    h1: 'Online advertising in Japan: which platforms to use, what changed in 2026, and how to run a first paid test',
    description:
      'Online advertising in Japan for overseas brands: how Google, YouTube, LY Ads (LINE and Yahoo! JAPAN), Meta, TikTok and Amazon/Rakuten marketplace ads differ, what changed with LY Ads in 2026, account setup, ad rules and a 90-day first-test plan.',
    lead: 'Online advertising in Japan works best when you split the job: search and marketplace ads capture shoppers already looking, while social and video ads create demand. Fix the Japanese page first, then test one or two platforms.',
    summary: [
      'Internet advertising reached **¥4,045.9 billion in 2025**, 50.2% of all advertising spend in Japan, and video ads passed ¥1 trillion for the first time (Dentsu, March 2026).',
      '**LINE Ads and Yahoo! JAPAN Display Ads became LY Ads Display Ads in April 2026**, and LINE Ads delivery ended on October 26, 2026. Older guides that list “LINE Ads” as a separate buy are out of date.',
      'Match the platform to the job: **Google and LY Ads search** for existing demand, **Amazon and Rakuten ads** for marketplace shoppers, **Meta, TikTok, YouTube and LY Ads display** for discovery.',
      'Keep **ad accounts, pixels and data in your company’s name**, check claims before launch (cosmetics, stealth marketing labels), and judge the test on cost per order, not clicks.',
    ],
    summaryVariant: 'cards',
    cta: {
      title: 'Planning paid media for your Japan launch?',
      body: 'Tell us your product, where you sell in Japan and what you have tried so far. Our Tokyo team will reply within 2 business days with the channels and creative we would test first.',
    },
    published: '2026-12-27',
    updated: '2026-12-27',
    cover: { type: 'typographic' },
    thumbnail: {
      src: '/images/guide/en/thumbs/online-advertising-japan-overseas-brands.jpg',
      alt: 'Night view of a wide Tokyo street intersection with traffic lights, cars and illuminated signs along the road',
      credit: 'Photo: Acres of Film / Pexels (cropped)',
      sourceLabel: 'Pexels',
      sourceUrl: 'https://www.pexels.com/photo/vibrant-night-traffic-on-tokyo-streets-31373154/',
    },
    sections: [
      {
        h2: '1. How big is online advertising in Japan, and why does it matter for your plan?',
        gist: 'Online media now takes more than half of all advertising spend in Japan, and video and social formats are growing fastest. That makes Japanese creative and platform choice central to a launch budget.',
        body: [
          '**Online advertising is now the largest part of Japan’s advertising market.** Dentsu reported that internet advertising expenditures reached ¥4,045.9 billion in 2025, up 10.8% year on year, and accounted for 50.2% of total advertising expenditures in Japan, the first time the share passed half.',
          'Within internet media spend, video advertising grew 21.8% to ¥1,027.5 billion and social advertising grew 18.7% to ¥1,306.7 billion. Short vertical video and social placements are where Japanese media money is moving, so creative built for those formats matters.',
          'Search still matters for conversion: performance-based paid search was the largest single segment, at 38.7% of internet advertising media expenditures. Many overseas brands therefore combine search ads that capture demand with social and video ads that create it. For the wider channel picture, see [marketing in Japan](/en/faise-japan/guide/marketing-in-japan).',
        ],
        facts: {
          caption: 'Japan online advertising in 2025 (Dentsu, March 2026)',
          items: [
            { value: '¥4,045.9bn', label: 'Internet advertising expenditures, up 10.8% year on year', source: 'Dentsu', href: 'https://www.dentsu.co.jp/en/news/release/2026/0305-011007.html' },
            { value: '50.2%', label: 'Internet share of total advertising expenditures in Japan', source: 'Dentsu', href: 'https://www.dentsu.co.jp/en/news/release/2026/0305-011007.html' },
            { value: '¥1,027.5bn', label: 'Video advertising, up 21.8%; first time above ¥1 trillion', source: 'Dentsu', href: 'https://www.dentsu.co.jp/en/news/release/2026/0305-011007.html' },
            { value: '¥1,306.7bn', label: 'Social advertising, up 18.7%; 39.5% of internet media spend', source: 'Dentsu', href: 'https://www.dentsu.co.jp/en/news/release/2026/0305-011007.html' },
          ],
        },
      },
      {
        h2: '2. Which advertising platforms should an overseas brand consider in Japan?',
        gist: 'Choose by shopper intent and audience age. Search and marketplace ads reach people already looking; social, video and display ads introduce your brand to people who are not.',
        body: [
          'Japan has the global platforms you already know, plus LY Corporation’s LINE and Yahoo! JAPAN inventory and the ad systems inside Amazon Japan and Rakuten. Product names and features change, so confirm details on each platform’s official pages before you plan.',
        ],
        table: {
          caption: 'Main online advertising options in Japan for overseas consumer brands',
          head: ['Platform', 'Main placements', 'Best suited to', 'Notes for overseas brands'],
          rows: [
            ['Google Ads (Search, YouTube, Display)', 'Google search results, YouTube, Google Display Network', 'Capturing searches for your category or brand; YouTube video for discovery', 'Target Japan as the location and write ads in Japanese. Google’s Japan verification page says an authorized representative’s photo ID can be issued in any country.'],
            ['LY Ads Search Ads (formerly Yahoo! JAPAN Ads Search Ads)', 'Yahoo! JAPAN search results', 'Reaching Yahoo! JAPAN search users with keyword ads', 'A separate platform and buy from Google Ads, even though Yahoo! JAPAN’s organic results use Google’s index.'],
            ['LY Ads Display Ads (LINE + Yahoo! JAPAN display)', 'LINE app, Yahoo! JAPAN pages and partner sites', 'Broad reach and retargeting across LINE and Yahoo! JAPAN audiences', 'Formed in April 2026 by integrating LINE Ads and Yahoo! JAPAN Display Ads. Confirm account eligibility and billing for a company outside Japan.'],
            ['Meta ads (Instagram, Facebook)', 'Instagram and Facebook feeds, Stories, Reels', 'Visual discovery for beauty, fashion, lifestyle and D2C products', 'Instagram was used by 54.8% of people aged 13–79 and 82.6% of people in their 20s (MIC, FY2025 survey).'],
            ['TikTok ads', 'TikTok in-feed and other video placements', 'Short-form video discovery, especially younger audiences', 'TikTok was used by 36.7% of people overall, 67.9% of teens and 61.5% of people in their 20s (MIC, FY2025 survey).'],
            ['Amazon Sponsored Products / Sponsored Brands', 'Amazon.co.jp search results and product detail pages', 'Shoppers comparing products inside Amazon', 'Self-service, cost-per-click ads for sellers and vendors on Amazon.'],
            ['Rakuten RPP (search-linked ads)', 'Rakuten Ichiba search results and other Rakuten placements', 'Rakuten Ichiba shoppers', 'Cost-per-click; products registered in the store’s RMS are selected automatically. For stores on Rakuten Ichiba.'],
          ],
        },
      },
      {
        h2: '3. What changed in 2026: LINE Ads and Yahoo! JAPAN Ads became LY Ads',
        gist: 'Since April 2026, LINE and Yahoo! JAPAN display advertising is sold through one platform, LY Ads. Plan LINE and Yahoo! JAPAN reach together, not as two separate buys.',
        body: [
          'In September 2025, LY Corporation announced it would integrate LINE Ads and Yahoo! JAPAN Display Ads into “LY Ads Display Ads” and rename Yahoo! JAPAN Ads to “LY Ads.” LY Ads Display Ads started in April 2026, and LINE Ads delivery to Japan ended on October 26, 2026.',
          'This matters for planning. LY Corporation’s November 2026 media guide reports about 100 million monthly active LINE users (as of June 30, 2026) and says LINE and Yahoo! JAPAN together cover more than 80% of Japan’s population. LINE is mainly a messaging app, but its ad inventory is now bought through LY Ads Display Ads.',
          'Search is separate: Yahoo! JAPAN’s organic results come from Google’s index, but LY Ads Search Ads are a separate platform from Google Ads. Decide whether a LY Ads search account is worth running alongside Google Ads.',
        ],
        callout: {
          kind: 'caution',
          title: 'Check older guides and proposals',
          text: 'A media plan or agency proposal written before 2026 may still list “LINE Ads” and “Yahoo! Display Ads” as separate products. Ask how the plan maps to LY Ads Display Ads today, and who will own the account.',
        },
      },
      {
        h2: '4. How do Japanese platform audiences differ by age?',
        gist: 'Start from your buyer’s age. LINE and YouTube reach most age groups, Instagram is strongest in the 20s and 30s, and TikTok is strongest among teens and people in their 20s.',
        body: [
          'The Ministry of Internal Affairs and Communications (MIC) FY2025 survey (published June 2026, 1,800 respondents) is a useful starting point for matching platforms to audiences.',
        ],
        table: {
          caption: 'Usage rate of major social media and video services in Japan, FY2025 (MIC)',
          head: ['Service', 'All ages', 'Teens', '20s', '30s', '40s', '60s'],
          rows: [
            ['LINE', '92.9%', '96.4%', '97.7%', '97.9%', '96.6%', '92.0%'],
            ['YouTube', '81.5%', '95.0%', '96.3%', '94.0%', '91.6%', '72.6%'],
            ['Instagram', '54.8%', '69.3%', '82.6%', '76.6%', '67.1%', '36.1%'],
            ['X (Twitter)', '44.7%', '56.4%', '73.4%', '67.7%', '57.0%', '24.8%'],
            ['TikTok', '36.7%', '67.9%', '61.5%', '44.7%', '42.6%', '21.2%'],
            ['Facebook', '27.0%', '14.3%', '23.4%', '37.4%', '38.9%', '22.6%'],
          ],
        },
        callout: {
          kind: 'tip',
          title: 'Usage is not the same as ad performance',
          text: 'A high usage rate shows where people spend time, not where your ads will sell. Use the table to shortlist platforms, then let a small test with Japanese creative decide where budget goes.',
        },
      },
      {
        h2: '5. What should you prepare before spending on ads in Japan?',
        gist: 'Prepare the Japanese landing page, claims, tracking and account ownership before launch. Paid traffic sent to a page that Japanese shoppers do not trust is expensive to waste.',
        body: [
          'Japanese shoppers often compare prices, read reviews and check who the seller is before buying from an unfamiliar brand. If the landing page is a direct translation, lacks Japanese reviews or hides shipping and returns information, more ad spend rarely fixes it. See [localizing your brand for Japan](/en/faise-japan/guide/localize-brand-japan) for the page basics.',
          'Account ownership is easy to overlook. Ask any partner to set up ad accounts, pixels and analytics under your company’s ownership, with your team as admin, so you keep your data if you change partners.',
        ],
        image: {
          src: '/images/guide/en/online-advertising-japan-overseas-brands/smartphone-shopping-app.jpg',
          alt: 'Close-up of hands holding a smartphone and browsing an online shopping app with product listings',
          caption: 'Paid clicks end on a product page or marketplace listing. Check that the Japanese page answers price, reviews, shipping and returns before you scale spend.',
          width: 1600,
          height: 1067,
          creditText: 'Photo: V H / Pexels',
          creditUrl: 'https://www.pexels.com/photo/close-up-of-online-shopping-on-a-smartphone-35765454/',
          licenseUrl: 'https://www.pexels.com/license/',
        },
        checklist: {
          title: 'Pre-launch checklist for paid ads in Japan',
          items: [
            'Is the landing page or marketplace listing written in natural Japanese, with price, shipping, delivery time and returns easy to find?',
            'Are product claims checked against Japanese rules for your category (for example, cosmetics claims)?',
            'Are ad accounts, pixels and analytics owned by your company, with your team as admin?',
            'Is conversion tracking set up for purchases, not only clicks, including marketplace sales where measurable?',
            'Do you know which Japanese sales events (for example, marketplace sales periods) fall inside your test window?',
            'Is there a plan for Japanese customer questions that ads will generate?',
          ],
        },
      },
      {
        h2: '6. How should you run a first paid test in Japan? A 90-day plan',
        gist: 'Use the first month to prepare, the second to test a small number of platforms and creatives, and the third to move budget to what produces orders.',
        body: [
          'A first test should answer three questions: which message Japanese buyers respond to, which platform brings orders at an acceptable cost, and whether the page converts. Keep the variables few so results are readable.',
        ],
        steps: [
          { title: 'Days 1–30: Prepare', text: 'Fix the Japanese page, check claims, set up tracking, open accounts in your company’s name, and write Japanese ad copy and short video concepts.' },
          { title: 'Days 31–60: Test small', text: 'Run one demand-capture channel (search or marketplace ads) and one discovery channel (Meta, TikTok, YouTube or LY Ads display), each with a few creative variations.' },
          { title: 'Days 61–90: Keep what sells', text: 'Compare cost per order and conversion rate by platform and creative, move budget to the winners, and plan the next creative batch.' },
        ],
        flow: {
          caption: 'From first click to repeat purchase',
          items: [
            { title: 'Ad', text: 'Japanese creative matched to the platform' },
            { title: 'Page or listing', text: 'Localized page with reviews and clear terms' },
            { title: 'Purchase', text: 'Tracked as an order, not just a click' },
            { title: 'Retention', text: 'LINE, email or marketplace follow-up' },
          ],
        },
        image: {
          src: '/images/guide/en/online-advertising-japan-overseas-brands/laptop-performance-charts.jpg',
          alt: 'Laptop on a desk showing financial-style charts and graphs, with printed charts and a notebook beside it',
          caption: 'Review a Japan ad test by cost per order and conversion rate for each platform and creative, not by clicks alone.',
          width: 1600,
          height: 1067,
          creditText: 'Photo: Tima Miroshnichenko / Pexels',
          creditUrl: 'https://www.pexels.com/photo/graph-displayed-on-laptop-screen-7567486/',
          licenseUrl: 'https://www.pexels.com/license/',
        },
      },
      {
        h2: '7. Marketplace ads: Amazon Japan and Rakuten',
        gist: 'If you sell on Amazon Japan or Rakuten Ichiba, marketplace ads reach shoppers who are already comparing products, and they work best with strong Japanese listings.',
        body: [
          'Amazon describes Sponsored Products as self-service, cost-per-click ads for individual listings in search results and on product detail pages, and recommends them as a starting point for new advertisers. Sponsored Brands ads can show a custom headline, brand logo and several products.',
          'On Rakuten Ichiba, the search-linked ad product RPP is cost-per-click and for stores on the marketplace. Rakuten says products registered in the store’s RMS are selected automatically and shown in search results and other placements, without separate creative submission.',
          'Marketplace ads amplify a listing; they do not replace it. Titles, images, reviews and price still decide whether a click becomes an order. See [selling on Amazon Japan](/en/faise-japan/guide/sell-on-amazon-japan), [selling on Rakuten Ichiba](/en/faise-japan/guide/sell-on-rakuten-japan) and [Amazon Japan vs Rakuten](/en/faise-japan/guide/amazon-japan-vs-rakuten-for-overseas-brands).',
        ],
      },
      {
        h2: '8. Which Japanese advertising rules should overseas brands check?',
        gist: 'Two rules come up often: hidden advertising must be labeled, and cosmetics claims are limited. Check claims before creative production, not after ads are rejected.',
        body: [
          'Since October 1, 2023, stealth marketing has violated Japan’s Act against Unjustifiable Premiums and Misleading Representations. The Consumer Affairs Agency explains that the rule targets the advertiser, including ads it asks influencers to post, when consumers cannot tell the content is advertising. If you boost creator content as paid ads, make the relationship clear. See our guide to [influencer disclosure rules in Japan](/en/faise-japan/guide/influencer-disclosure-rules-japan).',
          'For beauty and cosmetics, claims allowed in your home market may need rewriting for Japan. See [launching a beauty or skincare brand in Japan](/en/faise-japan/guide/launch-beauty-brand-japan). This is general information, not legal advice; confirm with platform ad review rules and a qualified specialist.',
        ],
        callout: {
          kind: 'point',
          title: 'Creative is part of compliance',
          text: 'Ad review, claims and disclosure labels are easier to handle when Japanese copy is written for Japan from the start, rather than translated from a global campaign at the end.',
        },
      },
      {
        h2: '9. Should you run Japan ads in-house or with a local partner?',
        gist: 'In-house teams can run global platforms, but Japanese copy, creative and LY Ads or marketplace operations often need local knowledge. Choose based on who will produce and review Japanese creative every month.',
        body: [
          'Running ads is only part of the work. Someone has to write Japanese ad copy, produce vertical video, check claims, read results and brief the next creative batch. If your team cannot do that in Japanese, a local partner can fill the gap.',
          'When comparing partners, ask who owns the accounts, how media spend and fees are separated, how often new creative is produced, and whether reports come in English. See [choosing a marketing agency in Japan](/en/faise-japan/guide/choose-marketing-agency-japan) for a broader checklist. Overseas agencies serving clients in Japan can also use a [white-label Japan execution partner](/en/agency-partners).',
        ],
        table: {
          caption: 'Questions to ask before appointing a Japan paid media partner',
          head: ['Question', 'Why it matters'],
          rows: [
            ['Will ad accounts and pixels be in our company’s name?', 'Keeps data and history if you change partners'],
            ['Is media spend billed separately from the management fee?', 'Shows what goes to the platforms and what goes to the partner'],
            ['Who writes and produces Japanese creative, and how often?', 'Creative refresh drives social and video performance'],
            ['How are claims and disclosure checked before launch?', 'Reduces rejected ads and compliance risk'],
            ['Which metrics will reports show, and in which language?', 'Lets headquarters judge cost per order, not just clicks'],
          ],
        },
      },
      {
        h2: '10. How Faise Japan supports paid media for overseas brands',
        gist: 'Faise Japan is a Tokyo-based marketing partner for overseas consumer brands, covering ad creative, paid media, localization, creators and e-commerce.',
        body: [
          'Faise Japan makes ad creatives for Japanese buyers in-house and runs Meta, Google and TikTok campaigns in Japan, within the agreed channel scope. Our [paid media and creative service](/en/faise-japan/services/japan-ads-management) includes short-form video, still ads and creator content reused as ads. Media spend is separate from our fee.',
          'For a portable power station brand from mainland China, [creator-led ads brought CPA down by 28%](/en/faise-japan/case-studies/power-station) compared with the brand’s previous ads. For [Luxora](/en/faise-japan/case-studies/luxora), a Japanese online beauty store, work on the purchase flow, messaging, advertising and retention helped conversion rise from 0.65% to 3.03%.',
          'Paid media usually works together with [Japanese localization](/en/faise-japan/services/japanese-localization), [social media marketing](/en/faise-japan/services/social-media-marketing-japan) and [Amazon Japan and Rakuten marketing](/en/faise-japan/services/amazon-japan-rakuten). More results are on our [case studies page](/en/faise-japan/case-studies).',
        ],
        callout: {
          kind: 'tip',
          title: 'Want a second opinion on your Japan ad plan?',
          text: 'Share your current ads, landing page and target customer, and our Tokyo team will suggest which platforms and creative to test first. [Book a free consultation with Faise Japan](https://www.faise-inc.com/en/faise-japan#book).',
        },
      },
      {
        h2: 'Sources & photo credits',
        body: [
          'Figures and platform facts in this guide come from the following primary and official sources (checked December 27, 2026). Platform names, features and account rules change; confirm current details on each platform’s official pages.',
          'Dentsu Inc. (March 5, 2026): [2025 Advertising Expenditures in Japan: Detailed Analysis of Expenditures on Internet Advertising Media](https://www.dentsu.co.jp/en/news/release/2026/0305-011007.html)',
          'Ministry of Internal Affairs and Communications, Institute for Information and Communications Policy (June 2026): [FY2025 Survey on Usage Time of Information and Communications Media and Information Behavior (Japanese)](https://www.soumu.go.jp/main_content/001079141.pdf), Table 5-1-1',
          'LY Corporation (September 25, 2025): [Integration of ad platforms](https://global-marketing.yahoo-net.jp/information/20250925)',
          'LY Corporation (October 26, 2026): [Notice on completion of LINE Ads delivery suspension (Japanese)](https://www.lycbiz.com/jp/news/line-ads/20261026/)',
          'LY Corporation (updated November 16, 2026): [LY Corporation Media Guide (English PDF)](https://www.lycbiz.com/sites/default/files/media/jp/download/LY_Corporation_MediaGuide_EN.pdf)',
          'Google: [Document requirements for advertiser verification – Japan](https://support.google.com/adspolicy/answer/9872280?hl=en&co=GENIE.CountryCode%3DJP)',
          'Amazon Ads: [Getting started with sponsored ads (Japanese)](https://advertising.amazon.com/ja-jp/library/guides/getting-started-with-sponsored-ads)',
          'Rakuten: [Search-linked ads (RPP) (Japanese)](https://maker-showroom.rakuten.co.jp/solution/service/search/)',
          'Consumer Affairs Agency: [Stealth marketing becomes a violation of the Act against Unjustifiable Premiums and Misleading Representations from October 1, 2023 (Japanese)](https://www.caa.go.jp/policies/policy/representation/fair_labeling/stealth_marketing/)',
          'Photos (all Pexels, free to use under the [Pexels license](https://www.pexels.com/license/); no AI-generated images): Thumbnail by [Acres of Film / Pexels](https://www.pexels.com/photo/vibrant-night-traffic-on-tokyo-streets-31373154/) (cropped to 16:9); Body 1 by [V H / Pexels](https://www.pexels.com/photo/close-up-of-online-shopping-on-a-smartphone-35765454/); Body 2 by [Tima Miroshnichenko / Pexels](https://www.pexels.com/photo/graph-displayed-on-laptop-screen-7567486/).',
        ],
      },
    ],
    faq: [
      {
        q: 'What is the best way to advertise online in Japan as an overseas brand?',
        a: 'There is no single best platform. A common approach is to fix the Japanese landing page first, then combine one demand-capture channel (Google or LY Ads search, or Amazon/Rakuten marketplace ads) with one discovery channel (Meta, TikTok, YouTube or LY Ads display), and move budget to whatever produces orders at an acceptable cost.',
      },
      {
        q: 'Can I still run LINE Ads in Japan?',
        a: 'LINE Ads and Yahoo! JAPAN Display Ads were integrated into LY Ads Display Ads in April 2026, and LINE Ads delivery ended on October 26, 2026. LINE ad placements are now bought through LY Ads Display Ads.',
      },
      {
        q: 'Do I need separate ads for Google and Yahoo! JAPAN?',
        a: 'Yahoo! JAPAN’s organic results use Google’s index, but LY Ads Search Ads are a separate advertising platform from Google Ads. If Yahoo! JAPAN search users matter for your category, consider testing LY Ads search alongside Google Ads.',
      },
      {
        q: 'Can an overseas company open ad accounts in Japan?',
        a: 'Google’s Japan advertiser verification page says an authorized representative’s government-issued photo ID can be issued in any country. For LY Ads and other platforms, confirm eligibility, billing and invoicing for a company outside Japan, or work through a Japan-based partner. Keep accounts in your company’s name.',
      },
      {
        q: 'How much does online advertising cost in Japan?',
        a: 'Costs depend on the platform, category, competition and creative. Instead of relying on generic benchmarks, set a test budget, track cost per order by platform and creative, and compare proposals that separate media spend, management fees and creative production.',
      },
      {
        q: 'Do influencer posts used as ads need labels in Japan?',
        a: 'If content is advertising and consumers cannot tell, it can fall under Japan’s stealth marketing rule, which has applied since October 1, 2023 and targets the advertiser. Make paid relationships clear when boosting creator content. This is general information, not legal advice.',
      },
    ],
  },
  {
    slug: 'pop-mart-japan-success-case',
    goal: 'cases',
    title: 'How POP MART Won in Japan: Lessons for Overseas Brands',
    h1: 'How POP MART won in Japan: LABUBU, Japan-only products, and a step-by-step retail rollout',
    description:
      'How POP MART, the China-born art toy brand behind LABUBU, grew in Japan from an online store and a limited-time shop in 2020 to its first permanent store in Harajuku in 2022 and stores across Japan by 2026. Five lessons for overseas brands, based on public sources.',
    lead: 'If you have walked through Harajuku, Shibuya or a Japanese airport recently, you have probably seen LABUBU, the pointy-eared character from the China-born art toy brand POP MART, clipped to someone’s bag. POP MART did not open with a flagship store. It started in Japan in 2020 with an online store, a limited-time shop and a Japan-only product, and opened its first permanent Japanese store almost two years later. This case study traces that path through public press releases and turns it into lessons you can reuse.',
    note: 'Faise Inc. has no relationship, involvement, or affiliation with POP MART or POP MART JAPAN Co., Ltd.',
    summary: [
      'POP MART JAPAN was founded in **July 2020**, and sales in Japan began on **August 7, 2020** through the official online store and a limited-time shop at Shibuya Loft.',
      'The first permanent store in Japan, **POP MART Harajuku**, opened on **July 16, 2022**, after about two years of pop-ups and ROBO SHOP vending machines.',
      'From public sources, five patterns stand out: **Japan-only products**, a **staged channel rollout**, **stores and pop-ups designed as experiences**, **several characters rather than one**, and **official social accounts as the place for release news**.',
    ],
    summaryVariant: 'cards',
    closing: {
      title: 'Key takeaways',
      items: [
        'Give Japanese shoppers a Japan-only reason to buy — POP MART launched in Japan with “LABUBU Maneki-neko”, its first Japan-exclusive product, and kept releasing Japan-only designs and collaborations.',
        'Stage your channels before committing to a flagship — Online store and limited-time shop (2020), vending machines and pop-ups (2021), then the first permanent store in Harajuku (2022).',
        'Make stores and pop-ups worth a visit — Character-themed displays, photo spots, artist signing events and an exhibition gave fans reasons to come beyond buying.',
        'Use the hero character as a doorway, not the whole brand — POP MART says its Osaka LUCUA SOUTH store uses LABUBU so that visitors also discover its many other characters.',
        'Tell fans where to find release and entry news — Limited-edition purchase details and lottery-based entry rules were announced through official social accounts and, later, the official LINE account.',
      ],
    },
    published: '2026-12-28',
    updated: '2026-12-28',
    cover: { type: 'typographic' },
    thumbnail: {
      src: '/images/guide/en/thumbs/pop-mart-japan-success-case.jpg',
      alt: 'POP MART store in an airport terminal, with illuminated POP MART signs, character displays and a ROBO SHOP vending machine beside the entrance',
      credit: 'Photo: Bahnfrend / Wikimedia Commons (CC BY-SA 4.0)',
      sourceLabel: 'Wikimedia Commons',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Pop_Mart_Sydney_Domestic_Airport_Store,_2026_(01).jpg',
    },
    sections: [
      {
        h2: '1. What is POP MART, and when did it enter Japan?',
        gist: 'POP MART is a Beijing-based designer toy brand founded in 2010. Its Japanese subsidiary was set up in July 2020, and sales in Japan started on August 7, 2020.',
        body: [
          '**POP MART is a designer toy and collectible figure brand based in Beijing, China, founded in 2010.** Its Japanese press releases describe it as working with artists, mainly from Asia, to create collectible items built around trading figures. Characters such as MOLLY, created with Hong Kong designer Kenny Wong, are among those the company highlights.',
          'Much of the range comes as a **blind box** (ブラインドボックス): a sealed box whose contents are unknown until you open it. POP MART JAPAN describes the format as part of the fun of collecting, similar to Japan’s capsule toy machines (gacha).',
          'LABUBU (ラブブ) is the character most overseas readers will recognize. The 2020 launch release calls LABUBU a character from picture books by the designer Kasing Lung. A December 2024 release describes LABUBU as a group of elves within the IP (intellectual property, meaning the character franchise) called THE MONSTERS.',
          'POP MART JAPAN Co., Ltd. was established in July 2020 as a joint venture between Milestone Inc. and Beijing Pop Mart Cultural & Creative Corp., Ltd., according to the July 31, 2020 release. The company’s corporate overview gives the founding date as July 1, 2020. On August 7, 2020, the official Japanese online store opened, together with a limited-time shop, “POP MART@Shibuya Loft”, which ran until August 24.',
        ],
        facts: {
          caption: 'POP MART in Japan: key facts from public sources',
          items: [
            { value: '2010', label: 'POP MART founded in Beijing, China', source: 'POP MART JAPAN press release (July 2022)', href: 'https://prtimes.jp/main/html/rd/p/000000007.000062707.html' },
            { value: 'July 1, 2020', label: 'POP MART JAPAN Co., Ltd. established', source: 'POP MART corporate overview', href: 'https://www.popmart.com/jp/help/corporate-overview' },
            { value: 'Aug 7, 2020', label: 'Official Japan online store and limited-time shop at Shibuya Loft open', source: 'POP MART JAPAN press release (July 2020)', href: 'https://prtimes.jp/main/html/rd/p/000000001.000062707.html' },
            { value: 'July 16, 2022', label: 'First permanent store in Japan, POP MART Harajuku, opens', source: 'POP MART JAPAN press release (July 2022)', href: 'https://prtimes.jp/main/html/rd/p/000000007.000062707.html' },
          ],
        },
      },
      {
        h2: '2. How did POP MART roll out in Japan? A timeline from 2020 to 2026',
        gist: 'Public releases show a sequence: online and limited-time retail first, then vending machines and pop-ups, then a permanent Harajuku store, then stores in other cities, an airport and regional shopping centers.',
        body: [
          '**POP MART began selling in Japan without a permanent store.** For overseas brands planning [how to enter the Japanese market](/en/faise-japan/guide/japan-market-entry), the order of channels is a useful part of this case.',
          'In 2021, POP MART JAPAN added ROBO SHOP vending machines and pop-up stores, including a ROBO SHOP at DiverCity Tokyo Plaza in Odaiba (April) and pop-ups at Shibuya PARCO and MAGNET by SHIBUYA109 (October). An October 2021 release said the company would keep actively rolling out pop-up stores and ROBO SHOP machines.',
          'On July 16, 2022, POP MART opened “POP MART Harajuku”, which it called its first store in Japan (日本一号店) and described as its full-scale entry into Japan. The store used designs inspired by Harajuku, included booths themed on MOLLY and SKULLPANDA, and carried about 200 products. To mark the opening, limited items, including products not yet released in China, were released over three consecutive weeks.',
        ],
        steps: [
          { title: 'July–August 2020: Online store and a limited-time shop', text: 'POP MART JAPAN is founded. On August 7, the official Japan online store and “POP MART@Shibuya Loft” (until August 24) open, with the Japan-only “LABUBU Maneki-neko”.' },
          { title: '2021: Vending machines and pop-ups', text: 'ROBO SHOP vending machines in Odaiba and elsewhere, and pop-up stores in Shibuya. The company says it will keep expanding both formats.' },
          { title: 'July 16, 2022: First permanent store in Harajuku', text: 'POP MART Harajuku opens with about 200 products and limited items released over three weeks.' },
          { title: '2024: Osaka and character-led events', text: 'Stores open at Daimaru Umeda (October) and DiverCity Tokyo Plaza (November). A Japan-only “YUKI Japanese-style” series is released, and LABUBU is selected for the Yahoo! Search Awards 2024 in the “next breakout product” category.' },
          { title: '2025: Airport, street store and character pop-ups', text: 'Stores open at Aeon LakeTown mori (May) and Narita Airport Terminal 2 (June), the brand’s first airport store in Japan. “LABUBU MINI MARKET”, described as Japan’s first LABUBU specialty store, opens as a pop-up at Tokyo Solamachi (July), and a street-level store opens in Osaka Namba (September).' },
          { title: '2026: Regional cities and exhibitions', text: 'Stores open in Fukuoka (January), Naha, Okinawa (July) and Hiroshima (August). “THE MONSTERS 10th Anniversary Exhibition Tokyo” runs at Azabudai Hills from June 11. More stores follow in Ikebukuro, Urasoe (Okinawa) and Osaka’s LUCUA SOUTH later in 2026.' },
        ],
        image: {
          src: '/images/guide/en/pop-mart-japan-success-case/pop-mart-storefront.jpg',
          alt: 'POP MART storefront with a large character statue seated outside the entrance and POP MART signage above the windows',
          caption: 'A POP MART storefront with a large character figure outside. The photo shows a store in Zhenjiang, China, not a store in Japan.',
          width: 1600,
          height: 1200,
          creditText: 'Photo: Zhou Guanhuai / Wikimedia Commons (CC0, resized)',
          creditUrl: 'https://commons.wikimedia.org/wiki/File:Pop_Mart_Store.jpg',
          licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/deed.en',
        },
      },
      {
        h2: '3. Why did POP MART catch on in Japan? Five patterns in the public record',
        gist: 'POP MART has not published a single official explanation of its Japan growth. Reading its releases in order, five recurring choices stand out.',
        body: [
          '**The public record points to Japan-only products, a staged rollout, experiential retail, a portfolio of characters, and clear official channels for news.** These are our reading of the releases, not statements by POP MART about why it succeeded.',
        ],
        quote: 'From August 7 (Friday), we will release POP MART’s first Japan-exclusive product on the official Japan online store and at “POP MART@Shibuya Loft”. (POP MART JAPAN press release, July 31, 2020; our translation)',
      },
      {
        h2: '4. Lesson 1: Launch with a Japan-only product',
        gist: 'POP MART’s first day of sales in Japan included its first Japan-exclusive product, and Japan-only releases continued in later years.',
        body: [
          'The product was “LABUBU Maneki-neko”, a LABUBU designed around the maneki-neko, the beckoning cat that Japanese shops display as a good-luck charm. A brand new to Japan chose a familiar Japanese symbol for its first local exclusive.',
          'Japan-focused releases continued. In August 2024, POP MART released the “YUKI Japanese-style series”, a blind box series in which the character YUKI takes the form of Japanese motifs such as konpeito sugar candies, wind chimes, daruma dolls and Mount Fuji. In November 2025, Japan-exclusive collaboration items between SKULLPANDA and the Japanese music group XG were sold first at a pop-up at Shibuya TSUTAYA.',
          'For your own brand, a Japan-only color, design, bundle or collaboration gives Japanese shoppers a reason to buy locally rather than through overseas resellers. It also gives local media and creators something new to talk about. This is part of [localizing a brand for Japan](/en/faise-japan/guide/localize-brand-japan), not only translating packaging.',
        ],
        callout: {
          kind: 'point',
          title: 'The point',
          text: 'A Japan-only product signals that the brand made something for Japanese customers. Ask what local motif, partner or format could make your product feel made for Japan.',
        },
      },
      {
        h2: '5. Lesson 2: Stage your channels before opening a flagship',
        gist: 'POP MART spent about two years selling through an online store, limited-time shops, pop-ups and vending machines before opening its first permanent store in Japan.',
        body: [
          'A permanent store is a large fixed commitment. POP MART’s releases show a lighter sequence first: the online store and a limited-time shop at Shibuya Loft (August 7–24) in 2020, then ROBO SHOP vending machines and pop-up stores in busy shopping areas in 2021. Only in 2022 did the permanent Harajuku store open.',
          'After Harajuku, stores spread to Osaka (2024–2025), Narita Airport Terminal 2 (June 2025, described as its first airport store in Japan), Fukuoka (January 2026), Okinawa (July 2026) and Hiroshima (August 2026).',
          'Your channels will differ, but the logic carries over. Many overseas consumer brands can test demand through their own online store, marketplaces or a short pop-up before committing to long retail leases. Our guide to [Japan e-commerce channels](/en/faise-japan/guide/japan-ecommerce-channels-comparison) compares the main online options.',
        ],
        flow: {
          caption: 'POP MART’s channel sequence in Japan, as shown in public releases',
          items: [
            { title: 'Online store + limited-time shop', text: 'August 2020, Shibuya Loft' },
            { title: 'Vending machines + pop-ups', text: '2021, Odaiba, Shibuya and others' },
            { title: 'First permanent store', text: 'July 2022, Harajuku' },
            { title: 'Other cities and an airport', text: '2024–2026, Osaka, Narita, Fukuoka, Okinawa, Hiroshima' },
          ],
        },
        image: {
          src: '/images/guide/en/pop-mart-japan-success-case/roboshop-vending-machine.jpg',
          alt: 'Yellow POP MART ROBO SHOP vending machine stocked with boxed figures, standing in a shopping mall corridor',
          caption: 'A POP MART ROBO SHOP vending machine. POP MART JAPAN used ROBO SHOP machines as one of its early sales points in Japan. The photo shows a machine in Cerritos, California, not in Japan.',
          width: 1600,
          height: 1600,
          creditText: 'Photo: Thelabubucollector / Wikimedia Commons (CC BY 4.0, resized)',
          creditUrl: 'https://commons.wikimedia.org/wiki/File:Pop_Mart_Vending_Machine_in_Cerritos,_California.jpg',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0',
        },
      },
      {
        h2: '6. Lesson 3: Make stores and pop-ups places to experience',
        gist: 'POP MART’s Japanese stores and events repeatedly offered displays, photo spots, artist appearances and exhibitions, not only shelves of products.',
        body: [
          'The Harajuku store release described booths inspired by MOLLY and SKULLPANDA. In July 2025, the pop-up “LABUBU MINI MARKET” at Tokyo Solamachi, described as Japan’s first LABUBU specialty store, offered products and novelties available only there, plus a photo spot. In 2024, the designer of AZURA, TWO CLOUDS, visited Japan for a signing event at the AZURA pop-up shop in Shibuya PARCO.',
          'In June 2026, “THE MONSTERS 10th Anniversary Exhibition Tokyo” opened at Azabudai Hills Gallery. It traced ten years of THE MONSTERS and Kasing Lung’s work, with an immersive area, original artwork and past figures.',
          'For overseas brands, the lesson is to give people a reason to visit, photograph and share, even if your product is sold mainly online. A pop-up, a sampling event or a well-designed product page can play a similar role. [Social media marketing in Japan](/en/faise-japan/services/social-media-marketing-japan) works better when there is something visual to share.',
        ],
      },
      {
        h2: '7. Lesson 4: Let the hero character open the door to the rest of the range',
        gist: 'LABUBU drew wide attention in Japan, while POP MART also promoted other characters and said it wants LABUBU visitors to discover its other IPs.',
        body: [
          'In December 2024, POP MART JAPAN announced that LABUBU had been selected for the Yahoo! Search Awards 2024 in the “next breakout product” category. The award is based on search terms whose average daily searches rose the most compared with the previous year. The same release said LABUBU’s popularity had accelerated through social media posts by well-known influencers.',
          'POP MART did not rely on LABUBU alone in Japan. Releases in 2024 described AZURA as popular in Japan and YUKI as having a loyal following there. In September 2025, POP MART opened its first DIMOO pop-up shop in Japan, in Omotesando.',
          'A November 2026 release for the Osaka LUCUA SOUTH store makes the approach explicit. The store’s main visual uses LABUBU, and the company says this is intended to lead customers who visit because of LABUBU to discover LABUBU and the many other IPs POP MART offers. The same store uses a SKULLPANDA display to show a more artistic side of designer toys.',
        ],
        callout: {
          kind: 'tip',
          title: 'How to read this',
          text: 'A breakout product can bring people in, but a planned next step, such as another product line, series or character, helps turn that attention into a broader customer base. Decide in advance what you will introduce to shoppers who arrive for your hero product.',
        },
      },
      {
        h2: '8. Lesson 5: Tell fans where to find release and entry news',
        gist: 'POP MART JAPAN repeatedly directed customers to its official social accounts, and later its official LINE account, for details on limited items, entry rules and campaigns.',
        body: [
          'The Harajuku opening release said that details on how to buy limited items and receive gifts would be posted on the official Instagram and Twitter (now X) accounts. Later store releases asked customers to check official social accounts for lottery-based entry restrictions.',
          'For some pop-ups, entry was managed by advance lottery through the official LINE account. The November 2025 SKULLPANDA pop-up at Shibuya TSUTAYA, for example, required advance lottery entry, with the lottery page published on the official LINE account.',
          'When products are limited or entry rules change, telling customers exactly where to look keeps them connected before they visit. If you work with influencers in Japan, make sure paid or gifted posts are clearly labeled as advertising under Japan’s stealth marketing rules; see our guide to [influencer disclosure rules in Japan](/en/faise-japan/guide/influencer-disclosure-rules-japan).',
        ],
      },
      {
        h2: '9. What can overseas brands reuse from POP MART’s Japan story?',
        gist: 'Start by deciding what you will offer first in Japan, where people will find it, and what they will experience, then plan the next step.',
        body: [
          'Most overseas brands are not selling collectible toys, and few will open stores. The reusable part is the order of decisions: a local reason to buy, a low-commitment first channel, an experience worth sharing, a follow-up product, and a clear place for news.',
          'Other overseas brands took different routes into Japan. Compare this case with [Gong cha](/en/faise-japan/guide/gong-cha-japan-success-case), which also opened its first Japanese store in Harajuku, and with [Blue Bottle Coffee](/en/faise-japan/guide/blue-bottle-coffee-japan-success-case). For broader context on channels, see [marketing in Japan](/en/faise-japan/guide/marketing-in-japan).',
        ],
        table: {
          caption: 'Applying POP MART’s Japan patterns to your own brand',
          head: ['Pattern', 'What POP MART did in Japan (public sources)', 'Question for your brand'],
          rows: [
            ['Japan-only products', '“LABUBU Maneki-neko” at launch; YUKI Japanese-style series; SKULLPANDA × XG Japan-exclusive items', 'What could we offer that is only, or first, available in Japan?'],
            ['Channel sequence', 'Online store and limited-time shop, then vending machines and pop-ups, then Harajuku', 'What is our first sales channel, and what comes next?'],
            ['Experiential retail', 'Character-themed booths, photo spots, signing events, an anniversary exhibition', 'Why would someone visit, photograph or share our brand?'],
            ['Portfolio of characters', 'LABUBU alongside AZURA, YUKI, DIMOO and SKULLPANDA', 'What do we introduce after our hero product?'],
            ['News channels', 'Release and entry details posted on official social accounts and LINE', 'Do customers know where to find our latest news?'],
          ],
        },
        checklist: {
          title: 'Checklist before your Japan launch',
          items: [
            'We can say in one sentence which product we will introduce first in Japan, and why.',
            'We have considered a Japan-only or Japan-first product, design or collaboration.',
            'We have chosen a first sales channel and the channel that follows it.',
            'We have planned something to experience or share beyond the product itself.',
            'We know which product or line we will introduce to customers who come for our hero product.',
            'We have official accounts ready to publish release dates and purchase information.',
            'If we work with influencers, paid or gifted posts will be labeled as advertising.',
          ],
        },
        callout: {
          kind: 'caution',
          title: 'Do not copy the case directly',
          text: 'POP MART sells a portfolio of characters through its own stores, pop-ups and vending machines. The same sequence or Japan-only products may not fit every category. Blind boxes hide the contents until opened, so describe the format factually rather than encouraging speculative buying. The number of POP MART stores in Japan could not be confirmed from public sources, so this article does not state one. Points described as our reading are interpretations, not reasons published by the brand.',
        },
      },
      {
        h2: '10. How Faise Japan can help overseas brands grow in Japan',
        gist: 'Faise Japan is a Tokyo-based marketing and growth partner for overseas consumer brands. The brand keeps its products, inventory and sales channels, and Faise Japan runs the marketing.',
        body: [
          'Faise Inc. had no involvement in POP MART’s expansion in Japan. [Faise Japan](/en/faise-japan/services) works with overseas consumer brands, including beauty, gadgets, lifestyle and D2C companies, that want a local team to build demand in Japan.',
          'Depending on your stage, support can include [Japan market entry strategy](/en/faise-japan/services/japan-market-entry-strategy), [Japanese localization](/en/faise-japan/services/japanese-localization), [influencer and creator campaigns](/en/faise-japan/influencer-marketing), [social media marketing](/en/faise-japan/services/social-media-marketing-japan), [paid ads management](/en/faise-japan/services/japan-ads-management), [PR and crowdfunding](/en/faise-japan/services/japan-pr-crowdfunding), and [Amazon Japan and Rakuten growth](/en/faise-japan/services/amazon-japan-rakuten). You can see examples of this work on our [case studies page](/en/faise-japan/case-studies), including [a portable power station creator campaign](/en/faise-japan/case-studies/power-station) and [Cyspera, a Swiss skincare brand](/en/faise-japan/case-studies/skincare-launch).',
          'Faise Japan does not buy inventory or act as a distributor. If you already have a distributor or retail partner in Japan, we can support the marketing while sales stay with them.',
        ],
        table: {
          caption: 'Where the POP MART lessons meet Faise Japan’s support',
          head: ['Lesson from the case', 'How Faise Japan can help'],
          rows: [
            ['Japan-only reason to buy', 'Japan market research, positioning and localization of messaging for Japanese customers'],
            ['Experience and buzz', 'Creator and influencer campaigns, social media content, PR and paid media'],
            ['Channel sequence', 'E-commerce and marketplace marketing, and marketing support for retail expansion'],
            ['Roles', 'The brand keeps its products, inventory and pricing; Faise Japan executes marketing in Japan'],
          ],
        },
        callout: {
          kind: 'tip',
          title: 'Planning how your brand will launch, or grow, in Japan?',
          text: 'If you are deciding which product to introduce first, which channels to use and how to make your brand worth sharing in Japan, [book a free consultation with our Tokyo-based team](https://www.faise-inc.com/en/faise-japan#book). Faise Japan can help you turn lessons like these into a practical launch and growth plan.',
        },
      },
      {
        h2: 'Sources & photo credits',
        body: [
          'This independent case study is based only on the public sources below, checked on December 28, 2026 (JST). Faise Inc. has no relationship, involvement, or affiliation with POP MART or POP MART JAPAN Co., Ltd. All trademarks belong to their respective owners.',
          'POP MART JAPAN Co., Ltd. (July 31, 2020): [POP MART establishes its Japanese subsidiary; official Japan online store and “POP MART@Shibuya Loft” open August 7](https://prtimes.jp/main/html/rd/p/000000001.000062707.html) (PR TIMES, Japanese)',
          'POP MART JAPAN Co., Ltd. (April 1, 2021): [Large ROBO SHOP vending machine arrives in Odaiba from April 10](https://prtimes.jp/main/html/rd/p/000000002.000062707.html) (PR TIMES, Japanese)',
          'POP MART JAPAN Co., Ltd. (September 29, 2021): [Pop-up stores open in Shibuya on October 1 and 2; new ROBO SHOP location](https://prtimes.jp/main/html/rd/p/000000006.000062707.html) (PR TIMES, Japanese)',
          'POP MART JAPAN Co., Ltd. (July 11, 2022): [First store in Japan, “POP MART Harajuku”, opens July 16, 2022](https://prtimes.jp/main/html/rd/p/000000007.000062707.html) (PR TIMES, Japanese)',
          'POP MART JAPAN Co., Ltd. (July 10, 2024): [AZURA pop-up shop at Shibuya PARCO from July 19, with designer signing event](https://prtimes.jp/main/html/rd/p/000000012.000062707.html) (PR TIMES, Japanese)',
          'POP MART JAPAN Co., Ltd. (August 20, 2024): [New “YUKI” release in a Japan-exclusive design](https://prtimes.jp/main/html/rd/p/000000013.000062707.html) (PR TIMES, Japanese)',
          'POP MART JAPAN Co., Ltd. (October 8, 2024): [Umeda Daimaru store opens October 12](https://prtimes.jp/main/html/rd/p/000000014.000062707.html) (PR TIMES, Japanese)',
          'POP MART JAPAN Co., Ltd. (November 5, 2024): [DiverCity store opens November 9](https://prtimes.jp/main/html/rd/p/000000015.000062707.html) (PR TIMES, Japanese)',
          'POP MART JAPAN Co., Ltd. (December 11, 2024): [LABUBU selected for the Yahoo! Search Awards 2024, “next breakout product” category](https://prtimes.jp/main/html/rd/p/000000017.000062707.html) (PR TIMES, Japanese)',
          'POP MART JAPAN Co., Ltd. (April 30, 2025): [Aeon LakeTown mori store opens May 3](https://prtimes.jp/main/html/rd/p/000000020.000062707.html) (PR TIMES, Japanese)',
          'POP MART JAPAN Co., Ltd. (June 11, 2025): [Narita Airport Terminal 2 store opens June 28](https://prtimes.jp/main/html/rd/p/000000021.000062707.html) (PR TIMES, Japanese)',
          'POP MART JAPAN Co., Ltd. (July 17, 2025): [Pop-up shop “LABUBU MINI MARKET” opens at Tokyo Solamachi on July 18](https://prtimes.jp/main/html/rd/p/000000022.000062707.html) (PR TIMES, Japanese)',
          'POP MART JAPAN Co., Ltd. (September 4, 2025): [POP MART Osaka Namba store opens September 6](https://prtimes.jp/main/html/rd/p/000000023.000062707.html) (PR TIMES, Japanese)',
          'POP MART JAPAN Co., Ltd. (September 17, 2025): [DIMOO “The Missing Day” pop-up shop opens in Omotesando on September 19](https://prtimes.jp/main/html/rd/p/000000024.000062707.html) (PR TIMES, Japanese)',
          'POP MART JAPAN Co., Ltd. (November 10, 2025): [Japan-exclusive collaboration items with XG released first at a pop-up](https://prtimes.jp/main/html/rd/p/000000027.000062707.html) (PR TIMES, Japanese)',
          'POP MART JAPAN Co., Ltd. (January 15, 2026): [Fukuoka PARCO store opens January 31](https://prtimes.jp/main/html/rd/p/000000032.000062707.html) (PR TIMES, Japanese)',
          'POP MART JAPAN Co., Ltd. (May 11, 2026): [Exhibition tracing ten years of THE MONSTERS and Kasing Lung arrives in Tokyo on June 11](https://prtimes.jp/main/html/rd/p/000000035.000062707.html) (PR TIMES, Japanese)',
          'POP MART JAPAN Co., Ltd. (July 10, 2026): [POP MART arrives in Okinawa](https://prtimes.jp/main/html/rd/p/000000038.000062707.html) (PR TIMES, Japanese)',
          'POP MART JAPAN Co., Ltd. (August 7, 2026): [POP MART arrives in the Chugoku–Shikoku region, Hiroshima PARCO](https://prtimes.jp/main/html/rd/p/000000039.000062707.html) (PR TIMES, Japanese)',
          'POP MART JAPAN Co., Ltd. (October 2, 2026): [POP MART Ikebukuro PARCO store reopens after relocation and expansion](https://prtimes.jp/main/html/rd/p/000000041.000062707.html) (PR TIMES, Japanese)',
          'POP MART JAPAN Co., Ltd. (October 23, 2026): [New store at Urasoe Nishikaigan PARCO CITY, Okinawa](https://prtimes.jp/main/html/rd/p/000000042.000062707.html) (PR TIMES, Japanese)',
          'POP MART JAPAN Co., Ltd. (October 30, 2026): [POP MART LUCUA SOUTH store opens in Osaka](https://prtimes.jp/main/html/rd/p/000000043.000062707.html) (PR TIMES, Japanese)',
          'POP MART: [Corporate overview and legal notice (POP MART JAPAN Co., Ltd.)](https://www.popmart.com/jp/help/corporate-overview) (Japanese)',
          'Photos (all Wikimedia Commons, free commercial licenses, no AI-generated images; none shows a store in Japan): Thumbnail by [Bahnfrend / Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Pop_Mart_Sydney_Domestic_Airport_Store,_2026_%2801%29.jpg) ([CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0), resized; Sydney, Australia); Body 1 by [Zhou Guanhuai / Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Pop_Mart_Store.jpg) ([CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/deed.en), resized; Zhenjiang, China); Body 2 by [Thelabubucollector / Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Pop_Mart_Vending_Machine_in_Cerritos,_California.jpg) ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0), resized; Cerritos, California).',
        ],
      },
    ],
    faq: [
      {
        q: 'Is POP MART a Japanese brand?',
        a: 'No. POP MART is a Chinese brand. POP MART JAPAN’s press releases describe it as a designer toy brand based in Beijing, founded in 2010. Its Japanese subsidiary, POP MART JAPAN Co., Ltd., was established in July 2020.',
      },
      {
        q: 'When did POP MART enter Japan?',
        a: 'Sales in Japan began in 2020. On August 7, 2020, POP MART opened its official Japan online store and a limited-time shop at Shibuya Loft. Its first permanent store in Japan, POP MART Harajuku, opened on July 16, 2022.',
      },
      {
        q: 'Why did POP MART and LABUBU become popular in Japan?',
        a: 'POP MART has not published a single official explanation. From its public releases, recurring patterns include Japan-only products starting with “LABUBU Maneki-neko”, a staged rollout from online and temporary retail to permanent stores, experiential stores and pop-ups, several characters beyond LABUBU, and official social and LINE accounts for release news. In December 2024, LABUBU was selected for the Yahoo! Search Awards 2024 in the “next breakout product” category.',
      },
      {
        q: 'What is LABUBU?',
        a: 'LABUBU is a character sold by POP MART. The 2020 launch release describes LABUBU as a picture-book character by the designer Kasing Lung, and a 2024 release describes LABUBU as a group of elves within the IP called THE MONSTERS. In 2020, “LABUBU Maneki-neko” was released as POP MART’s first Japan-exclusive product.',
      },
      {
        q: 'What is a blind box?',
        a: 'A blind box is a sealed package whose contents are unknown until it is opened. POP MART JAPAN describes blind boxes as products where you cannot tell which character is inside until you open them, and as part of the fun of collecting.',
      },
      {
        q: 'Was Faise Japan involved in POP MART’s expansion in Japan?',
        a: 'No. Faise Inc. has no relationship, involvement, or affiliation with POP MART or POP MART JAPAN Co., Ltd. This article is an independent analysis based only on public sources. Overseas brands looking for Japan marketing support can book a consultation on the Faise Japan page.',
      },
    ],
  },
  {
    slug: 'ikea-japan-success-case',
    goal: 'cases',
    title: 'How IKEA Won in Japan: Lessons for Overseas Brands',
    h1: 'How IKEA won in Japan: why it left in 1986 and what changed when it returned in 2006',
    description: 'IKEA left Japan in 1986 and returned in 2006 after visiting more than 100 homes in Tokyo. Compare its two Japan market entry strategies and see how your brand can test product fit, service and delivery.',
    lead: 'IKEA succeeded in Japan on its second attempt by studying how people lived, narrowing its product range and adding delivery and support. Its first attempt, which ended in 1986, had translated the brand\'s marketing into Japanese while keeping the same standardized offer.',
    note: 'Faise Inc. has no relationship, involvement, or affiliation with IKEA or IKEA Japan K.K. This case study is based on public sources.',
    summary: [
      'IKEA\'s first stay in Japan ran from **1974 to 1986**. Shoppers liked the design, but sizes and self-service clashed with daily life.',
      'Before reopening in **2006**, IKEA visited **more than 100 homes in Tokyo** and adapted its range, showrooms and delivery.',
      'A smaller brand can copy the method: **observe real use, launch a focused range, and fix problems found after purchase.**',
    ],
    summaryVariant: 'cards',
    closing: {
      title: 'What to take from IKEA\'s two attempts in Japan',
      items: [
        'Test the product in customers\' homes, even when early reactions to the design are favorable.',
        'Give local partners and staff a way to influence the product, range and service.',
        'Budget for delivery and after-sales support, and keep learning from customers after launch.',
      ],
      variant: 'cards',
    },
    cta: {
      title: 'Does your product fit life in Japan?',
      body: 'Tell us which products you want to sell in Japan and what you already know about your buyers. Faise Japan will help you plan a focused launch test, from positioning to Japanese product pages and ads.',
    },
    published: '2026-12-30',
    updated: '2026-12-30',
    cover: {
      type: 'typographic',
    },
    thumbnail: {
      src: '/images/guide/en/thumbs/ikea-japan-success-case.jpg',
      alt: 'Self-service area inside the IKEA Sendai store in Japan, with flat-packed furniture and boxes on display',
      credit: 'Photo: Kirakiraouji / Wikimedia Commons, CC BY-SA 3.0 (cropped)',
      sourceLabel: 'Wikimedia Commons',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:IKEA-Sendai-_Japan02.JPG',
      licenseLabel: 'CC BY-SA 3.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
    },
    sections: [
      {
        h2: '1. Why did IKEA leave Japan in 1986?',
        body: [
          '**IKEA\'s first Japanese business ended in 1986 after several difficulties, including limited capital and limited understanding of how Japanese customers lived.** IKEA is a Swedish home furnishing company founded by Ingvar Kamprad in 1943. Since 1953 it has used flat packs, which let customers carry furniture home and assemble it themselves ([IKEA heritage](https://www.ikea.com/jp/ja/this-is-ikea/about-us/our-heritage-pubad29a981/)).',
          'In 1974, a Japanese franchise holder opened small IKEA Corners inside department stores such as Tokyu and Meitetsu. Newspaper ads, subway posters and a Japanese catalogue supported the launch, according to the [IKEA Museum\'s account of the first attempt](https://ikeamuseum.com/en/explore/the-story-of-ikea/too-big-in-japan/).',
          '**Customers responded to the design but often found the furniture too bulky.** The export manager at the time recalled that people liked the shape of the KONTIKI easy chair, but that it was far too big. Many city residents also relied on public transport, which made large flat packs difficult to take home.',
          'The franchise holder had warned early on that some adaptation to Japanese living conditions might be needed. IKEA declined at the time because its strategy was to replicate the same concept and range. IKEA took over the Japanese business itself in 1983, and all of its Japanese retail sites closed in 1986.',
        ],
        callout: {
          kind: 'point',
          title: 'A translated campaign is not the same as a localized offer',
          text: 'IKEA already had Japanese advertising and a Japanese catalogue in the 1970s. What stayed unchanged was the product range and the way customers were expected to receive and assemble the furniture.',
        },
      },
      {
        h2: '2. How did IKEA prepare for its return to Japan?',
        body: [
          '**IKEA spent several years preparing before it reopened in Japan.** IKEA Japan was founded in July 2002, and its first store in this new period opened in Funabashi, Chiba, on April 24, 2006 ([IKEA Japan](https://prtimes.jp/main/html/rd/p/000000402.000065734.html)). The [IKEA Museum](https://ikeamuseum.com/en/explore/the-story-of-ikea/retail-revival-in-japan/) says an opening had originally been planned for around 2005, but Kamprad urged the team not to rush.',
          'IKEA hired Tommy Kullberg, a business advisor who had lived in Japan since 1988; he became CEO of IKEA Japan. It also recruited people who knew both Swedish and Japanese culture to work with local employees.',
          'Before the launch, the team made more than 100 home visits in Tokyo. They visited people living alone, families with children, young urban couples and suburban households, measuring rooms and looking inside wardrobes and kitchens. IKEA also studied more than 40,000 photographs from Japanese homes.',
        ],
        image: {
          src: '/images/guide/en/ikea-japan-success-case/measuring-for-home.jpg',
          alt: 'Measuring tape and a pen lying on top of an architectural floor plan on a wooden table',
          caption: 'Illustrative stock photo. Before returning to Japan, IKEA measured rooms in customers\' homes to understand how its furniture would be used.',
          width: 1600,
          height: 1068,
          creditText: 'Photo: Anete Lusina / Pexels (resized)',
          creditUrl: 'https://www.pexels.com/photo/instruments-prepared-for-measurements-in-house-4792479/',
          licenseUrl: 'https://www.pexels.com/license/',
        },
      },
      {
        h2: '3. What did IKEA change between its first and second attempts?',
        body: [
          '**IKEA kept its core idea of affordable furniture but changed the range, the displays and the service around it.** The IKEA Museum describes low ceilings, residents who did not like drilling into walls, and a large need for smart organization and storage ([IKEA Museum](https://ikeamuseum.com/en/explore/the-story-of-ikea/retail-revival-in-japan/)).',
          'The first store in 2006 offered a filtered selection from IKEA\'s usual 10,000 products, with fewer three-seater sofas and huge wardrobes. A few years later, the Japanese range was down to 7,500 products, and some bookcases and wardrobes had been made shorter.',
        ],
        table: {
          caption: 'IKEA in Japan: 1974–1986 compared with the return from 2006',
          head: [
            'Area',
            'First attempt (1974–1986)',
            'Second attempt (from 2006)',
          ],
          rows: [
            [
              'Operating model',
              'Started with a Japanese franchise holder; IKEA took over in 1983',
              'IKEA Japan founded in 2002 to run the business',
            ],
            [
              'Customer research',
              'Local partner\'s suggestion to adapt was declined',
              'More than 100 home visits in Tokyo; more than 40,000 photographs studied',
            ],
            [
              'Product range',
              'Same range strategy as other markets',
              'Filtered selection from the usual 10,000 products, later 7,500',
            ],
            [
              'Product presentation',
              'Department store corners and Japanese catalogues',
              'Around 70 room settings customized to Japanese conditions at opening',
            ],
            [
              'Delivery and assembly',
              'Customers were expected to carry and assemble products',
              'Delivery offered for smaller and larger items; most customers requested delivery and assembly help',
            ],
            [
              'In-store service',
              'Do-it-yourself concept conflicted with expectations of service',
              'More employees than in other countries, though some global service practices remained',
            ],
          ],
        },
      },
      {
        h2: '4. How did IKEA show its products and expand its sales channels?',
        body: [
          '**At its 2006 opening, IKEA displayed furniture in rooms sized like Japanese homes.** Swedish and Japanese interior decorators built around 70 room settings, including 4.5-tatami rooms. A tatami (畳) mat is a traditional Japanese floor mat, and room size in Japan is often expressed in tatami units ([IKEA Museum](https://ikeamuseum.com/en/explore/the-story-of-ikea/retail-revival-in-japan/)).',
          'Not every presentation choice worked immediately. The decorators initially painted the walls in bright colors, then repainted them white and beige, and later brought back brighter colors once consumers were used to them. The pre-launch billboard campaign also drew criticism: some people read messages about staying at home as encouraging people not to go to work.',
          'After the Funabashi opening, which drew 35,000 visitors on its first day, IKEA added stores and then digital channels. The milestones below come from [IKEA Japan\'s official timeline](https://www.ikea.com/jp/ja/files/pdf/cb/14/cb145554/ikea_japan_timeline_20th_a3_jp.pdf) and the [IKEA Museum](https://ikeamuseum.com/en/explore/the-story-of-ikea/retail-revival-in-japan/).',
        ],
        steps: [
          {
            title: 'April 2006: customer support, then the first store',
            text: 'The customer support center opened on April 3. IKEA Tokyo-Bay in Funabashi followed on April 24.',
          },
          {
            title: '2006–2014: more large stores across Japan',
            text: 'Yokohama opened in September 2006, followed by stores in other regions, including Fukuoka in 2012 and Sendai in 2014.',
          },
          {
            title: '2017: online store',
            text: 'IKEA Japan launched its online store on April 21, 2017.',
          },
          {
            title: '2020–2026: city stores, pop-ups and more locations',
            text: 'IKEA released its app and opened its first Japanese city store in Harajuku in 2020. It began expanding pop-ups nationwide in 2021, and IKEA Okayama opened in April 2026.',
          },
        ],
      },
      {
        h2: '5. What did IKEA learn after the 2006 launch?',
        body: [
          '**Even after years of research, IKEA had to correct problems that appeared once customers started using the products.** Early on, many items were returned because furniture would not fit through narrow doorways or into small lifts. IKEA responded with measuring instructions for customers and changed some assembly instructions ([IKEA Museum](https://ikeamuseum.com/en/explore/the-story-of-ikea/retail-revival-in-japan/)).',
          'For example, some wardrobes had to be assembled while standing, because customers could not always lift them upright afterward. IKEA also tried to present self-assembly as a warm family activity. According to the museum, though, the do-it-yourself concept did not catch on in Japan, even though resistance was lower than in 1974.',
          'IKEA Japan says it continues regular home visits in each area and reflects what it learns in store displays. It also acted on customer feedback for the RÅSKOG utility cart: launched in 2012, the cart gained a more compact size in 2018 ([IKEA Japan, March 2026](https://prtimes.jp/main/html/rd/p/000000402.000065734.html)). The same release reported 14 stores and about 800 pickup locations across Japan as of March 2026.',
        ],
        image: {
          src: '/images/guide/en/ikea-japan-success-case/ikea-harajuku-bedroom.jpg',
          alt: 'Several beds and mattresses displayed in a furniture showroom at the former IKEA Harajuku store',
          caption: 'Bed display at IKEA Harajuku, photographed in July 2020. IKEA Harajuku was the company\'s first city store in Japan and closed in February 2026.',
          width: 1600,
          height: 1045,
          creditText: 'Photo: Real Estate Japan / Wikimedia Commons (CC BY 2.0, resized)',
          creditUrl: 'https://commons.wikimedia.org/wiki/File:IKEA_Harajuku_Tokyo_(50064990872).jpg',
          licenseUrl: 'https://creativecommons.org/licenses/by/2.0',
        },
      },
      {
        h2: '6. Five lessons for your own Japan market entry strategy',
        body: [
          '**The reusable part of this story is IKEA\'s process of observing, selecting and adjusting.** Our reading of the public record is that awareness alone did not solve the problems of the first attempt. Japanese media were interested from the beginning, yet the offer still did not fit customers\' circumstances.',
          'The same questions apply outside furniture. A cosmetics brand can check how much storage space a bottle needs, while a gadget brand can watch someone unbox and set up a device. See [Japanese consumer behavior](/en/faise-japan/guide/japanese-consumer-behavior-overseas-brands) for more on how shoppers evaluate unfamiliar overseas brands.',
        ],
        lessons: {
          caption: 'From IKEA\'s experience to your launch plan',
          items: [
            {
              title: 'Observe how customers use the product',
              text: 'Watch Japanese customers use your product or a competing one in their normal setting, and record where they hesitate.',
            },
            {
              title: 'Act on feedback from local partners',
              text: 'Agree before launch on who reviews local feedback and who at headquarters can approve changes.',
            },
            {
              title: 'Launch with a focused range',
              text: 'Choose the products whose size, price and use fit Japan first, instead of bringing your entire catalogue.',
            },
            {
              title: 'Market the complete customer experience',
              text: 'Include delivery, setup and support in your offer, and show these details on Japanese product pages and in ads.',
            },
            {
              title: 'Treat returns and questions as research',
              text: 'Group customer questions and return reasons every week during the pilot, and fix the product page or the product itself.',
            },
          ],
        },
        table: {
          caption: 'Applying the lessons by product category',
          head: [
            'Category',
            'What to test with Japanese users',
            'What to show on the Japanese product page',
          ],
          rows: [
            [
              'Furniture and home goods',
              'Fit within the room, entryway and storage space',
              'Dimensions in a familiar Japanese room, package size, delivery and assembly options',
            ],
            [
              'Beauty and cosmetics',
              'Packaging, quantity, storage and daily routine',
              'Product size, how to use it, and approved product information',
            ],
            [
              'Gadgets and electronics',
              'Setup, storage, compatibility and charging',
              'Japanese setup steps, included accessories and support contacts',
            ],
          ],
        },
      },
      {
        h2: '7. How can a smaller overseas brand run a similar Japan pilot?',
        body: [
          '**You do not need to open stores or spend years preparing to test whether your product fits Japan.** The 90-day plan and budget checklist below are our suggestions for a smaller brand; IKEA\'s public accounts do not provide a launch budget you could reuse.',
          'If you work with a distributor, make sure the agreement gives you access to sales data, reviews and customer feedback. Our guides on [finding a distributor in Japan](/en/faise-japan/guide/find-distributor-in-japan) and [choosing between a license, a distributor and marketing-only support](/en/faise-japan/guide/exclusive-license-vs-marketing-only-japan) cover those decisions.',
        ],
        flow: {
          caption: 'A suggested 90-day Japan fit pilot',
          items: [
            {
              title: 'Days 1–30: observe',
              text: 'Interview or observe Japanese users, review competitors and select a few products.',
            },
            {
              title: 'Days 31–45: adapt',
              text: 'Create Japanese product pages, photos in Japanese settings, ads and support answers.',
            },
            {
              title: 'Days 46–75: sell',
              text: 'Launch through one or two channels and record sales, questions and returns.',
            },
            {
              title: 'Days 76–90: decide',
              text: 'Keep, change or drop each product before adding channels or inventory.',
            },
          ],
        },
        checklist: {
          title: 'Before you approve a Japan pilot budget',
          items: [
            'Customer research and a review of competing products',
            'Changes to product size, packaging, accessories or instructions',
            'Japanese copy, photos and video showing the product in use',
            'Social media, creators, PR and paid ads for the first channel',
            'Channel fees, delivery, setup, returns and Japanese-language customer support',
            'Decision criteria for sales, margin and feedback before expanding',
          ],
        },
        callout: {
          kind: 'caution',
          title: 'Do not copy IKEA\'s channel sequence directly',
          text: 'IKEA returned with large physical stores in 2006 and added an online store in Japan in 2017. A new overseas brand today may find it more practical to begin online, through a marketplace, its own store or crowdfunding. Choose channels based on your product, resources and customers.',
        },
      },
      {
        h2: '8. How can Faise Japan help you adapt and launch your brand?',
        body: [
          'Faise Inc. had no involvement in IKEA\'s business in Japan. [Faise Japan](/en/faise-japan/services), the Tokyo-based team of Faise Inc., is a comprehensive marketing and business growth partner covering market research, brand marketing, localization, creators, social media, creative production, paid ads, e-commerce and crowdfunding. You keep your products, inventory and pricing.',
          'We can start with [Japan market entry strategy](/en/faise-japan/services/japan-market-entry-strategy), then connect [Japanese localization](/en/faise-japan/services/japanese-localization), [social media marketing](/en/faise-japan/services/social-media-marketing-japan) and [Amazon Japan and Rakuten marketing](/en/faise-japan/services/amazon-japan-rakuten). Overseas agencies can use our [white-label support](/en/agency-partners).',
          '**Examples from our own, separate work.** For [AI translation earbuds launched on Makuake](/en/faise-japan/case-studies/translation-earbuds), we ran a pre-sale, a Japanese Instagram account and a localized store together; the campaign raised ¥32.4M from 630 backers. For [Luxora](/en/faise-japan/case-studies/luxora), a Japanese skincare and cosmetics online store, we worked on purchase flow, messaging, advertising and retention.',
          'For next steps, read our guides to [entering the Japanese market step by step](/en/faise-japan/guide/japan-market-entry), [localizing your brand for Japan](/en/faise-japan/guide/localize-brand-japan) and [Japan ecommerce market entry](/en/faise-japan/guide/japan-ecommerce-market-entry). You can also compare [how Anker won in Japan](/en/faise-japan/guide/anker-japan-success-case) and [how EcoFlow won in Japan](/en/faise-japan/guide/ecoflow-japan-success-case).',
          'If you are unsure which products or messages to adapt, or an earlier attempt in Japan stalled, we can help you design a pilot that connects research, localized content, marketing and sales. [Book a free consultation with our Tokyo-based team about your Japan launch or relaunch](https://www.faise-inc.com/en/faise-japan#book).',
        ],
      },
      {
        h2: 'Sources & photo credits',
        list: [
          'IKEA Museum: [The first attempt on the Japanese market — Too big in Japan](https://ikeamuseum.com/en/explore/the-story-of-ikea/too-big-in-japan/)',
          'IKEA Museum: [Story of the second try to make it in Japan — Retail revival in Japan](https://ikeamuseum.com/en/explore/the-story-of-ikea/retail-revival-in-japan/)',
          'IKEA Japan: [IKEA history and heritage](https://www.ikea.com/jp/ja/this-is-ikea/about-us/our-heritage-pubad29a981/) (Japanese)',
          'IKEA Japan (March 2026): [IKEA Japan timeline for its 20th anniversary](https://www.ikea.com/jp/ja/files/pdf/cb/14/cb145554/ikea_japan_timeline_20th_a3_jp.pdf) (PDF, Japanese)',
          'IKEA Japan (March 31, 2026): [IKEA Japan 20th anniversary press release](https://prtimes.jp/main/html/rd/p/000000402.000065734.html) (PR TIMES, Japanese)',
          'Photo: Kirakiraouji / [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:IKEA-Sendai-_Japan02.JPG), [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/deed.en). Cropped and resized; the adapted image is available under the same license.',
          'Photo: Real Estate Japan / [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:IKEA_Harajuku_Tokyo_%2850064990872%29.jpg), [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/). Resized.',
          'Photo: Anete Lusina / [Pexels](https://www.pexels.com/photo/instruments-prepared-for-measurements-in-house-4792479/), [Pexels License](https://www.pexels.com/license/). Resized.',
        ],
        body: [
          'Sources were checked on December 30, 2026 (JST). Faise Inc. has no relationship, involvement, or affiliation with IKEA or IKEA Japan K.K. All trademarks belong to their respective owners.',
        ],
      },
    ],
    faq: [
      {
        q: 'Why did IKEA leave Japan in 1986?',
        a: 'The IKEA Museum cites several factors, from a lack of capital to a lack of insight into Japanese society. Customers often found the furniture too bulky, and carrying and assembling it themselves did not match their expectations.',
      },
      {
        q: 'When did IKEA return to Japan?',
        a: 'IKEA Japan was founded in July 2002, and IKEA Tokyo-Bay opened in Funabashi, Chiba, on April 24, 2006. IKEA Japan reported 35,000 visitors on the opening day.',
      },
      {
        q: 'Is IKEA a Japanese brand?',
        a: 'No. IKEA is a Swedish home furnishing company founded by Ingvar Kamprad in 1943. IKEA Japan K.K., founded in 2002, operates its business in Japan.',
      },
      {
        q: 'How did IKEA adapt its products to Japan?',
        a: 'After visiting Japanese homes, IKEA offered fewer large sofas and wardrobes and reduced the height of some products. It also adapted its showrooms and offered home delivery, and it kept making changes after launch.',
      },
      {
        q: 'What can a smaller overseas brand learn from IKEA in Japan?',
        a: 'A smaller brand can observe how Japanese customers use similar products, launch a limited selection and test delivery and support before scaling. A short online or crowdfunding pilot can provide much of this feedback without opening a physical store.',
      },
      {
        q: 'Was Faise Japan involved in IKEA\'s Japan expansion?',
        a: 'No. Faise Inc. has no relationship, involvement, or affiliation with IKEA or IKEA Japan K.K. This article is an independent analysis of public sources.',
      },
    ],
  },
  {
    slug: 'haagen-dazs-japan-success-case',
    goal: 'cases',
    title: 'How Häagen-Dazs Won in Japan: Lessons for Overseas Brands',
    h1: 'How Häagen-Dazs won in Japan: from a premium launch to everyday shopping',
    description: 'Häagen-Dazs entered Japan in 1984 as ice cream for adults, introduced single-serving cups in 1985 and began selling in convenience stores in 1990. See how its Japan market entry strategy can inform your launch.',
    lead: 'Häagen-Dazs succeeded in Japan by first building a premium image among adults, then changing the size of its product and widening distribution. The American ice cream brand began selling in Japan in 1984, and several products later developed by its Japanese team also found customers overseas.',
    note: 'Faise Inc. has no relationship, involvement, or affiliation with Häagen-Dazs, Häagen-Dazs Japan or its shareholders. This case study is based on public sources.',
    summary: [
      'Häagen-Dazs started in **department stores, upscale supermarkets and its own shops**, presenting ice cream as a treat for adults.',
      'Its **mini cup for Japan arrived in March 1985**, about five years before convenience store sales began in 1990.',
      'A smaller brand can follow the same order: **define one occasion, make a first trial easy, then expand with consistent service.**',
    ],
    summaryVariant: 'cards',
    closing: {
      title: 'What to take from Häagen-Dazs in Japan',
      items: [
        'Decide who the product is for in Japan and which daily moment it belongs to.',
        'Give first-time buyers an easy way to try the product without relying on discounts.',
        'Collect customer feedback from launch, and widen distribution when your team can maintain quality.',
      ],
      variant: 'cards',
    },
    cta: {
      title: 'Planning to launch a premium product in Japan?',
      body: 'Tell us what you sell, where you sell it today and which Japanese customers you want to reach. Faise Japan can help you choose your first sales channel and prepare the Japanese message, product page and campaign around it.',
    },
    published: '2027-01-01',
    updated: '2027-01-01',
    cover: {
      type: 'typographic',
    },
    thumbnail: {
      src: '/images/guide/en/thumbs/haagen-dazs-japan-success-case.jpg',
      alt: 'Rows of Häagen-Dazs mini cups on shelves inside a convenience store freezer in Okinawa, Japan',
      credit: 'Photo: Naha Mama Pavilionz / Wikimedia Commons, CC0 1.0 (cropped)',
      sourceLabel: 'Wikimedia Commons',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:JP_%E6%97%A5%E6%9C%AC_Japan_%E6%B2%96%E7%B9%A9_OKINAWA_%E4%BE%BF%E5%88%A9%E5%95%86%E5%BA%97_Lawson_stores_%E5%95%86%E5%93%81_January_2025_R12S_04.jpg',
      licenseLabel: 'CC0 1.0',
      licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    },
    sections: [
      {
        h2: '1. Is Häagen-Dazs a Japanese brand?',
        body: [
          '**No. Häagen-Dazs is an American brand that Reuben Mattus founded in New York in 1961.** According to the [official history of Häagen-Dazs Japan](https://www.haagen-dazs.co.jp/company/aboutus/history), he wanted to make high-quality ice cream that adults would also enjoy. The company still describes its approach as using simple ingredients ([Häagen-Dazs Japan on quality](https://www.haagen-dazs.co.jp/company/commitment/quality)).',
          'The Japanese business has two Japanese shareholders. The [Häagen-Dazs Japan company profile](https://www.haagen-dazs.co.jp/company/aboutus/overview) lists Häagen-Dazs Nederland B.V. with 50%, Suntory Holdings with 40% and Takanashi Milk Products with 10%. The same profile reports sales of ¥55.6 billion for 2025.',
          'These are the current shareholders listed by the company. An overseas brand planning its own launch should separately decide which partner, if any, will handle importing, sales and marketing, and which decisions it will keep.',
        ],
        facts: {
          caption: 'Häagen-Dazs in Japan at a glance',
          items: [
            {
              value: '1961',
              label: 'Brand founded in New York, United States',
              source: 'Häagen-Dazs Japan history',
              href: 'https://www.haagen-dazs.co.jp/company/aboutus/history',
            },
            {
              value: '1984',
              label: 'Sales start in Japan; Häagen-Dazs Japan established in August',
              source: 'Häagen-Dazs Japan history',
              href: 'https://www.haagen-dazs.co.jp/company/aboutus/history',
            },
            {
              value: '¥55.6 billion',
              label: 'Häagen-Dazs Japan sales in 2025',
              source: 'Häagen-Dazs Japan company profile',
              href: 'https://www.haagen-dazs.co.jp/company/aboutus/overview',
            },
            {
              value: '2013',
              label: 'End of the original branded shop network in Japan',
              source: 'Häagen-Dazs Japan history',
              href: 'https://www.haagen-dazs.co.jp/company/aboutus/history',
            },
          ],
        },
      },
      {
        h2: '2. How did Häagen-Dazs introduce itself to Japan in 1984?',
        body: [
          '**Häagen-Dazs positioned itself as ice cream for adults and began in a limited set of places.** [Nikkei Xtrend reported in 2025](https://xtrend.nikkei.com/atcl/contents/18/00385/00056/) that, when the brand arrived, many people in Japan associated ice cream with children eating it in summer. There were few premium ice cream choices.',
          'The company deliberately limited its early distribution to department stores and upscale supermarkets, and used events with celebrities to shape its image, according to the same report. In October 1984 it released pint products in five flavors: vanilla, strawberry, rum raisin, Swiss almond chocolate and coffee chip ([Häagen-Dazs Japan history](https://www.haagen-dazs.co.jp/company/aboutus/history)).',
          'The following month, the first Häagen-Dazs shop in Japan opened in Aoyama, Tokyo. The company recalls long lines day after day at that time. [Nikkei BizGate](https://bizgate.nikkei.com/article/DGXZQOLM293ZT029052026000000) notes that adults queuing for ice cream made the difference from the earlier image of a children\'s snack easy to see.',
          'Our reading is that the choice of location did part of the work of advertising. Where a customer first encounters an unfamiliar brand gives them a clue about its price and who it is for.',
        ],
        image: {
          src: '/images/guide/en/haagen-dazs-japan-success-case/haagen-dazs-shop-umeda-2012.jpg',
          alt: 'Häagen-Dazs ice cream shop in Umeda Station, Osaka, with two people standing at the counter seen from behind',
          caption: 'A Häagen-Dazs shop in Umeda Station, Osaka, photographed in November 2012. The company ended its branded shop business in Japan in April 2013.',
          width: 1600,
          height: 1200,
          creditText: 'Photo: Tokumeigakarinoaoshima / Wikimedia Commons (CC0 1.0, resized)',
          creditUrl: 'https://commons.wikimedia.org/wiki/File:H%C3%A4agen-Dazs_shop_in_Umeda_station.JPG',
          licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
        },
      },
      {
        h2: '3. Why did Häagen-Dazs create mini cups for Japan?',
        body: [
          '**The mini cup gave Japanese customers a portion designed to be finished by one person.** Häagen-Dazs Japan launched vanilla and chocolate mini cups in March 1985, describing them today as a standard size created for the Japanese market ([Häagen-Dazs Japan history](https://www.haagen-dazs.co.jp/company/aboutus/history)).',
          'Nikkei Xtrend contrasts this format with the larger pint, which was the mainstream size in the United States. Häagen-Dazs Japan added ice cream gifts in 1986 and a six-pack of mini cups in 1994, another format tailored to Japan.',
          'The timeline suggests that changing the portion was a separate decision from changing the flavor. A brand entering Japan can keep its core product and still test whether the pack size, bundle or gift option suits local buying habits.',
        ],
        image: {
          src: '/images/guide/en/haagen-dazs-japan-success-case/haagen-dazs-milk-tea-cup.jpg',
          alt: 'A Häagen-Dazs mini cup of English Milk Tea ice cream with English and Japanese labeling',
          caption: 'A Häagen-Dazs English Milk Tea mini cup photographed in Japan in September 2009.',
          width: 1600,
          height: 1200,
          creditText: 'Photo: David Pursehouse / Wikimedia Commons (CC BY 2.0, resized)',
          creditUrl: 'https://commons.wikimedia.org/wiki/File:H%C3%A4agen-Dazs_English_Milk_Tea_Ice_Cream_(4007562759).jpg',
          licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
        },
      },
      {
        h2: '4. When did Häagen-Dazs expand into Japanese convenience stores?',
        body: [
          '**Häagen-Dazs began selling in Japanese convenience stores in March 1990, more than five years after its Japan launch.** Nikkei Xtrend says the brand moved into mainstream supermarkets and convenience stores after establishing its premium image, and used television advertising to reach more people.',
          'Japan lifted its restrictions on ice cream imports in 1990, and Häagen-Dazs began importing ice cream bars that April. In a [2026 interview with Nikkei BizGate](https://bizgate.nikkei.com/article/DGXZQOLM051FQ005062026000000), Kazuo Kitagawa, then head of marketing at Häagen-Dazs Japan, recalled that starting to sell through convenience stores made a major contribution to spreading the brand.',
          'In May 1991, Japan saw the first television commercial for the Häagen-Dazs brand anywhere in the world, known as the Horse Race commercial ([Häagen-Dazs Japan history](https://www.haagen-dazs.co.jp/company/aboutus/history)). Advertising to a broad audience therefore came after the product was easier to buy.',
        ],
        flow: {
          caption: 'How Häagen-Dazs widened its distribution in Japan',
          items: [
            {
              title: '1984: Selective launch',
              text: 'Department stores, upscale supermarkets and the first shop in Aoyama',
            },
            {
              title: '1985: Mini cups',
              text: 'Single-serving size created for Japan',
            },
            {
              title: '1990: Everyday retail',
              text: 'Convenience store sales begin',
            },
            {
              title: '2001: Online shop',
              text: 'Official online shop opens',
            },
            {
              title: '2013: Focus on retail',
              text: 'Branded shop network closes; sales concentrate on retailers',
            },
          ],
        },
      },
      {
        h2: '5. Which products did Häagen-Dazs develop in Japan?',
        body: [
          '**The first flavor Häagen-Dazs developed in Japan was Green Tea, launched in 1996.** The company says development took seven years and began from a desire to offer a distinctive flavor to Japanese customers ([Häagen-Dazs Japan on quality](https://www.haagen-dazs.co.jp/company/commitment/quality)). It had opened an R&D center for the Japanese market in 1995, and Green Tea was released in Singapore in 1998 ([Häagen-Dazs Japan history](https://www.haagen-dazs.co.jp/company/aboutus/history)).',
          'In 2001, the Japanese team introduced Crispy Sand, which puts ice cream between wafers. Häagen-Dazs Japan says this new format is now also enjoyed overseas. Azuki, a red bean mini cup, followed as another Japanese-style flavor in 2003.',
          'Deeper product changes therefore came well after the initial launch. These dates show that the company started with products it already knew, adjusted packaging early, and only later invested in new flavors. A new brand does not necessarily need to redesign its whole range before the first sale.',
        ],
        table: {
          caption: 'What Häagen-Dazs kept and what it adapted for Japan',
          head: [
            'Element',
            'Decision in Japan',
            'Question for your brand',
          ],
          rows: [
            [
              'Brand origin and name',
              'Kept the Häagen-Dazs name of the brand founded in New York',
              'Which parts of your identity should stay the same in every market?',
            ],
            [
              'Target customer and occasion',
              'Presented ice cream as a treat for adults',
              'Who will use your product in Japan, and when?',
            ],
            [
              'Pack size',
              'Added single-serving mini cups in 1985 and six-packs in 1994',
              'Is your home-market size convenient for a first Japanese purchase?',
            ],
            [
              'Flavors and formats',
              'Developed Green Tea in 1996 and Crispy Sand in 2001',
              'Which new version is worth developing after you have local feedback?',
            ],
            [
              'Sales channels',
              'Moved from selective retail and own shops to wider retail and online',
              'Where should customers first discover and later repurchase the product?',
            ],
          ],
        },
      },
      {
        h2: '6. How did Häagen-Dazs build trust after the first purchase?',
        body: [
          '**Häagen-Dazs Japan set up ways to hear from customers and monitored product handling through distribution.** It placed customer feedback cards in all its shops in 1988 and opened a customer consultation office in 1989. In 1994, it began printing the office\'s toll-free number on packaging ([Häagen-Dazs Japan history](https://www.haagen-dazs.co.jp/company/aboutus/history)).',
          'The company describes ice cream as very sensitive to temperature changes. Its [quality page](https://www.haagen-dazs.co.jp/company/commitment/quality) explains that it sets temperature controls, audits warehouses and asks wholesalers and retailers to follow handling rules such as first-in, first-out.',
          'Later, it also paid attention to conversations started by customers. In 2016, it opened a special website about the Häagen Heart, a heart-shaped hollow that sometimes appears in a mini cup and had become a topic among customers. For its 40th anniversary in 2024, trains featuring customers\' memories of the brand ran in Tokyo, Osaka and Nagoya.',
          'This suggests a practical role for social media: listen for what customers already notice, then decide whether it deserves a response. For more on how Japanese shoppers assess unfamiliar companies, see our guide to [Japanese consumer behavior](/en/faise-japan/guide/japanese-consumer-behavior-overseas-brands).',
        ],
        callout: {
          kind: 'point',
          title: 'The first channel does not have to last forever',
          text: 'The branded shops peaked at 95 locations in 1994. As supermarkets and convenience stores grew, sales of cup products increased, and the company closed its last branded shop in April 2013. It told [Nikkei](https://www.nikkei.com/article/DGXNASDD190D2_Z10C13A4TJ2000/) that the shops had finished their role as places to introduce the brand. Häagen-Dazs Japan still lists a separate Gotemba outlet store for leftover stock.',
        },
      },
      {
        h2: '7. How can overseas brands apply these lessons in Japan?',
        body: [
          '**Start with a narrow, clearly explained offer, and decide in advance what would justify expanding it.** The following steps are our suggestions for a current launch; they are not a record of what Häagen-Dazs did.',
          'Few brands today need to open their own Tokyo shop. A beauty, food, consumer goods or D2C brand could begin with a limited online release, a pop-up or a crowdfunding campaign. Compare the options in our guides to [Japan ecommerce market entry](/en/faise-japan/guide/japan-ecommerce-market-entry) and [crowdfunding on Makuake](/en/faise-japan/guide/makuake-japan-launch).',
        ],
        steps: [
          {
            title: 'Define the Japanese occasion',
            text: 'Write one sentence describing who uses the product, at what moment of the day, and how it differs from alternatives in Japan.',
          },
          {
            title: 'Choose a low-risk first purchase',
            text: 'Test a smaller size, a starter set or a gift set. Calculate margin after import, storage, platform fees and delivery.',
          },
          {
            title: 'Launch in a channel that supports your positioning',
            text: 'Select a first retailer, marketplace or event, and prepare Japanese photos and copy that show everyday use.',
          },
          {
            title: 'Review orders and questions',
            text: 'Track purchases, repeat orders, returns and customer questions before adding channels or increasing ad spending.',
          },
          {
            title: 'Expand with the same standards',
            text: 'Agree with each new retailer on storage, pricing, product information and responsibility for customer support.',
          },
        ],
        table: {
          caption: 'Adapting a premium launch by product category',
          head: [
            'Category',
            'Possible first purchase',
            'What to explain in Japanese',
          ],
          rows: [
            [
              'Food and beverages',
              'Tasting set or small gift box',
              'Ingredients, allergens, storage conditions and when people enjoy it',
            ],
            [
              'Beauty and skincare',
              'Starter set within your existing range',
              'Where the product fits in a daily routine and how it is used',
            ],
            [
              'Consumer goods and D2C',
              'Single item before a larger bundle',
              'Size, materials, everyday use and gift options',
            ],
            [
              'Gadgets',
              'One core model with Japanese instructions',
              'Compatibility, setup, warranty and support',
            ],
          ],
        },
      },
      {
        h2: '8. What should food and beverage brands check before promoting in Japan?',
        body: [
          '**Food brands should confirm import, labeling and advertising requirements before announcing a launch.** The Japanese [Ministry of Health, Labour and Welfare](https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/kenkou_iryou/shokuhin/yunyu_kanshi/index_00017.html) requires importers to submit an import notification under the Food Sanitation Act. Imported foods are checked for compliance at quarantine stations.',
          'Review packaging and online product descriptions with your importer, including ingredients, allergens and storage. Advertising also falls under Japan\'s Act against Unjustifiable Premiums and Misleading Representations; the [Consumer Affairs Agency](https://www.caa.go.jp/policies/policy/representation/fair_labeling/representation_regulation) explains the rules on misleading claims about quality and prices.',
          'If you pay or give products to creators, make the commercial relationship clear. The Consumer Affairs Agency\'s rules on [stealth marketing](https://www.caa.go.jp/policies/policy/representation/fair_labeling/faq/stealth_marketing/) took effect in October 2023. Our [guide to influencer disclosure rules in Japan](/en/faise-japan/guide/influencer-disclosure-rules-japan) covers this in more detail.',
        ],
        checklist: {
          title: 'Before you move from a Japan pilot to wider distribution',
          items: [
            'Japanese customers can explain who the product is for and when to use it.',
            'The first-purchase size or set leaves enough margin after all costs.',
            'Japanese labels, product pages and ads have been reviewed together.',
            'Someone on the team answers customer questions in Japanese and shares recurring issues with product owners.',
            'You have agreed on the sales, repeat-purchase and feedback results needed to expand.',
            'Partners understand which party controls pricing, inventory and customer data.',
          ],
        },
        callout: {
          kind: 'caution',
          title: 'Do not treat this history as a timetable',
          text: 'Häagen-Dazs entered Japan in 1984, long before today\'s online marketplaces and social platforms, and its expansion unfolded over decades. Use the sequence as a way to order your decisions, and set your own timing from the results of your pilot. This article is general information, not legal advice.',
        },
      },
      {
        h2: '9. How can Faise Japan help you launch and grow in Japan?',
        body: [
          'Faise Inc. had no involvement in the business of Häagen-Dazs in Japan. [Faise Japan](/en/faise-japan/services) is the Tokyo-based team of Faise Inc. and a comprehensive marketing and business growth partner for overseas brands. We cover market research, branding, localization, creators, social media, creative production, paid advertising, e-commerce and crowdfunding.',
          'We can begin with [Japan market entry strategy](/en/faise-japan/services/japan-market-entry-strategy) to decide on positioning and the first channel. From there, the same team can handle [Japanese localization](/en/faise-japan/services/japanese-localization), [social media marketing](/en/faise-japan/services/social-media-marketing-japan) and [advertising management](/en/faise-japan/services/japan-ads-management), or prepare a launch through [PR and crowdfunding](/en/faise-japan/services/japan-pr-crowdfunding). You keep your products, inventory and pricing.',
          '**Separate examples from our own work.** For [Cyspera](/en/faise-japan/case-studies/skincare-launch), a Swiss skincare brand, we led the Japan launch from positioning to product pages, ads and creators, starting by confirming which claims were permitted. For [AI translation earbuds](/en/faise-japan/case-studies/translation-earbuds), we combined a Makuake pre-sale, a Japanese Instagram account and a localized store.',
          'To compare approaches, read about [Blue Bottle Coffee in Japan](/en/faise-japan/guide/blue-bottle-coffee-japan-success-case), [Gong cha in Japan](/en/faise-japan/guide/gong-cha-japan-success-case) and [how to find a distributor in Japan](/en/faise-japan/guide/find-distributor-in-japan). If you are deciding between partners, our guide to [exclusive licenses, distributors and marketing-only support](/en/faise-japan/guide/exclusive-license-vs-marketing-only-japan) explains the options.',
          'If you are considering which product or size to introduce first, or your current Japanese sales page needs a clearer message, we can help you plan the next step. [Book a free consultation with our Tokyo-based team about your premium product launch in Japan](https://www.faise-inc.com/en/faise-japan#book).',
        ],
      },
      {
        h2: 'Sources & photo credits',
        list: [
          'Häagen-Dazs Japan: [Company history](https://www.haagen-dazs.co.jp/company/aboutus/history) (Japanese)',
          'Häagen-Dazs Japan: [Company profile](https://www.haagen-dazs.co.jp/company/aboutus/overview) (Japanese)',
          'Häagen-Dazs Japan: [Commitment to quality](https://www.haagen-dazs.co.jp/company/commitment/quality) (Japanese)',
          'Nikkei Xtrend (November 17, 2025): [The source of the Häagen-Dazs brand, insights into core customers](https://xtrend.nikkei.com/atcl/contents/18/00385/00056/) (Japanese)',
          'Nikkei BizGate (June 3, 2026): [Häagen-Dazs, part one: the origin of the name](https://bizgate.nikkei.com/article/DGXZQOLM293ZT029052026000000) (Japanese)',
          'Nikkei BizGate (June 10, 2026): [Hits developed in Japan go overseas](https://bizgate.nikkei.com/article/DGXZQOLM051FQ005062026000000) (Japanese)',
          'Nikkei (April 19, 2013): [Häagen-Dazs to focus on ice cream for retail](https://www.nikkei.com/article/DGXNASDD190D2_Z10C13A4TJ2000/) (Japanese)',
          'Ministry of Health, Labour and Welfare: [Imported food safety](https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/kenkou_iryou/shokuhin/yunyu_kanshi/index_00017.html)',
          'Consumer Affairs Agency: [Misleading representations](https://www.caa.go.jp/policies/policy/representation/fair_labeling/representation_regulation) (Japanese)',
          'Consumer Affairs Agency: [Questions and answers on stealth marketing](https://www.caa.go.jp/policies/policy/representation/fair_labeling/faq/stealth_marketing/) (Japanese)',
          'Photo: Naha Mama Pavilionz / [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:JP_%E6%97%A5%E6%9C%AC_Japan_%E6%B2%96%E7%B9%A9_OKINAWA_%E4%BE%BF%E5%88%A9%E5%95%86%E5%BA%97_Lawson_stores_%E5%95%86%E5%93%81_January_2025_R12S_04.jpg), [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). Cropped and resized.',
          'Photo: Tokumeigakarinoaoshima / [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:H%C3%A4agen-Dazs_shop_in_Umeda_station.JPG), [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). Resized.',
          'Photo: David Pursehouse / [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:H%C3%A4agen-Dazs_English_Milk_Tea_Ice_Cream_%284007562759%29.jpg), [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/). Resized.',
        ],
        body: [
          'Sources were checked on January 1, 2027 (JST). Faise Inc. has no relationship, involvement, or affiliation with Häagen-Dazs, Häagen-Dazs Japan or its shareholders. All trademarks belong to their respective owners.',
        ],
      },
    ],
    faq: [
      {
        q: 'Where is Häagen-Dazs from?',
        a: 'Häagen-Dazs is from the United States. Reuben Mattus founded it in New York in 1961, and Häagen-Dazs Japan began selling the brand in Japan in 1984.',
      },
      {
        q: 'Who owns Häagen-Dazs Japan?',
        a: 'The company profile lists Häagen-Dazs Nederland B.V. (50%), Suntory Holdings (40%) and Takanashi Milk Products (10%) as shareholders.',
      },
      {
        q: 'Why is Häagen-Dazs popular in Japan?',
        a: 'No single public source gives one complete explanation. The record shows a clear position as ice cream for adults, single-serving mini cups for Japan, expansion into convenience stores and new flavors developed locally, together with ongoing customer support.',
      },
      {
        q: 'Can you buy Häagen-Dazs at convenience stores in Japan?',
        a: 'Yes, convenience stores are one of its retail channels in Japan. Häagen-Dazs Japan began convenience store sales in March 1990.',
      },
      {
        q: 'Are there still Häagen-Dazs ice cream shops in Japan?',
        a: 'Häagen-Dazs Japan closed the last shop in its branded shop network in April 2013 and has since held some limited-time shops and events. Its company profile also lists a Gotemba outlet store selling leftover stock, where it does not serve cones or cups of scooped ice cream.',
      },
      {
        q: 'Was Faise Japan involved in the success of Häagen-Dazs in Japan?',
        a: 'No. Faise Inc. has no relationship, involvement, or affiliation with Häagen-Dazs, Häagen-Dazs Japan or its shareholders. This article is an independent analysis of public sources.',
      },
    ],
  },
  {
    slug: 'japan-social-media-statistics',
    goal: 'promote',
    title: 'Japan Social Media & Digital Marketing Statistics (2026 Reference)',
    h1: 'Japan social media and digital marketing statistics: a 2026 reference for overseas brands',
    description: 'Japan social media usage by platform and age, time spent online, digital ad spend and e-commerce figures from MIC, Dentsu and METI, with what the numbers mean for overseas brands.',
    lead: 'LINE and YouTube reach most people in Japan, while Instagram, X and TikTok depend heavily on age. This reference collects the latest official figures in one place and shows how to use them in a Japan marketing plan.',
    summary: [
      '**92.9%** of people aged 13–79 use LINE and **81.5%** use YouTube (MIC, FY2025).',
      'Internet advertising reached **50.2%** of Japan\'s ad spend in 2025, led by social and video (Dentsu).',
      'Only **9.80%** of goods are bought online, so most categories still sell mainly offline (METI).',
    ],
    summaryVariant: 'cards',
    closing: {
      title: 'Key takeaways',
      items: [
        'Pick platforms by age and gender first. Instagram is strongest among people in their 20s and women; TikTok among teenagers; YouTube across all ages under 60.',
        'Treat LINE as the channel for customers you already have, not only as a place to find new ones.',
        'Plan for social and video ads. Each grew by more than 18% in 2025, far faster than total ad spend (+5.1%).',
        'Check the online share of your category before you commit all of your budget to e-commerce.',
      ],
      variant: 'cards',
    },
    cta: {
      title: 'Turning these numbers into a Japan plan?',
      body: 'Tell us your category, your target customer in Japan and where you sell today. Our Tokyo team will suggest which platforms, ad formats and sales channels to test first, based on data like this.',
    },
    published: '2027-01-02',
    updated: '2027-01-02',
    cover: {
      type: 'typographic',
    },
    thumbnail: {
      src: '/images/guide/en/thumbs/japan-social-media-statistics.jpg',
      alt: 'Crowds of pedestrians walking across Shibuya Crossing in Tokyo on a sunny winter day, seen from above, with a green tram carriage on the right',
      credit: 'Photo: William J Sisti / Wikimedia Commons, CC BY-SA 2.0 (cropped)',
      sourceLabel: 'Wikimedia Commons',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Shibuya_Crossing,_Tokyo_%2813002022755%29.jpg',
      licenseLabel: 'CC BY-SA 2.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/',
    },
    sections: [
      {
        h2: '1. What are the key social media and digital marketing numbers for Japan?',
        body: [
          '**Almost everyone in Japan uses LINE and YouTube, internet advertising now takes half of all ad spend, and online shopping is still under 10% of goods sales.** The figures below come from three official or primary sources, all published in 2026.',
          'The Ministry of Internal Affairs and Communications (MIC) surveys media use every year. Its FY2025 survey asked 1,800 people aged 13 to 79 in December 2025. Dentsu publishes Japan\'s standard advertising spend estimate, and the Ministry of Economy, Trade and Industry (METI) publishes the official e-commerce market survey.',
        ],
        facts: {
          caption: 'Japan at a glance: latest official figures',
          items: [
            {
              value: '92.9%',
              label: 'of people aged 13–79 use LINE',
              source: 'MIC, FY2025 survey',
              href: 'https://www.soumu.go.jp/main_content/001079136.pdf',
            },
            {
              value: '81.5%',
              label: 'use YouTube; Instagram 54.8%, X 44.7%, TikTok 36.7%',
              source: 'MIC, FY2025 survey',
              href: 'https://www.soumu.go.jp/main_content/001079136.pdf',
            },
            {
              value: '50.2%',
              label: 'internet share of Japan\'s total advertising spend in 2025',
              source: 'Dentsu, 2025 Advertising Expenditures in Japan',
              href: 'https://www.dentsu.co.jp/knowledge/ad_cost/2025/index.html',
            },
            {
              value: '¥27.6 trillion',
              label: 'consumer e-commerce in Japan in 2025, up 5.5% year on year',
              source: 'METI, October 2026',
              href: 'https://www.meti.go.jp/press/2026/10/20261021001.html',
            },
          ],
        },
      },
      {
        h2: '2. Which social media platforms do people in Japan use, by age?',
        body: [
          '**LINE is used by more than 90% of people in every age group from 13 to 69, while Instagram, X and TikTok fall sharply with age.** MIC counts a person as a user if they answered that they use the service.',
          'Instagram peaks at **82.6%** among people in their 20s, and X peaks at **73.4%** in the same group. TikTok is highest among teenagers at **67.9%**. YouTube is above 90% for everyone aged 13 to 49.',
          'Gender matters too. **63.4%** of women use Instagram, compared with 46.2% of men. TikTok is also used more by women (41.7%) than men (31.8%), while YouTube is used more by men (84.4%) than women (78.6%).',
          'For a deeper look at one platform, see our guide to [Instagram marketing in Japan](/en/faise-japan/guide/japanese-instagram-marketing-overseas-brands).',
        ],
        table: {
          caption: 'Social media usage rate in Japan by age group (MIC, FY2025 survey, December 2025)',
          head: [
            'Platform',
            'All (13–79)',
            '13–19',
            '20s',
            '30s',
            '40s',
            '50s',
            '60s',
            '70s',
          ],
          rows: [
            [
              'LINE',
              '92.9%',
              '96.4%',
              '97.7%',
              '97.9%',
              '96.6%',
              '95.6%',
              '92.0%',
              '77.8%',
            ],
            [
              'YouTube',
              '81.5%',
              '95.0%',
              '96.3%',
              '94.0%',
              '91.6%',
              '84.9%',
              '72.6%',
              '48.5%',
            ],
            [
              'Instagram',
              '54.8%',
              '69.3%',
              '82.6%',
              '76.6%',
              '67.1%',
              '54.4%',
              '36.1%',
              '15.8%',
            ],
            [
              'X (formerly Twitter)',
              '44.7%',
              '56.4%',
              '73.4%',
              '67.7%',
              '57.0%',
              '40.2%',
              '24.8%',
              '10.8%',
            ],
            [
              'TikTok',
              '36.7%',
              '67.9%',
              '61.5%',
              '44.7%',
              '42.6%',
              '32.2%',
              '21.2%',
              '11.1%',
            ],
            [
              'Facebook',
              '27.0%',
              '14.3%',
              '23.4%',
              '37.4%',
              '38.9%',
              '33.1%',
              '22.6%',
              '12.5%',
            ],
            [
              'Niconico',
              '12.1%',
              '19.3%',
              '22.9%',
              '20.0%',
              '13.1%',
              '5.9%',
              '7.3%',
              '4.7%',
            ],
          ],
        },
        image: {
          src: '/images/guide/en/japan-social-media-statistics/tokyo-train-commuters-smartphones.jpg',
          alt: 'Two commuters looking at smartphones, seen through the window of a Tokyo train door with a Japanese safety sticker',
          caption: 'Commuters on a Tokyo train. LINE and YouTube are used by more than 90% of people aged 13 to 49 in Japan.',
          width: 1600,
          height: 2000,
          creditText: 'Photo: Gu Ko / Pexels (cropped)',
          creditUrl: 'https://www.pexels.com/photo/commuters-on-tokyo-train-engaged-with-devices-31593669/',
        },
      },
      {
        h2: '3. How large are LINE and the other platforms in user numbers?',
        body: [
          '**LY Corporation, which operates LINE, reported more than 100 million monthly users in Japan as of the end of December 2025.** It counts smartphone-linked accounts on iOS and Android that opened LINE at least once in a month.',
          'This is a company figure with its own definition, so do not compare it directly with the MIC usage rates. Use MIC\'s survey to compare platforms by age, and use each company\'s own figures only for that platform.',
        ],
        callout: {
          kind: 'caution',
          title: 'Do not mix survey figures and company figures',
          text: 'MIC\'s usage rates come from a questionnaire of 1,800 people. Company user counts such as LINE\'s are based on accounts. Each source answers a different question, so quote them separately and always name the source and date.',
        },
      },
      {
        h2: '4. How much time do people in Japan spend online compared with TV?',
        body: [
          '**People in Japan now spend more time on the internet than watching live TV, on both weekdays and weekends.** In MIC\'s FY2025 survey, average internet use was 183.9 minutes on a weekday, compared with 156.1 minutes of real-time TV.',
          'On days off, internet use was 192.9 minutes and real-time TV 189.2 minutes, so the gap is small. TV still matters, especially for older viewers.',
          'The same survey shows how people choose media for different needs. To find information about hobbies and entertainment, 70.8% of people mainly use the internet. To get reliable information about news and events, 50.3% mainly use TV.',
        ],
        facts: {
          caption: 'Media habits in Japan (MIC, FY2025 survey)',
          items: [
            {
              value: '183.9 min',
              label: 'average internet use on a weekday, vs 156.1 minutes of real-time TV',
              source: 'MIC, FY2025 survey',
              href: 'https://www.soumu.go.jp/main_content/001079136.pdf',
            },
            {
              value: '95.9%',
              label: 'of people aged 13–79 use a smartphone',
              source: 'MIC, FY2025 survey',
              href: 'https://www.soumu.go.jp/main_content/001079136.pdf',
            },
            {
              value: '70.8%',
              label: 'mainly use the internet to find information about hobbies and entertainment',
              source: 'MIC, FY2025 survey',
              href: 'https://www.soumu.go.jp/main_content/001079136.pdf',
            },
            {
              value: '65.6%',
              label: 'of social media users use it to look up things they want to know',
              source: 'MIC, Communications Usage Trend Survey 2025',
              href: 'https://www.soumu.go.jp/johotsusintokei/statistics/pdf/HR202500_001.pdf',
            },
          ],
        },
      },
      {
        h2: '5. How big is digital advertising in Japan?',
        body: [
          '**Japan\'s total advertising spend reached ¥8.0623 trillion in 2025, and internet advertising was ¥4.0459 trillion, or 50.2% of the total.** It was the first time internet advertising passed half of all spend, according to Dentsu.',
          'Within internet ad media spend of ¥3.3093 trillion, social media ads reached **¥1.3067 trillion**, up 18.7%, and made up 39.5% of the total. Video ads passed ¥1 trillion for the first time, at ¥1.0275 trillion. Dentsu and its partners forecast internet ad media spend of ¥3.584 trillion in 2026.',
          'Most digital spend is bought in real time. Programmatic (auction-based) ads were ¥2.9352 trillion, or 88.7% of internet ad media spend. For a practical setup on each ad platform, read [online advertising in Japan](/en/faise-japan/guide/online-advertising-japan-overseas-brands).',
        ],
        table: {
          caption: 'Advertising spend in Japan, 2025 (Dentsu)',
          head: [
            'Category',
            '2025 spend',
            'Change vs 2024',
          ],
          rows: [
            [
              'Total advertising spend',
              '¥8.0623 trillion',
              '+5.1%',
            ],
            [
              'Internet advertising (50.2% of total)',
              '¥4.0459 trillion',
              '+10.8%',
            ],
            [
              'Social media ads (part of internet ad media spend)',
              '¥1.3067 trillion',
              '+18.7%',
            ],
            [
              'Video ads (part of internet ad media spend)',
              '¥1.0275 trillion',
              '+21.8%',
            ],
            [
              'Ads on e-commerce platforms',
              '¥244.4 billion',
              '+12.5%',
            ],
            [
              'TV (terrestrial and satellite)',
              '¥1.7556 trillion',
              '−0.3%',
            ],
            [
              'Newspapers, magazines, radio and TV combined',
              '¥2.298 trillion',
              '−1.6%',
            ],
            [
              'Promotional media (outdoor, transit, events and more)',
              '¥1.7184 trillion',
              '+2.0%',
            ],
          ],
        },
        image: {
          src: '/images/guide/en/japan-social-media-statistics/commuter-smartphone-train.jpg',
          alt: 'A commuter in a dark coat holding a train handrail and scrolling on a smartphone',
          caption: 'Social media ads and video ads each grew by more than 18% in Japan in 2025.',
          width: 1600,
          height: 1067,
          creditText: 'Photo: MART PRODUCTION / Pexels',
          creditUrl: 'https://www.pexels.com/photo/person-using-a-smartphone-while-riding-a-train-7251087/',
        },
      },
      {
        h2: '6. How big is e-commerce in Japan, and how do people pay online?',
        body: [
          '**Consumer e-commerce in Japan reached ¥27.6 trillion in 2025, but only 9.80% of physical goods were bought online.** The online share varies widely by category, so check yours before you plan channels.',
          'METI reports the highest online shares for books, video and music (57.93%), home appliances, AV equipment and PCs (43.08%), and household goods, furniture and interiors (31.73%). The largest categories by value were food, beverages and alcohol (¥3.3332 trillion) and clothing and accessories (¥2.8941 trillion).',
          'When people aged 15 and over buy online, 79.7% pay by credit card, 45.8% use electronic money such as QR code payments, and 35.2% pay at convenience stores (MIC). Offering the payment methods customers expect is part of localization.',
          'We compare marketplaces, crowdfunding and your own store in our [Japan e-commerce channels reference](/en/faise-japan/guide/japan-ecommerce-channels-comparison).',
        ],
        facts: {
          caption: 'E-commerce and payments in Japan',
          items: [
            {
              value: '9.80%',
              label: 'share of physical goods sold online in 2025',
              source: 'METI, October 2026',
              href: 'https://www.meti.go.jp/press/2026/10/20261021001.html',
            },
            {
              value: '43.08%',
              label: 'online share for home appliances, AV equipment and PCs',
              source: 'METI, October 2026',
              href: 'https://www.meti.go.jp/press/2026/10/20261021001.html',
            },
            {
              value: '79.7%',
              label: 'of online shoppers aged 15+ pay by credit card',
              source: 'MIC, Communications Usage Trend Survey 2025',
              href: 'https://www.soumu.go.jp/johotsusintokei/statistics/pdf/HR202500_001.pdf',
            },
            {
              value: '45.8%',
              label: 'use electronic money, including QR code payments',
              source: 'MIC, Communications Usage Trend Survey 2025',
              href: 'https://www.soumu.go.jp/johotsusintokei/statistics/pdf/HR202500_001.pdf',
            },
          ],
        },
      },
      {
        h2: '7. What do these numbers mean for beauty, gadget and D2C brands?',
        body: [
          '**Use the data to choose where to start, not to copy the biggest platform.** The right mix depends on who buys your product and how they buy it in Japan.',
          'The table below links each finding to a planning decision. Test each choice with a small budget before you scale it.',
        ],
        table: {
          caption: 'From statistics to planning decisions',
          head: [
            'What the data shows',
            'Planning question for your brand',
          ],
          rows: [
            [
              'Instagram reaches 82.6% of people in their 20s and 63.4% of women',
              'For beauty and lifestyle brands aimed at women under 40, is Instagram your main discovery channel?',
            ],
            [
              'TikTok reaches 67.9% of teenagers and 61.5% of people in their 20s',
              'Does your product suit short video, and is your buyer young enough for TikTok to matter?',
            ],
            [
              'YouTube is above 90% for ages 13–49',
              'For gadgets that need a demonstration, where do longer review and how-to videos fit?',
            ],
            [
              'LINE reaches 92.9% of people, across all ages',
              'After the first purchase, how will you keep in touch with customers?',
            ],
            [
              'Social ads grew 18.7% and video ads 21.8% in 2025',
              'Do you have Japanese video creative for paid social, not only translated stills?',
            ],
            [
              '43.08% of appliance and PC sales are online, but only 9.80% overall',
              'Does your category sell mostly online or mostly in stores in Japan?',
            ],
          ],
        },
      },
      {
        h2: '8. How do you use these statistics in a Japan marketing plan?',
        body: [
          '**Start from your target customer, then choose channels, then set a small test budget.** Statistics narrow the options. Your own test results decide what to scale.',
        ],
        steps: [
          {
            title: 'Define the customer in Japan',
            text: 'Write down the age range, gender and buying situation of your first customer group.',
          },
          {
            title: 'Shortlist two or three platforms',
            text: 'Use the MIC usage rates by age to choose where that customer is most likely to be.',
          },
          {
            title: 'Check your category\'s online share',
            text: 'Use METI\'s category data to decide how much to rely on e-commerce versus retail.',
          },
          {
            title: 'Prepare Japanese creative',
            text: 'Make video and images for Japan, with Japanese copy and disclosure labels where needed.',
          },
          {
            title: 'Run a small paid test, then scale',
            text: 'Compare cost per result across platforms and move budget to what works.',
          },
        ],
        checklist: {
          title: 'Before you quote Japan statistics in a plan or pitch',
          items: [
            'Each figure has a named source and survey date',
            'Survey rates and company user counts are kept separate',
            'The age range of each survey is stated (MIC\'s media survey covers ages 13–79)',
            'Ad spend figures are in yen and for the correct year',
            'Category data matches your product, not all retail',
            'Figures are checked again when a new annual survey is published',
          ],
        },
      },
      {
        h2: '9. How can Faise Japan help you act on this data?',
        body: [
          '[Faise Japan](/en/faise-japan/services) is the Tokyo-based team of Faise Inc. and a comprehensive marketing and business growth partner for overseas brands. We can turn data like this into a plan, starting with [Japan market entry strategy](/en/faise-japan/services/japan-market-entry-strategy), then running [social media marketing](/en/faise-japan/services/social-media-marketing-japan), [advertising management](/en/faise-japan/services/japan-ads-management) and [Amazon Japan and Rakuten](/en/faise-japan/services/amazon-japan-rakuten) growth. You keep your products, inventory and pricing.',
          'Some examples from our work: a K-beauty brand with no awareness in Japan reached #3 overall on Qoo10 Japan with a brand ambassador and seven Instagram Reels ([case study](/en/faise-japan/case-studies/k-beauty-viral-reels)). A portable power station brand cut CPA by 28% by running creator videos as paid social ads ([case study](/en/faise-japan/case-studies/power-station)). Cyspera, a Swiss skincare brand, sold 10,000+ units within six months of its Japan launch ([case study](/en/faise-japan/case-studies/skincare-launch)).',
          'If you are still deciding how to enter Japan, start with our [guide to marketing in Japan](/en/faise-japan/guide/marketing-in-japan).',
        ],
      },
      {
        h2: 'Sources & photo credits',
        body: [
          'Sources were checked on January 2, 2027 (JST). Figures are quoted as published. Percentages from different surveys are not comparable with each other.',
        ],
        list: [
          'Ministry of Internal Affairs and Communications, Institute for Information and Communications Policy: [Survey on usage time of information and communication media and information behavior, FY2025 report](https://www.soumu.go.jp/main_content/001079136.pdf) (June 2026, Japanese)',
          'Ministry of Internal Affairs and Communications: [Communications Usage Trend Survey 2025, household report](https://www.soumu.go.jp/johotsusintokei/statistics/pdf/HR202500_001.pdf) (Japanese)',
          'Dentsu: [2025 Advertising Expenditures in Japan](https://www.dentsu.co.jp/knowledge/ad_cost/2025/index.html) (March 2026, Japanese)',
          'Dentsu: [Press release on 2025 Advertising Expenditures in Japan](https://www.dentsu.co.jp/news/release/2026/0305-011003.html) (March 5, 2026, Japanese)',
          'CARTA HOLDINGS, Dentsu, Dentsu Digital and Septeni: [Detailed analysis of 2025 internet advertising media spend](https://www.dentsu.co.jp/news/release/2026/0305-011004.html) (March 5, 2026, Japanese)',
          'Ministry of Economy, Trade and Industry: [FY2025 e-commerce market survey results](https://www.meti.go.jp/press/2026/10/20261021001.html) (October 21, 2026, updated November 11, 2026, Japanese)',
          'LY Corporation: [LINE passes 100 million monthly users in Japan](https://prtimes.jp/main/html/rd/p/000001600.000129774.html) (January 29, 2026, Japanese)',
          'Thumbnail: William J Sisti, [Shibuya Crossing, Tokyo](https://commons.wikimedia.org/wiki/File:Shibuya_Crossing,_Tokyo_%2813002022755%29.jpg), Wikimedia Commons, [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/), cropped',
          'Photos: Gu Ko, [Commuters on Tokyo Train Engaged with Devices](https://www.pexels.com/photo/commuters-on-tokyo-train-engaged-with-devices-31593669/) (cropped), and MART PRODUCTION, [Person Using a Smartphone While Riding a Train](https://www.pexels.com/photo/person-using-a-smartphone-while-riding-a-train-7251087/), Pexels, [Pexels License](https://www.pexels.com/license/)',
        ],
      },
    ],
    faq: [
      {
        q: 'What is the most used social media platform in Japan?',
        a: 'LINE. In MIC\'s FY2025 survey, 92.9% of people aged 13 to 79 said they use LINE, followed by YouTube at 81.5%, Instagram at 54.8%, X at 44.7%, TikTok at 36.7% and Facebook at 27.0%.',
      },
      {
        q: 'How many people use Instagram in Japan?',
        a: 'MIC\'s FY2025 survey found that 54.8% of people aged 13 to 79 use Instagram. Usage is highest among people in their 20s (82.6%) and higher among women (63.4%) than men (46.2%).',
      },
      {
        q: 'Is TikTok popular in Japan?',
        a: 'Mainly with younger people. 67.9% of people aged 13 to 19 and 61.5% of people in their 20s use TikTok, compared with 36.7% across all ages, according to MIC\'s FY2025 survey.',
      },
      {
        q: 'How big is the digital advertising market in Japan?',
        a: 'Dentsu estimates internet advertising in Japan at ¥4.0459 trillion in 2025, or 50.2% of total advertising spend of ¥8.0623 trillion. Social media ads were ¥1.3067 trillion and video ads ¥1.0275 trillion.',
      },
      {
        q: 'What share of shopping in Japan happens online?',
        a: 'METI reports that 9.80% of physical goods were bought online in 2025. The share is much higher in some categories, such as home appliances, AV equipment and PCs at 43.08%.',
      },
      {
        q: 'Is Facebook worth using for marketing in Japan?',
        a: 'It depends on your audience. Facebook is used by 27.0% of people overall, and most by people in their 30s and 40s (37.4% and 38.9%). For consumer brands aimed at younger people, Instagram, TikTok and YouTube reach more of them.',
      },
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
    ...(s.images ?? []).flatMap((img) => [img.alt, img.caption ?? '', img.creditText ?? '']),
    s.image?.alt ?? '',
    s.image?.caption ?? '',
    s.image?.creditText ?? '',
    s.facts?.caption ?? '',
    ...(s.facts?.items ?? []).flatMap((f) => [f.value, f.label, f.source ?? '']),
    s.flow?.caption ?? '',
    ...(s.flow?.items ?? []).flatMap((f) => [f.title, f.text ?? '']),
    s.lessons?.caption ?? '',
    ...(s.lessons?.items ?? []).flatMap((f) => [f.title, f.text]),
    s.takeaways?.title ?? '',
    ...(s.takeaways?.items ?? []),
  ]
}

export function japanGuidePlain(g: Guide): string {
  return [g.title, g.h1, g.description, g.lead, ...g.summary, g.closing?.title ?? '', ...(g.closing?.items ?? []), ...g.sections.flatMap(sectionPlain), ...g.faq.flatMap((f) => [f.q, f.a])].join('\n')
}

// 開かなくても見える本文と、「Read the details」に入れる本文に分ける。
// 「:」で終わる段落は次の表やリストの前置きなので、常に見せる。法的な断り書きも隠さない。
const FOLD_MIN_WORDS = 40
const wordCount = (t: string) => t.replace(/\]\([^)]*\)/g, ']').split(/\s+/).filter(Boolean).length
export function splitSectionBody(s: GuideSection): { open: string[]; more: string[]; pinned: string[] } {
  const body = s.body.filter(Boolean)
  const pinned = body.filter((p, i) => (i > 0 || s.gist) && (/:$/.test(p) || p.startsWith('This guide is general information')))
  const rest = body.filter((p) => !pinned.includes(p))
  if (s.gist) return { open: [s.gist], more: rest, pinned }
  const more = rest.slice(1)
  if (more.reduce((n, p) => n + wordCount(p), 0) < FOLD_MIN_WORDS) return { open: rest, more: [], pinned }
  return { open: rest.slice(0, 1), more, pinned }
}
