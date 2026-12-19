// 予約カレンダー。URL は環境変数 NEXT_PUBLIC_BOOKING_URL だけで設定する（コードに仮の URL を書かない）。
// 未設定・不正な値のときは null になり、予約ボタンは問い合わせフォームへ進む。
function parse(raw: string | undefined) {
  if (!raw) return null
  try {
    const u = new URL(raw.trim())
    return u.protocol === 'https:' ? u.toString() : null
  } catch {
    return null
  }
}
export const BOOKING_URL = parse(process.env.NEXT_PUBLIC_BOOKING_URL)
// Calendly は予約完了を postMessage で通知するので、ページ内に埋め込んで完了を計測できる。ほかのサービスは別タブで開く
export const BOOKING_IS_CALENDLY = !!BOOKING_URL && /(^|\.)calendly\.com$/.test(new URL(BOOKING_URL).hostname)
