'use client'

import Link from 'next/link'
import type { ReactNode } from 'react'
import { trackContactClick, trackCtaClick } from '@/lib/analytics'

type Props = {
  href: string
  className?: string
  children: ReactNode
  ctaId?: string
  ctaText?: string
  placement?: string
  /** mailto / tel / 外部の連絡先は contact_click。それ以外は cta_click。 */
  event?: 'cta' | 'contact'
}

function labelOf(ctaText: string | undefined, children: ReactNode) {
  if (ctaText) return ctaText
  return typeof children === 'string' ? children : ''
}

export default function TrackedAnchor({ href, className, children, ctaId = 'cta', ctaText, placement = 'page', event = 'cta' }: Props) {
  const onClick = () => {
    const page_path = window.location.pathname
    const text = labelOf(ctaText, children)
    const contact = event === 'contact' || href.startsWith('mailto:') || href.startsWith('tel:')
    if (contact) {
      trackContactClick({ link_url: href, link_text: text, page_path })
      return
    }
    trackCtaClick({ cta_id: ctaId, cta_text: text, page_path, placement })
  }

  if (href.startsWith('/') && !href.startsWith('//')) {
    return (
      <Link href={href} onClick={onClick} className={className}>
        {children}
      </Link>
    )
  }
  const external = href.startsWith('http')
  return (
    <a href={href} onClick={onClick} className={className} {...(external ? { target: '_blank', rel: 'noopener' } : {})}>
      {children}
    </a>
  )
}
