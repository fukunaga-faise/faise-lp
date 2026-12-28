'use client'

import Link from 'next/link'
import type { ReactNode } from 'react'
import { trackContactClick, trackCtaClick, trackLpEvent, type LpEvent } from '@/lib/analytics'
import { isBookHash, scrollInquiryFormIntoView } from '@/lib/inquiry-scroll'

type Props = {
  href: string
  className?: string
  children: ReactNode
  ctaId?: string
  ctaText?: string
  placement?: string
  /** mailto / tel / 外部の連絡先は contact_click。それ以外は cta_click。 */
  event?: 'cta' | 'contact'
  /** 英語LP の名前付きイベントも送る（cta_click と別名なので二重計測にならない） */
  lpEvent?: LpEvent
  /** 契約プラン名。フォームへ引き継ぐ（Inquiry が data-plan を読む） */
  plan?: string
}

// フォームへ進む CTA は、どのボタンから来たかを覚えておき、問い合わせと一緒に送る（LeadForm が読む）
export const LAST_CTA_KEY = 'faise_last_cta'

function labelOf(ctaText: string | undefined, children: ReactNode) {
  if (ctaText) return ctaText
  return typeof children === 'string' ? children : ''
}

export default function TrackedAnchor({ href, className, children, ctaId = 'cta', ctaText, placement = 'page', event = 'cta', lpEvent, plan }: Props) {
  const onClick = () => {
    const page_path = window.location.pathname
    const text = labelOf(ctaText, children)
    const contact = event === 'contact' || href.startsWith('mailto:') || href.startsWith('tel:')
    if (contact) {
      trackContactClick({ link_url: href, link_text: text, page_path })
      return
    }
    trackCtaClick({ cta_id: ctaId, cta_text: text, page_path, placement })
    if (lpEvent) trackLpEvent(lpEvent, { cta_id: ctaId, placement })
    if (/#(book|partner|video-review|scan|contact-form-title)$/.test(href)) {
      try {
        sessionStorage.setItem(LAST_CTA_KEY, `${placement} / ${ctaId}`)
      } catch {}
    }
    // すでに #book にいるとき、同じハッシュへのクリックでは hashchange が起きない
    const hash = href.includes('#') ? `#${href.split('#')[1]}` : ''
    if (isBookHash(hash) && window.location.hash === hash) {
      window.setTimeout(scrollInquiryFormIntoView, 50)
    }
  }

  if (href.startsWith('/') && !href.startsWith('//')) {
    return (
      <Link href={href} onClick={onClick} className={className} data-plan={plan}>
        {children}
      </Link>
    )
  }
  const external = href.startsWith('http')
  return (
    <a href={href} onClick={onClick} className={className} data-plan={plan} {...(external ? { target: '_blank', rel: 'noopener' } : {})}>
      {children}
    </a>
  )
}
