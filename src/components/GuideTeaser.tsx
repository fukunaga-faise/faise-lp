'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { useLanguage } from '@/lib/language'
import { MARKETING_GUIDE_BASE, marketingGuides } from '@/lib/marketing-guides'
import { Label, Reveal, container } from './ui'

// トップの「マーケティングガイド」（日本語サイトのみ）。依頼先選びの記事への入口。
// 記事は横1列に並べ、スマホはスワイプ、PCは矢印ボタンで送る（縦に長くしない）。
export default function GuideTeaser() {
  const { lang } = useLanguage()
  const listRef = useRef<HTMLUListElement>(null)
  const [edge, setEdge] = useState({ start: true, end: false })

  useEffect(() => {
    const el = listRef.current
    if (!el) return
    const update = () => setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 8 })
    update()
    el.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      el.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [lang])

  if (lang !== 'ja') return null

  const move = (dir: 1 | -1) => {
    const el = listRef.current
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.9, behavior: 'smooth' })
  }
  const btn =
    'flex h-11 w-11 items-center justify-center rounded-full border border-[#111] text-[#111] transition-colors hover:bg-[#111] hover:text-white disabled:pointer-events-none disabled:opacity-25'

  return (
    <section id="guide" className="border-t border-[#ecebe7] bg-[#fafaf8] py-14 md:py-24">
      <div className={container}>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Reveal className="max-w-2xl">
            <Label>Marketing Guide</Label>
            <h2 className="mt-6 text-[clamp(24px,2.6vw,36px)] font-medium leading-[1.55] tracking-[0.02em] text-[#111]">マーケティングを頼む前に。</h2>
            <p className="mt-4 text-[14.5px] md:text-[15px] leading-[2] tracking-[0.03em] text-[#555]">
              どこに依頼すればいいか、何を比べればいいか。依頼先選びで迷ったときの考え方をまとめました。
            </p>
          </Reveal>
          <Reveal delay={0.08} className="flex items-center gap-6">
            <div className="hidden items-center gap-2 md:flex">
              <button type="button" aria-label="前の記事" className={btn} disabled={edge.start} onClick={() => move(-1)}>
                <span aria-hidden="true">←</span>
              </button>
              <button type="button" aria-label="次の記事" className={btn} disabled={edge.end} onClick={() => move(1)}>
                <span aria-hidden="true">→</span>
              </button>
            </div>
            <Link href={MARKETING_GUIDE_BASE} className="group inline-flex shrink-0 items-center gap-3 whitespace-nowrap border-b border-[#111] pb-1.5 text-[14px] font-medium tracking-[0.06em] text-[#111] transition-colors hover:border-brand hover:text-brand">
              記事一覧へ
              <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </Link>
          </Reveal>
        </div>

        <ul
          ref={listRef}
          className="-mx-6 mt-10 flex snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto px-6 pb-2 [scrollbar-width:none] md:mx-0 md:gap-6 md:scroll-px-0 md:px-0 [&::-webkit-scrollbar]:hidden"
        >
          {marketingGuides.map((g, i) => (
            <li key={g.slug} className="w-[82%] shrink-0 snap-start sm:w-[58%] md:w-[calc((100%-48px)/3)] xl:w-[calc((100%-72px)/4)]">
              <Reveal delay={i * 0.06} className="h-full">
                <Link href={`${MARKETING_GUIDE_BASE}/${g.slug}`} className="group block h-full bg-white">
                  <div className="overflow-hidden">
                    <img src={g.eyecatch} alt="" width={1200} height={630} loading="lazy" decoding="async" className="w-full transition-transform duration-700 group-hover:scale-[1.03]" />
                  </div>
                  <div className="p-5">
                    <p className="text-[11.5px] tracking-[0.06em] text-[#888]">{g.category}</p>
                    <h3 className="mt-2 text-[15.5px] font-medium leading-[1.7] tracking-[0.02em] text-[#111] transition-colors group-hover:text-brand">{g.h1}</h3>
                  </div>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
