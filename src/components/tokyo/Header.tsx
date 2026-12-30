'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import TrackedAnchor from '@/components/TrackedAnchor'
import { BOOK_HREF, CTA, LP_PATH, nav } from '@/lib/faise-tokyo'
import { useZh, useZhText } from '@/lib/zh/context'
import { zhHref } from '@/lib/zh-paths'
import LanguageSwitch from './LanguageSwitch'
import Logo from './Logo'

// 中国語ページでも項目と並びは英語版と同じにする（2026-12-30 代表の指示）
const NAV_ZH: Record<string, string> = { Work: '案例', Services: '服務', About: '關於我們', 'How we work': '合作方式', Insights: '專欄' }

// 固定ヘッダー。予約ボタンはスクロール中もスマホでも常に見える（画面下の固定ボタンは置かず、本文を隠さない）
// bookHref：サービス一覧ページだけ、同じページのフォーム（#book）へ進める
export default function Header({ bookHref = BOOK_HREF }: { bookHref?: string }) {
  const zh = useZh()
  const tx = useZhText()
  const to = (href: string) => (zh ? zhHref(href, zh) : href)
  const t = { home: to(LP_PATH), contact: tx(CTA.contact, '立即諮詢'), skip: tx('Skip to content', '跳至主要內容'), open: tx('Open menu', '開啟選單'), close: tx('Close menu', '關閉選單'), nav: nav.map((n) => ({ label: tx(n.label, NAV_ZH[n.label] ?? n.label), href: to(n.href) })) }
  const [open, setOpen] = useState(false)
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-ink focus:px-4 focus:py-3 focus:text-white">
        {t.skip}
      </a>
      <header className="fixed inset-x-0 top-0 z-50 bg-paper print:hidden">
        <div className="mx-auto flex h-16 w-full max-w-[1480px] items-center justify-between px-5 md:h-[72px] md:px-10">
          <Link href={t.home} aria-label={tx('Faise Japan home', 'Faise Japan 首頁')}>
            <Logo />
          </Link>
          <nav aria-label="Main" className="ml-auto mr-7 hidden lg:block">
            <ul className="flex items-center gap-7 text-[16px] xl:gap-9 font-semibold tracking-[-0.02em]">
              {t.nav.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="underline-offset-[6px] hover:underline">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-1.5 md:gap-5">
            <LanguageSwitch />
            <TrackedAnchor href={to(bookHref)} ctaId="header_book" ctaText={t.contact} placement="header" lpEvent="header_book_call_click" className="inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap bg-ink px-2.5 min-[360px]:px-3 min-[440px]:px-4 text-[14px] min-[360px]:text-[15px] font-semibold tracking-[-0.02em] text-white transition-colors hover:bg-accent md:px-5 md:text-[16px]">
              {t.contact} <span aria-hidden="true" className="hidden min-[440px]:inline">↗</span>
            </TrackedAnchor>
            <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls="site-menu" aria-label={open ? t.close : t.open} className="-mr-3 inline-flex h-11 w-11 flex-col items-center justify-center gap-[7px] lg:hidden">
              <span className={`h-[1.5px] w-6 transition-transform bg-ink ${open ? 'translate-y-[4.25px] rotate-45' : ''}`} />
              <span className={`h-[1.5px] w-6 transition-transform bg-ink ${open ? '-translate-y-[4.25px] -rotate-45' : ''}`} />
            </button>
          </div>
        </div>
      </header>
      {open && (
        <nav id="site-menu" aria-label="Menu" className="fixed inset-0 z-40 overflow-y-auto bg-paper px-5 pb-10 pt-24 lg:hidden">
          <ul className="border-t border-line">
            {t.nav.map((l) => (
              <li key={l.label} className="border-b border-line">
                <Link href={l.href} onClick={() => setOpen(false)} className="block py-5 font-head text-[38px] leading-none">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </>
  )
}
