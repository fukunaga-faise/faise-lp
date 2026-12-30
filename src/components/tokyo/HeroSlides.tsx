'use client'

import { useEffect, useRef, useState } from 'react'
import { useZhText } from '@/lib/zh/context'

export type Slide = { src: string; srcSet?: string; wide?: string }
const FADE = 500
const FIRST = 1500 // 最初の1回だけ早めに切り替えて、動くことを伝える

// ヒーローの写真の上に、人物と商品だけが違う写真を重ねて順番に切り替える。街並みは全部の写真で同じ位置なので、動いて見えるのは人物と商品だけ。
// 1枚目（下の写真）を先に表示し、残りはページの読み込みが終わってから取りに行く。動きを減らす設定の人には切り替えない
export default function HeroSlides({ slides, seconds = 2.5 }: { slides: Slide[]; seconds?: number }) {
  const tx = useZhText()
  const root = useRef<HTMLDivElement>(null)
  const first = useRef(true)
  const at = useRef(0)
  const imgs = useRef<(HTMLImageElement | null)[]>([])
  const [ready, setReady] = useState(false)
  const [paused, setPaused] = useState(false)
  // 0 は下の写真、1 以降は slides
  const [{ now, before }, setAt] = useState({ now: 0, before: 0 })

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if ((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData) return
    const go = () => setReady(true)
    if (document.readyState === 'complete') { go(); return }
    window.addEventListener('load', go, { once: true })
    return () => window.removeEventListener('load', go)
  }, [])

  const playing = ready && !paused
  useEffect(() => {
    if (!playing) return
    let seen = true
    const io = new IntersectionObserver(([e]) => { seen = !!e?.isIntersecting })
    if (root.current) io.observe(root.current)
    let t = 0
    const total = slides.length + 1
    const shown = (n: number) => n === 0 || !!(imgs.current[n - 1]?.complete && imgs.current[n - 1]?.naturalWidth)
    const step = () => {
      let wait = seconds * 1000
      if (seen && !document.hidden) {
        // まだ読み込めていない写真は飛ばす。1枚も読めていなければ少し待って見直す
        let next = (at.current + 1) % total
        while (next !== at.current && !shown(next)) next = (next + 1) % total
        if (next === at.current) wait = 300
        else {
          first.current = false
          setAt({ now: next, before: at.current })
          at.current = next
        }
      }
      t = window.setTimeout(step, wait)
    }
    t = window.setTimeout(step, first.current ? FIRST : seconds * 1000)
    return () => { window.clearTimeout(t); io.disconnect() }
  }, [playing, seconds, slides.length])

  if (!ready) return null
  return (
    <div ref={root} className="absolute inset-0 isolate">
      {slides.map((s, i) => {
        const n = i + 1
        const on = n === now
        // 次の写真が重なり終わるまで、前の写真を下に残す（下の写真に戻るときは、そのまま薄くする）
        const hold = n === before && now !== 0
        return (
          <picture key={s.src}>
            <source media="(min-width: 640px)" srcSet={s.wide} sizes="100vw" />
            <img
              ref={(el) => { imgs.current[i] = el }}
              src={s.src}
              srcSet={s.srcSet}
              sizes="100vw"
              alt=""
              className="hero-photo absolute inset-0 h-full w-full object-cover"
              style={{ opacity: on || hold ? 1 : 0, zIndex: on ? 2 : 1, transition: on || (now === 0 && n === before) ? `opacity ${FADE}ms ease-in-out` : 'none' }}
            />
          </picture>
        )
      })}
      <button
        type="button"
        onClick={() => setPaused((x) => !x)}
        aria-label={paused ? tx('Play the slideshow', '播放輪播圖片') : tx('Pause the slideshow', '暫停輪播圖片')}
        className="absolute bottom-3 right-3 z-10 grid h-11 w-11 place-items-center bg-black/55 text-white hover:bg-black"
      >
        <svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14" fill="currentColor">{paused ? <path d="M3 1l10 6-10 6z" /> : <path d="M2 1h3.5v12H2zM8.5 1H12v12H8.5z" />}</svg>
      </button>
    </div>
  )
}
