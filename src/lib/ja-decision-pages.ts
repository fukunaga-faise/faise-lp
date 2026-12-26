// 日本語の意思決定ページ・業種ページ。数字と経歴はサイト掲載済みの事実だけを使う。
import { services } from './services'
import { cases } from './cases'

export type JaDecisionPage = {
  path: string
  title: string
  description: string
  kicker: string
  h1: string
  lead: string
  crumb: string
  fit: string[]
  notFit: string[]
  does: string[]
  steps: { title: string; body: string }[]
  fee: string
  proofs: { href: string; label: string; detail: string }[]
  faq: { q: string; a: string }[]
  related: { href: string; label: string }[]
}

export const whyFaisePage: JaDecisionPage = {
  path: '/why-faise',
  title: 'なぜFaiseか｜依頼前に知りたい進め方・向き不向き・実績 | 株式会社Faise',
  description:
    '株式会社Faiseにマーケティングを依頼すると何をするか。向いているケース、向いていないケース、5つのサービス、公開済みの実績、相談から開始までの流れ、費用の考え方をまとめました。',
  kicker: 'Why Faise',
  h1: 'なぜFaiseに頼むのか',
  lead: '株式会社Faiseは、東京・品川のマーケティング会社です。戦略・コンセプト設計、広告制作、インフルエンサーマーケティング、SNS運用、広告運用を、戦略から実行・改善まで一貫して支援します。一部のサービスだけの依頼もできます。',
  crumb: 'なぜFaiseか',
  fit: [
    '戦略だけ、運用だけではなく、戦略から実行・改善まで一つの会社に任せたい',
    '新しい事業・施設・商品の立ち上げで、集客の仕組みから設計したい',
    'インフルエンサーやSNSを、話題づくりで終わらせず、予約・購入などの成果につなげたい',
    '美容クリニックの集客を成果報酬で依頼したい（バズクル）',
    '海外の消費財ブランドで、日本でのマーケティングを任せたい（Faise Japan）',
  ],
  notFit: [
    '広告の配信だけを、すでに決まった運用ルールで回してほしい',
    '在庫を買い取り、販売まで引き受ける販売代理を探している（海外ブランド向けも、Faiseはマーケティング支援です）',
    '成果の数字や順位を、契約前に保証してほしい',
  ],
  does: services.map((s) => `${s.title.ja.replace('\n', '')}：${s.catch.ja}`),
  steps: [
    { title: 'お問い合わせ', body: 'フォームまたはメールで、現状と相談したいことをお送りください。内容を確認のうえ、2営業日以内にご連絡します。' },
    { title: 'ヒアリング', body: '目的、いま困っていること、対象のお客さま、これまでの施策を伺います。' },
    { title: 'ご提案', body: '必要なサービスだけを組み合わせてご提案します。費用は内容に応じた個別見積もりです。' },
    { title: '実行と改善', body: '合意した範囲で制作・運用を進め、数字を見て次の打ち手を決めます。' },
  ],
  fee: '費用は施策の内容と規模によって異なります。金額の一覧は公開していません。まずはお問い合わせください。広告費など外部に支払う費用は、支援費用と分けてご案内します。',
  proofs: [
    { href: '/works/beauty-ec', label: '美容オンラインEC', detail: '1年間で月間売上10倍。購入導線、訴求、アップセル・クロスセルを改善。' },
    { href: '/works/personal-gym', label: 'パーソナルジム', detail: '月間新規入会者数4倍。著名人のSNSを活用した広告と、SNS広告運用。' },
    { href: '/clinic', label: '美容クリニック', detail: '顧客獲得単価（CPA）平均35%削減。美容インフルエンサーを活用した広告と運用改善。' },
  ],
  faq: [
    { q: '一部のサービスだけ依頼できますか？', a: 'はい。課題やフェーズに応じて、必要な領域からご相談いただけます。' },
    { q: '費用はどのくらいかかりますか？', a: '施策の内容や規模によって異なります。内容を確認のうえ、個別にご案内します。' },
    { q: '代表はどのような経歴ですか？', a: '代表取締役の福永遥斗は、ソニー株式会社（2021–2023）、株式会社刀（2023–2025）を経て、2025年に株式会社Faiseを設立しました。幼少期の7年間をアメリカで過ごしています。' },
    { q: '美容クリニックと、美容・コスメブランドは同じ支援ですか？', a: 'いいえ。クリニック向けは医療広告ガイドラインに沿った集客支援（バズクル）です。美容・コスメブランド向けは、薬機法に配慮した表現でSNS・広告・ECの支援を行います。' },
  ],
  related: [
    { href: '/company', label: '会社概要' },
    { href: '/industries/beauty-cosmetics-brand', label: '美容・コスメブランドのマーケティング支援' },
    { href: '/guide/choose-marketing-company', label: 'マーケティング会社の選び方' },
    { href: '/japan-launch', label: '海外ブランドの日本マーケティング支援' },
    ...services.map((s) => ({ href: `/services/${s.slug}`, label: s.title.ja.replace('\n', '') })),
  ],
}

export const beautyBrandPage: JaDecisionPage = {
  path: '/industries/beauty-cosmetics-brand',
  title: '美容・コスメブランドのマーケティング支援｜SNS・広告・EC | 株式会社Faise',
  description:
    '化粧品・コスメ・美容ECブランド向けのマーケティング支援。SNS、インフルエンサー、広告、購入導線を、薬機法とステマ規制に配慮して設計します。公開事例：美容オンラインECで1年間に月間売上10倍。',
  kicker: 'Beauty & cosmetics',
  h1: '美容・コスメブランドのマーケティング支援',
  lead: '株式会社Faiseは、美容・コスメブランドの集客と売上づくりを支援します。成分や使い方、レビューを確認してから買うお客さまに向けて、SNS、インフルエンサー、広告、ECの購入導線を一つの流れで設計します。化粧品の効能効果は、認められた範囲を超えてうたいません。',
  crumb: '美容・コスメブランド',
  fit: [
    '自社ECや店舗の売上が伸び悩んでいる美容・コスメブランド',
    'SNSやインフルエンサー施策を、購入につなげたいブランド',
    '広告の反応が落ち、クリエイティブや導線から見直したいブランド',
  ],
  notFit: [
    '美容クリニックの来院集客（バズクルのページをご覧ください）',
    '医薬品的な効能を前面に出した広告表現を希望する場合',
  ],
  does: [
    '誰に、何を、どう伝えるかの整理（戦略・コンセプト設計）',
    'SNS広告の動画・画像、LPの制作・改善',
    'インフルエンサーの選定・依頼と、投稿の広告活用（PR表記を含む）',
    'Instagramなどの自社アカウント運用',
    'Google・Meta広告の運用と、獲得単価の改善',
    'ECの購入導線、訴求、アップセル・クロスセルの見直し',
  ],
  steps: [
    { title: 'お問い合わせ', body: '商品、販売チャネル、いま止まっている数字をお知らせください。2営業日以内にご連絡します。' },
    { title: '現状の確認', body: 'サイト、SNS、広告、購入までの流れを確認し、先に直す場所を決めます。' },
    { title: '施策の実行', body: '合意した範囲で、制作・投稿・配信・導線改善を進めます。表現は薬機法とステマ規制に配慮します。' },
    { title: '振り返り', body: '売上、購入率、広告の獲得単価など、合意した指標で次の打ち手を決めます。' },
  ],
  fee: '費用は支援範囲によって異なります。個別にお見積もりします。広告費やインフルエンサーへの報酬など、外部費用は分けてご案内します。',
  proofs: cases
    .filter((c) => c.slug === 'beauty-ec')
    .map((c) => ({ href: '/works/beauty-ec', label: c.title.ja, detail: c.body.ja })),
  faq: [
    { q: 'クリニック向けの支援と同じですか？', a: 'いいえ。美容クリニックの集客は医療広告ガイドラインに沿った別サービスです。このページは化粧品・コスメ・美容ECなどのブランド向けです。' },
    { q: '化粧品の広告で気をつけることは？', a: '化粧品で認められた範囲を超える効能効果はうたいません。インフルエンサー投稿は広告であることが分かる表示を行います。' },
    { q: 'ECの売上事例はありますか？', a: '美容オンラインECで、購入導線の設計、ブランディング・訴求の改善、アップセル・クロスセル施策を行い、1年間で月間売上10倍となった事例を公開しています。' },
  ],
  related: [
    { href: '/works/beauty-ec', label: '美容オンラインECの事例' },
    { href: '/guide/beauty-ec-sales-growth', label: '美容ECの売上を伸ばすには' },
    { href: '/clinic', label: '美容クリニックの集客支援（バズクル）' },
    { href: '/services/sns', label: 'SNS運用' },
    { href: '/services/influencer-marketing', label: 'インフルエンサーマーケティング' },
    { href: '/services/ad-creative', label: '広告制作' },
    { href: '/why-faise', label: 'なぜFaiseか' },
  ],
}
