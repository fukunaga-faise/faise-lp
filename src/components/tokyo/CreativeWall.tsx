'use client'

import { useEffect, useRef, useState } from 'react'

// 縦型の画像が斜めの列で流れ続ける。見やすいよう、上に文字や暗い膜を重ねない。画像は代表から受け取った10枚（2026-12-24）を切り分けたもので、イメージ（実際の制作物とは書かない）。
// 飾りとして読み上げは省き、内容は横の文章で伝える。画面の外では止まり、動きを減らす設定の人には止めて見せる。
const shots = ['skincare', 'hotpot', 'earbuds', 'beach', 'clinic', 'cafe', 'camping', 'lights', 'unboxing', 'outfit']
const rows = [0, 3, 6, 9].map((n) => [...shots.slice(n), ...shots.slice(0, n)])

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
              style={{ animation: `${r % 2 ? 'faiseMarqueeR' : 'faiseMarqueeL'} ${r % 2 ? 130 : 115}s linear infinite`, animationPlayState: seen && !paused ? 'running' : 'paused' }}
            >
              {[...row, ...row, ...row, ...row].map((a, i) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={i} src={`/images/tokyo/creative/${a}.webp`} alt="" width={420} height={600} loading="lazy" decoding="async" className="mr-3 aspect-[7/10] w-[152px] max-w-none shrink-0 rounded-[10px] object-cover md:mr-4 md:w-[214px]" />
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
        {paused ? 'Play' : 'Pause'}<span className="sr-only"> the moving images</span>
      </button>
    </div>
  )
}
