import type { Lang } from './language'

// トップの「サービス」と /services/[slug] で共通利用する。文言は事実のみ。
// 戦略から実行・改善までの流れ（考える→つくる→届ける→伸ばす）に、5つのサービスを並べる。
// ※strategy / influencer-marketing / digital-ads は既存ページの URL を引き継ぐ（検索・被リンクを保つため）。
export type Phase = 'think' | 'make' | 'deliver' | 'grow'

export const phases: { id: Phase; label: Record<Lang, string>; desc: Record<Lang, string>; en: string }[] = [
  { id: 'think', label: { ja: '考える', en: 'Plan' }, desc: { ja: '誰に、何を、どう伝えるか', en: 'Who to reach and what to say' }, en: 'PLAN' },
  { id: 'make', label: { ja: 'つくる', en: 'Create' }, desc: { ja: '伝わる広告・LPをつくる', en: 'Make ads and pages that land' }, en: 'CREATE' },
  { id: 'deliver', label: { ja: '届ける', en: 'Deliver' }, desc: { ja: '人とSNSの力で広げる', en: 'Spread it through people and social' }, en: 'DELIVER' },
  { id: 'grow', label: { ja: '伸ばす', en: 'Grow' }, desc: { ja: '数字を見て成果を伸ばす', en: 'Improve results with data' }, en: 'GROW' },
]

export type Service = {
  slug: string
  num: string
  phases: Phase[] // 担当する段階（連続した段階）
  img: string
  alt: Record<Lang, string>
  title: Record<Lang, string>
  short: Record<Lang, string> // 流れの図に出す短い名前
  catch: Record<Lang, string> // 一言で何をするか
  body: Record<Lang, string>
  items: Record<Lang, string[]>
  when: Record<Lang, string[]> // こんなときに
  clients: Record<Lang, string>
  flow: Record<Lang, { title: string; body: string }[]>
}

const jaFlow = (focus: string): { title: string; body: string }[] => [
  { title: 'お問い合わせ', body: 'フォームから、現状と相談したいことをお送りください。内容を確認のうえ、2営業日以内にご連絡します。' },
  { title: 'ヒアリング', body: `目的、対象のお客さま、これまでの施策を伺います。${focus}` },
  { title: 'ご提案', body: '必要な範囲だけを組み合わせてご提案します。費用は内容に応じた個別見積もりです。' },
  { title: '実行と改善', body: '合意した範囲で進め、数字を見て次の打ち手を決めます。' },
]
const enFlow = (focus: string): { title: string; body: string }[] => [
  { title: 'Inquiry', body: 'Send your situation through the form. We review it and reply within 2 business days.' },
  { title: 'Briefing', body: `We ask about your goal, audience and what you have already tried. ${focus}` },
  { title: 'Proposal', body: 'We propose only the scope you need. Fees are quoted for that scope.' },
  { title: 'Run and improve', body: 'We execute the agreed work and decide the next step from the numbers.' },
]

export const services: Service[] = [
  {
    slug: 'strategy',
    num: '01',
    phases: ['think'],
    img: 'svc4-produce',
    alt: { ja: '大水槽の前に集まり、楽しむ来場者', en: 'Visitors gathering to enjoy a giant aquarium tank' },
    title: { ja: '戦略・コンセプト設計', en: 'Strategy & Concept Design' },
    short: { ja: '戦略・コンセプト設計', en: 'Strategy & concept' },
    catch: { ja: '誰に、何を、どう伝えるかを決める', en: 'Decide who to reach, what to say and how' },
    body: {
      ja: '市場や顧客を分析し、商品・サービスが選ばれる理由を見つけて、コンセプトと集客の戦略をつくります。新しい事業・施設の立ち上げから、既存事業の集客の見直しまで、戦略を立てて終わりではなく実行まで支援します。',
      en: 'We analyze the market and customers, find the reason your product or service gets chosen, and turn it into a concept and acquisition strategy — for new launches and existing businesses alike, through to execution.',
    },
    items: {
      ja: ['市場・顧客・競合の分析', 'コンセプト・ブランドの設計', 'ターゲットと訴求の決定', '集客・プロモーションの計画'],
      en: ['Market, customer and competitor analysis', 'Concept and brand design', 'Choosing targets and messages', 'Acquisition and promotion planning'],
    },
    when: {
      ja: ['新しい事業・施設・商品を立ち上げる', '何から手をつけるべきか分からない'],
      en: ['Launching a new business, facility or product', 'Not sure where to start'],
    },
    clients: {
      ja: 'テーマパーク、観光施設、商業施設、美容クリニック、各種サービス事業など。',
      en: 'Theme parks, tourist attractions, commercial facilities, beauty clinics, service businesses and more.',
    },
    flow: {
      ja: jaFlow('立ち上げ前でも、何から手をつけるかの整理から始められます。'),
      en: enFlow('You can start before launch, from deciding where to begin.'),
    },
  },
  {
    slug: 'ad-creative',
    num: '02',
    phases: ['make'],
    img: 'svc-creative',
    alt: { ja: '撮影スタジオに置かれた三脚とカメラ', en: 'A camera on a tripod in a photo studio' },
    title: { ja: '広告制作', en: 'Ad Creative Production' },
    short: { ja: '広告制作', en: 'Ad creative' },
    catch: { ja: '思わず手が止まる広告をつくる', en: 'Make ads people stop scrolling for' },
    body: {
      ja: 'SNS広告の動画・画像から、広告の受け皿になるLPまでを制作します。インフルエンサーの投稿を生かした広告クリエイティブも得意です。配信結果を見て、反応の良い表現に作り変えていきます。',
      en: 'We produce video and image ads for social media and the landing pages they lead to — including ad creatives built from influencer posts — and keep remaking them based on what performs.',
    },
    items: {
      ja: ['SNS広告の動画・画像の制作', 'インフルエンサー投稿を生かした広告', 'ショート動画・UGC風クリエイティブ', 'LPの制作・改善'],
      en: ['Video and image ads for social media', 'Ads built from influencer posts', 'Short-form and UGC-style creatives', 'Landing page production and improvement'],
    },
    when: {
      ja: ['広告の反応が落ちてきた', '広告に使える素材が足りない'],
      en: ['Ad response is dropping', 'Not enough material for ads'],
    },
    clients: {
      ja: '美容クリニック、コスメ・美容ブランド、EC、店舗、各種サービス事業など。',
      en: 'Beauty clinics, cosmetics brands, e-commerce, stores, service businesses and more.',
    },
    flow: {
      ja: jaFlow('使える素材と、広告の反応が落ちている箇所を確認します。'),
      en: enFlow('We check the assets you have and where ad response is dropping.'),
    },
  },
  {
    slug: 'influencer-marketing',
    num: '03',
    phases: ['deliver'],
    img: 'svc4-content',
    alt: { ja: 'カフェでの縦型動画の撮影風景', en: 'Shooting a vertical video at a cafe' },
    title: { ja: 'インフルエンサーマーケティング', en: 'Influencer Marketing' },
    short: { ja: 'インフルエンサー', en: 'Influencers' },
    catch: { ja: '信頼される人の声で、魅力を広める', en: 'Spread the word through voices people trust' },
    body: {
      ja: '商品やサービスに合うインフルエンサーを選び、企画・投稿までを管理します。投稿を出して終わりにせず、来店・予約・購入にどうつながったかを計測し、反応の良い投稿は広告として活用します。',
      en: 'We choose influencers who fit your product, manage planning through posting, measure how posts lead to visits, bookings and purchases, and put the best-performing posts to work as ads.',
    },
    items: {
      ja: ['インフルエンサーの選定・依頼', '投稿の企画・管理', '投稿効果の計測', 'インフルエンサー投稿の広告活用'],
      en: ['Influencer selection and casting', 'Post planning and management', 'Measuring post results', 'Using influencer posts in ads'],
    },
    when: {
      ja: ['認知や話題をつくりたい', '誰に依頼すればいいか分からない'],
      en: ['Need awareness and buzz', 'Not sure which influencers to work with'],
    },
    clients: {
      ja: '美容、コスメ、エンタメ、観光、ライフスタイルブランドなど。',
      en: 'Beauty, cosmetics, entertainment, tourism, lifestyle brands and more.',
    },
    flow: {
      ja: jaFlow('誰に届けたいかと、予約や購入までの導線を確認します。'),
      en: enFlow('We confirm who you need to reach and how posts should lead to a booking or purchase.'),
    },
  },
  {
    slug: 'sns',
    num: '04',
    phases: ['make', 'deliver'],
    img: 'svc-ads',
    alt: { ja: 'スマートフォンでSNSの投稿を見る手元', en: 'A hand holding a smartphone showing a social feed' },
    title: { ja: 'SNS運用', en: 'Social Media Management' },
    short: { ja: 'SNS運用', en: 'Social media' },
    catch: { ja: 'ファンが増えるアカウントを育てる', en: 'Grow an account that builds fans' },
    body: {
      ja: 'Instagram・TikTokなどの自社アカウントの運用を、方針づくりから投稿の企画・制作、数字の振り返りまで担当します。フォロワー数だけでなく、予約や購入につながる発信を目指します。',
      en: 'We run your Instagram, TikTok and other accounts — from setting direction to planning and producing posts and reviewing the numbers — aiming for posts that lead to bookings and purchases, not just followers.',
    },
    items: {
      ja: ['アカウントの方針・コンセプト設計', '投稿・ショート動画の企画・制作', '投稿の運用', '数字の振り返りと改善'],
      en: ['Account direction and concept', 'Planning and producing posts and short videos', 'Posting and account management', 'Reviewing results and improving'],
    },
    when: {
      ja: ['SNSを始めたいが担当者がいない', '投稿しても予約や購入につながらない'],
      en: ['Want to start on social but have no one to run it', 'Posts aren’t leading to bookings or sales'],
    },
    clients: {
      ja: '美容クリニック、コスメ・美容ブランド、飲食・店舗、施設、エンタメなど。',
      en: 'Beauty clinics, cosmetics brands, restaurants and stores, facilities, entertainment and more.',
    },
    flow: {
      ja: jaFlow('アカウントの現状と、予約や購入につながっていない理由を確認します。'),
      en: enFlow('We review the account and why posts are not leading to bookings or sales.'),
    },
  },
  {
    slug: 'digital-ads',
    num: '05',
    phases: ['grow'],
    img: 'svc4-ads',
    alt: { ja: '広告クリエイティブと分析資料を見ながら改善を進めるスタッフ', en: 'Staff improving ad creatives while reviewing performance data' },
    title: { ja: '広告運用', en: 'Ad Operations' },
    short: { ja: '広告運用', en: 'Ad operations' },
    catch: { ja: '数字を見ながら、成果を伸ばし続ける', en: 'Keep improving results, guided by the numbers' },
    body: {
      ja: 'Google・Meta（Instagram・Facebook）などのWeb広告を配信し、予約・購入までの成果を数字で改善します。配信の設定だけでなく、クリエイティブやLP・予約導線の改善まで一緒に見直します。',
      en: 'We run Google and Meta (Instagram, Facebook) ads and improve results through to bookings and purchases — reviewing not just targeting and bids but creatives, landing pages and booking flows too.',
    },
    items: {
      ja: ['Google・Meta広告の運用', 'ターゲット・予算の設計', 'LP・予約導線の改善', '獲得単価（CPA）・成果の改善'],
      en: ['Google and Meta ad operations', 'Targeting and budget planning', 'Landing page and booking flow improvements', 'CPA and conversion improvement'],
    },
    when: {
      ja: ['広告の獲得単価（CPA）が上がっている', '広告費に見合う成果が出ていない'],
      en: ['Cost per acquisition keeps rising', 'Ad spend isn’t paying off'],
    },
    clients: {
      ja: '美容クリニック、EC、店舗、施設、各種サービス事業など。',
      en: 'Beauty clinics, e-commerce, stores, facilities, service businesses and more.',
    },
    flow: {
      ja: jaFlow('いまの獲得単価と、LP・予約導線のどこで止まっているかを確認します。'),
      en: enFlow('We review current acquisition cost and where the landing page or booking flow drops off.'),
    },
  },
]
