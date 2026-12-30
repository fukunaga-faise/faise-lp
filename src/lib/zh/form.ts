import type { FormDef, FormText } from '@/components/tokyo/LeadForm'
import type { ZhLocale } from '@/lib/zh-paths'
import { toHk } from './terms'

// 中国語ページのフォーム。項目・送信先・必須条件は英語と同じで、表示だけを変える（選択肢の値は英語のまま届く）
type L = { label: string; hint?: string; placeholder?: string; optionLabels?: string[] }
const FIELDS: Record<string, L> = {
  Name: { label: '姓名' },
  'Full name': { label: '姓名' },
  'Work email': { label: '公司電子郵件' },
  'Company website': { label: '公司網站' },
  'Agency website': { label: '代理商網站' },
  'Company or brand': { label: '公司或品牌名稱' },
  'Where are you in Japan today?': { label: '目前在日本的狀況', optionLabels: ['尚未進入日本', '在 Amazon 或其他網路商店銷售', '與日本經銷商合作', '其他'] },
  'Estimated marketing budget': { label: '預估行銷預算（美元）', hint: '單次專案或前 3 個月的總額，包含我們的服務費、網紅與廣告費。大概的數字即可。', optionLabels: ['10,000 美元以下', '10,000–25,000 美元', '25,000–50,000 美元', '50,000 美元以上', '尚未決定'] },
  'How can we help?': { label: '希望我們如何協助？', placeholder: '請簡單介紹您的品牌，以及想在日本做的事。' },
  'What do your clients need in Japan?': { label: '您的客戶在日本需要什麼？', hint: '大致的方向即可。提供客戶資料前，我們可以先簽署保密協議（NDA）。' },
}
const FORMS: Record<FormDef['id'], { submit: string; title: string; body: string; link?: string }> = {
  growth_call: { submit: '送出訊息', title: '感謝您的聯絡。', body: '我們已收到您的訊息，會在 2 個工作天內以英文電子郵件回覆。' },
  video_review: { submit: '送出訊息', title: '感謝您的聯絡。', body: '我們已收到您的訊息，會在 2 個工作天內以英文電子郵件回覆。' },
  article_scan: { submit: '送出訊息', title: '感謝您的聯絡。', body: '我們已收到您的訊息，會在 2 個工作天內以英文電子郵件回覆。' },
  agency_partner: { submit: '洽談客戶專案', title: '感謝您的聯絡。', body: 'Haruto 會在 2 個工作天內以英文電子郵件回覆。' },
  overview_pdf: { submit: '取得 PDF', title: '這是您的 PDF。', body: '我們也會把連結寄到您的電子郵件，方便與團隊分享。', link: '下載公司簡介（英文 PDF）' },
}
function each<T>(v: T, l: ZhLocale): T {
  if (l === 'tw') return v
  if (typeof v === 'string') return toHk(v) as T
  if (Array.isArray(v)) return v.map((x) => each(x, l)) as T
  return Object.fromEntries(Object.entries(v as object).map(([k, x]) => [k, each(x, l)])) as T
}

export const zhSteps = (l: ZhLocale) => each([{ title: '送出表單', body: '可以用中文填寫。' }, { title: '2 個工作天內回覆', body: '以英文電子郵件回覆。' }, { title: '線上會議', body: '若我們能協助，會安排英文會議討論目標。' }], l)

export const zhFormText = (l: ZhLocale): FormText =>
  ({ ...each({
    required: '請填寫此欄位。', choose: '請選擇一項。', emailEmpty: '請輸入公司電子郵件。', urlEmpty: '請輸入網址。',
    emailBad: '電子郵件格式不正確。例如：name@brand.com', urlBad: '請輸入正確的網址。例如：brand.com',
    optional: '（選填）', chooseOne: '請選擇', sending: '送出中…', hp: '請勿填寫此欄位', next: '後續流程',
    failed: '訊息未能送出。請檢查欄位後再試一次，或寄信至 fukunaga@faise-inc.com。',
    network: '無法連線到伺服器。請檢查網路連線後再試一次，您填寫的內容仍然保留。',
    privacy: ['請參閱我們的', '隱私權政策', '。'], pdfNote: '我們也會把連結寄到您的電子郵件。', replyNote: '我們會在 2 個工作天內以英文回覆。',
  }, l), lang: `zh-${l}` }) as FormText

export function zhDef(def: FormDef, l: ZhLocale): FormDef {
  const f = FORMS[def.id]
  const s = <T,>(v: T) => each(v, l)
  return {
    ...def,
    submit: s(f.submit),
    thanks: { title: s(f.title), body: s(f.body), ...(def.thanks.link && { link: { ...def.thanks.link, label: s(f.link ?? '') } }) },
    fields: def.fields.map((x) => (FIELDS[x.label] ? { ...x, ...s(FIELDS[x.label]) } : x)),
  }
}
