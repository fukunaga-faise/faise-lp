import type { ReactNode } from 'react'

// LAUNCH NINJA の英語ガイド用、コードで描く表紙。写真は使わず、タイトルは呼び出し側の見出し（h1 / h2）として載せる。
// variant はスラッグから決める装飾の違いだけで、記事にない文言は足さない。

const SEALS = [
  'right-[-6%] top-[-18%] h-[70%] w-[46%]',
  'left-[-10%] bottom-[-28%] h-[78%] w-[52%]',
  'right-[8%] top-[18%] h-[46%] w-[28%]',
  'left-[6%] top-[-8%] h-[54%] w-[34%]',
]

export function coverVariant(slug: string) {
  let n = 0
  for (let i = 0; i < slug.length; i++) n = (n + slug.charCodeAt(i) * (i + 1)) % 4
  return n
}

export default function TypographicCover({
  variant = 0,
  children,
  className = '',
}: {
  variant?: number
  children?: ReactNode
  className?: string
}) {
  const v = ((variant % 4) + 4) % 4
  return (
    <div className={`relative overflow-hidden bg-[#EEECE7] bg-seigaiha sm:aspect-[1200/630] ${className}`}>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <span className="absolute inset-y-0 left-0 w-2 bg-beni md:w-2.5" />
        <span className={`absolute rounded-full border-[10px] border-beni/15 ${SEALS[v]}`} />
        {v === 2 && <span className="absolute bottom-0 right-0 h-[38%] w-[42%] bg-beni/[0.07]" />}
        {v === 1 && <span className="absolute right-0 top-0 h-3 w-2/5 bg-beni" />}
        {v === 3 && <span className="absolute bottom-0 left-0 right-0 h-3 bg-beni" />}
        {v === 0 && <span className="absolute right-[7%] top-[12%] h-16 w-16 rounded-full border border-beni/40" />}
      </div>
      {/* 狭い画面では比率を固定せず、見出しが切れない高さにする */}
      <div className="relative flex h-auto min-h-[240px] flex-col justify-between gap-6 px-[8%] py-7 pl-[9%] sm:h-full sm:min-h-0 sm:gap-4 sm:py-[7%]">{children}</div>
    </div>
  )
}
