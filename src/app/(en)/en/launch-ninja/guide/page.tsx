import type { Metadata } from 'next'
import Link from 'next/link'
import { BRAND, LP_PATH } from '@/lib/faise-tokyo'
import { GuideNav, GuideBreadcrumb, FitCheckBox, Footer } from '@/components/views/JapanGuideParts'
import Image from 'next/image'
import GuideCardPhoto from '@/components/guide/GuideCardPhoto'
import TypographicCover, { coverVariant } from '@/components/guide/TypographicCover'
import { GUIDE_BASE, guideCoverAsset, isTypographicCover, japanGuides } from '@/lib/japan-guides'
import { SITE_URL } from '@/lib/site'

const title = 'Guides to Marketing and Selling in Japan for Overseas Brands | Faise Tokyo'
const description =
  'Practical guides for overseas brands from Faise Tokyo, a Tokyo-based marketing team: marketing in Japan, choosing a marketing agency, selling on Amazon Japan, localization, PSE and Giteki, Japan market entry, influencer marketing and launching a beauty brand in Japan.'
const OG = '/og/faise-tokyo.jpg'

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
      <section className="pt-28 pb-16 md:pt-40 md:pb-24">
        <div className="mx-auto w-full max-w-[1400px] px-5 md:px-10">
          <GuideBreadcrumb />
          <h1 className="max-w-[15em] text-balance text-[clamp(36px,5.2vw,76px)] font-semibold leading-[1.04] tracking-[-0.042em]">Guides to marketing and selling in Japan</h1>
          <p className="t-lead mt-7 max-w-[42em] text-[#3D3D3D]">{description}</p>
          <ul className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {japanGuides.map((g) => {
              const c = guideCoverAsset(g)
              return (
                <li key={g.slug}>
                  {g.thumbnail ? (
                    <Link href={`${GUIDE_BASE}/${g.slug}`} className="group block">
                      <GuideCardPhoto src={g.thumbnail.src} sizes="(min-width: 1024px) 430px, (min-width: 640px) 50vw, 100vw" />
                      <div className="pt-4">
                        <h2 className="text-[20px] font-semibold leading-[1.3] tracking-[-0.02em] group-hover:text-accent">{g.h1}</h2>
                        <p className="mt-2 line-clamp-3 text-[15px] leading-[1.6] text-mute">{g.description}</p>
                      </div>
                    </Link>
                  ) : (
                    <Link href={`${GUIDE_BASE}/${g.slug}`} className="group block">
                      {isTypographicCover(g.cover) ? (
                        <TypographicCover variant={coverVariant(g.slug)} >
                          <p className="text-[14px] font-medium">{BRAND}</p>
                          <p className="text-[20px] font-semibold leading-[1.2] tracking-[-0.025em]">{g.h1}</p>
                        </TypographicCover>
                      ) : (
                        <div className="relative aspect-[3/2] overflow-hidden bg-paper">
                          <Image src={c.src} alt={c.alt} fill sizes="(min-width: 1024px) 430px, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                        </div>
                      )}
                      <h2 className="mt-4 text-[20px] font-semibold leading-[1.3] tracking-[-0.02em] group-hover:text-accent">{g.h1}</h2>
                      <p className="mt-2 line-clamp-3 text-[15px] leading-[1.6] text-mute">{g.description}</p>
                    </Link>
                  )}
                </li>
              )
            })}
          </ul>
          <FitCheckBox />
        </div>
      </section>
      <Footer />
    </main>
  )
}
