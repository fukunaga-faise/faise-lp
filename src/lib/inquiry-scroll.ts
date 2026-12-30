// 英語サイトの #book は、スマホだと見出しの下にフォームがある。ハッシュ到達時にフォームまで送り、入力を始められる位置にする。
const BOOK_HASHES = new Set(['#book', '#scan', '#video-review'])

export function isBookHash(hash: string) {
  return BOOK_HASHES.has(hash)
}

export function scrollInquiryFormIntoView() {
  if (typeof window === 'undefined') return
  if (!isBookHash(window.location.hash)) return
  // PC は見出しの横にフォームがあるので、従来どおり #book の着地を使う
  if (window.matchMedia('(min-width: 1024px)').matches) return
  const title = document.getElementById('contact-form-title')
  if (!title) return
  title.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
