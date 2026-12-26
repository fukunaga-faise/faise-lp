import type { Lang } from './locale'

// 海外ブランド向け「日本上陸支援」LP（/en/faise-japan がメイン、/japan-launch は日本の代理店・パートナー向け）。
// 文言はすべてここで管理する。事実として確認できていない箇所は TODO コメントを残し、数字・事例・ロゴは創作しないこと。

type L = Record<Lang, string>
type LL = Record<Lang, string[]>

// サービス名（仮）。名称が決まったらここだけ差し替える。 TODO: 要確認（正式サービス名）
export const SERVICE_NAME = 'Japan Launch by Faise'
export const SERVICE_SHORT = 'Japan Launch'

export const JAPAN_LAUNCH_PATH = '/japan-launch'
export const JAPAN_LAUNCH_PATH_EN = '/en/faise-japan'
export const FORM_ANCHOR = 'fit-check'

export const meta: Record<Lang, { title: string; description: string }> = {
  en: {
    // 検索される言葉（Japan market entry / influencer marketing in Japan）を先頭に
    title: 'Japan Market Entry & Influencer Marketing for Overseas Brands | Faise',
    description:
      'Launch your brand in Japan without a local team or office. Faise handles Japan market entry for overseas beauty, lifestyle and gadget brands — localization, Japanese influencer marketing, Amazon Japan and e-commerce, and retail.',
  },
  ja: {
    title: '日本マーケティング支援｜海外ブランドの実行パートナー',
    description:
      '海外ブランドの日本でのマーケティングを、東京のチームが実行します。商品・在庫・価格はブランドが持ち、Faiseは戦略、ローカライズ、インフルエンサー、広告、SNS、EC改善を担います。在庫の買い取りや独占販売は行いません。',
  },
}

export const breadcrumb = { home: { ja: 'ホーム', en: 'Home' }, here: { ja: '日本マーケティング支援', en: 'Japan Launch' } }

export const hero = {
  label: SERVICE_NAME,
  // 縦書きのアクセント（装飾）
  vertical: '日本上陸支援',
  // 左右分割の写真：左が海外の部屋、右が日本の和室に置かれた同じ商品（AI生成のイメージ素材）
  image: {
    src: '/images/japan-launch/hero-abroad-japan.jpg',
    w: 1536,
    h: 1024,
    alt: {
      en: 'The same smart speaker shown twice: on the left in a brick-walled loft abroad, on the right on a low table in a Japanese tatami room with shoji screens',
      ja: '同じスマートスピーカーを左右で比較した写真。左は海外のレンガ壁のロフト、右は障子のある日本の和室の座卓の上',
    } as L,
  },
  split: { abroad: { en: 'Abroad', ja: '海外' } as L, japan: { en: 'Japan', ja: '日本' } as L },
  h1: { en: ['Your brand,', 'loved in Japan too.'], ja: ['海外ブランドの日本マーケティングを、', '東京のチームが実行します。'] } as LL,
  sub: {
    en: 'Never planned to sell in Japan? You don’t need a plan, a team or an office there. Our Japan team handles your entry into the Japanese market — localization, Japanese influencer marketing and sales — with very little effort on your side.',
    ja: '商品・在庫・価格はブランドが持ったまま、日本での集客と売上づくりをFaiseが担います。在庫の買い取りや、独占的な販売代理は行いません。日本に拠点がなくても相談できます。',
  } as L,
  cta: { en: 'See if Japan fits — free', ja: '日本との相性を無料で診断' } as L,
  note: {
    en: 'No Japan plans yet? That’s exactly where the conversation starts.',
    ja: '日本展開の予定がなくても、まずはお気軽にご相談ください。',
  } as L,
}

// 画像（public/images/japan-launch/*.jpg）は AI 生成のイメージ素材（実在の商品・ブランドではない）。
// 生成: scripts/generate-japan-launch-images.mjs。実案件の写真ができたら差し替える。
type Img = { src: string; w: number; h: number; alt: L }
export const images: Record<'gadgets' | 'lifestyle' | 'beauty' | 'tokyo' | 'shoot' | 'founder', Img> = {
  gadgets: {
    src: '/images/japan-launch/gadgets.jpg', w: 1536, h: 1024,
    alt: { en: 'Wireless earbuds and a small smart device on a low wooden table by shoji screens, next to a cup of tea', ja: '障子のそばの座卓に置かれたワイヤレスイヤホンと小型スマートデバイス、湯のみ' },
  },
  lifestyle: {
    src: '/images/japan-launch/lifestyle.jpg', w: 1536, h: 1024,
    alt: { en: 'An insulated bottle, a linen tote and a small lantern on the wooden veranda of a Japanese house facing a moss garden', ja: '苔庭に面した縁側に置かれた保温ボトル・リネンのトートバッグ・小型ランタン' },
  },
  beauty: {
    src: '/images/japan-launch/beauty.jpg', w: 1536, h: 1024,
    alt: { en: 'Skincare bottles and a cream jar on a hinoki wood tray beside a washi paper lamp and a maple branch', ja: '和紙の照明ともみじの枝のそば、ひのきのトレーに並ぶスキンケアボトルとクリーム' },
  },
  tokyo: {
    src: '/images/japan-launch/tokyo.jpg', w: 1536, h: 864,
    alt: { en: 'Shoppers browsing gadgets and lifestyle goods on wooden shelves in a Japanese select shop with a red noren curtain', ja: '赤い暖簾のある日本のセレクトショップで、木の棚の雑貨やガジェットを見る買い物客' },
  },
  shoot: {
    src: '/images/japan-launch/shoot.jpg', w: 1536, h: 1024,
    alt: { en: 'A creator presenting a product to a smartphone on a tripod for a short video, in a Japanese room with shoji screens', ja: '障子のある和室で、三脚に固定したスマートフォンに向けて商品を紹介するショート動画の撮影風景' },
  },
  founder: {
    src: '/images/japan-launch/founder-portrait.jpg', w: 499, h: 618,
    alt: { en: 'Haruto Fukunaga, CEO of Faise Inc.', ja: '株式会社Faise 代表取締役 福永 遥斗' },
  },
}

export const audience = {
  label: 'Who it’s for',
  h2: { en: ['Brands with', 'Japan potential.'], ja: ['日本で愛される可能性を', '持つブランドへ。'] } as LL,
  lead: {
    en: 'You don’t need a Japan plan to start the conversation. We work best with brands in these categories.',
    ja: '日本展開の計画がなくても問題ありません。主に次のカテゴリのブランドを支援しています。',
  } as L,
  items: [
    {
      img: 'beauty' as const,
      title: { en: 'Beauty & skincare', ja: '美容・スキンケア' },
      body: { en: 'Skincare and beauty brands for consumers who read ingredients and reviews closely.', ja: '成分やレビューをしっかり確認する日本の消費者に向けた、スキンケア・美容ブランド。' },
    },
    {
      img: 'lifestyle' as const,
      title: { en: 'Lifestyle', ja: 'ライフスタイル' },
      body: { en: 'Everyday goods, outdoor and home products with a story worth telling.', ja: '日用品・アウトドア・インテリアなど、語れるストーリーのある商品。' },
    },
    {
      img: 'gadgets' as const,
      title: { en: 'Gadgets & hardware', ja: 'ガジェット・ハードウェア' },
      body: { en: 'Consumer electronics and smart devices that need clear, detailed explanation for Japanese buyers.', ja: '機能や仕様を、日本の買い手に分かりやすく伝える必要がある家電・スマートデバイス。' },
    },
  ],
}

// 和のアクセント：各セクション見出しの英字ラベルに添える漢字（装飾。読み上げ対象外）
export const kanji = {
  audience: '対象',
  whyJapan: '機会',
  lowLift: '一任',
  scope: '範囲',
  channels: '販路',
  roles: '役割',
  models: '契約',
  track: '実績',
  faq: '問答',
  form: '相談',
}
export const kanjiNumerals = ['一', '二', '三', '四', '五', '六', '七', '八']

// 販路（LEAGUE 等の競合LPを参考に追加）。プラットフォーム名は一般名称として記載。数字は出典付きのものだけ。
// TODO: 要確認 — 各チャネルで実際に対応可能か（特に百貨店・専門店、展示会）
export const channels = {
  label: 'Channels',
  h2: { en: ['Where your product', 'can be sold in Japan.'], ja: ['日本で、あなたの商品が', '並ぶ場所。'] } as LL,
  items: [
    {
      title: { en: 'Influencers & social', ja: 'インフルエンサー・SNS' },
      names: 'Instagram / TikTok / YouTube / X',
      body: { en: 'Japanese creators from our own network introduce your brand in a way that feels native.', ja: '自社ネットワークの日本のクリエイターが、ブランドを自然なかたちで紹介します。' },
    },
    {
      title: { en: 'E-commerce marketplaces', ja: 'ECモール' },
      names: 'Amazon / Rakuten',
      body: { en: 'Japanese product pages, reviews and ads to keep selling after the launch.', ja: '日本向けの商品ページ・レビュー・広告で、ローンチ後も売れ続ける状態をつくります。' },
    },
    {
      title: { en: 'Retail & wholesale', ja: '小売・卸' },
      names: { en: 'Specialty & lifestyle stores', ja: '専門店・ライフスタイルショップ' },
      body: { en: 'Using your Japanese sales record to open doors with retailers and wholesalers.', ja: '日本での販売実績をもとに、小売店・卸への展開を進めます。' },
    },
    {
      title: { en: 'Crowdfunding', ja: 'クラウドファンディング' },
      names: 'Makuake / CAMPFIRE',
      body: { en: 'When it fits the product, a launch platform to build early buzz and reviews.', ja: '商品に合う場合は、話題づくりと初期レビューのためのローンチの場として活用します。' },
    },
  ] as { title: L; names: string | L; body: L }[],
}

// 「負担が少ない」ことを伝えるセクション（旧：課題・役割・対応範囲を統合）
// 日本で売る予定がなかったブランドに向けて、ブランド側の負担がわずかであることと、日本進出のハードルをFaiseが引き受けることを示す。
// TODO: 要確認 — ブランド側の役割は契約形態（models）によって変わるため、確定したら内容を調整する
export const lowLift = {
  label: 'Little effort on your side',
  h2: { en: ['Japan, without', 'the heavy lift.'], ja: ['日本展開に、', '大きな負担はいりません。'] } as LL,
  lead: {
    en: 'A new country usually means a new language, new partners and new rules. With Faise, you keep doing what you do best — making great products. We take care of the rest.',
    ja: '新しい国への展開には、言語・パートナー・ルールなど多くの準備が必要です。ブランドは商品・在庫・価格を持ち、日本のマーケティングはFaiseが実行します。輸入・認証・物流は専門パートナーと連携します。',
  } as L,
  brand: {
    title: { en: 'What we ask of you', ja: 'ブランドにお願いすること' } as L,
    items: [
      { en: 'Supplying products for Japan', ja: '日本向けの商品供給' },
      { en: 'Product information and existing assets (images, video)', ja: '商品情報と既存素材（画像・動画）の共有' },
      { en: 'Approving key decisions on pricing and brand', ja: '価格・ブランドに関する重要な判断' },
    ] as L[],
  },
  faise: { title: { en: 'What Faise takes off your plate', ja: 'Faiseが引き受けること' } as L },
  hurdles: {
    title: { en: 'The usual hurdles of entering Japan — handled', ja: '日本進出の“よくあるハードル”も、Faiseが解消します' } as L,
    items: [
      { en: 'Japanese-language marketing and product pages that actually convert', ja: '購入につながる、日本語のマーケティングと商品ページ' },
      { en: 'The local proof Japanese marketplaces and retailers expect', ja: '国内のモール・小売店が求める「日本での実績」づくり' },
      { en: 'Regulations, logistics and Japanese customer support', ja: '法規制・物流・日本語カスタマーサポート' },
      { en: 'Japan’s own social platforms, creators and norms', ja: '日本独自のSNS・クリエイター・作法への対応' },
    ] as L[],
  },
}

// Why Japan：数字は出典付きのものだけ。現状は定性的な記述のみで、stat は未設定。
// TODO: 出典確認 — 市場規模・EC市場・クラウドファンディング市場などの数字を入れる場合は、出典（URL・調査名・年）とセットで stat / source に設定する
export const whyJapan = {
  label: 'Why Japan',
  h2: { en: ['A market worth', 'a second look.'], ja: ['見過ごされがちな、', '大きな機会。'] } as LL,
  lead: {
    en: 'Japan wasn’t on your roadmap? That’s common. Here’s why the Japanese market is worth a closer look.',
    ja: '日本進出を計画していなかったブランドは少なくありません。それでも、検討する価値がある理由があります。',
  } as L,
  items: [
    {
      stat: undefined as string | undefined,
      source: undefined as string | undefined,
      title: { en: 'A large, high-income consumer market', ja: '大きく、購買力のある消費市場' },
      body: {
        en: 'Japan is one of the world’s major consumer economies, with buyers who are willing to pay for quality and design.',
        ja: '日本は世界有数の消費市場で、品質やデザインに対価を払う消費者が多くいます。',
      },
    },
    {
      stat: undefined as string | undefined,
      source: undefined as string | undefined,
      title: { en: 'Discovery driven by creators', ja: 'クリエイター発で、商品が見つかる' },
      body: {
        en: 'Japanese consumers often discover new products through Instagram, TikTok and YouTube creators they trust.',
        ja: '日本の消費者は、信頼するクリエイターのInstagram・TikTok・YouTubeを通じて新しい商品に出会っています。',
      },
    },
    {
      stat: undefined as string | undefined,
      source: undefined as string | undefined,
      title: { en: 'Trust that compounds', ja: '信頼が積み上がる市場' },
      body: {
        en: 'Once Japanese consumers trust a product, reviews and word of mouth keep working for you — across e-commerce, retail and social.',
        ja: '一度信頼を得れば、レビューや口コミがEC・小売・SNSをまたいで広がり、売上を支え続けます。',
      },
    },
  ],
}

// 対応範囲。by: 'faise' = 自社対応 / 'partner' = パートナーと連携して対応
// TODO: 要確認 — 各項目が自社対応か連携かは仮。確定したら by を書き換えるだけで表示が切り替わる
export type ScopeItem = { name: L; by: 'faise' | 'partner' }
export const scope = {
  label: 'What we handle',
  h2: { en: ['One team for the launch,', 'trusted partners for the rest.'], ja: ['ローンチはFaiseが一貫して。', '専門領域はパートナーと連携。'] } as LL,
  legend: {
    faise: { en: 'Faise team', ja: 'Faiseが対応' },
    partner: { en: 'With our partners', ja: 'パートナーと連携して対応' },
  },
  items: [
    { name: { en: 'Japan market strategy', ja: '日本市場向けの戦略立案' }, by: 'faise' },
    { name: { en: 'Localization of concept & messaging', ja: 'コンセプト・訴求のローカライズ' }, by: 'faise' },
    { name: { en: 'Content & video production', ja: 'コンテンツ・動画制作' }, by: 'faise' },
    { name: { en: 'Influencer casting', ja: 'インフルエンサーのキャスティング' }, by: 'faise' },
    { name: { en: 'Promotion through our influencer network', ja: '自社ネットワークのインフルエンサーによるプロモーション' }, by: 'faise' },
    { name: { en: 'Ads', ja: '広告運用' }, by: 'faise' },
    { name: { en: 'E-commerce & retail expansion', ja: 'EC・小売に向けたマーケティング' }, by: 'faise' },
    { name: { en: 'Import', ja: '輸入' }, by: 'partner' },
    { name: { en: 'Certification (PSE, Giteki, etc.)', ja: '認証（PSE・技適など）' }, by: 'partner' },
    { name: { en: 'Logistics', ja: '物流' }, by: 'partner' },
    { name: { en: 'Japanese customer support', ja: '日本語カスタマーサポート' }, by: 'partner' },
  ] as ScopeItem[],
}

// 協業の形はマーケティング支援。在庫の買い取りや独占販売は行わない（英語FAQ・llms.txt と同じ立ち位置）
export const models = {
  label: 'Ways to work together',
  h2: { en: ['Two ways', 'to work together.'], ja: ['進め方は、', 'マーケティング支援です。'] } as LL,
  note: {
    en: 'Terms are tailored to each brand. Tell us about your product and we’ll suggest the best fit.',
    ja: '条件はブランドごとに個別にご提案します。まずは商品についてお聞かせください。',
  } as L,
  items: [
    {
      name: 'Marketing partner',
      title: { en: 'Faise as your exclusive partner in Japan', ja: 'ブランドが商品を持ち、Faiseが日本のマーケを実行' },
      body: {
        en: 'We take exclusive responsibility for your brand in Japan and drive both sales and marketing as a long-term partner.',
        ja: '商品・在庫・価格・販売チャネルはブランド側が持ちます。Faiseは戦略、ローカライズ、インフルエンサー、広告、SNS、EC改善を東京から実行します。在庫の買い取りや独占販売は行いません。',
      },
    },
    {
      name: 'With your current partners',
      title: { en: 'Faise as your marketing team in Japan', ja: '既存の販売体制はそのまま、集客を支援' },
      body: {
        en: 'You keep your current sales setup. We plan and run your marketing in Japan — localization, influencers, content and ads.',
        ja: 'すでに日本の代理店や販売体制がある場合も、販売はそのままに、日本でのマーケティング（ローカライズ・インフルエンサー・コンテンツ・広告）をFaiseが企画・実行できます。',
      },
    },
  ] as { name: string; title: L; body: L }[],
}

// 実績・Why Faise。既存サイト掲載の事実と、代表者から提供された事実のみ。ロゴ・お客様の声・架空の事例は入れない。
export const track = {
  label: 'Why Faise',
  h2: { en: ['A team built for marketing', 'to Japanese consumers.'], ja: ['日本の消費者に届ける、', 'マーケティングのチーム。'] } as LL,
  founder: {
    name: { en: 'Haruto Fukunaga, CEO', ja: '代表取締役 福永 遥斗' } as L,
    career: [
      { period: '2021–2023', org: { en: 'Sony — marketing & business development', ja: 'ソニー株式会社（マーケティング・事業開発）' } },
      { period: '2023–2025', org: { en: 'Katana Inc.', ja: '株式会社刀' } },
      { period: '2025–', org: { en: 'Founded Faise Inc.', ja: '株式会社Faiseを設立' } },
    ] as { period: string; org: L }[],
  },
  strengths: [
    {
      title: { en: 'Japan marketing specialists', ja: '日本市場のマーケティングに強いメンバー' },
      body: {
        en: 'Our team is made up of marketers who specialize in Japanese consumers — what they look for, and what makes them choose.',
        ja: '日本の消費者が何を見て、何を決め手に選ぶのか。日本市場のマーケティングを得意とするメンバーが多数在籍しています。',
      },
    },
    {
      title: { en: 'Working influencers on the team', ja: '現役インフルエンサーが在籍' },
      body: {
        en: 'Some of our team are active influencers themselves, so we catch trends early and know how to show a product on Japanese social.',
        ja: 'チームには現役で活動するインフルエンサーも在籍。トレンドの早いキャッチや、SNSで映える商品の見せ方を得意としています。',
      },
    },
    {
      title: { en: 'A wide domestic influencer network', ja: '国内インフルエンサーとの幅広いつながり' },
      body: {
        en: 'Through the team’s own connections we work with many influencers across Japan — the base for influencer marketing in Japan for products like yours.',
        ja: 'メンバー自身のつながりを含め、多くの国内インフルエンサーと連携。海外ブランドの商品プロモーションを得意としています。',
      },
    },
  ] as { title: L; body: L }[],
  // 海外ブランドの日本展開の実績（2026-11-09 代表者から提供）。
  // TODO: 要確認 — Faiseの担当範囲・開始時期・契約形態・成果、ブランド名とロゴ/商品画像の掲載許諾、scientis の本社国（スイスと記載）
  featured: {
    label: { en: 'Case', ja: '実績' } as L,
    brand: 'scientis',
    product: { en: 'Cyspera', ja: 'Cyspera（シスペラ）' } as L,
    title: { en: 'Bringing Cyspera by scientis to Japan', ja: 'scientis「シスペラ」の日本展開' } as L,
    body: {
      en: 'Faise supports the Japan expansion of Cyspera, a skincare product from the Swiss brand scientis — from selling on Amazon and online stores to ads and influencer promotion.',
      ja: 'スイスのスキンケアブランド scientis の「シスペラ」の日本展開を支援。Amazonやオンラインストアでの販売から、広告運用、インフルエンサーによるプロモーションまでを担っています。',
    } as L,
    // 実施内容（2026-11-12 代表者から提供：Amazon販売・オンラインEC販売・広告運用・インフルエンサー）
    workLabel: { en: 'What we did', ja: '実施内容' } as L,
    work: [
      { en: 'Sales on Amazon Japan', ja: 'Amazonでの販売' },
      { en: 'Online store (e-commerce) sales', ja: 'オンラインECでの販売' },
      { en: 'Ad operations', ja: '広告運用' },
      { en: 'Influencer promotion', ja: 'インフルエンサーによるプロモーション' },
    ] as L[],
    // インフルエンサー投稿（サムネイル＋動画リンク）。
    // 3本とも実際の投稿（2026-11-12 代表者から提供）。TODO: 要確認 — クリエイター名の表示可否・投稿の掲載許諾（url が null ならリンクにしない）
    videosLabel: { en: 'Creator content', ja: 'インフルエンサーの投稿' } as L,
    videos: [
      {
        // 実際の投稿（2026-11-12 代表者から提供）。クリエイター名は未確認のため非表示
        thumb: '/images/japan-launch/cyspera-reel-1.jpg',
        platform: 'Instagram Reels',
        creator: null as string | null,
        url: 'https://www.instagram.com/reel/DNFf_7izDul/' as string | null,
        alt: { en: 'Video thumbnail: a creator applying skincare to her cheek', ja: '動画サムネイル：頬にスキンケアをなじませるクリエイター' } as L,
      },
      {
        // 実際の投稿（2026-11-12 代表者から提供）。クリエイター名は未確認のため非表示
        thumb: '/images/japan-launch/cyspera-reel-2.jpg',
        platform: 'Instagram Reels',
        creator: null as string | null,
        url: 'https://www.instagram.com/reel/DTsDTtzk0-q/' as string | null,
        alt: { en: 'Video thumbnail: a smiling creator describing how smoothly a skincare cream spreads', ja: '動画サムネイル：スキンケアクリームのなめらかな塗り心地を笑顔で紹介するクリエイター' } as L,
      },
      {
        // 実際の投稿（2026-11-12 代表者から提供）。クリエイター名は未確認のため非表示
        thumb: '/images/japan-launch/cyspera-reel-3.jpg',
        platform: 'Instagram Reels',
        creator: null as string | null,
        url: 'https://www.instagram.com/reel/DPe9jWiD1Tf/' as string | null,
        alt: { en: 'Video thumbnail: a smiling creator outdoors talking about how her skin feels', ja: '動画サムネイル：屋外で笑顔で肌の調子について話すクリエイター' } as L,
      },
    ],
    watch: { en: 'Watch', ja: '動画を見る' } as L,
    tags: [
      { en: 'Beauty & skincare', ja: '美容・スキンケア' },
      { en: 'Japan expansion', ja: '日本展開' },
    ] as L[],
    image: {
      src: '/images/japan-launch/case-cyspera.jpg',
      w: 292,
      h: 801,
      alt: { en: 'Cyspera by scientis, a white skincare tube', ja: 'scientis の「シスペラ」（白いチューブのスキンケア製品）' } as L,
    },
  },
}

// 代表の想い。事実は「幼少期にアメリカで7年間過ごした」のみ代表者から提供（2026-11-09）。情景描写は文章表現として作成。
// TODO: 要確認 — 文面の最終確認（エピソードの具体性・言い回し）
export const message = {
  label: 'Message',
  kanji: '想い',
  h2: {
    en: ['Great things from abroad,', 'for everyday life in Japan.'],
    ja: ['海外の“いいもの”を、', '日本の暮らしへ。'],
  } as LL,
  body: {
    ja: [
      '私は幼少期の7年間を、アメリカで過ごしました。',
      '言葉も習慣も違う場所で、毎日のように新しいものに出会いました。見たことのない道具や商品、その使い方。そこには、使う人の毎日を少しでも良くしようとする、つくり手の工夫と情熱がありました。',
      '日本に戻ってから、何度も「あれは、日本にはないんだ」と感じました。世界には、まだ日本に届いていない素晴らしい商品がたくさんあります。',
      '一方で、日本の消費者は品質や細部にとても厳しく、ただ翻訳して並べるだけでは選ばれません。だからこそ、商品の魅力を日本の言葉と文化で伝え直す役割が必要だと考えています。',
      '海外で愛されているものを、日本でも愛されるものに。二つの国で育った私だからこそできる橋渡しで、つくり手と日本の生活者の両方に、新しい出会いを届けていきます。',
    ],
    en: [
      'I spent seven years of my childhood in the United States.',
      'In a place with a different language and different habits, I discovered something new almost every day — products, tools and ways of living I had never seen. Behind each of them was a maker’s care and passion to make someone’s day a little better.',
      'After coming back to Japan, I kept thinking, “That doesn’t exist here.” There are so many wonderful products in the world that still haven’t reached Japan.',
      'At the same time, Japanese consumers are demanding about quality and detail. Translating a product page is never enough. A brand’s story has to be retold in Japanese words and Japanese culture — and that is the role we take on.',
      'To make what is loved abroad loved in Japan too. Having grown up between two countries, I want to be the bridge that brings new encounters to both the makers and the people of Japan.',
    ],
  } as LL,
  signature: { en: 'Haruto Fukunaga, CEO, Faise Inc.', ja: '株式会社Faise 代表取締役　福永 遥斗' } as L,
}

export const faq = {
  label: 'FAQ',
  h2: { en: 'Frequently asked questions', ja: 'よくあるご質問' } as L,
  items: [
    {
      q: { en: 'We haven’t planned for Japan. Is it still worth talking?', ja: '日本展開を計画していませんが、相談してもよいですか？' },
      a: {
        en: 'Yes — many conversations start that way. The Japan Scan is free and has no commitment; we’ll tell you honestly whether Japan makes sense for your brand.',
        ja: 'はい、ぜひご相談ください。Japan Fit Check は無料・契約不要で、日本展開が貴社のブランドに合うかどうかを率直にお伝えします。',
      },
    },
    {
      q: { en: 'How much of our team’s time will this take?', ja: '自社のチームにどのくらいの負担がかかりますか？' },
      // TODO: 要確認 — ブランド側の工数の目安
      a: {
        en: 'Very little. We mainly need product supply, product information and existing assets, and your approval on key decisions. Faise handles marketing, influencers and sales in Japan.',
        ja: '主にお願いするのは商品の供給、商品情報と既存素材の共有、価格やブランドに関する重要な判断です。日本でのマーケティングとインフルエンサー施策はFaiseが担います。販売の名義と在庫はブランド側に残ります。',
      },
    },
    {
      q: { en: 'Do we need a Japanese entity?', ja: '日本法人は必要ですか？' },
      // TODO: 要確認 — 日本法人なしでの販売スキーム（輸入者・販売者を誰が担うか）の正式な回答
      a: {
        en: 'Not necessarily. Depending on the partnership model, Faise or our partners can act as the local party in Japan. We’ll confirm the right setup after your Japan Scan.',
        ja: '必ずしも必要ではありません。輸入や販売の窓口は、商品とチャネルに応じて専門パートナーと連携します。Faiseはマーケティングを担当し、在庫の買い取りや独占販売は行いません。',
      },
    },
    {
      q: { en: 'How long until launch?', ja: 'ローンチまでどのくらいかかりますか？' },
      // TODO: 要確認 — 期間の目安
      a: {
        en: 'It depends on the product, certification needs and launch channel. We’ll give you a timeline after your Japan Scan.',
        ja: '商品や必要な認証、ローンチするチャネルによって異なります。Japan Fit Check の後に、スケジュールの目安をお伝えします。',
      },
    },
    {
      q: { en: 'Which product categories do you work with?', ja: 'どんな商品カテゴリに対応していますか？' },
      a: {
        en: 'Mainly beauty and skincare, lifestyle products, and gadgets. If your product is in another category, feel free to ask.',
        ja: '主に美容・スキンケア、ライフスタイル、ガジェットの商品です。そのほかのカテゴリもお気軽にご相談ください。',
      },
    },
    {
      q: { en: 'Do you handle certification and import?', ja: '認証や輸入の手続きも対応できますか？' },
      // TODO: 要確認 — 自社対応か連携かの最終判断（scope の by と合わせる）
      a: {
        en: 'We coordinate import and certification such as PSE and Giteki together with our specialist partners.',
        ja: '輸入やPSE・技適などの認証は、専門のパートナーと連携して対応します。',
      },
    },
    {
      q: { en: 'What does it cost?', ja: '費用はどのくらいかかりますか？' },
      a: {
        en: 'It depends on the partnership model and scope. The Japan Scan is free — we’ll propose terms after reviewing your product.',
        ja: '支援範囲によって異なります。商品を確認したうえで、個別にご提案します。広告費やクリエイター費用などは別です。',
      },
    },
    {
      q: { en: 'Can you work with our existing distributor?', ja: '既存の代理店と一緒に進めることはできますか？' },
      // TODO: 要確認 — 既存代理店との協業可否の正式な方針
      a: {
        en: 'Yes, we’re open to it. Tell us about your current setup and we’ll discuss how to divide the roles.',
        ja: 'はい、ご相談可能です。現在の体制をお聞かせいただければ、役割分担をご提案します。',
      },
    },
  ] as { q: L; a: L }[],
}

export const form = {
  label: 'Japan Fit Check',
  h2: { en: 'Get your free Japan Scan', ja: '無料の Japan Fit Check' } as L,
  lead: {
    en: 'Send us your product URL. Within 2 business days, you get a one-page Japan Scan: who your Japanese buyer is, which claims will land (and which won’t), price band, best channels, and the creator types to start with. Free. NDA on request.',
    ja: '日本展開が合うかどうか分からなくても大丈夫です。商品について教えていただければ、2営業日以内にご連絡いたします。',
  } as L,
  fields: {
    name: { en: 'Name', ja: 'お名前' },
    company: { en: 'Company / Brand', ja: '会社名・ブランド名' },
    email: { en: 'Email', ja: 'メールアドレス' },
    website: { en: 'Website', ja: 'Webサイト' },
    category: { en: 'Product category', ja: '商品カテゴリ' },
    storeUrl: { en: 'Product or store URL', ja: '商品・ストアのURL' },
    markets: { en: 'Current markets', ja: '現在の販売国・地域' },
    timing: { en: 'Target launch timing', ja: '日本でのローンチ希望時期' },
    message: { en: 'Message', ja: 'ご相談内容' },
  } as Record<string, L>,
  placeholders: {
    markets: { en: 'e.g. US, EU, Korea', ja: '例：アメリカ、EU、韓国' },
    message: { en: 'Tell us about your product: where it sells today, Giteki/PSE status, current distributors — anything that helps.', ja: '商品の特徴や、日本での目標などをお聞かせください' },
  } as Record<string, L>,
  categories: [
    { value: 'beauty', label: { en: 'Beauty & skincare', ja: '美容・スキンケア' } },
    { value: 'lifestyle', label: { en: 'Lifestyle', ja: 'ライフスタイル' } },
    { value: 'gadgets', label: { en: 'Gadgets & hardware', ja: 'ガジェット・ハードウェア' } },
    { value: 'other', label: { en: 'Other', ja: 'その他' } },
  ],
  timings: [
    { value: 'asap', label: { en: 'As soon as possible', ja: 'できるだけ早く' } },
    { value: '3-6m', label: { en: 'In 3–6 months', ja: '3〜6か月以内' } },
    { value: '6-12m', label: { en: 'In 6–12 months', ja: '6〜12か月以内' } },
    { value: 'exploring', label: { en: 'Just exploring', ja: '情報収集中' } },
  ],
  // フォーム横の安心材料。TODO: 要確認 — NDA締結の可否・英語対応の可否
  assurances: [
    { en: 'The Japan Scan is free', ja: 'Japan Fit Check は無料です' },
    { en: 'NDA available on request', ja: 'ご希望に応じてNDAを締結します' },
    { en: 'We work in English', ja: '英語でのやりとりも可能です' },
    { en: 'A product link and a short overview are all we need to start', ja: '商品URLと簡単な概要だけで始められます' },
  ] as L[],
  select: { en: 'Select', ja: '選択してください' } as L,
  send: { en: 'Send message', ja: '申し込む' } as L,
  sending: { en: 'Sending...', ja: '送信中...' } as L,
  error: { en: 'Something went wrong. Please try again in a moment.', ja: '送信に失敗しました。時間をおいて再度お試しください。' } as L,
  privacyBefore: { en: 'By sending, you agree to our ', ja: '送信をもって、' } as L,
  privacyLink: { en: 'Privacy policy', ja: '個人情報保護方針' } as L,
  privacyAfter: { en: '.', ja: 'に同意したものとします。' } as L,
  successTitle: { en: 'Thank you — we’ll be in touch', ja: '送信が完了しました' } as L,
  successBody: { en: 'We’ll reply within 2 business days with your free Japan Scan.', ja: '2営業日以内にご連絡いたします。' } as L,
}

// インフルエンサー（クリエイター）の投稿の表示スイッチ。2026-12-10 代表の指示で一時非表示。戻すときは true にする
export const SHOW_CREATOR_CONTENT = false
