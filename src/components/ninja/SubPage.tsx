import type { Metadata } from 'next'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import NinjaHeader from '@/components/NinjaHeader'
import { ScrollFx, StickyCta } from '@/components/NinjaFx'
import { display, serif } from '@/lib/jl-fonts-en'
import { SITE_URL, ORG_ID } from '@/lib/site'
import { CTA_LABEL, CTA_SHORT, LP_PATH, NINJA_NAME, ninjaNav, ninjaPage, type NinjaPageKey } from '@/lib/japan-ninja'
import type { PageMeta } from '@/lib/ninja-detail'
import { CtaBand } from './sections'
import { CONTACT_HREF, NinjaFooter, container } from './ui'

// LAUNCH NINJA の下層ページ共通の枠：ヘッダー・パンくず・ページ見出し・問い合わせ帯・フッター・構造化データ
const OG = '/og/launch-ninja.jpg'

const resolve = (page: NinjaPageKey | PageMeta): PageMeta => (typeof page === 'string' ? ninjaPage(page) : page)

export function subPageMetadata(key: NinjaPageKey | PageMeta): Metadata {
  const p = resolve(key)
  return {
    title: { absolute: p.title },
    description: p.description,
    alternates: { canonical: p.path },
    openGraph: { title: p.title, description: p.description, type: 'website', locale: 'en_US', url: `${SITE_URL}${p.path}`, siteName: 'Faise Inc.', images: [{ url: OG, width: 1200, height: 630, alt: NINJA_NAME }] },
    twitter: { card: 'summary_large_image', title: p.title, description: p.description, images: [OG] },
    icons: { icon: [{ url: '/images/japan-ninja/launch-ninja-icon.svg', type: 'image/svg+xml' }, { url: '/images/japan-ninja/launch-ninja-icon-192.png', sizes: '192x192', type: 'image/png' }], apple: '/images/japan-ninja/launch-ninja-apple.png' },
  }
}

export default function SubPage({
  page,
  lead,
  ld = [],
  pageType = 'WebPage',
  children,
}: {
  page: NinjaPageKey | PageMeta
  lead: string
  ld?: Record<string, unknown>[]
  pageType?: string
  children: React.ReactNode
}) {
  const p = resolve(page)
  const url = `${SITE_URL}${p.path}`
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': pageType,
        '@id': `${url}#webpage`,
        url,
        name: p.title,
        description: p.description,
        inLanguage: 'en',
        dateModified: '2026-12-15',
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': `${SITE_URL}${LP_PATH}#service` },
        publisher: { '@id': ORG_ID },
        breadcrumb: { '@id': `${url}#breadcrumb` },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Faise', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: NINJA_NAME, item: `${SITE_URL}${LP_PATH}` },
          ...(p.parent ? [{ '@type': 'ListItem', position: 3, name: p.parent.name, item: `${SITE_URL}${p.parent.path}` }] : []),
          { '@type': 'ListItem', position: p.parent ? 4 : 3, name: p.crumb, item: url },
        ],
      },
      ...ld,
    ],
  }

  return (
    <main className={`${display.variable} ${serif.variable} bg-white text-sumi`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }} />
      <ScrollFx />
      <NinjaHeader home={LP_PATH} links={ninjaNav} ctaHref={CONTACT_HREF} ctaLabel={CTA_LABEL} ctaShort={CTA_SHORT} altHref="/" />

      {/* ページ見出し */}
      <header className="relative overflow-hidden bg-[#141A2E] pb-14 pt-28 text-white md:pb-20 md:pt-36">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-seigaiha-light" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_30%,rgba(210,73,43,0.28),transparent_60%)]" />
        <div className={`${container} relative`}>
          <nav aria-label="breadcrumb" className="flex flex-wrap items-center gap-2 text-[12.5px] tracking-[0.04em] text-white/70">
            <Link href={LP_PATH} className="hover:text-white">
              {NINJA_NAME}
            </Link>
            <ChevronRight size={13} strokeWidth={1.5} aria-hidden="true" />
            {p.parent && (
              <>
                <Link href={p.parent.path} className="hover:text-white">
                  {p.parent.name}
                </Link>
                <ChevronRight size={13} strokeWidth={1.5} aria-hidden="true" />
              </>
            )}
            <span aria-current="page" className="text-white">
              {p.crumb}
            </span>
          </nav>
          <h1 className="mt-6 max-w-[22em] font-mincho text-[clamp(30px,6.4vw,54px)] font-bold leading-[1.2]">{p.h1}</h1>
          <p className="mt-6 max-w-[44em] text-[16px] leading-[1.85] text-white/85 md:text-[17px]">{lead}</p>
        </div>
      </header>

      {children}

      <CtaBand />
      <NinjaFooter />
      <StickyCta href={CONTACT_HREF} label={CTA_LABEL} external={false} />
    </main>
  )
}
