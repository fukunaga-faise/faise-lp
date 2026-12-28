// GA4（RootShell が gtag を読み込む）。計測が無い・ブロックされているときは何もしない。
// フォームの成功表示を計測失敗で壊さない。

export type LeadParams = {
  form_name: string
  lead_source_page: string
  lead_category: string
  lead_language: string
}

export type CtaClickParams = {
  cta_id: string
  cta_text: string
  page_path: string
  placement: string
}

export type ContactClickParams = {
  link_url: string
  link_text: string
  page_path: string
}

const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'] as const
export type UtmKey = (typeof UTM_KEYS)[number]

export type VisitAttribution = {
  landing_page: string
  referrer: string
} & Record<UtmKey, string>

const ATTR_KEY = 'faise_visit_v1'

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
  }
}

function safeEvent(event: string, params: Record<string, string>) {
  try {
    if (typeof window === 'undefined' || typeof window.gtag !== 'function') return
    window.gtag('event', event, params)
  } catch {
    // 計測の失敗は画面の動作と無関係
  }
}

// React Strict Mode の二重実行や、同じ操作の連続クリックで同じイベントが重ならないようにする
const recentEvents = new Map<string, number>()
function recentlySent(key: string, windowMs: number) {
  const now = Date.now()
  const prev = recentEvents.get(key) ?? 0
  if (now - prev < windowMs) return true
  recentEvents.set(key, now)
  return false
}

function formNameOf(form_name: string) {
  return clip(form_name, 40)
}

function pagePath() {
  return typeof window === 'undefined' ? '' : window.location.pathname
}

function clip(v: string, max: number) {
  return v.replace(/\s+/g, ' ').trim().slice(0, max)
}

// 英語サイトの名前付きイベント（hero_book_call_click など）。個人情報は入れない（場所・ID・種類だけ）
// クリック（*_click）と完了（booking_completed・contact_form_submit・video_review_submit・agency_partner_inquiry）を分けて数える。
// 完了のイベントは、送信や予約が実際に成功したときだけ送る
export type LpEvent =
  | 'hero_book_call_click'
  | 'header_book_call_click'
  | 'founder_book_call_click'
  | 'final_book_call_click'
  | 'pricing_cta_click'
  | 'case_study_view'
  | 'case_study_cta_click'
  | 'video_review_request'
  | 'video_review_submit'
  | 'booking_started'
  | 'booking_completed'
  | 'contact_form_view'
  | 'contact_form_start'
  | 'contact_form_submit'
  | 'contact_form_error'
  | 'agency_partner_click'
  | 'agency_partner_inquiry'
  | 'showreel_play'
  | 'founder_video_play'
  | 'overview_pdf_submit'

export function trackLpEvent(event: LpEvent, params: Record<string, string> = {}) {
  const clean: Record<string, string> = { page_path: pagePath() }
  for (const [k, v] of Object.entries(params)) clean[k] = clip(String(v), 100)
  safeEvent(event, clean)
}

export function trackGenerateLead(params: LeadParams) {
  const form_name = formNameOf(params.form_name)
  if (!form_name) return
  const page = clip(params.lead_source_page || pagePath(), 200)
  if (recentlySent(`generate_lead|${form_name}|${page}`, 1500)) return
  safeEvent('generate_lead', {
    form_name,
    lead_source_page: page,
    lead_category: clip(params.lead_category, 40),
    lead_language: clip(params.lead_language, 8),
  })
}

export function trackCtaClick(params: CtaClickParams) {
  safeEvent('cta_click', {
    cta_id: clip(params.cta_id, 80),
    cta_text: clip(params.cta_text, 120),
    page_path: clip(params.page_path || pagePath(), 200),
    placement: clip(params.placement, 40),
  })
}

export function trackFormOpen(form_name: string) {
  const name = formNameOf(form_name)
  if (!name) return
  const path = pagePath()
  if (recentlySent(`form_open|${name}|${path}`, 800)) return
  safeEvent('form_open', { form_name: name, page_path: path, event_source: 'site' })
}

export function trackFormStart(form_name: string) {
  const name = formNameOf(form_name)
  if (!name) return
  const path = pagePath()
  // 同じフォーム表示での二重送信を防ぐ。モーダルを閉じて開き直したあとは、呼び出し側が再度呼べるよう間隔を短くする
  if (recentlySent(`form_start|${name}|${path}`, 800)) return
  // event_source=site は、GA4 拡張計測の form_start（form_name が空になりやすい）と区別するための印
  safeEvent('form_start', { form_name: name, page_path: path, event_source: 'site' })
}

export function trackContactClick(params: ContactClickParams) {
  safeEvent('contact_click', {
    link_url: params.link_url.slice(0, 300),
    link_text: clip(params.link_text, 120),
    page_path: clip(params.page_path || pagePath(), 200),
  })
}

function emptyAttr(): VisitAttribution {
  return {
    landing_page: '',
    referrer: '',
    utm_source: '',
    utm_medium: '',
    utm_campaign: '',
    utm_content: '',
    utm_term: '',
  }
}

// そのタブの最初の表示だけを残す。あとからページを移動しても、着地と UTM は上書きしない。
export function captureVisitAttribution() {
  if (typeof window === 'undefined') return
  try {
    if (sessionStorage.getItem(ATTR_KEY)) return
    const q = new URLSearchParams(window.location.search)
    const attr = emptyAttr()
    attr.landing_page = `${window.location.pathname}${window.location.search}`.slice(0, 500)
    attr.referrer = (document.referrer || '').slice(0, 500)
    for (const k of UTM_KEYS) attr[k] = (q.get(k) || '').slice(0, 200)
    sessionStorage.setItem(ATTR_KEY, JSON.stringify(attr))
  } catch {
    // ストレージが使えない環境でもフォームは送れる
  }
}

export function readVisitAttribution(): VisitAttribution {
  const attr = emptyAttr()
  if (typeof window === 'undefined') return attr
  try {
    const raw = sessionStorage.getItem(ATTR_KEY)
    if (!raw) return attr
    const parsed = JSON.parse(raw) as Partial<VisitAttribution>
    if (typeof parsed.landing_page === 'string') attr.landing_page = parsed.landing_page.slice(0, 500)
    if (typeof parsed.referrer === 'string') attr.referrer = parsed.referrer.slice(0, 500)
    for (const k of UTM_KEYS) {
      const v = parsed[k]
      if (typeof v === 'string') attr[k] = v.slice(0, 200)
    }
    return attr
  } catch {
    return emptyAttr()
  }
}

// /api/contact に載せる、問い合わせ時点のページと最初の訪問の流入。
export function contactContext() {
  captureVisitAttribution()
  const attr = readVisitAttribution()
  const page = pagePath()
  return {
    page,
    referrer: attr.referrer || (typeof document !== 'undefined' ? document.referrer : ''),
    landing_page: attr.landing_page || page,
    utm_source: attr.utm_source,
    utm_medium: attr.utm_medium,
    utm_campaign: attr.utm_campaign,
    utm_content: attr.utm_content,
    utm_term: attr.utm_term,
  }
}
