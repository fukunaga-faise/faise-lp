'use client'

import { useEffect, useId, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import ContactModal from './ContactModal'
import { usePathname } from 'next/navigation'
import { trackCtaClick } from '@/lib/analytics'
import { alternatePath, useLanguage } from '@/lib/language'
import { jaHeaderServices } from '@/lib/header-services'
import { useHeaderDropdown } from '@/components/useHeaderDropdown'

const links = [
  { label: 'About', href: '#mission' },
  { label: 'Service', href: '#service' },
  { label: 'Works', href: '#works' },
  { label: 'Message', href: '#founder' },
  { label: 'News', href: '#news' },
  { label: 'Company', href: '#company' },
]

const t = {
  contact: { ja: 'Contact', en: 'Contact' },
  mobileCta: { ja: '集客について相談する', en: 'Talk to us' },
}

type NavLink = { label: string; href: string }

function isServiceLink(link: NavLink) {
  return link.href === '#service' || link.href.endsWith('#service') || link.href.endsWith('/#service')
}

function Chevron({ open }: { open: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 12 12" className={`h-3 w-3 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}>
      <path d="M2.2 4.2 6 8l3.8-3.8" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function JaServicesPanel({ id, open, panelRef }: { id: string; open: boolean; panelRef: React.Ref<HTMLDivElement> }) {
  return (
    <div
      ref={panelRef}
      id={id}
      className={`absolute left-0 top-full z-[60] w-[min(34rem,calc(100vw-2rem))] pt-4 transition duration-200 ease-out ${
        open ? 'visible translate-y-0 opacity-100' : 'invisible pointer-events-none -translate-y-1 opacity-0'
      }`}
    >
      <div className="border border-[#ecebe7] bg-white p-5 shadow-[0_18px_40px_-24px_rgba(17,17,17,0.4)]">
        <div className="grid grid-cols-2 gap-x-8">
          <div>
            <p className="mb-3 font-inter text-[11px] font-medium uppercase tracking-[0.18em] text-[#111]/45">サービス</p>
            <ul>
              {jaHeaderServices.services.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="block py-1.5 text-[14px] font-medium tracking-[0.02em] text-[#111]/80 transition-colors hover:text-brand">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-3 font-inter text-[11px] font-medium uppercase tracking-[0.18em] text-[#111]/45">関連ページ</p>
            <ul>
              {jaHeaderServices.related.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="block py-1.5 text-[14px] font-medium tracking-[0.02em] text-[#111]/80 transition-colors hover:text-brand">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

function DesktopServicesItem({ href, label }: { href: string; label: string }) {
  const menu = useHeaderDropdown()

  return (
    <li
      ref={menu.wrapRef}
      className="relative"
      onMouseEnter={menu.onMouseEnter}
      onMouseLeave={menu.onMouseLeave}
      onFocus={menu.onFocus}
      onBlur={(e) => menu.onBlur(e.relatedTarget)}
    >
      <div className="flex items-center gap-1.5">
        <a
          href={href}
          className="relative font-inter text-[14px] 2xl:text-[15px] font-medium tracking-[0.18em] uppercase text-[#111]/75 hover:text-brand transition-colors duration-300 after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-brand after:transition-transform after:duration-500 hover:after:scale-x-100"
        >
          {label}
        </a>
        <button
          ref={menu.triggerRef}
          type="button"
          className="inline-flex h-8 w-8 items-center justify-center text-[#111]/70 hover:text-brand"
          aria-expanded={menu.open}
          aria-controls={menu.panelId}
          aria-haspopup="true"
          aria-label={menu.open ? 'サービスメニューを閉じる' : 'サービスメニューを開く'}
          onClick={menu.onTriggerClick}
        >
          <Chevron open={menu.open} />
        </button>
      </div>
      <JaServicesPanel id={menu.panelId} open={menu.open} panelRef={menu.panelRef} />
    </li>
  )
}

function MobileServicesItem({ href, label, onNavigate }: { href: string; label: string; onNavigate: () => void }) {
  const [open, setOpen] = useState(false)
  const panelId = useId()

  return (
    <div className="flex w-full max-w-sm flex-col items-center">
      <div className="flex items-center gap-2">
        <a
          href={href}
          onClick={onNavigate}
          className="font-inter text-[22px] font-medium tracking-[0.18em] uppercase text-[#111]/80 hover:text-brand transition-colors"
        >
          {label}
        </a>
        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center text-[#111]/70"
          aria-expanded={open}
          aria-controls={panelId}
          aria-label={open ? 'サービス一覧を閉じる' : 'サービス一覧を開く'}
          onClick={() => setOpen((v) => !v)}
        >
          <Chevron open={open} />
        </button>
      </div>
      <div
        id={panelId}
        className={`w-full overflow-hidden transition-[max-height,opacity] duration-200 ${open ? 'mt-3 max-h-[28rem] opacity-100' : 'max-h-0 opacity-0'}`}
      >
        <ul className="space-y-1 text-center">
          {jaHeaderServices.services.map((item) => (
            <li key={item.href}>
              <a href={item.href} onClick={onNavigate} className="flex min-h-[44px] items-center justify-center py-2 text-[16px] font-medium tracking-[0.04em] text-[#111]/75 hover:text-brand">
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <ul className="mt-3 space-y-1 border-t border-[#ecebe7] pt-3 text-center">
          {jaHeaderServices.related.map((item) => (
            <li key={item.href}>
              <a href={item.href} onClick={onNavigate} className="flex min-h-[44px] items-center justify-center py-2 text-[15px] tracking-[0.04em] text-[#111]/55 hover:text-brand">
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

// links / contactHref を渡すと、そのページ専用のメニューになる（Japan Launch LP 用）。
// 渡さない場合は会社サイトのメニュー（base のトップの各セクション）と、問い合わせモーダル。
// contactLabel を渡すとボタン文言を差し替え、モバイルでもヘッダーにボタンを出す。ctaTone='beni' でえんじ色のボタン。
export default function Nav({
  base = '',
  links: pageLinks,
  contactHref,
  contactLabel,
  ctaTone = 'brand',
  solid = false,
}: {
  base?: string
  links?: NavLink[]
  contactHref?: string
  contactLabel?: string
  ctaTone?: 'brand' | 'beni'
  solid?: boolean // 背景が暗いページ用：最初から白い背景のヘッダーにする
}) {
  const { lang } = useLanguage()
  // 日本語サイトはマーケティングガイドへのリンクを Company の前に入れる
  const labeledLinks = links.map((l) => (l.href === '#service' && lang === 'ja' ? { ...l, label: jaHeaderServices.parentLabel } : l))
  const baseLinks = lang === 'ja' ? [...labeledLinks.slice(0, -1), { label: 'Guide', href: '/guide' }, labeledLinks[labeledLinks.length - 1]] : labeledLinks
  const items = pageLinks ?? baseLinks.map((l) => ({ label: l.label, href: l.href.startsWith('/') ? l.href : `${base}${l.href}` }))
  const showServicesMenu = !pageLinks
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)
  const pathname = usePathname() || '/'
  const altHref = alternatePath(pathname, lang)

  // Contact：ページ専用フォームがあればそこへスクロール、なければ問い合わせモーダル
  // （別ページのフォームを指す場合はそのページへ移動）
  const openContact = (text: string) => {
    trackCtaClick({ cta_id: 'nav_contact', cta_text: text, page_path: pathname, placement: 'nav' })
    if (contactHref && !contactHref.startsWith('#')) {
      window.location.href = contactHref
      return
    }
    const el = contactHref ? document.querySelector(contactHref) : null
    if (el) el.scrollIntoView({ behavior: 'smooth' })
    else setModalOpen(true)
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // faise-inc.com/#contact-form で問い合わせフォームを直接開く（PR TIMES等の外部リンク用）
  useEffect(() => {
    const openFromHash = () => {
      if (window.location.hash === '#contact-form') setModalOpen(true)
    }
    openFromHash()
    window.addEventListener('hashchange', openFromHash)
    return () => window.removeEventListener('hashchange', openFromHash)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
      <motion.nav
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.1 }}
        className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-10 lg:px-14 h-16 md:h-[76px] transition-all duration-500 ${
          scrolled || open || solid ? 'bg-white/95 backdrop-blur-md border-b border-[#ecebe7]' : 'bg-gradient-to-b from-white/90 via-white/45 to-transparent'
        }`}
      >
        <a href={base || '#'} className="flex items-center gap-2.5" aria-label="Faise">
          <img src="/logo-mark.png" alt="" width={276} height={322} className="h-7 md:h-8 w-auto" />
          <span className="font-inter font-semibold tracking-[0.14em] text-[18px] md:text-[20px] text-[#111]">Faise</span>
        </a>

        <ul className="hidden xl:flex items-center gap-9 2xl:gap-12">
          {items.map((l) =>
            showServicesMenu && isServiceLink(l) ? (
              <DesktopServicesItem key={l.label} href={l.href} label={l.label} />
            ) : (
              <li key={l.label}>
                <a
                  href={l.href}
                  className="relative font-inter text-[14px] 2xl:text-[15px] font-medium tracking-[0.18em] uppercase text-[#111]/75 hover:text-brand transition-colors duration-300 after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-brand after:transition-transform after:duration-500 hover:after:scale-x-100"
                >
                  {l.label}
                </a>
              </li>
            ),
          )}
        </ul>

        <div className="hidden xl:flex items-center gap-6">
          <a
            href={altHref}
            hrefLang={lang === 'ja' ? 'en' : 'ja'}
            aria-label={lang === 'ja' ? 'English' : '日本語'}
            className="font-inter text-[13px] font-medium tracking-[0.2em] uppercase text-[#111]/60 hover:text-brand transition-colors duration-300"
          >
            {lang === 'ja' ? 'EN' : 'JA'}
          </a>

          <button
            onClick={() => openContact(contactLabel ?? t.contact[lang])}
            className={`group relative inline-flex items-center gap-3 overflow-hidden rounded-full text-white font-inter text-[12px] 2xl:text-[13px] font-medium pl-7 pr-6 py-3.5 transition-all duration-500 ${
              ctaTone === 'beni'
                ? 'bg-beni tracking-[0.04em] hover:bg-beni-deep'
                : 'bg-gradient-to-r from-brand-sky via-brand to-brand-navy bg-[length:140%_100%] bg-left tracking-[0.22em] uppercase hover:bg-right hover:shadow-[0_10px_28px_-10px_rgba(37,99,214,0.7)]'
            }`}
          >
            <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/4 bg-white/30 opacity-0 group-hover:opacity-100 group-hover:[animation:faiseShine_.9s_ease]" />
            {contactLabel ?? t.contact[lang]}
            <ArrowRight size={15} strokeWidth={1.25} className="transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </div>

        {contactLabel && (
          <button
            onClick={() => openContact(contactLabel)}
            className={`ml-auto mr-3 inline-flex items-center rounded-full px-3.5 py-2 text-[11.5px] font-semibold text-white xl:hidden ${ctaTone === 'beni' ? 'bg-beni' : 'bg-brand'}`}
          >
            {contactLabel}
          </button>
        )}
        <button
          onClick={() => setOpen(!open)}
          className="xl:hidden flex h-11 w-11 flex-col items-center justify-center gap-1.5 -mr-2"
          aria-label="menu"
          aria-expanded={open}
        >
          <span className={`block h-px w-6 bg-[#111] transition-all duration-300 ${open ? 'rotate-45 translate-y-[7px]' : ''}`} />
          <span className={`block h-px w-6 bg-[#111] transition-all duration-300 ${open ? 'opacity-0' : ''}`} />
          <span className={`block h-px w-6 bg-[#111] transition-all duration-300 ${open ? '-rotate-45 -translate-y-[7px]' : ''}`} />
        </button>
      </motion.nav>

      {/* モバイルメニューは閉じているときもHTMLに残し、サービスリンクをクローラーが辿れるようにする */}
      <div
        hidden={!open}
        className="fixed inset-0 z-40 overflow-y-auto bg-white xl:hidden"
      >
        <div className="flex min-h-full flex-col items-center justify-center gap-7 px-6 py-24">
          {items.map((l) =>
            showServicesMenu && isServiceLink(l) ? (
              <MobileServicesItem key={l.label} href={l.href} label={l.label} onNavigate={() => setOpen(false)} />
            ) : (
              <a
                key={l.label}
                href={l.href}
                onClick={() => setOpen(false)}
                className="font-inter text-[22px] font-medium tracking-[0.18em] uppercase text-[#111]/80 hover:text-brand transition-colors"
              >
                {l.label}
              </a>
            ),
          )}
          <button
            onClick={() => { setOpen(false); openContact(contactLabel ?? t.mobileCta[lang]) }}
            className={`mt-4 inline-flex items-center gap-3 rounded-full text-white font-inter text-[12px] font-medium px-9 py-4 ${ctaTone === 'beni' ? 'bg-beni tracking-[0.04em]' : 'bg-gradient-to-r from-brand-sky via-brand to-brand-navy tracking-[0.2em] uppercase'}`}
          >
            {contactLabel ?? t.mobileCta[lang]}
            <ArrowRight size={15} strokeWidth={1.25} />
          </button>

          <a
            href={altHref}
            hrefLang={lang === 'ja' ? 'en' : 'ja'}
            className="font-inter text-[12px] font-medium uppercase tracking-[0.2em] text-[#111]/50 hover:text-[#111] transition-colors duration-300"
          >
            {lang === 'ja' ? 'English' : '日本語'}
          </a>
        </div>
      </div>

      <ContactModal
        isOpen={modalOpen}
        onClose={() => {
          setModalOpen(false)
          // #contact-form を外しておき、同じリンクで何度でもフォームを開けるようにする
          if (window.location.hash === '#contact-form') {
            history.replaceState(null, '', window.location.pathname + window.location.search)
          }
        }}
      />
    </>
  )
}
