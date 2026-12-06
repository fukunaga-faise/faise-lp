// GA4（RootShell が gtag を読み込む）。計測が無い・ブロックされているときは何もしない。
// フォームの成功表示を計測失敗で壊さない。

export type LeadParams = {
  form_name: string
  lead_source_page: string
  lead_category: string
  lead_language: string
}

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
  }
}

export function trackGenerateLead(params: LeadParams) {
  try {
    if (typeof window.gtag !== 'function') return
    window.gtag('event', 'generate_lead', params)
  } catch {
    // 計測の失敗は送信成功と無関係
  }
}
