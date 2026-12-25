import type { Metadata } from 'next'
import Link from 'next/link'
import { BOOK_HREF, BRAND, LP_PATH } from '@/lib/faise-tokyo'
import { GuideNav, GuideBreadcrumb, FitCheckBox, Footer } from '@/components/views/JapanGuideParts'
import GuideCardPhoto from '@/components/guide/GuideCardPhoto'
import { guideGoals, guidePhoto, guidesFor } from '@/lib/guide-goals'
import { GUIDE_BASE, japanGuides } from '@/lib/japan-guides'
import { SITE_URL } from '@/lib/site'

const title = 'Guides to Marketing and Selling in Japan for Overseas Brands | Faise Japan'
const description =
  'Practical guides for overseas brands from Faise Japan, a Tokyo-based marketing team: marketing in Japan, choosing a marketing agency, selling on Amazon Japan, localization, PSE and Giteki, Japan market entry, influencer marketing and launching a beauty brand in Japan.'
const OG = '/og/faise-japan.jpg'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: GUIDE_BASE },
  openGraph: { title, description, type: 'website', locale: 'en_US', url: `${SITE_URL}${GUIDE_BASE}`, siteName: BRAND, images: [{ url: OG, width: 1200, height: 630, alt: title }] },
  twitter: { card: 'summary_large_image', title, description, images: [OG] },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'CollectionPage',
      '@id': `${SITE_URL}${GUIDE_BASE}#page`,
      name: 'Guides to marketing and selling in Japan',
      description,
      url: `${SITE_URL}${GUIDE_BASE}`,
      inLanguage: 'en',
      hasPart: japanGuides.map((g) => ({ '@id': `${SITE_URL}${GUIDE_BASE}/${g.slug}#article` })),
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: BRAND, item: `${SITE_URL}${LP_PATH}` },
        { '@type': 'ListItem', position: 2, name: 'Insights', item: `${SITE_URL}${GUIDE_BASE}` },
      ],
    },
  ],
}

export default function JapanGuideIndex() {
  return (
    <main id="main" className="bg-white text-ink">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <GuideNav />
      <section className="pb-16 pt-28 md:pb-24 md:pt-40">
        <div className="mx-auto w-full max-w-[1400px] px-5 md:px-10">
          <GuideBreadcrumb />
          <h1 className="max-w-[15em] text-balance font-head text-[clamp(36px,5.2vw,76px)] leading-[1.04]">Guides to marketing and selling in Japan</h1>

          {/* 目的を選ぶと、下のその目的の記事へ移動する */}
          <nav aria-labelledby="goal-title" className="mt-10 md:mt-14">
            <h2 id="goal-title" className="text-[20px] font-bold tracking-[-0.02em] md:text-[24px]">What do you want to do in Japan?</h2>
            <ul className="mt-4 grid border-l border-t border-line md:mt-5 md:grid-cols-2 lg:grid-cols-4">
              {guideGoals.map((x) => (
                <li key={x.id} className="border-b border-r border-line">
                  <a href={`#${x.id}`} className="group flex h-full items-center justify-between gap-4 px-4 py-3.5 transition-colors hover:bg-ink hover:text-white md:min-h-[148px] md:flex-col md:items-start md:p-5">
                    <span className="text-[17px] font-semibold leading-[1.25] tracking-[-0.02em] md:text-[21px]">{x.pick}</span>
                    <span className="flex shrink-0 items-center gap-3 text-[14px] text-mute group-hover:text-white md:w-full md:justify-between md:text-[15px]">
                      {guidesFor(x.id).length} guides <span aria-hidden="true" className="text-accent group-hover:text-white">↓</span>
                    </span>
                  </a>
                </li>
              ))}
              <li className="border-b border-r border-line">
                <Link href={BOOK_HREF} className="flex h-full items-center justify-between gap-4 bg-accent px-4 py-3.5 text-white transition-colors hover:bg-accent-deep md:min-h-[148px] md:flex-col md:items-start md:p-5">
                  <span className="text-[17px] font-semibold leading-[1.25] tracking-[-0.02em] md:text-[21px]">Not sure where to start?</span>
                  <span className="flex shrink-0 items-center gap-3 text-[14px] md:w-full md:justify-between md:text-[15px]">Ask our Tokyo team <span aria-hidden="true">→</span></span>
                </Link>
              </li>
            </ul>
          </nav>

          {guideGoals.map((x) => (
            <section key={x.id} id={x.id} aria-labelledby={`${x.id}-title`} className="mt-14 scroll-mt-20 border-t-2 border-ink pt-6 md:mt-20 md:scroll-mt-24 md:pt-8 lg:grid lg:grid-cols-[minmax(0,3fr)_minmax(0,9fr)] lg:gap-10">
              <div className="lg:sticky lg:top-28 lg:self-start">
                <h2 id={`${x.id}-title`} className="text-balance font-head text-[clamp(27px,2.5vw,38px)] leading-[1.08]">{x.title}</h2>
                <p className="mt-2.5 max-w-[24em] text-[16px] leading-[1.5] text-mute md:text-[17px]">{x.text}</p>
              </div>
              <ul className="mt-6 grid gap-5 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-10 lg:mt-0 xl:grid-cols-3">
                {guidesFor(x.id).map((g) => (
                  <li key={g.slug}>
                    {/* スマホは写真を左に小さく置き、見出しを続けて見比べられるようにする */}
                    <Link href={`${GUIDE_BASE}/${g.slug}`} className="group grid grid-cols-[116px_minmax(0,1fr)] items-start gap-4 sm:block">
                      <GuideCardPhoto src={guidePhoto(g).src} sizes="(min-width: 1280px) 320px, (min-width: 640px) 50vw, 232px" />
                      <div className="sm:pt-3.5">
                        {g.slug === x.start && <p className="mb-1 text-[14px] font-semibold leading-none text-accent-deep sm:mb-1.5">Start here</p>}
                        <h3 className="font-head text-[17px] leading-[1.25] !tracking-[-0.02em] group-hover:text-accent sm:text-[19px] sm:leading-[1.3]">{g.h1}</h3>
                        <p className="mt-2 hidden text-[15px] leading-[1.55] text-mute sm:line-clamp-2">{g.description}</p>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
          <FitCheckBox />
        </div>
      </section>
      <Footer />
    </main>
  )
}
