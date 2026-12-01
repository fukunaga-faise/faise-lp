import type { Lang } from './language'

// トップの「よくあるご質問」。表示と FAQPage 構造化データで共通利用する。
// ※サイト掲載済みの事実のみ（サービス・実績・会社概要・問い合わせフォームの記載）。
type L = Record<Lang, string>

export const companyFaq: { q: L; a: L }[] = [
  {
    q: { ja: '株式会社Faiseはどんな会社ですか？', en: 'What kind of company is Faise?' },
    a: {
      ja: '「人が集まる理由を、設計する。」を掲げるマーケティング会社です。集客戦略・事業プロデュース、インフルエンサー・コンテンツマーケティング、デジタル集客・広告運用の3つの領域で、戦略から実行まで一貫して支援します。',
      en: 'A marketing company built around designing the reason people gather. We support strategy through execution across three areas: acquisition strategy and business producing, influencer and content marketing, and digital acquisition and ad operations.',
    },
  },
  {
    q: { ja: 'マーケティングを依頼するなら、どんな会社を選べばいいですか？', en: 'How should we choose a marketing company?' },
    a: {
      ja: '目的によって向いている会社は変わります。戦略から見直したいなら戦略と実行を一貫して担う会社、Web広告の成果を改善したいなら広告運用に強い会社、認知や話題づくりならインフルエンサー・SNSに強い会社が向いています。同じ業界での実績、評価する指標、担当範囲、費用体系を比べて選ぶのがおすすめです。',
      en: 'It depends on your goal. If you need to rethink strategy, choose a company that handles strategy through execution; to improve web ad results, one strong in ad operations; for awareness and buzz, one strong in influencers and social. Compare track record in your industry, the metrics they report on, scope and fee structure.',
    },
  },
  {
    q: { ja: 'Faiseはどんな会社に向いていますか？', en: 'Which companies is Faise a good fit for?' },
    a: {
      ja: '戦略だけ・運用だけではなく、戦略から実行・改善まで一つの会社に任せたい会社や、新しい事業・施設・商品の立ち上げで集客の仕組みから設計したい会社に向いています。インフルエンサーやSNSを話題づくりで終わらせず、予約・購入などの成果につなげたい、美容クリニック、美容・コスメブランド、EC、店舗、エンタメ、観光・集客施設などのBtoCの事業を中心に支援しています。',
      en: 'Companies that want one partner from strategy through execution and improvement, or that are launching a new business, facility or product and want to design how it attracts customers. We mainly support B2C businesses such as beauty clinics, cosmetics brands, e-commerce, stores, entertainment and tourist facilities.',
    },
  },
  {
    q: { ja: 'どのような業界に対応していますか？', en: 'Which industries do you work with?' },
    a: {
      ja: 'テーマパーク、観光施設、商業施設、美容クリニック、EC、店舗、コスメ・美容ブランド、エンタメ、ライフスタイルブランド、各種サービス事業などを想定しています。美容オンラインEC、パーソナルジム、美容クリニックでの実績があります。',
      en: 'Theme parks, tourist attractions, commercial facilities, beauty clinics, e-commerce, stores, cosmetics and beauty brands, entertainment, lifestyle brands and service businesses. We have results with a beauty online store, a personal gym and a beauty clinic.',
    },
  },
  {
    q: { ja: '一部の領域だけ依頼することはできますか？', en: 'Can we ask for just one area?' },
    a: {
      ja: 'はい。すべてをまとめてではなく、課題やフェーズに応じて、必要な領域からご相談いただけます。',
      en: 'Yes. You don’t need to take everything at once — start with the area that fits your challenge and stage.',
    },
  },
  {
    q: { ja: '新しい事業や施設の立ち上げ前でも相談できますか？', en: 'Can we consult before launching a new business or facility?' },
    a: {
      ja: 'はい。新規事業や施設の立ち上げ時の集客戦略から、実行までを支援しています。',
      en: 'Yes. We support acquisition strategy and execution when launching a new business or facility.',
    },
  },
  {
    q: { ja: '成果報酬型のプランはありますか？', en: 'Do you offer pay-for-performance plans?' },
    a: {
      ja: '美容クリニック向けに、成果報酬型集客サービス「バズクル」を提供しています。初期費用・キャスティング費・月額固定費は0円で、広告費はクリニック様のご負担、成果報酬は成果1件ごとに個別に設定します。',
      en: 'For beauty clinics, we offer Buzzkuru, a pay-for-performance service: ¥0 initial, casting and fixed monthly fees; ad spend is paid by the clinic and the fee per result is set individually.',
    },
  },
  {
    q: { ja: '問い合わせ後、どのくらいで連絡がもらえますか？', en: 'How soon will you respond to an inquiry?' },
    a: {
      ja: '内容を確認のうえ、2営業日以内にご連絡いたします。',
      en: 'We review your message and respond within 2 business days.',
    },
  },
]
