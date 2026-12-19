import type { ReactNode } from 'react'

// 英語ガイド用、文字だけの表紙。タイトルは呼び出し側の見出し（h1 / h2）として載せる。
// variant はスラッグから決める背景色の違いだけで、記事にない文言は足さない。
const TONES = ['bg-paper text-ink', 'bg-ink text-white', 'bg-paper text-ink', 'bg-accent text-white']

export function coverVariant(slug: string) {
  let n = 0
  for (let i = 0; i < slug.length; i++) n = (n + slug.charCodeAt(i) * (i + 1)) % 4
  return n
}

export default function TypographicCover({ variant = 0, children, className = '' }: { variant?: number; children?: ReactNode; className?: string }) {
  return (
    <div className={`relative overflow-hidden sm:aspect-[1200/630] ${TONES[((variant % 4) + 4) % 4]} ${className}`}>
      {/* 狭い画面では比率を固定せず、見出しが切れない高さにする */}
      <div className="relative flex min-h-[220px] flex-col justify-between gap-6 p-[7%] sm:h-full sm:min-h-0 sm:gap-4">{children}</div>
    </div>
  )
}
