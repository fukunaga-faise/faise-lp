'use client'

import { useEffect, useState } from 'react'
import { X } from 'lucide-react'
import { trackCtaClick } from '@/lib/analytics'
import { useZhText } from '@/lib/zh/context'

type Props = {
  label: string
  ctaId: string
  /** modal: 日本語の問い合わせモーダル。anchor: ページ内のフォームへ。 */
  mode: 'modal' | 'anchor'
  href?: string
  tone?: 'faise' | 'ninja'
}

// ガイド記事のスマホ用。スクロールが全体の約30%を超えたら出し、閉じられる。デスクトップには出さない。
export default function GuideStickyCta({ label, ctaId, mode, href = '#article-scan', tone = 'faise' }: Props) {
  const tx = useZhText()
  const [show, setShow] = useState(false)
  const [dismissed, setDismissed] = useState(false)

  useEffect(() => {
    if (dismissed) return
    const targetId = mode === 'anchor' ? href.replace(/^#/, '') : 'contact'
    const target = document.getElementById(targetId)
    let blocked = false
    const io = target
      ? new IntersectionObserver(
          ([entry]) => {
            blocked = !!entry?.isIntersecting
            update()
          },
          { threshold: 0.15 },
        )
      : null
    if (target && io) io.observe(target)

    function update() {
      const max = document.documentElement.scrollHeight - window.innerHeight
      const progress = max <= 0 ? 1 : window.scrollY / max
      const modalOpen = window.location.hash === '#contact-form'
      setShow(progress >= 0.3 && !blocked && !modalOpen)
    }

    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('hashchange', update)
    update()
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('hashchange', update)
      io?.disconnect()
    }
  }, [dismissed, href, mode])

  if (dismissed) return null

  const track = () => {
    trackCtaClick({
      cta_id: ctaId,
      cta_text: label,
      page_path: window.location.pathname,
      placement: 'sticky',
    })
  }

  const openModal = () => {
    track()
    if (window.location.hash === '#contact-form') {
      window.dispatchEvent(new HashChangeEvent('hashchange'))
    } else {
      window.location.hash = 'contact-form'
    }
  }

  const buttonClass = `min-w-0 flex-1 py-3.5 text-center text-white ${tone === 'ninja' ? 'bg-accent text-[16px] font-medium' : 'rounded-full bg-brand text-[14px] font-bold'}`

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-[#e6e4df] bg-white/95 px-3 py-2.5 shadow-[0_-8px_24px_-16px_rgba(0,0,0,0.35)] backdrop-blur transition-transform duration-300 md:hidden ${show ? 'translate-y-0' : 'pointer-events-none translate-y-full'}`}
      aria-hidden={!show}
    >
      <div className="mx-auto flex max-w-lg items-center gap-2">
        {mode === 'modal' ? (
          <button type="button" onClick={openModal} tabIndex={show ? 0 : -1} className={buttonClass}>
            {label}
          </button>
        ) : (
          <a href={href} onClick={track} tabIndex={show ? 0 : -1} className={buttonClass}>
            {label}
          </a>
        )}
        <button
          type="button"
          aria-label={tone === 'ninja' ? tx('Dismiss', '關閉') : '閉じる'}
          onClick={() => setDismissed(true)}
          className="flex h-11 w-11 shrink-0 items-center justify-center text-[#666]"
        >
          <X size={18} aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}
