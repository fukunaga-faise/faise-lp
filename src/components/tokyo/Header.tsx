'use client'

import { useEffect, useId, useState } from 'react'
import Link from 'next/link'
import TrackedAnchor from '@/components/TrackedAnchor'
import { useHeaderDropdown } from '@/components/useHeaderDropdown'
import { BOOK_HREF, CTA, LP_PATH, SERVICES_PATH, nav } from '@/lib/faise-tokyo'
import { enHeaderServices, type HeaderMenuLink } from '@/lib/header-services'
import { useZh, useZhText } from '@/lib/zh/context'
import { zhHref } from '@/lib/zh-paths'
import LanguageSwitch from './LanguageSwitch'
import Logo from './Logo'

// 中国語ページでも項目と並びは英語版と同じにする（2026-12-30 代表の指示）
const NAV_ZH: Record<string, string> = { Work: '案例', Services: '服務', About: '關於我們', 'How we work': '合作方式', Insights: '專欄' }

const SERVICE_ZH: Record<string, string> = {
  'Market Entry Strategy': '市場進入策略',
  'Influencer Marketing': '網紅行銷',
  'Paid Media & Ads': '付費媒體與廣告',
  'Social Media Marketing': '社群媒體行銷',
  'Localization & E-Commerce': '在地化與電商',
  'Amazon Japan & Rakuten': '日本 Amazon 與樂天',
  'PR & Crowdfunding / Makuake': '公關與群眾募資 / Makuake',
  'K-Beauty & Cosmetics': 'K-Beauty 與美妝',
  'Grow Sales in Japan': '在日本提升銷售',
  'View all services': '查看所有服務',
}

function Chevron({ open }: { open: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 12 12" className={`h-3 w-3 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}>
      <path d="M2.2 4.2 6 8l3.8-3.8" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function useLocalizedServices() {
  const zh = useZh()
  const tx = useZhText()
  const to = (href: string) => (zh ? zhHref(href, zh) : href)
  const localize = (item: HeaderMenuLink) => ({ label: tx(item.label, SERVICE_ZH[item.label] ?? item.label), href: to(item.href) })
  return {
    parentLabel: tx(enHeaderServices.parentLabel, NAV_ZH.Services),
    parentHref: to(enHeaderServices.parentHref),
    services: enHeaderServices.services.map(localize),
    related: enHeaderServices.related.map(localize),
    group: tx('Services', '服務'),
    more: tx('More', '更多'),
    openMenu: tx('Open services menu', '開啟服務選單'),
    closeMenu: tx('Close services menu', '關閉服務選單'),
    openList: tx('Open services list', '開啟服務列表'),
    closeList: tx('Close services list', '關閉服務列表'),
  }
}

function ServicesPanel({ id, open, panelRef }: { id: string; open: boolean; panelRef: React.Ref<HTMLDivElement> }) {
  const menu = useLocalizedServices()
  return (
    <div
      ref={panelRef}
      id={id}
      className={`absolute right-0 top-full z-[60] w-[min(36rem,calc(100vw-2rem))] pt-4 transition duration-200 ease-out ${
        open ? 'visible translate-y-0 opacity-100' : 'invisible pointer-events-none -translate-y-1 opacity-0'
      }`}
    >
      <div className="border border-line bg-paper p-5 shadow-[0_18px_40px_-24px_rgba(10,10,10,0.45)]">
        <div className="grid grid-cols-2 gap-x-8 gap-y-1">
          <div>
            <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.08em] text-mute">{menu.group}</p>
            <ul>
              {menu.services.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="block py-1.5 text-[15px] font-medium tracking-[-0.02em] text-ink underline-offset-4 hover:underline">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.08em] text-mute">{menu.more}</p>
            <ul>
              {menu.related.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="block py-1.5 text-[15px] font-medium tracking-[-0.02em] text-ink underline-offset-4 hover:underline">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

function DesktopServicesItem() {
  const menu = useHeaderDropdown()
  const labels = useLocalizedServices()

  return (
    <li
      ref={menu.wrapRef}
      className="relative"
      onMouseEnter={menu.onMouseEnter}
      onMouseLeave={menu.onMouseLeave}
      onFocus={menu.onFocus}
      onBlur={(e) => menu.onBlur(e.relatedTarget)}
    >
      <div className="flex items-center gap-1">
        <Link href={labels.parentHref} className="underline-offset-[6px] hover:underline">
          {labels.parentLabel}
        </Link>
        <button
          ref={menu.triggerRef}
          type="button"
          className="inline-flex h-8 w-8 items-center justify-center text-ink"
          aria-expanded={menu.open}
          aria-controls={menu.panelId}
          aria-haspopup="true"
          aria-label={menu.open ? labels.closeMenu : labels.openMenu}
          onClick={menu.onTriggerClick}
        >
          <Chevron open={menu.open} />
        </button>
      </div>
      <ServicesPanel id={menu.panelId} open={menu.open} panelRef={menu.panelRef} />
    </li>
  )
}

function MobileServicesItem({ onNavigate }: { onNavigate: () => void }) {
  const [open, setOpen] = useState(false)
  const panelId = useId()
  const labels = useLocalizedServices()

  return (
    <li className="border-b border-line">
      <div className="flex items-center justify-between gap-3">
        <Link href={labels.parentHref} onClick={onNavigate} className="block py-5 font-head text-[38px] leading-none">
          {labels.parentLabel}
        </Link>
        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center"
          aria-expanded={open}
          aria-controls={panelId}
          aria-label={open ? labels.closeList : labels.openList}
          onClick={() => setOpen((v) => !v)}
        >
          <Chevron open={open} />
        </button>
      </div>
      <div
        id={panelId}
        className={`overflow-hidden transition-[max-height,opacity] duration-200 ${open ? 'max-h-[32rem] pb-5 opacity-100' : 'max-h-0 opacity-0'}`}
      >
        <ul className="space-y-1 border-l border-line pl-4">
          {labels.services.map((item) => (
            <li key={item.href}>
              <Link href={item.href} onClick={onNavigate} className="flex min-h-[44px] items-center py-2 text-[18px] font-medium tracking-[-0.02em]">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <ul className="mt-4 space-y-1 border-l border-line pl-4">
          {labels.related.map((item) => (
            <li key={item.href}>
              <Link href={item.href} onClick={onNavigate} className="flex min-h-[44px] items-center py-2 text-[16px] text-mute">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </li>
  )
}

// 固定ヘッダー。予約ボタンはスクロール中もスマホでも常に見える（画面下の固定ボタンは置かず、本文を隠さない）
// bookHref：サービス一覧ページだけ、同じページのフォーム（#book）へ進める
export default function Header({ bookHref = BOOK_HREF }: { bookHref?: string }) {
  const zh = useZh()
  const tx = useZhText()
  const to = (href: string) => (zh ? zhHref(href, zh) : href)
  const t = { home: to(LP_PATH), contact: tx(CTA.contact, '立即諮詢'), skip: tx('Skip to content', '跳至主要內容'), open: tx('Open menu', '開啟選單'), close: tx('Close menu', '關閉選單'), nav: nav.map((n) => ({ label: tx(n.label, NAV_ZH[n.label] ?? n.label), href: to(n.href), services: n.href === SERVICES_PATH })) }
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
            <ul className="flex items-center gap-7 text-[16px] font-semibold tracking-[-0.02em] xl:gap-9">
              {t.nav.map((l) =>
                l.services ? (
                  <DesktopServicesItem key={l.href} />
                ) : (
                  <li key={l.href}>
                    <Link href={l.href} className="underline-offset-[6px] hover:underline">
                      {l.label}
                    </Link>
                  </li>
                ),
              )}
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
      <nav
        id="site-menu"
        aria-label="Menu"
        hidden={!open}
        className="fixed inset-0 z-40 overflow-y-auto bg-paper px-5 pb-10 pt-24 lg:hidden"
      >
        <ul className="border-t border-line">
          {t.nav.map((l) =>
            l.services ? (
              <MobileServicesItem key={l.href} onNavigate={() => setOpen(false)} />
            ) : (
              <li key={l.href} className="border-b border-line">
                <Link href={l.href} onClick={() => setOpen(false)} className="block py-5 font-head text-[38px] leading-none">
                  {l.label}
                </Link>
              </li>
            ),
          )}
        </ul>
      </nav>
    </>
  )
}
