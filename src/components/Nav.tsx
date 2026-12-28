'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import ContactModal from './ContactModal'
import { usePathname } from 'next/navigation'
import { trackCtaClick } from '@/lib/analytics'
import { alternatePath, useLanguage } from '@/lib/language'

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
  const baseLinks = lang === 'ja' ? [...links.slice(0, -1), { label: 'Guide', href: '/guide' }, links[links.length - 1]] : links
  const items = pageLinks ?? baseLinks.map((l) => ({ label: l.label, href: l.href.startsWith('/') ? l.href : `${base}${l.href}` }))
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
          {items.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                className="relative font-inter text-[14px] 2xl:text-[15px] font-medium tracking-[0.18em] uppercase text-[#111]/75 hover:text-brand transition-colors duration-300 after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-brand after:transition-transform after:duration-500 hover:after:scale-x-100"
              >
                {l.label}
              </a>
            </li>
          ))}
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

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-white flex flex-col items-center justify-center gap-7 xl:hidden"
          >
            {items.map((l, i) => (
              <motion.a
                key={l.label}
                href={l.href}
                onClick={() => setOpen(false)}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="font-inter text-[22px] font-medium tracking-[0.18em] uppercase text-[#111]/80 hover:text-brand transition-colors"
              >
                {l.label}
              </motion.a>
            ))}
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35 }}
              onClick={() => { setOpen(false); openContact(contactLabel ?? t.mobileCta[lang]) }}
              className={`mt-4 inline-flex items-center gap-3 rounded-full text-white font-inter text-[12px] font-medium px-9 py-4 ${ctaTone === 'beni' ? 'bg-beni tracking-[0.04em]' : 'bg-gradient-to-r from-brand-sky via-brand to-brand-navy tracking-[0.2em] uppercase'}`}
            >
              {contactLabel ?? t.mobileCta[lang]}
              <ArrowRight size={15} strokeWidth={1.25} />
            </motion.button>

            <motion.a
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.42 }}
              href={altHref}
              hrefLang={lang === 'ja' ? 'en' : 'ja'}
              className="font-inter text-[12px] font-medium uppercase tracking-[0.2em] text-[#111]/50 hover:text-[#111] transition-colors duration-300"
            >
              {lang === 'ja' ? 'English' : '日本語'}
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>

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
