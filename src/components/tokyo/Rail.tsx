'use client'

import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { useZhText } from '@/lib/zh/context'

// 横に並べたカードの列。動きは CSS の scroll-snap が基本で、矢印・現在地・キーボード・マウスのドラッグだけをここで足す（枚数と幅は globals.css の .rail）。
// 自動では動かさない。ループもしない。current は左端に見えているカードの番号で、右端まで来たら最後の番号にする。
// children は <li> の並び。count は総数（末尾の「一覧へ」のカードは数えない）
export default function Rail({ label, count, heading, link, className = '', children }: { label: string; count: number; heading: ReactNode; link?: ReactNode; className?: string; children: ReactNode }) {
  const tx = useZhText()
  const box = useRef<HTMLDivElement>(null)
  const [pos, setPos] = useState({ i: 0, start: true, end: false })

  // 各カードを左端にそろえたときのスクロール量
  const stops = useCallback(() => {
    const el = box.current!
    const items = Array.from(el.querySelectorAll<HTMLElement>('ul > li'))
    const max = el.scrollWidth - el.clientWidth
    return { max, at: items.map((x) => Math.min(x.offsetLeft - (items[0]?.offsetLeft ?? 0), max)) }
  }, [])

  useEffect(() => {
    const el = box.current
    if (!el) return
    let raf = 0
    const read = () => {
      raf = 0
      const { max, at } = stops()
      const x = el.scrollLeft
      const near = at.reduce((best, s, i) => (Math.abs(s - x) < Math.abs(at[best] - x) - 1 ? i : best), 0)
      const end = x >= max - 2
      const next = { i: end ? count - 1 : Math.min(near, count - 1), start: x <= 2, end }
      setPos((p) => (p.i === next.i && p.start === next.start && p.end === next.end ? p : next))
    }
    const queue = () => { raf ||= requestAnimationFrame(read) }
    read()
    el.addEventListener('scroll', queue, { passive: true })
    const ro = new ResizeObserver(queue)
    ro.observe(el)
    return () => {
      cancelAnimationFrame(raf)
      el.removeEventListener('scroll', queue)
      ro.disconnect()
    }
  }, [count, stops])

  // マウスで横に引っぱると動く。指とトラックパッドはブラウザの動きに任せる。
  // 引いているあいだは scroll-snap を切り、離したら引いた向きの近いカードにそろえてから戻す
  useEffect(() => {
    const el = box.current
    if (!el) return
    let drag: { id: number; x: number; left: number; moved: boolean; lastX: number; lastT: number; v: number } | null = null
    let timer = 0
    let justDragged = false
    const settle = () => {
      window.clearTimeout(timer)
      el.removeEventListener('scrollend', settle)
      el.style.scrollSnapType = ''
    }
    const down = (e: PointerEvent) => {
      justDragged = false
      if (e.pointerType !== 'mouse' || e.button !== 0) return
      drag = { id: e.pointerId, x: e.clientX, left: el.scrollLeft, moved: false, lastX: e.clientX, lastT: e.timeStamp, v: 0 }
    }
    const moveTo = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return
      const dx = e.clientX - drag.x
      if (!drag.moved) {
        if (Math.abs(dx) < 6) return
        drag.moved = true
        settle()
        el.style.scrollSnapType = 'none'
        el.dataset.dragging = ''
        el.setPointerCapture(e.pointerId)
      }
      const dt = e.timeStamp - drag.lastT
      if (dt > 0) drag.v = (e.clientX - drag.lastX) / dt
      drag.lastX = e.clientX
      drag.lastT = e.timeStamp
      el.scrollLeft = drag.left - dx
    }
    const up = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return
      const d = drag
      drag = null
      if (!d.moved) return
      delete el.dataset.dragging
      justDragged = e.type === 'pointerup'
      const { max, at } = stops()
      const v = e.timeStamp - d.lastT > 80 ? 0 : d.v
      const goal = el.scrollLeft - v * 160
      const all = [...at, max]
      let target = all.reduce((a, s) => (Math.abs(s - goal) < Math.abs(a - goal) ? s : a), all[0])
      // 少しだけ引いたときも、引いた向きへ1枚は進める
      const dx = d.lastX - d.x
      if (Math.abs(target - d.left) < 2 && Math.abs(dx) > 40) target = (dx < 0 ? all.find((s) => s > d.left + 4) : [...all].reverse().find((s) => s < d.left - 4)) ?? target
      const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      el.addEventListener('scrollend', settle)
      timer = window.setTimeout(settle, 900)
      el.scrollTo({ left: target, behavior: still ? 'auto' : 'smooth' })
    }
    // 引いたあとのクリックでは、カードのリンクを開かない
    const click = (e: MouseEvent) => {
      if (!justDragged) return
      justDragged = false
      e.preventDefault()
      e.stopPropagation()
    }
    const noNativeDrag = (e: DragEvent) => e.preventDefault()
    el.addEventListener('pointerdown', down)
    el.addEventListener('pointermove', moveTo)
    el.addEventListener('pointerup', up)
    el.addEventListener('pointercancel', up)
    window.addEventListener('pointerup', up)
    el.addEventListener('click', click, true)
    el.addEventListener('dragstart', noNativeDrag)
    return () => {
      settle()
      el.removeEventListener('pointerdown', down)
      el.removeEventListener('pointermove', moveTo)
      el.removeEventListener('pointerup', up)
      el.removeEventListener('pointercancel', up)
      window.removeEventListener('pointerup', up)
      el.removeEventListener('click', click, true)
      el.removeEventListener('dragstart', noNativeDrag)
    }
  }, [stops])

  const to = (left: number) => {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    box.current?.scrollTo({ left, behavior: still ? 'auto' : 'smooth' })
  }
  const move = (dir: 1 | -1) => {
    const { max, at } = stops()
    const x = box.current!.scrollLeft
    to(dir > 0 ? at.find((s) => s > x + 4) ?? max : [...at].reverse().find((s) => s < x - 4) ?? 0)
  }
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return
    const run = { ArrowRight: () => move(1), ArrowLeft: () => move(-1), Home: () => to(0), End: () => to(stops().max) }[e.key]
    if (!run) return
    e.preventDefault()
    run()
  }

  // 端では無効にする。disabled だとキーボードの位置が失われるので aria-disabled を使い、押しても何もしない
  const arrow = (dir: 1 | -1, off: boolean) => (
    <button
      type="button"
      aria-label={`${dir > 0 ? tx('Next', '下一個') : tx('Previous', '上一個')}: ${label}`}
      aria-disabled={off}
      onClick={() => !off && move(dir)}
      className="inline-flex h-11 w-11 items-center justify-center border border-ink text-[20px] leading-none transition-colors hover:bg-ink hover:text-white aria-disabled:cursor-not-allowed aria-disabled:border-line aria-disabled:bg-transparent aria-disabled:text-[#A3A3A0] motion-reduce:transition-none"
    >
      <span aria-hidden="true">{dir > 0 ? '→' : '←'}</span>
    </button>
  )

  return (
    <div className={className}>
      <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-4 md:items-end">
        <div className="min-w-0">{heading}</div>
        <div className="flex flex-1 flex-wrap items-center justify-between gap-x-2 gap-y-2 md:flex-none md:gap-x-7 md:justify-end">
          {link}
          <div className="flex items-center gap-2">
            <p className="whitespace-nowrap text-[16px] md:mr-2 font-semibold tabular-nums">
              <span aria-hidden="true">{pos.i + 1} / {count}</span>
              <span className="sr-only" aria-live="polite">{tx(`${pos.i + 1} of ${count}`, `${count} 之 ${pos.i + 1}`)}</span>
            </p>
            {arrow(-1, pos.start)}
            {arrow(1, pos.end)}
          </div>
        </div>
      </div>
      <div ref={box} role="region" aria-label={label} tabIndex={0} onKeyDown={onKeyDown} className="rail mt-6 md:mt-8">
        <ul>{children}</ul>
      </div>
    </div>
  )
}
