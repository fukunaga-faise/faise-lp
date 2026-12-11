import type { ReactNode } from 'react'
import Link from 'next/link'

// 本文のインライン記法。[ラベル](url) はリンク、**テキスト** は太字。入れ子にはしない。
// どちらの記法も無い文字列は、そのままのテキストとして返す（既存記事の見た目は変わらない）。
export function renderInline(text: string, linkClassName: string, strongClassName: string): ReactNode[] {
  const re = /\*\*([^*]+)\*\*|\[([^\]]+)\]\(([^)]+)\)/g
  const out: ReactNode[] = []
  let last = 0
  let m: RegExpExecArray | null
  let k = 0
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index))
    if (m[1] !== undefined) {
      out.push(
        <strong key={k++} className={strongClassName}>
          {m[1]}
        </strong>,
      )
    } else {
      out.push(
        <Link key={k++} href={m[3]} className={linkClassName}>
          {m[2]}
        </Link>,
      )
    }
    last = m.index + m[0].length
  }
  if (last < text.length) out.push(text.slice(last))
  if (out.length === 0) out.push(text)
  return out
}
