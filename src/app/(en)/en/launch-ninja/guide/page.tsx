import type { Metadata } from 'next'
import Link from 'next/link'
import { display, serif } from '@/lib/jl-fonts-en'
import { GuideNav, GuideBreadcrumb, FitCheckBox, Footer } from '@/components/views/JapanGuideParts'
import Image from 'next/image'
import GuideCardPhoto from '@/components/guide/GuideCardPhoto'
import TypographicCover, { coverVariant } from '@/components/guide/TypographicCover'
import { GUIDE_BASE, guideCoverAsset, isTypographicCover, japanGuides } from '@/lib/japan-guides'
import { JAPAN_LAUNCH_PATH_EN } from '@/lib/japan-launch'
import { SITE_URL } from '@/lib/site'

const title = 'Guides to Marketing and Selling in Japan for Overseas Brands | Faise'
const description =
  'Practical guides for overseas brands from LAUNCH NINJA by Faise, a Tokyo-based marketing agency: marketing in Japan, choosing a marketing agency, selling on Amazon Japan, localization, PSE and Giteki, Japan market entry, influencer marketing and launching a beauty brand in Japan.'
const OG = '/og/launch-ninja.jpg'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: GUIDE_BASE },
  openGraph: { title, description, type: 'website', locale: 'en_US', url: `${SITE_URL}${GUIDE_BASE}`, siteName: 'Faise Inc.', images: [{ url: OG, width: 1200, height: 630, alt: title }] },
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
        { '@type': 'ListItem', position: 1, name: 'LAUNCH NINJA by Faise', item: `${SITE_URL}${JAPAN_LAUNCH_PATH_EN}` },
        { '@type': 'ListItem', position: 2, name: 'Guides', item: `${SITE_URL}${GUIDE_BASE}` },
      ],
    },
  ],
}

export default function JapanGuideIndex() {
  return (
    <main className={`${display.variable} ${serif.variable} bg-white text-[#111]`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <GuideNav />
      <section className="pt-28 pb-16 md:pt-40 md:pb-24">
        <div className="mx-auto w-full max-w-[860px] px-6 md:px-10">
          <GuideBreadcrumb />
          <p className="flex items-center gap-3 font-inter text-[11px] md:text-[12px] font-medium tracking-[0.28em] uppercase text-brand">
            <span className="block h-px w-7 bg-gradient-to-r from-brand-sky to-brand" />
            Japan Guide
          </p>
          <h1 className="mt-5 text-[clamp(26px,4.6vw,42px)] font-medium leading-[1.35]">Guides to marketing and selling in Japan</h1>
          <p className="mt-6 text-[16px] leading-[1.9] text-[#444]">{description}</p>
          <div className="mt-10 rounded-md border border-[#e6e4df] bg-[#faf8f6] p-5">
            <h2 className="font-mincho text-[18px] font-bold">Latest guides</h2>
            <ul className="mt-3 space-y-3 text-[15px] leading-[1.7] text-[#444]">
              <li>
                <Link href={`${GUIDE_BASE}/japanese-instagram-marketing-overseas-brands`} className="font-medium text-beni underline underline-offset-4">
                  Instagram marketing in Japan for overseas brands
                </Link>
                {' '}— accounts, localization, creators and ads for brands selling into Japan.
              </li>
              <li>
                <Link href={`${GUIDE_BASE}/yogibo-japan-success-case`} className="font-medium text-beni underline underline-offset-4">
                  How Yogibo won in Japan
                </Link>
                {' '}— what a public record of one product’s expansion in Japan shows.
              </li>
            </ul>
          </div>
          <ul className="mt-12 grid gap-6 md:grid-cols-3 md:gap-7">
            {japanGuides.map((g) => {
              const c = guideCoverAsset(g)
              return (
                <li key={g.slug}>
                  {g.thumbnail ? (
                    <Link href={`${GUIDE_BASE}/${g.slug}`} className="group block h-full overflow-hidden rounded-md border border-[#e6e4df] bg-white transition-shadow hover:shadow-[0_14px_30px_-20px_rgba(20,24,40,0.45)]">
                      <GuideCardPhoto src={g.thumbnail.src} sizes="(min-width: 768px) 270px, 100vw" />
                      <div className="p-4">
                        <p className="font-inter text-[10px] font-semibold uppercase tracking-[0.2em] text-beni">LAUNCH NINJA</p>
                        <h2 className="mt-1.5 text-[17px] font-medium leading-[1.5] group-hover:text-beni md:text-[18px]">{g.h1}</h2>
                        <p className="mt-2 line-clamp-3 text-[14px] leading-[1.8] text-[#666]">{g.description}</p>
                      </div>
                    </Link>
                  ) : (
                    <Link href={`${GUIDE_BASE}/${g.slug}`} className="group block">
                      {isTypographicCover(g.cover) ? (
                        <TypographicCover variant={coverVariant(g.slug)} className="rounded-sm ring-1 ring-sumi/10">
                          <p className="font-inter text-[10px] font-semibold uppercase tracking-[0.2em] text-beni">Launch Ninja</p>
                          <p className="font-mincho text-[15px] font-bold leading-[1.35] text-sumi">{g.h1}</p>
                        </TypographicCover>
                      ) : (
                        <div className="relative aspect-[3/2] overflow-hidden rounded-sm bg-[#f3f1ec]">
                          <Image src={c.src} alt={c.alt} fill sizes="(min-width: 768px) 270px, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                        </div>
                      )}
                      <h2 className="mt-4 text-[17px] font-medium leading-[1.5] group-hover:text-beni md:text-[18px]">{g.h1}</h2>
                      <p className="mt-2 text-[14px] leading-[1.8] text-[#666]">{g.description}</p>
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
