import Link from 'next/link'
import type { ReactNode } from 'react'
import TrackedAnchor from '@/components/TrackedAnchor'
import type { LpEvent } from '@/lib/analytics'
import { AGENCY_PATH, BOOK_HREF, BRAND_LINE, CASES_PATH, CTA, GUIDES_PATH, LP_PATH, WAYS_HREF, SERVICES_PATH } from '@/lib/faise-tokyo'
import { COMPANY_LINKEDIN_URL, CONTACT_EMAIL, FOUNDER_LINKEDIN_URL, copyrightYear } from '@/lib/site'

// Faise Japan（英語サイト）共通の小さな部品。サーバーコンポーネント
export const wrap = 'mx-auto w-full max-w-[1480px] px-5 md:px-10'
export const pad = 'py-16 md:py-24'

// 「e-commerce」「founder-led」のような語が、見出しの中でハイフンの位置で改行されないようにする
export function keepHyphens(text: string) {
  return text.split(/(\S+-\S+)/).map((t, i) => (i % 2 ? <span key={i} className="whitespace-nowrap">{t}</span> : t))
}

type Tone = 'ink' | 'accent' | 'white' | 'outline' | 'outline-light'
const tones: Record<Tone, string> = {
  ink: 'bg-ink text-white hover:bg-accent',
  accent: 'bg-accent text-white hover:bg-accent-deep',
  white: 'bg-white text-ink hover:bg-paper',
  outline: 'border border-ink text-ink hover:bg-ink hover:text-white',
  'outline-light': 'border border-white/60 text-white hover:bg-white hover:text-ink',
}

export function Button({ href = BOOK_HREF, children, tone = 'accent', id, placement, lpEvent, arrow = false, plan, className = '' }: { href?: string; plan?: string; children: string; tone?: Tone; arrow?: boolean; id: string; placement: string; lpEvent?: LpEvent; className?: string }) {
  return (
    <TrackedAnchor href={href} ctaId={id} ctaText={children} placement={placement} lpEvent={lpEvent} plan={plan} className={`inline-flex min-h-[56px] items-center justify-center gap-2 px-7 py-4 text-center text-[17px] font-semibold leading-snug tracking-[-0.02em] transition-colors ${tones[tone]} ${className}`}>
      {children}
      {arrow && <span aria-hidden="true">↗</span>}
    </TrackedAnchor>
  )
}

// 見出しの最後に日本語をひとこと添える（飾りなので読み上げない）
export function Head({ children, jp, light = false, className = '' }: { children: ReactNode; jp?: string; light?: boolean; className?: string }) {
  return (
    <h2 className={`t-h2 ${className}`}>
      {children}
      {jp && <span aria-hidden="true" lang="ja" className={`ml-[0.9em] inline-block font-jp text-[15px] leading-none tracking-normal md:text-[20px] ${light ? 'text-white' : 'text-accent'}`}>{jp}</span>}
    </h2>
  )
}

export function TextLink({ href, children, light = false, id = 'text_link', placement = 'page', lpEvent, className = '' }: { href: string; children: string; light?: boolean; id?: string; placement?: string; lpEvent?: LpEvent; className?: string }) {
  return (
    <TrackedAnchor href={href} ctaId={id} ctaText={children} placement={placement} lpEvent={lpEvent} className={`group inline-flex min-h-[44px] items-center gap-2 text-[16px] font-medium underline decoration-1 underline-offset-[6px] transition-colors ${light ? 'text-white decoration-white/50 hover:decoration-white' : 'text-ink decoration-ink/35 hover:text-accent-deep hover:decoration-accent'} ${className}`}>
      {children}
      <span aria-hidden="true" className="transition-transform group-hover:translate-x-1 motion-reduce:transform-none">
        {href.startsWith('http') ? '↗' : '→'}
      </span>
    </TrackedAnchor>
  )
}

const col = 'space-y-3 text-[15px] text-white/75'
function FLink({ href, children }: { href: string; children: ReactNode }) {
  const cls = 'inline-block py-0.5 hover:text-white hover:underline underline-offset-4'
  return /^(http|mailto|#)/.test(href) ? (
    <a href={href} className={cls} {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener' } : {})}>
      {children}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {children}
    </Link>
  )
}

export function Footer({ bookHref = BOOK_HREF }: { bookHref?: string }) {
  const groups = [
    { h: 'Company', l: [['Work', CASES_PATH], ['Services', SERVICES_PATH], ['How we work', WAYS_HREF], ['About', `${LP_PATH}/about`], ['Founder', `${LP_PATH}/founder`], ['Agency partners', AGENCY_PATH]] },
    { h: 'Learn', l: [['Insights', GUIDES_PATH], ['FAQ', `${LP_PATH}/faq`], ['Market entry strategy', `${SERVICES_PATH}/japan-market-entry-strategy`], ['Social media in Japan', `${SERVICES_PATH}/social-media-marketing-japan`], ['K-beauty & cosmetics', `${LP_PATH}/industries/k-beauty-cosmetics-marketing`], ['Grow sales in Japan', `${LP_PATH}/grow-sales-in-japan`], ['Creator marketing in Japan', `${LP_PATH}/influencer-marketing`], ['3-minute overview', `${LP_PATH}/overview`], ['Reviews & reputation', `${LP_PATH}/reviews`]] },
    { h: 'Contact', l: [[CTA.contact, bookHref], [CONTACT_EMAIL, `mailto:${CONTACT_EMAIL}`], ['Haruto on LinkedIn', FOUNDER_LINKEDIN_URL], ['Faise on LinkedIn', COMPANY_LINKEDIN_URL]] },
  ]
  return (
    <footer className="on-dark bg-ink py-12 text-white md:py-16 print:hidden">
      <div className={wrap}>
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-12">
          <div className="col-span-2 lg:col-span-5">
            <p aria-hidden="true" className="t-num text-[clamp(56px,7vw,104px)]">Faise<br />Japan</p>
            <p className="mt-7 max-w-[20em] text-[17px] leading-[1.5] text-white/75">{BRAND_LINE}</p>
          </div>
          {groups.map((g) => (
            <nav key={g.h} aria-label={g.h} className="last:col-span-2 lg:col-span-2 lg:last:col-span-3">
              <p className="mb-4 text-[15px] font-medium">{g.h}</p>
              <ul className={col}>
                {g.l.map(([t, h]) => (
                  <li key={h + t}>
                    <FLink href={h}>{t}</FLink>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="mt-10 flex flex-col gap-3 border-t border-white/20 pt-6 text-[14px] text-white/65 md:flex-row md:justify-between">
          <p>Faise Japan is a brand of Faise Inc. (株式会社Faise), 4-18-25 Oi, Shinagawa-ku, Tokyo 140-0014, Japan.</p>
          <p className="flex gap-6">
            <Link href={`${LP_PATH}/privacy`} className="hover:text-white">Privacy</Link>
            <span>© {copyrightYear()} Faise Inc.</span>
          </p>
        </div>
      </div>
    </footer>
  )
}

export function FaqRows({ items, bare = false }: { items: { q: string; a: string }[]; bare?: boolean }) {
  return (
    <div className={bare ? '' : 'border-t border-line'}>
      {items.map((f) => (
        <details key={f.q} className="group border-b border-line">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-4 text-[17px] font-medium leading-[1.4] tracking-[-0.012em] hover:text-accent-deep [&::-webkit-details-marker]:hidden">
            {f.q}
            <span aria-hidden="true" className="relative mt-1.5 h-4 w-4 shrink-0">
              <span className="absolute left-0 top-[7px] h-[1.5px] w-4 bg-current" />
              <span className="absolute left-[7px] top-0 h-4 w-[1.5px] bg-current transition-transform group-open:rotate-90 group-open:opacity-0" />
            </span>
          </summary>
          <p className="max-w-[42em] pb-7 pr-8 text-[16px] leading-[1.65] text-mute">{f.a}</p>
        </details>
      ))}
    </div>
  )
}
