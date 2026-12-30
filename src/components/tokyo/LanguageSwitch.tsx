'use client'

import { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import { languageLinks } from '@/lib/zh-paths'

// 右上の言語ボタン。同じ内容の別言語ページ（別の URL）へ移る。リンクは閉じていても HTML に入れておき、検索エンジンがたどれるようにする。
// 言語ごとに <html lang> と書体が違うので、画面内の遷移ではなく通常の読み込みで移る
export default function LanguageSwitch() {
  const [open, setOpen] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  const button = useRef<HTMLButtonElement>(null)
  const links = languageLinks(usePathname() ?? '')
  const now = links.find((l) => l.current) ?? links[0]
  const zh = now.code !== 'en'
  useEffect(() => {
    if (!open) return
    const away = (e: PointerEvent) => !box.current?.contains(e.target as Node) && setOpen(false)
    const esc = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      button.current?.focus()
    }
    document.addEventListener('pointerdown', away)
    document.addEventListener('keydown', esc)
    return () => {
      document.removeEventListener('pointerdown', away)
      document.removeEventListener('keydown', esc)
    }
  }, [open])
  return (
    <div ref={box} className="relative" onBlur={(e) => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget as Node)) setOpen(false) }}>
      <button ref={button} type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls="language-menu" aria-label={zh ? `語言：${now.label}` : 'Language: English'} className="inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap px-1.5 text-[15px] font-semibold hover:text-accent-deep md:text-[16px]">
        <svg aria-hidden="true" className="hidden min-[360px]:block" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.4"><circle cx="9" cy="9" r="7.3" /><ellipse cx="9" cy="9" rx="3.2" ry="7.3" /><path d="M1.7 9h14.6" /></svg>
        {now.short}
      </button>
      <ul id="language-menu" hidden={!open} className="absolute right-[-64px] top-full z-10 mt-1 w-[210px] md:right-0 border border-ink bg-white py-1.5 text-[16px]">
        {links.map((l) => (
          <li key={l.code}>
            <a href={l.href} hrefLang={l.code} lang={l.code} aria-current={l.current ? 'true' : undefined} className={`flex min-h-[44px] items-center justify-between px-4 hover:bg-sand ${l.current ? 'font-bold' : ''}`}>
              {l.label}{l.current && <span aria-hidden="true" className="h-2 w-2 bg-accent" />}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
