'use client'

import { useEffect, useRef, useState } from 'react'

// 縦型の広告が斜めの列で流れ続ける。広告が見やすいよう、上に文字や暗い膜を重ねない。素材は代表から受け取った録画と営業資料から切り出した静止画（2026-12-24、掲載許可ありと代表が確認）。
// 飾りとして読み上げは省き、内容は横の文章で伝える。画面の外では止まり、動きを減らす設定の人には止めて見せる。
const ads = ['gym', 'beach', 'career', 'lock', 'ramen', 'outfit', 'clinic', 'night-ride', 'dance', 'toast', 'mirror', 'office', 'skincare', 'bike-parts', 'dinner', 'studio', 'selfie', 'tool', 'lesson', 'hands']
const rows = [0, 6, 13, 3].map((n) => [...ads.slice(n), ...ads.slice(0, n)])

export default function CreativeWall() {
  const box = useRef<HTMLDivElement>(null)
  const [seen, setSeen] = useState(false)
  const [paused, setPaused] = useState(false)
  useEffect(() => {
    if (!box.current) return
    const io = new IntersectionObserver(([e]) => setSeen(!!e?.isIntersecting))
    io.observe(box.current)
    return () => io.disconnect()
  }, [])
  return (
    <div ref={box} className="relative isolate mt-9 h-[520px] overflow-hidden md:mt-12 md:h-[680px]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 select-none">
        <div className="absolute left-1/2 top-1/2 w-[max(150vw,1100px)] -translate-x-1/2 -translate-y-1/2 -rotate-12 space-y-3 md:w-[120vw] md:space-y-4">
          {rows.map((row, r) => (
            <div
              key={r}
              className="faise-anim flex w-max"
              style={{ animation: `${r % 2 ? 'faiseMarqueeR' : 'faiseMarqueeL'} ${r % 2 ? 110 : 95}s linear infinite`, animationPlayState: seen && !paused ? 'running' : 'paused' }}
            >
              {[...row, ...row].map((a, i) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={i} src={`/images/tokyo/reel/${a}.webp`} alt="" width={360} height={640} loading="lazy" decoding="async" className="mr-3 aspect-[9/16] w-[132px] max-w-none shrink-0 rounded-[10px] object-cover md:mr-4 md:w-[180px]" />
              ))}
            </div>
          ))}
        </div>
      </div>
      <button
        type="button"
        aria-pressed={paused}
        onClick={() => setPaused((p) => !p)}
        className="absolute bottom-4 right-4 inline-flex min-h-[44px] items-center bg-ink px-4 text-[15px] font-semibold text-white hover:bg-accent-deep motion-reduce:hidden md:bottom-6 md:right-6"
      >
        {paused ? 'Play' : 'Pause'}<span className="sr-only"> the moving ads</span>
      </button>
    </div>
  )
}
