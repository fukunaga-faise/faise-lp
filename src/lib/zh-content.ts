// 繁体字中国語ページ（/zh-tw/faise-japan・/zh-hk/faise-japan）の文言をここで一元管理する。
// 台湾の文章を元に書き、香港版は「用語の置き換え（HK_TERMS）」と「香港だけの文章（tw / hk の書き分け）」で作る。
// 方針：数字と事例は faise-tokyo.ts にある公開済みのものだけ。台湾・香港企業の支援実績はまだ無いので、あるように書かない。料金・成果の保証・在庫の買い取りは書かない。
// 金額は「¥」だと人民元と読まれるため「日圓」と書く。
import { AGENCY_PATH, LP_PATH, SERVICES_PATH, casePath } from './faise-tokyo'
import { zhBase, zhPath, type ZhLocale, type ZhPage } from './zh-paths'

// 台湾 → 香港の用語。長い語を先に置く
const HK_TERMS: [string, string][] = [
  ['行銷公司', '市場推廣公司'], ['網紅行銷', 'KOL 營銷'], ['社群行銷', '社交媒體營銷'], ['社群媒體', '社交媒體'], ['社群帳號', '社交媒體帳戶'], ['社群', '社交平台'],
  ['群眾募資', '眾籌'], ['募資', '眾籌'], ['行銷', '營銷'], ['網紅', 'KOL'], ['短影音', '短片'], ['在地化', '本地化'], ['在地', '本地'],
  ['品質', '質素'], ['專案', '項目'], ['銷售通路', '銷售渠道'], ['通路', '銷售渠道'], ['保養品', '護膚品'], ['保養', '護膚'], ['行動電源', '充電寶'], ['貼文', '帖文'], ['代操', '代營運'],
  ['企劃', '策劃'], ['線上', '網上'], ['電子郵件', '電郵'], ['網路', '網絡'], ['數位', '數碼'], ['帳號', '帳戶'], ['隱私權政策', '私隱政策'], ['經銷商', '分銷商'], ['獨家經銷', '獨家分銷'], ['台灣', '香港'], ['行事曆', '日程'],
  ['什麼', '甚麼'], ['中國大陸', '中國內地'], ['3C 與', '電子產品與'], ['3C', '電子產品'], ['送出表單', '提交表單'], ['日本亞馬遜', '日本 Amazon'], ['單支', '單條'], ['7 支', '7 條'], ['保固', '保養'], ['募得', '籌得'], ['客服', '客戶服務'],
]
// {網紅}：香港でも検索される「網紅」を、あえて残したいところに書く。KOL と漢字の間には空白を入れる
const toHk = (s: string) =>
  HK_TERMS.reduce((t, [a, b]) => t.split(a).join(b), s.replace(/\{網紅\}/g, '\u0000'))
    .replace(/([\u4e00-\u9fff\u0000])KOL/g, '$1 KOL').replace(/KOL([\u4e00-\u9fff\u0000])/g, 'KOL $1').replace(/\u0000/g, '網紅')
function deep<T>(v: T): T {
  if (typeof v === 'string') return (v.startsWith('/') || v.startsWith('http') || v.startsWith('#') ? v : toHk(v)) as T
  if (Array.isArray(v)) return v.map(deep) as T
  if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, k === 'id' || k === 'slug' ? x : deep(x)])) as T
  return v
}

export type QA = { q: string; a: string }
export type ZhMeta = { title: string; description: string }
export type ZhTopic = ZhMeta & {
  page: ZhPage
  crumb: string
  h1: string
  answer: string
  blocks: ({ h2: string; intro?: string } & ({ list: string[] } | { steps: { title: string; body: string }[] } | { table: { head: string[]; rows: string[][] } }))[]
  proof: { value: string; text: string; slug: string }[]
  faq: QA[]
  related: { label: string; href: string }[]
}

function build(l: ZhLocale) {
  const tw = l === 'tw'
  const home = zhBase(l)
  const p = (x: ZhPage) => zhPath(l, x)
  const caseHref = (slug: string) => `${p('cases')}#${slug}`

  const faq: QA[] = [
    tw
      ? { q: '台灣品牌想進軍日本市場，第一步該做什麼？', a: '先確認日本有沒有需求、主打什麼訊息、在哪個通路賣，再決定預算。Faise Japan 會先研究日本的競品與消費者，提出品牌定位、銷售通路與上市計畫，再由東京團隊執行網紅行銷、廣告與電商優化。' }
      : { q: '香港品牌想拓展日本市場，第一步應該做甚麼？', a: '先確認日本有沒有需求、主打甚麼訊息、在哪個渠道銷售，再決定預算。Faise Japan 會先研究日本的競爭對手與消費者，提出品牌定位、銷售渠道與推出計劃，再由東京團隊執行 KOL 營銷、廣告與電商優化。' },
    { q: 'Faise Japan 是經銷商嗎？會買斷庫存嗎？', a: '不是。Faise Japan 是日本市場的行銷執行夥伴，不買斷也不持有庫存，也不做獨家經銷。產品、庫存與定價都由您掌握。' },
    { q: '沒有日本公司或日本分公司，也可以合作嗎？', a: '可以。我們直接與您的團隊合作。進口與銷售方式依產品與通路而定；我們可以配合您現有的合作夥伴，或介紹日本的進口、認證與物流專業公司。' },
    { q: '可以用中文溝通嗎？', a: '諮詢表單可以用中文填寫。我們的回覆、會議與報告以英文進行；日本市場的內容則由團隊以日文製作。' },
    { q: '還沒有在日本銷售，也可以諮詢嗎？', a: '可以。日本有沒有需求、該說什麼、該在哪裡賣，都是開賣前就要回答的問題。您可以從「3 個月日本成長方案」開始，也可以先做單一專案。' },
    { q: '日本網紅行銷和一般網紅行銷有什麼不同？', a: '日本自 2023 年 10 月起依《景品表示法》規範隱性行銷，付費或提供產品的合作內容必須清楚標示為廣告。化妝品與保養品的宣稱還要留意《藥機法》。我們以日文向網紅說明需求，並檢查貼文的正確性與廣告標示。' },
    { q: '費用如何計算？', a: '費用依目標、日本市場的準備狀況與工作範圍而定。我們會先以書面提案確認範圍與費用，您同意後才開始。廣告費、網紅費用與其他外部成本另行報價。' },
    { q: '可以只委託 Makuake 群眾募資嗎？', a: '可以，以單次專案進行。我們會先看產品是否適合 Makuake 的使用者與合適的上線時機，再以書面確定工作範圍。' },
    { q: '多久可以開始第一波行銷活動？', a: '我們會在前 30 天內規劃第一批測試。實際時間取決於帳號權限、樣品、審核，以及需要確認的產品宣稱。' },
    { q: '如何衡量成效？', a: '第一個月就與您一起設定 KPI，例如營收、CPA（單次獲客成本）、轉換率與 ROAS。觀看次數與粉絲數也會回報，但只作為輔助指標。' },
    { q: '可以和我們現有的日本經銷商合作嗎？', a: '可以。經銷商繼續負責銷售與物流，我們負責行銷。開始前會先確認由誰審核哪些內容，讓訊息與價格保持一致。' },
  ]

  const cases = [
    { slug: 'skincare-launch', name: 'Cyspera（瑞士保養品牌）', headline: '在日本 6 個月內售出超過 10,000 件', value: '10,000+', label: '6 個月內售出件數', body: '我們主導瑞士保養品牌 Cyspera 在日本的上市，從品牌定位、日文商品頁到廣告與網紅，由同一個團隊執行。出貨由 Cyspera 負責。', did: ['在地化與品牌定位', '建置並營運日文網路商店', '自製廣告素材與投放', '日本網紅選角與內容管理'] },
    { slug: 'translation-earbuds', name: 'AI 翻譯耳機（中國大陸品牌）', headline: 'Makuake 募資達標 108 倍', value: '3,240 萬日圓', label: '630 位支持者，約 21 萬美元', body: '同時經營三個管道：Makuake 預購、日文 Instagram 帳號與在地化網路商店。', did: ['Makuake 預購專案全程執行', '日文 Instagram 營運：400 多則貼文、5,100 多位粉絲', '日文網路商店在地化'] },
    { slug: 'power-station', name: '戶外行動電源（中國大陸品牌）', headline: '以網紅影片作為廣告，CPA 降低 28%', value: '−28%', label: '與品牌原有廣告相比的 CPA', body: '先讓日本網紅在露營、防災等日常情境中使用產品，再把表現最好的影片投放為廣告。', did: ['合作超過 100 位日本網紅', '總觀看次數超過 5,000 萬，單支 Reel 達 3,810 萬次', '社群廣告投放與優化'] },
    { slug: 'k-beauty-viral-reels', name: '韓國美妝品牌', headline: '從零知名度到 Qoo10 日本總榜第 3 名', value: '1 億+', label: '7 支 Instagram Reels 總觀看次數', body: '品牌在日本原本沒有知名度。我們任命一位網紅擔任品牌大使，並把後續的社群內容一起規劃。', did: ['品牌大使選角', '7 支 Reels 的系列企劃', '單支影片最高 2,280 萬次觀看'] },
    { slug: 'seoul-clinic-japanese-patients', name: 'Rappoel Clinic（首爾）', headline: '日本患者從 5–6 位增加到 21 位', value: '約 4 倍', label: '日本患者人數', body: '結合日文 Instagram 營運與每月的日本網紅到訪，為首爾的美容診所帶來日本患者。', did: ['日文 Instagram 營運，粉絲約 2 萬人', '每月 5–7 位日本網紅到訪'] },
    { slug: 'gaming-power-bank', name: '遊戲機造型行動電源', headline: 'Makuake 達標率 3,319%', value: '332 萬日圓', label: '361 位支持者預購，約 2.1 萬美元', body: '內建 100 款復古遊戲的行動電源。我們協助規劃產品在 Makuake 上的呈現與銷售方式，並未參與產品企劃。', did: ['Makuake 銷售呈現的規劃'] },
    { slug: 'luxora', name: 'Luxora（日本美妝電商）', headline: '一年內月營收從 300 萬成長到 3,000 萬日圓', value: '10 倍', label: '月營收成長（12 個月）', body: '重新設計購買流程與品牌訊息，並結合 Meta 廣告、網紅、LINE 與電子郵件，讓顧客持續回購。', did: ['Shopify 商店與購買流程', 'Meta 廣告投放', '轉換率從 0.65% 提升到 3.03%', 'LINE 與電子郵件分眾行銷'] },
  ].map((c) => ({ ...c, href: caseHref(c.slug), en: casePath(c.slug) }))

  const services = [
    { id: 'strategy', title: '日本市場調查與進入策略', body: '市場與競品研究、通路選擇，以及日本上市計畫。', href: p('entry') },
    { id: 'brand', title: '品牌行銷', body: '用定位與訊息，給日本消費者一個選擇您的理由。', href: p('entry') },
    { id: 'localization', title: '日文在地化', body: '為日本消費者重新撰寫的官網、商品頁與到達頁。', href: `${p('entry')}#localization` },
    { id: 'creators', title: '日本網紅行銷', body: '網紅選角、產品體驗、品牌大使、專案管理與內容授權。', href: p('influencer'), result: { text: '總觀看 5,000 萬次以上', href: caseHref('power-station') } },
    { id: 'social', title: '日本社群行銷', body: '日文帳號的內容企劃、製作、發布與成效報告。', href: p('influencer'), result: { text: '日本患者約 4 倍', href: caseHref('seoul-clinic-japanese-patients') } },
    { id: 'creative', title: '創意與廣告製作', body: '從日本市場出發的概念、短影音、UGC、攝影與廣告素材。', href: p('influencer'), result: { text: '7 支 Reels 破 1 億次觀看', href: caseHref('k-beauty-viral-reels') } },
    { id: 'paid-media', title: '日本數位廣告投放', body: 'Meta、Google 與 TikTok 廣告，以 CPA 與 ROAS 持續測試優化。', href: p('entry'), result: { text: 'CPA 降低 28%', href: caseHref('power-station') } },
    { id: 'ecommerce', title: '日本電商與轉換率優化', body: '優化自有商店、日本亞馬遜與樂天市場，把流量變成訂單。', href: `${p('entry')}#channels`, result: { text: '月營收 10 倍', href: caseHref('luxora') } },
    { id: 'launch', title: 'Makuake 群眾募資', body: 'Makuake 專案、日文新聞稿，以及募資結束後的行銷。', href: p('makuake'), result: { text: '募得 3,240 萬日圓', href: caseHref('translation-earbuds') } },
    { id: 'white-label', title: '代理商白牌合作', body: '以貴公司的名義，為您的客戶執行日本市場的行銷。', href: AGENCY_PATH },
  ] as { id: string; title: string; body: string; href: string; result?: { text: string; href: string } }[]

  const homeMeta: ZhMeta = tw
    ? { title: '台灣品牌進軍日本市場｜東京行銷公司 Faise Japan', description: '東京行銷公司 Faise Japan 協助台灣品牌進軍日本市場：市場調查、日文在地化、日本網紅行銷、Makuake 群眾募資、廣告投放與電商優化。不買斷庫存，產品與定價由您掌握。' }
    : { title: '香港品牌拓展日本市場｜東京市場推廣公司 Faise Japan', description: '東京市場推廣公司 Faise Japan 協助香港品牌拓展日本市場：市場調查、日文本地化、日本 KOL 營銷、Makuake 眾籌、廣告投放與電商優化。不買斷庫存，產品與定價由您掌握。' }

  const topics: ZhTopic[] = [
    {
      page: 'entry', crumb: tw ? '進軍日本市場' : '拓展日本市場',
      title: tw ? '台灣品牌如何進軍日本市場？策略、通路與流程｜Faise Japan' : '香港品牌如何拓展日本市場？策略、渠道與流程｜Faise Japan',
      description: tw ? '台灣品牌進軍日本市場的完整流程：市場調查、品牌定位、銷售通路比較、日文在地化與行銷執行。由東京行銷公司 Faise Japan 說明做法與分工。' : '香港品牌拓展日本市場的完整流程：市場調查、品牌定位、銷售渠道比較、日文本地化與營銷執行。由東京市場推廣公司 Faise Japan 說明做法與分工。',
      h1: tw ? '台灣品牌|如何進軍日本市場' : '香港品牌|如何拓展日本市場',
      answer: tw
        ? '進軍日本市場，建議依序完成五件事：確認需求、決定定位、選擇銷售通路、完成日文在地化，再以網紅與廣告測試市場。Faise Japan 是位於東京的行銷公司，從策略到執行都由同一個團隊負責；產品、庫存與定價由您掌握。'
        : '拓展日本市場，建議依次完成五件事：確認需求、決定定位、選擇銷售渠道、完成日文本地化，再以 KOL 與廣告測試市場。Faise Japan 是位於東京的市場推廣公司，由策略到執行都由同一個團隊負責；產品、庫存與定價由您掌握。',
      blocks: [
        { h2: '進入日本市場的 5 個步驟', steps: [
          { title: '市場與競品調查', body: '了解日本同類產品的價格帶、評價與消費者購買前在意的事。' },
          { title: '品牌定位', body: tw ? '決定在日本先說哪一個賣點。「來自台灣」可以是故事，但不能是唯一的理由。' : '決定在日本先說哪一個賣點。「來自香港」可以是故事，但不能是唯一的理由。' },
          { title: '選擇銷售通路', body: '依產品、價格與目標，從自有商店、日本亞馬遜、樂天市場、Qoo10 或 Makuake 中選擇起點。' },
          { title: '日文在地化', body: '重新撰寫商品頁、廣告與客服用語，而不是逐字翻譯。' },
          { title: '測試、優化、放大', body: '以網紅內容與小規模廣告測試，再把預算放在有效的做法上。' },
        ] },
        { h2: '日本主要銷售通路比較', intro: '沒有一個通路適合所有品牌。以下是選擇起點時的參考。', table: { head: ['通路', '適合的情況', '需要準備'], rows: [
          ['自有商店（Shopify 等）', '想累積顧客資料、經營品牌與回購', '日文網站、付款與物流、持續導流'],
          ['日本亞馬遜', '消費者已會搜尋的品類，想先接觸大量購物者', '日文商品頁、評價、站內廣告'],
          ['樂天市場', '適合經營活動與回購的品牌', '店鋪營運、促銷企劃'],
          ['Qoo10', '美妝與價格敏感的年輕客群', '檔期促銷、網紅內容'],
          ['Makuake', '有新意的產品，想在正式上市前測試需求', '日文專案頁、影片、交期規劃'],
        ] } },
        { h2: '行銷夥伴、|經銷商、|自行營運|有什麼不同', table: { head: ['', '行銷夥伴（Faise Japan）', '經銷商', '自行營運'], rows: [
          ['庫存', '由品牌持有', '多由經銷商進貨', '由品牌持有'],
          ['定價與品牌', '由品牌決定', '常受經銷條件影響', '由品牌決定'],
          ['日本行銷執行', '東京團隊執行', '依合約而定', '需自行組建團隊'],
          ['適合', '想保有主導權，又需要在地執行力', '想快速進入既有實體通路', '已有懂日本市場的人員'],
        ] } },
        { h2: '日文在地化|為什麼不能|只靠翻譯', list: [
          '漢字看起來相同，意思或語感卻可能不同，直接沿用中文標語容易顯得不自然。',
          '日本消費者購買前會仔細比較成分、尺寸、保固與使用方法，商品頁需要更完整的說明。',
          '化妝品與保養品的宣稱須留意《藥機法》，誇大不實的標示受《景品表示法》規範。需要正式審查時，我們會與專業人士合作確認。',
        ] },
        { h2: '分工：|我們做什麼，|您掌握什麼', table: { head: ['Faise Japan 負責', '由您掌握'], rows: [
          ['日本市場策略與在地化', '產品開發與庫存'],
          ['網紅、廣告與社群執行', '定價與品牌所有權'],
          ['電商頁面與轉換率優化', '銷售通路的所有權'],
          ['英文成效報告', '出貨與客服'],
        ] } },
      ],
      proof: [{ value: '10,000+', text: '瑞士保養品牌 Cyspera 在日本 6 個月內的銷售件數', slug: 'skincare-launch' }, { value: '10 倍', text: '日本美妝電商 Luxora 12 個月的月營收成長', slug: 'luxora' }],
      faq: [faq[2], faq[4], faq[1], faq[6]],
      related: [{ label: '日本網紅行銷', href: p('influencer') }, { label: 'Makuake 群眾募資', href: p('makuake') }, { label: '成功案例', href: p('cases') }],
    },
    {
      page: 'influencer', crumb: tw ? '日本網紅行銷' : '日本 KOL 營銷',
      title: tw ? '日本網紅行銷公司｜5,000+ 日本網紅・KOL 合作｜Faise Japan' : '日本 KOL 營銷公司｜與 5,000+ 日本 KOL、{網紅}合作｜Faise Japan',
      description: tw ? '想找日本網紅合作？東京行銷公司 Faise Japan 擁有 5,000 位以上日本網紅網絡、合計粉絲超過 9,000 萬，協助台灣品牌選角、日文溝通、內容檢查與廣告投放。' : '想與日本 KOL、{網紅}合作？東京市場推廣公司 Faise Japan 擁有 5,000 位以上日本 KOL 網絡、合計粉絲超過 9,000 萬，協助香港品牌選角、日文溝通、內容檢查與廣告投放。',
      h1: tw ? '日本網紅行銷：|與日本消費者|信任的 KOL 合作' : '日本 KOL 營銷：|與日本消費者|信任的{網紅}合作',
      answer: 'Faise Japan 是位於東京的日本網紅行銷公司，與超過 5,000 位日本網紅合作，涵蓋 Instagram、TikTok、YouTube 與 X，合計粉絲超過 9,000 萬。我們以日文選角與溝通、檢查每一則貼文，並以英文回報成效。',
      blocks: [
        { h2: '合作流程', steps: [
          { title: '選角', body: '看受眾是否相符、收藏與留言，而不只看粉絲數。' },
          { title: '日文說明', body: '告訴網紅日本消費者需要聽到什麼，再讓他們用自己的語氣表達。' },
          { title: '內容檢查', body: '確認內容正確、產品宣稱合宜，並依日本的隱性行銷規範標示廣告。' },
          { title: '再利用為廣告', body: '取得授權後，把表現最好的內容用於廣告與商品頁。' },
          { title: '成效報告', body: '回報觸及、收藏、點擊與銷售，讓您知道哪些網紅真的帶來訂單。' },
        ] },
        { h2: '可以合作的形式', list: ['產品體驗與開箱評論', '付費貼文與短影音', '新品上市時多位網紅同步曝光', '長期品牌大使', '將網紅內容投放為廣告'] },
        { h2: '合作前要注意的日本規範', list: [
          '隱性行銷規範：自 2023 年 10 月起，付費或提供產品的合作必須讓消費者看得出是廣告。',
          '《藥機法》：化妝品與保養品不能使用超出許可範圍的功效宣稱。',
          '內容授權：要把網紅影片用於廣告，必須事先約定使用範圍與期間。',
        ] },
        { h2: '涵蓋的領域', intro: '美妝、3C、旅遊、時尚、料理、餐飲、生活風格、育兒、運動等。', list: ['美妝與保養品', '3C 與家電', '生活用品與時尚', '餐飲與旅遊'] },
      ],
      proof: [{ value: '1 億+', text: '韓國美妝品牌 7 支 Reels 的總觀看次數，Qoo10 日本總榜第 3 名', slug: 'k-beauty-viral-reels' }, { value: '−28%', text: '以網紅影片投放廣告後的 CPA 變化', slug: 'power-station' }],
      faq: [
        faq[5],
        { q: '與日本網紅合作的費用包含在內嗎？', a: '網紅費用、產品樣品與運費另行報價，讓您清楚知道哪些費用付給我們、哪些用於市場。可以納入 3 個月方案，也可以做單次專案。' },
        { q: '需要自己和日本網紅溝通嗎？', a: '不需要。選角、日文說明、行程與內容確認都由東京團隊處理。' },
        faq[9],
      ],
      related: [{ label: tw ? '進軍日本市場的流程' : '拓展日本市場的流程', href: p('entry') }, { label: 'Makuake 群眾募資', href: p('makuake') }, { label: '成功案例', href: p('cases') }],
    },
    {
      page: 'makuake', crumb: 'Makuake',
      title: tw ? 'Makuake 日本群眾募資代操｜台灣品牌上架與行銷｜Faise Japan' : 'Makuake 日本眾籌代營運｜香港品牌上架與推廣｜Faise Japan',
      description: tw ? '台灣品牌想在 Makuake 募資？Faise Japan 從產品評估、日文專案頁、網紅與廣告到募資後的銷售一次規劃。曾協助專案募得 3,240 萬日圓、達標 108 倍。' : '香港品牌想在 Makuake 眾籌？Faise Japan 從產品評估、日文項目頁、KOL 與廣告到眾籌後的銷售一次規劃。曾協助項目籌得 3,240 萬日圓、達標 108 倍。',
      h1: tw ? '用 Makuake 群眾募資，|測試日本市場' : '用 Makuake 眾籌，|測試日本市場',
      answer: 'Makuake 是日本具代表性的新產品預購與群眾募資平台，適合在正式上市前確認日本的需求。Faise Japan 負責專案頁的日文企劃、行銷與上線後的溝通，並把募資的成果延續到網路商店、社群與廣告。',
      blocks: [
        { h2: '適合 Makuake 的產品', list: ['有新功能或新用法的 3C、家電與生活用品', '一句話就能說明不同之處的產品', '尚未在日本普遍販售的產品', '可以確實規劃生產與交期的品牌'] },
        { h2: '專案流程', steps: [
          { title: '產品評估', body: '確認產品是否適合 Makuake 的使用者，以及合適的上線時機。' },
          { title: '訊息與日文專案頁', body: '決定主打的賣點，製作日文頁面、圖片與影片。' },
          { title: '上線前預熱', body: '以網紅、社群與新聞稿累積期待。' },
          { title: '募資期間', body: '投放廣告、更新進度，並與支持者溝通。' },
          { title: '募資之後', body: '把評價與內容接到自有商店、日本亞馬遜或樂天市場。' },
        ] },
        { h2: '開始前請先確認', list: ['審查條件、手續費與可申請的對象以 Makuake 官方最新說明為準。', '電器、無線產品等可能需要日本的安全認證（例如 PSE、技適），認證由專業公司處理，我們可以介紹。', '募資金額不等於利潤，請先計算製造、運費、稅金與廣告費。'] },
      ],
      proof: [{ value: '108 倍', text: 'AI 翻譯耳機的募資達標倍數，共募得 3,240 萬日圓', slug: 'translation-earbuds' }, { value: '3,319%', text: '遊戲機造型行動電源的達標率，361 位支持者', slug: 'gaming-power-bank' }],
      faq: [
        faq[7],
        { q: '募資一定會達標嗎？', a: '無法保證。結果取決於產品、價格、時機與預算。我們會在開始前先評估是否適合，若其他通路更合適，也會直接說明。' },
        { q: '募資結束後怎麼辦？', a: '同一個團隊可以接續經營您的日文網路商店、社群與廣告，讓募資的關注變成持續的銷售。' },
        faq[2],
      ],
      related: [{ label: tw ? '進軍日本市場的流程' : '拓展日本市場的流程', href: p('entry') }, { label: '日本網紅行銷', href: p('influencer') }, { label: '成功案例', href: p('cases') }],
    },
  ]

  const t = {
    base: home,
    homeMeta,
    header: { home, contact: '立即諮詢', skip: '跳至主要內容', open: '開啟選單', close: '關閉選單', nav: [
      { label: '案例', href: p('cases') }, { label: '服務', href: `${home}#services` }, { label: tw ? '進軍日本' : '拓展日本', href: p('entry') }, { label: tw ? '日本網紅' : '日本 KOL', href: p('influencer') }, { label: 'Makuake', href: p('makuake') },
    ] },
    hero: { h1: tw ? ['台灣品牌', '進軍日本', '市場。'] : ['香港品牌', '拓展日本', '市場。'], lead: '您在東京的行銷團隊', sub: '從市場調查、日文在地化，到網紅、廣告與電商成長。', alt: '東京澀谷的黑白街景，只有紅色圓形與招牌保留顏色', contact: '立即諮詢' },
    clients: { h2: '合作品牌', sub: '支援超過 40 個品牌' },
    partner: {
      eyebrow: '您在日本的在地行銷團隊', h2: ['走進日本，', '從理解開始。'],
      body: tw ? 'Faise Japan 是位於東京的行銷公司，協助台灣等海外消費品牌進入日本市場並持續成長。我們負責在日本執行行銷；產品、庫存與定價由您掌握。' : 'Faise Japan 是位於東京的市場推廣公司，協助香港等海外消費品牌進入日本市場並持續成長。我們負責在日本執行營銷；產品、庫存與定價由您掌握。',
      audience: '無論是第一次進入日本，或已經在日本銷售但成長停滯，我們都能從現況開始。',
      explore: '查看案例',
    },
    work: { h2: '成功案例', all: '查看所有案例', view: '查看案例', note: '以上為海外與日本品牌在日本市場的實績。美元金額以 1 美元約 154 日圓換算，為概略數字。', rail: ['上一個', '下一個', '／'] as [string, string, string] },
    local: tw
      ? { h2: '台灣品牌在日本|常遇到的 3 個難題', items: [
          { title: '上架了，卻陷入價格戰', body: '只放在大型平台，容易被拿來比價。我們先建立選擇您的理由，再決定通路與促銷。' },
          { title: '「台灣製造」不足以讓人購買', body: '產地能引起興趣，但日本消費者還想知道成分、用法與評價。我們把優勢改寫成日本人看得懂的內容。' },
          { title: '日文正確，卻不像日本品牌', body: '逐字翻譯的頁面容易讓人不安。我們從企劃階段就以日文撰寫，而不是最後才翻譯。' },
        ] }
      : { h2: '香港品牌在日本|常遇到的 3 個難題', items: [
          { title: '在香港有知名度，在日本要從零開始', body: '香港的口碑與媒體報道，日本消費者大多未見過。我們以日本 KOL 與日文內容，重新建立信任。' },
          { title: '中英文素材直接用，效果不理想', body: '日本消費者習慣的資訊量與語氣都不同。我們由策劃階段就以日文撰寫，而不是最後才翻譯。' },
          { title: '總部在香港，日本沒有人執行', body: '拍攝、KOL 溝通與廣告優化都需要本地人手。東京團隊會成為您在日本的執行團隊。' },
        ] },
    services: { h2: '服務內容', lead: '10 項核心服務，由東京的同一個團隊執行。', all: '所有服務（英文）', allHref: SERVICES_PATH, items: services },
    network: { h2: '為日本消費者|創作，|不只是翻譯', body: '短影音、UGC、成效型廣告與產品視覺，都依日本人的購物習慣與社群趨勢規劃。', note: '以上為合作網絡中 12 位網紅的粉絲數，圖片為示意。', aria: '合作網絡中的網紅', followers: '粉絲', play: ['播放', '暫停', '流動圖片'] as [string, string, string], proofs: [{ value: '1 億+', label: '7 支 Instagram Reels 的觀看次數', href: caseHref('k-beauty-viral-reels') }, { value: '−28%', label: '以網紅影片投放廣告的 CPA', href: caseHref('power-station') }], fields: { Food: '美食', Beauty: '美妝', Fashion: '時尚', Lifestyle: '生活風格', Gadget: '3C', AI: 'AI' } as Record<string, string> },
    creators: { h2: '與日本消費者|信任的網紅合作', body: '我們依品牌與受眾挑選網紅，以日文溝通內容，並全程管理專案。表現最好的內容，取得授權後可再投放為廣告。', more: '了解日本網紅行銷', stats: [{ value: '5,000+', label: '合作網絡中的日本網紅' }, { value: '9,000 萬+', label: '合計粉絲數' }] },
    who: { h2: '適合的品牌', lead: tw ? '正在評估或已經進入日本市場的台灣消費品牌，以及需要日本執行夥伴的代理商。' : '正在評估或已經進入日本市場的香港消費品牌，以及需要日本執行夥伴的代理商。', items: [
      { id: 'kbeauty', title: '美妝與保養品', body: '需要兼顧《藥機法》、網紅口碑與電商銷售的品牌', href: p('influencer') },
      { id: 'gadgets', title: '3C、家電與新創硬體', body: '想先以 Makuake 測試日本需求的品牌', href: p('makuake') },
      { id: 'd2c', title: '生活用品與 D2C 品牌', body: '想在日本經營自有商店與回購的品牌', href: p('entry') },
    ], h3: '全方位的日本行銷夥伴。', not: [
      { title: '不是經銷商', body: '我們不買斷、不持有庫存。產品、庫存與定價都由您掌握。' },
      { title: '不只做網紅', body: '網紅只是其中一環。從策略、在地化到廣告與電商，都由同一個團隊執行。' },
    ] },
    ways: { h2: '合作方式', plans: [
      { id: 'growth-plan', name: '3 個月日本成長方案', badge: '推薦', body: '依品牌在日本的階段，規劃 90 天的行銷。先找出優先順序，在日本執行，再依實際成果優化。', includes: [{ label: '第 1 個月', title: '策略與準備', body: '市場調查、競品分析、現況評估與行銷計畫。' }, { label: '第 2 個月', title: '執行', body: '從網紅、創意、廣告、公關與電商中，執行最合適的做法。' }, { label: '第 3 個月', title: '優化與成長', body: '分析成效、改善轉換，並放大有效的做法。' }] },
      { id: 'projects', name: '單次專案', badge: '', body: '只需要其中一項服務也可以，依專案確定範圍並報價。', includes: [{ label: '', title: '例如', body: '市場調查、網紅合作、日文商品頁、廣告投放、Makuake 專案、日文新聞稿。' }] },
    ], note: '範圍與費用會先以書面提案確認，您同意後才開始。如需進口、認證或物流協助，我們可以介紹日本的專業夥伴。' },
    founder: { label: '創辦人的話', h2: '連結全球品牌|與日本市場', body: ['日本對海外品牌充滿機會，但成功不只是把全球行銷策略翻譯成日文。', '我們創立 Faise，是為了結合對日本消費者的理解與實際的行銷執行，協助海外品牌與日本消費者建立連結，並在日本成長。', '我們把策略、創意與成效結合在一起，專注於可衡量的商業成果。'], name: 'Haruto Fukunaga（福永遥斗）', title: 'Faise Inc.（株式会社Faise）創辦人暨 CEO', background: ['曾任職於 Sony', '曾任職於 Katana（刀）', '旅居美國 7 年', '日英雙語'], profile: '創辦人介紹（英文）', profileHref: `${LP_PATH}/founder` },
    faq: { h2: '常見問題', items: faq },
    final: { h2: tw ? '聊聊您的品牌|在日本的可能性' : '談談您的品牌|在日本的可能性', body: '請告訴我們您的產品與目標。東京團隊會以電子郵件回覆建議的下一步。', listTitle: '我們可以協助', list: ['品牌在日本市場的可能性', '相關競品與市場定位', '建議的行銷管道', '進入市場或成長的下一步'], talk: '由 Haruto 以英文與您洽談' },
    form: { h3: '介紹您的品牌', steps: [{ title: '送出表單', body: '可以用中文填寫。' }, { title: '2 個工作天內回覆', body: '以英文電子郵件回覆。' }, { title: '線上會議', body: '若我們能協助，會安排會議討論目標。' }], note: '只需填寫姓名與公司電子郵件。其他欄位尚未決定的話，可以留白。', planAsk: '諮詢項目：', remove: '移除' },
    footer: { tagline: tw ? '協助海外品牌在日本成長的東京行銷公司' : '協助海外品牌在日本成長的東京市場推廣公司', pages: '頁面', contact: '聯絡我們', company: 'Faise Japan 是 Faise Inc.（株式会社Faise）的品牌。地址：東京都品川區大井 4-18-25，郵遞區號 140-0014', privacy: '隱私權政策（英文）', en: '英文網站' },
    casesPage: { title: tw ? '日本市場行銷案例：美妝、3C、Makuake 與電商｜Faise Japan' : '日本市場推廣案例：美妝、電子產品、Makuake 與電商｜Faise Japan', description: tw ? '海外品牌在日本市場的 7 個行銷案例：6 個月售出 10,000 件、Makuake 募資達標 108 倍、CPA 降低 28%、7 支 Reels 破 1 億次觀看。東京行銷公司 Faise Japan。' : '海外品牌在日本市場的 7 個推廣案例：6 個月售出 10,000 件、Makuake 眾籌達標 108 倍、CPA 降低 28%、7 條 Reels 突破 1 億次觀看。東京市場推廣公司 Faise Japan。', h1: '海外品牌|在日本市場的|行銷案例', lead: '以下是 Faise Japan 在日本市場執行的 7 個案例，涵蓋瑞士、韓國、中國大陸與日本的品牌。部分客戶依保密約定不公開名稱。', did: '執行內容', en: '查看完整案例（英文）', note: '部分銷售同時計入多個案例，數字不應相加。美元金額以 1 美元約 154 日圓換算，為概略數字。翻譯耳機、戶外行動電源與韓國美妝品牌的客戶名稱保密，並使用示意圖。' },
    topicText: { proof: '相關成果', faq: '常見問題', related: '延伸閱讀', view: '查看案例', home: 'Faise Japan' },
    cases,
    topics,
  }
  return t
}

export type ZhContent = ReturnType<typeof build>
export const zhContent: Record<ZhLocale, ZhContent> = { tw: build('tw'), hk: deep(build('hk')) }

