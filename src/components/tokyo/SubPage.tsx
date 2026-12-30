import { zhAlternates } from '@/lib/zh-paths'
import Backdrop, { backdropHost, type BackdropName } from './Backdrop'
import type { Metadata } from 'next'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { BRAND, LP_PATH, casePath, orderedCases } from '@/lib/faise-tokyo'
import type { PageMeta } from '@/lib/tokyo-pages'
import { ORG_ID, SITE_URL } from '@/lib/site'
import { photos, type Photo } from '@/lib/tokyo-photos'
import { PhotoFill } from './CaseVisual'
import { FinalCta, OG_IMAGE } from './Home'
import Header from './Header'
import { Footer, keepHyphens, wrap } from './ui'

// Faise Japan の下層ページ共通の枠：ヘッダー・パンくず・見出し・問い合わせ・フッター・構造化データと、本文の部品
export function subPageMetadata(p: PageMeta): Metadata {
  return {
    title: { absolute: p.title },
    description: p.description,
    alternates: { canonical: p.path, languages: zhAlternates(p.path) },
    openGraph: { title: p.title, description: p.description, type: 'website', locale: 'en_US', url: `${SITE_URL}${p.path}`, siteName: BRAND, images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: BRAND }] },
    twitter: { card: 'summary_large_image', title: p.title, description: p.description, images: [OG_IMAGE] },
  }
}

export const faqLd = (url: string, items: { q: string; a: string }[]) => ({
  '@type': 'FAQPage',
  '@id': `${url}#faq`,
  mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
})

export function Breadcrumb({ items }: { items: { name: string; path: string }[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap gap-x-2 text-[14px] text-mute">
        {items.map((c, i) => (
          <li key={c.path} className="flex gap-2">
            {i > 0 && <span aria-hidden="true">/</span>}
            {i < items.length - 1 ? (
              <Link href={c.path} className="hover:text-ink hover:underline">
                {c.name}
              </Link>
            ) : (
              <span aria-current="page" className="text-ink">
                {c.name}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}

// 下層ページの見出しに添える写真（イメージ）。事例は本文ですぐ実物を見せるので付けない
const heroPhoto: Record<string, Photo> = {
  [`${LP_PATH}/about`]: photos.city,
  [`${LP_PATH}/faq`]: photos.shop,
  [`${LP_PATH}/reviews`]: photos.tower,
  [`${LP_PATH}/influencer-marketing`]: photos.creator,
  [`${LP_PATH}/services/japanese-localization`]: photos.shop,
  [`${LP_PATH}/services/japan-ads-management`]: photos.crew,
  [`${LP_PATH}/services/japan-pr-crowdfunding`]: photos.gadget,
  [`${LP_PATH}/services/amazon-japan-rakuten`]: photos.power,
  [`${LP_PATH}/services/japan-market-entry-strategy`]: photos.desk,
  [`${LP_PATH}/services/social-media-marketing-japan`]: photos.social,
  [`${LP_PATH}/industries/k-beauty-cosmetics-marketing`]: photos.creator,
  [`${LP_PATH}/grow-sales-in-japan`]: photos.shop,
  '/en/agency-partners': photos.tower,
}

// 下層ページの冒頭に敷く水墨画。見出しの右の空いた場所に置き、写真の下にもぐらせる
const HERO_RIGHT = 'right-0 top-[72px] w-[125%] max-w-[900px] opacity-[.16] md:w-[60%]'
const heroBackdrop: Record<string, { name: BackdropName; className: string }> = {
  [`${LP_PATH}/about`]: { name: 'fuji', className: `${HERO_RIGHT} lg:opacity-90` },
  [`${LP_PATH}/services`]: { name: 'tokyo', className: `${HERO_RIGHT} lg:opacity-70 [mask-image:linear-gradient(to_right,transparent,black_30%)]` },
  [`${LP_PATH}/influencer-marketing`]: { name: 'sakura', className: `${HERO_RIGHT} lg:opacity-60 -scale-x-100` },
  [`${LP_PATH}/services/japanese-localization`]: { name: 'alley', className: `${HERO_RIGHT} lg:opacity-30` },
  [`${LP_PATH}/services/japan-ads-management`]: { name: 'waves', className: `${HERO_RIGHT} lg:opacity-40 [mask-image:linear-gradient(to_right,transparent,black_30%)]` },
  [`${LP_PATH}/services/japan-pr-crowdfunding`]: { name: 'fuji', className: `${HERO_RIGHT} lg:opacity-90` },
  [`${LP_PATH}/services/amazon-japan-rakuten`]: { name: 'pine', className: `${HERO_RIGHT} lg:opacity-60` },
  [`${LP_PATH}/services/japan-market-entry-strategy`]: { name: 'fuji', className: `${HERO_RIGHT} lg:opacity-70` },
  [`${LP_PATH}/services/social-media-marketing-japan`]: { name: 'sakura', className: `${HERO_RIGHT} lg:opacity-50` },
  [`${LP_PATH}/industries/k-beauty-cosmetics-marketing`]: { name: 'sakura', className: `${HERO_RIGHT} lg:opacity-55` },
  [`${LP_PATH}/grow-sales-in-japan`]: { name: 'waves', className: `${HERO_RIGHT} lg:opacity-40` },
}

// 事例ページの冒頭：左に見出し、右に画面の端まで届く大きな画像。画像は切らない
function CaseHero({ crumbs, h1, lead, extra, media }: { crumbs: { name: string; path: string }[]; h1: string; lead?: string; extra?: ReactNode; media: ReactNode }) {
  return (
    <header className="bg-paper pt-[96px] lg:grid lg:grid-cols-12 lg:items-center lg:pt-[72px]">
      <div className="px-5 pb-10 md:px-10 lg:col-span-5 lg:py-12 lg:pl-[max(40px,calc((100vw-1480px)/2+40px))] lg:pr-10">
        <Breadcrumb items={crumbs} />
        {extra}
        <h1 className="mt-4 text-balance text-[clamp(40px,10.5vw,72px)] font-head leading-[0.98] lg:text-[clamp(42px,4.3vw,76px)]">{keepHyphens(h1)}</h1>
        {lead && <p className="t-lead mt-6 max-w-[34em] text-[#3D3D3D]">{lead}</p>}
      </div>
      <div className="lg:col-span-7 lg:self-stretch">{media}</div>
    </header>
  )
}

export default function SubPage({ page: p, lead, ld = [], pageType = 'WebPage', cta = true, heroExtra, hero, bookHref, finalCopy, mainEntity, children }: { bookHref?: string; finalCopy?: { h2: string; body: string }; mainEntity?: string; page: PageMeta; lead?: string; ld?: Record<string, unknown>[]; pageType?: string; cta?: boolean; heroExtra?: ReactNode; hero?: ReactNode; children: ReactNode }) {
  const url = `${SITE_URL}${p.path}`
  const crumbs = [{ name: BRAND, path: LP_PATH }, ...(p.parent ? [p.parent] : []), { name: p.crumb, path: p.path }]
  const photo = heroPhoto[p.path]
  const drop = heroBackdrop[p.path]
  // 下層ページに問い合わせフォームがあるときは、ヘッダーの Get in Touch を同じページのフォームへ進める
  const formHref = bookHref ?? (cta ? '#book' : undefined)
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': pageType, '@id': `${url}#webpage`, url, name: p.title, description: p.description, inLanguage: 'en', isPartOf: { '@id': `${SITE_URL}/#website` }, about: { '@id': `${SITE_URL}${LP_PATH}#service` }, publisher: { '@id': ORG_ID }, breadcrumb: { '@id': `${url}#breadcrumb` }, ...(mainEntity && { mainEntity: { '@id': mainEntity } }) },
      { '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`, itemListElement: [{ name: 'Faise Inc.', path: '' }, ...crumbs].map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: `${SITE_URL}${c.path}` })) },
      ...ld,
    ],
  }
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }} />
      <Header bookHref={formHref} />
      <main id="main" className="bg-white text-ink">
        {hero ? <CaseHero crumbs={crumbs} h1={p.h1} lead={lead} extra={heroExtra} media={hero} /> : <header className={`${backdropHost} bg-paper pt-[96px] md:pt-[128px] print:py-12 ${photo ? '' : 'pb-14 md:pb-20'}`}>
          {drop && <Backdrop name={drop.name} className={drop.className} sizes="(min-width: 1024px) 60vw, 50vw" />}
          <div className={wrap}>
            <Breadcrumb items={crumbs} />
            <h1 className="mt-7 max-w-[13em] text-balance text-[clamp(42px,6.6vw,104px)] font-head leading-[0.96]">{keepHyphens(p.h1)}</h1>
            {lead && <p className="t-lead mt-7 max-w-[42em] text-[#3D3D3D]">{keepHyphens(lead)}</p>}
            {heroExtra}
            {photo && (
              <div className="relative mt-10 h-[240px] overflow-hidden sm:h-[380px] md:mt-14 lg:h-[520px] print:hidden">
                <PhotoFill p={photo} priority sizes="(min-width: 1480px) 1400px, 100vw" />
              </div>
            )}
          </div>
        </header>}
        {children}
        {cta && (
          <div className="print:hidden">
            <FinalCta copy={finalCopy} />
          </div>
        )}
      </main>
      <Footer bookHref={formHref} />
    </>
  )
}

// 左に見出し、右に本文の1段
export function Block({ id, title, children, tint = false, backdrop }: { backdrop?: ReactNode; id?: string; title: string; children: ReactNode; tint?: boolean }) {
  return (
    <section id={id} className={`py-14 md:py-24 print:break-inside-avoid print:py-9 ${tint ? 'bg-paper' : 'bg-white'} ${backdrop ? backdropHost : ''}`}>
      {backdrop}
      <div className={`${wrap} grid gap-7 lg:grid-cols-12`}>
        <h2 className="text-balance text-[clamp(28px,3.1vw,46px)] font-head leading-[1.02] lg:col-span-4">{title}</h2>
        <div className="text-[17px] leading-[1.65] text-[#2B2B2A] lg:col-span-8">{children}</div>
      </div>
    </section>
  )
}

export function Lines({ items, two = false }: { items: string[]; two?: boolean }) {
  return (
    <ul className={`border-t-2 border-ink text-[18px] ${two ? 'sm:grid sm:grid-cols-2 sm:gap-x-8' : ''}`}>
      {items.map((t) => (
        <li key={t} className="border-b border-line py-4 leading-[1.45] text-ink">
          {t}
        </li>
      ))}
    </ul>
  )
}

export function Steps({ items }: { items: { title: string; body: string }[] }) {
  return (
    <ol className="border-t-2 border-ink">
      {items.map((s) => (
        <li key={s.title} className="grid gap-1 border-b border-line py-5 sm:grid-cols-[1fr_1.7fr] sm:gap-8">
          <h3 className="text-[19px] font-head leading-[1.35] !tracking-[-0.02em] text-ink">{s.title}</h3>
          <p className="text-[16px] leading-[1.6] text-mute">{s.body}</p>
        </li>
      ))}
    </ol>
  )
}

export function Stats({ items }: { items: { value: string; label: string }[] }) {
  return (
    <dl className={`grid gap-x-8 gap-y-10 ${items.length === 3 ? 'grid-cols-2 sm:grid-cols-[auto_auto_auto] sm:justify-between' : 'grid-cols-2'}`}>
      {items.map((s) => (
        <div key={s.label} className="flex flex-col-reverse justify-end">
          <dt className="mt-3 max-w-[15em] text-[16px] leading-[1.4] text-mute">{s.label}</dt>
          <dd className="t-num text-[clamp(40px,4.6vw,68px)] text-ink">{s.value}</dd>
        </div>
      ))}
    </dl>
  )
}

export function LinkRows({ items }: { items: { title: string; body?: string; href: string }[] }) {
  return (
    <ul className="border-t-2 border-ink">
      {items.map((l) => (
        <li key={l.href + l.title} className="border-b border-line">
          <Link href={l.href} className="group grid gap-1 py-5 sm:grid-cols-[1fr_1.4fr_24px] sm:gap-8">
            <span className="text-[19px] font-head leading-[1.35] !tracking-[-0.02em] text-ink group-hover:text-accent-deep">{l.title}</span>
            <span className="text-[16px] leading-[1.55] text-mute">{l.body}</span>
            <span aria-hidden="true" className="hidden text-[20px] text-ink group-hover:text-accent-deep sm:block">
              →
            </span>
          </Link>
        </li>
      ))}
    </ul>
  )
}

export function Facts({ items }: { items: { k: string; v: string }[] }) {
  return (
    <dl className="border-t-2 border-ink">
      {items.map((c) => (
        <div key={c.k} className="grid gap-1 border-b border-line py-4 sm:grid-cols-[180px_1fr]">
          <dt className="text-mute">{c.k}</dt>
          <dd className="text-ink">{c.v}</dd>
        </div>
      ))}
    </dl>
  )
}

export const caseLinks = (exclude?: string) => orderedCases().filter((c) => c.slug !== exclude).map((c) => ({ title: c.name, body: c.headline, href: casePath(c.slug) }))
