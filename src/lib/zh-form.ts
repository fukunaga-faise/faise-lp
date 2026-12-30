import { contactForm, type FormText } from '@/components/tokyo/LeadForm'
import type { InquiryText } from '@/components/tokyo/Inquiry'
import type { ZhLocale } from './zh-paths'

// 中国語ページのご相談フォーム。項目・送信先・必須条件は英語と同じで、表示だけを変える（選択肢の値は英語のまま届く）
const LABELS: Record<string, { label: string; hint?: string; placeholder?: string; optionLabels?: string[] }> = {
  name: { label: '姓名' },
  email: { label: '公司電子郵件' },
  website: { label: '公司網站' },
  japan_status: { label: '目前在日本的狀況', optionLabels: ['尚未進入日本', '在 Amazon 或其他網路平台銷售', '與日本經銷商合作', '其他'] },
  japan_budget: { label: '預估行銷預算（美元）', hint: '單次專案或前 3 個月的總額，包含服務費、網紅與廣告費。大概的數字即可。', optionLabels: ['10,000 美元以下', '10,000–25,000 美元', '25,000–50,000 美元', '50,000 美元以上', '尚未決定'] },
  challenge: { label: '希望我們如何協助？', placeholder: '請簡單介紹您的品牌，以及想在日本做的事。' },
}
const HK: [string, string][] = [['電子郵件', '電郵'], ['網路', '網上'], ['經銷商', '分銷商'], ['行銷', '營銷'], ['專案', '項目'], ['網紅', ' KOL '], ['隱私權政策', '私隱政策'], ['送出', '提交']]

export function zhInquiry(l: ZhLocale, copy: Omit<InquiryText, 'def' | 'form'>): InquiryText {
  const s = (x: string) => (l === 'hk' ? HK.reduce((t, [a, b]) => t.split(a).join(b), x) : x)
  const form: FormText = {
    required: s('請填寫此欄位。'), choose: s('請選擇一項。'), emailEmpty: s('請輸入公司電子郵件。'), urlEmpty: s('請輸入網址。'),
    emailBad: s('電子郵件格式不正確。例如：name@brand.com'), urlBad: s('請輸入正確的網址。例如：brand.com'),
    optional: '（選填）', chooseOne: '請選擇', sending: s('送出中…'), hp: '請勿填寫此欄位', next: '後續流程', lang: `zh-${l}`,
    failed: s('訊息未能送出。請檢查欄位後再試一次，或寄信至 fukunaga@faise-inc.com。'),
    network: '無法連線到伺服器。請檢查網絡連線後再試一次，您填寫的內容仍然保留。'.replace('網絡', l === 'hk' ? '網絡' : '網路'),
    privacy: ['請參閱我們的', s('隱私權政策（英文）'), '。'],
  }
  const def = {
    ...contactForm,
    submit: s('送出訊息'),
    thanks: { title: '感謝您的聯絡。', body: s('我們已收到您的訊息，會在 2 個工作天內以英文電子郵件回覆。') },
    fields: contactForm.fields.map((f) => {
      const x = LABELS[f.name]
      return { ...f, ...x, label: s(x.label), ...(x.hint && { hint: s(x.hint) }), ...(x.optionLabels && { optionLabels: x.optionLabels.map(s) }) }
    }),
  }
  return { ...copy, def, form }
}
