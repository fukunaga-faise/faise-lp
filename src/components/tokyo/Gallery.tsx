'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { trackCtaClick } from '@/lib/analytics'
import type { Work } from '@/lib/faise-tokyo'

// 制作物のギャラリー。写真も動画も元の色のまま見せ、色を変えるフィルターや重ね塗りはしない。
// 押すと拡大。Instagram の投稿は、押したときだけ埋め込みを読み込んで再生できるようにする（最初は画像だけなので軽い）。
export type Tile = { work: Work; box: string; pos?: string; drop?: string }
const embed = (w: Work) => (w.href?.includes('instagram.com/reel/') ? `${w.href.replace(/\/?$/, '/')}embed/` : null)

// 動画ファイルがある制作物：消音で、画面に入っている間だけ再生する
function InViewVideo({ w }: { w: Work }) {
  const ref = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    const v = ref.current
    if (!v || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const io = new IntersectionObserver(([e]) => (e?.isIntersecting ? void v.play().catch(() => {}) : v.pause()), { threshold: 0.5 })
    io.observe(v)
    return () => io.disconnect()
  }, [])
  return <video ref={ref} src={w.video} poster={w.img} muted loop playsInline preload="none" aria-label={w.alt} className="absolute inset-0 h-full w-full object-cover" />
}

const BLEED = 'mt-9 scroll-px-5 px-5 md:mt-12 md:scroll-px-10 md:px-10 min-[1480px]:scroll-px-[calc((100vw-1480px)/2+40px)] min-[1480px]:px-[calc((100vw-1480px)/2+40px)]'

// rail：横スクロール列の余白。指定がなければ画面いっぱいに広げる。light：明るい背景で使うとき
export default function Gallery({ tiles, label, light = false, rail: railClass = BLEED }: { tiles: Tile[]; label: string; light?: boolean; rail?: string }) {
  const [at, setAt] = useState<number | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const rail = useRef<HTMLUListElement>(null)
  const w = at === null ? null : tiles[at].work
  const isOpen = at !== null
  useEffect(() => {
    if (!isOpen) return
    dialog.current?.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])
  const move = (d: number) => setAt((i) => (i === null ? i : (i + d + tiles.length) % tiles.length))
  const nav = 'inline-flex h-12 min-w-12 items-center justify-center border border-white/50 px-4 text-[16px] font-semibold text-white transition-colors hover:bg-white hover:text-ink'

  return (
    <>
      <ul ref={rail} tabIndex={0} aria-label={label} className={`no-scrollbar flex min-w-0 snap-x items-start gap-4 overflow-x-auto pb-1 md:gap-6 ${railClass}`}>
        {tiles.map(({ work: t, box, pos = 'object-top', drop = '' }, i) => {
          const playable = !!t.video || !!embed(t)
          return (
            <li key={t.key} className={`shrink-0 snap-start ${drop}`}>
              <button
                type="button"
                aria-haspopup="dialog"
                className="group relative block text-left"
                onClick={() => {
                  trackCtaClick({ cta_id: `gallery_${t.key}`, cta_text: t.title, page_path: window.location.pathname, placement: 'gallery' })
                  setAt(i)
                }}
              >
                <span className={`relative block overflow-hidden ${box}`}>
                  {t.video ? <InViewVideo w={t} /> : <Image src={t.img} alt={t.alt} fill sizes="(min-width: 768px) 760px, 480px" className={`object-cover ${pos}`} />}
                  {t.placeholder && <span className="absolute left-2 top-2 bg-[#FFE45C] px-2 py-1 text-[13px] font-semibold leading-none text-ink">Illustrative placeholder</span>}
                  {playable && (
                    <span aria-hidden="true" className="absolute bottom-3 right-3 flex h-12 w-12 items-center justify-center rounded-full bg-white text-ink transition-colors group-hover:bg-accent group-hover:text-white">
                      <svg width="14" height="16" viewBox="0 0 14 16" fill="currentColor"><path d="M0 0v16l14-8z" /></svg>
                    </span>
                  )}
                </span>
                <span className={`mt-3 block text-[16px] font-semibold underline-offset-4 group-hover:underline ${light ? 'text-ink' : 'text-white'}`}>{t.title}</span>
                <span className={`block text-[14px] ${light ? 'text-mute' : 'text-white/65'}`}>{t.category}</span>
                <span className="sr-only">{playable ? 'Play video' : 'View larger'}</span>
              </button>
            </li>
          )
        })}
      </ul>
      <dialog
        ref={dialog}
        aria-label={w?.title}
        onClose={() => setAt(null)}
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') move(1)
          if (e.key === 'ArrowLeft') move(-1)
        }}
        className="on-dark m-0 h-[100dvh] max-h-none w-screen max-w-none bg-ink p-0 text-white backdrop:bg-ink"
      >
        {w && (
          <div className="flex h-full flex-col">
            <div className="flex min-h-0 flex-1 items-center justify-center p-4 md:p-8">
              {w.video ? (
                <video key={w.key} src={w.video} poster={w.img} controls autoPlay muted playsInline className="max-h-full max-w-full" />
              ) : embed(w) ? (
                <iframe key={w.key} src={embed(w)!} title={w.alt} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen className="h-full max-h-[820px] w-full max-w-[420px] bg-white" />
              ) : (
                // 縦長の画面写真も全体が見えるように収める
                <Image key={w.key} src={w.img} alt={w.alt} width={w.w} height={w.h} sizes="100vw" className="max-h-full w-auto max-w-full object-contain" />
              )}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/20 px-5 py-4 md:px-10">
              <p className="text-[15px] leading-[1.4]">
                <span className="block font-medium">{w.title}</span>
                <span className="text-white/65">{w.category}</span>
                {w.href && (
                  <a href={w.href} target="_blank" rel="noopener" className="ml-3 underline underline-offset-4">
                    {embed(w) ? 'Open on Instagram' : 'Open the live page'} ↗
                  </a>
                )}
              </p>
              <div className="flex gap-2">
                <button type="button" onClick={() => move(-1)} aria-label="Previous" className={nav}>←</button>
                <button type="button" onClick={() => move(1)} aria-label="Next" className={nav}>→</button>
                <button type="button" onClick={() => dialog.current?.close()} className={nav}>Close</button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </>
  )
}
