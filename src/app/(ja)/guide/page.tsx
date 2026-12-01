import type { Metadata } from 'next'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import Nav from '@/components/Nav'
import CTA from '@/components/CTA'
import { MARKETING_GUIDE_BASE as BASE, marketingGuides as guides } from '@/lib/marketing-guides'
import { SITE_URL } from '@/lib/site'

const title = 'マーケティングガイド｜マーケティング会社の選び方・依頼先の比較 | 株式会社Faise'
const description =
  'マーケティングを依頼するならどこがいいか。マーケティング会社の選び方、依頼先の種類と違い、インフルエンサーマーケティング会社の選び方などを、東京のマーケティング会社・株式会社Faiseが解説します。'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: BASE },
  openGraph: {
    title,
    description,
    type: 'website',
    locale: 'ja_JP',
    url: `${SITE_URL}${BASE}`,
    siteName: '株式会社Faise',
    images: [{ url: '/og/home.jpg', width: 1200, height: 630, alt: 'マーケティングガイド' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: ['/og/home.jpg'] },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'CollectionPage',
      '@id': `${SITE_URL}${BASE}#page`,
      name: 'マーケティングガイド',
      description,
      url: `${SITE_URL}${BASE}`,
      inLanguage: 'ja',
      hasPart: guides.map((g) => ({ '@id': `${SITE_URL}${BASE}/${g.slug}#article` })),
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'ホーム', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'マーケティングガイド', item: `${SITE_URL}${BASE}` },
      ],
    },
  ],
}

export default function GuideIndex() {
  return (
    <main className="bg-white text-[#111]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Nav base="/" />
      <section className="pt-28 pb-16 md:pt-40 md:pb-24">
        <div className="mx-auto w-full max-w-[1000px] px-6 md:px-10">
          <nav aria-label="breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-[12.5px] tracking-[0.04em] text-[#777]">
            <Link href="/" className="hover:text-brand">ホーム</Link>
            <ChevronRight size={13} strokeWidth={1.5} aria-hidden="true" />
            <span aria-current="page" className="text-[#111]">マーケティングガイド</span>
          </nav>
          <p className="flex items-center gap-3 font-inter text-[11px] md:text-[12px] font-medium tracking-[0.28em] uppercase text-brand">
            <span className="block h-px w-7 bg-gradient-to-r from-brand-sky to-brand" />
            Marketing Guide
          </p>
          <h1 className="mt-5 text-[clamp(26px,4.6vw,42px)] font-medium leading-[1.5] tracking-[0.02em]">マーケティングガイド</h1>
          <p className="mt-6 text-[15px] leading-[2.05] tracking-[0.03em] text-[#444]">{description}</p>
          <ul className="mt-12 grid gap-6 sm:grid-cols-2">
            {guides.map((g) => (
              <li key={g.slug}>
                <Link href={`${BASE}/${g.slug}`} className="group block h-full overflow-hidden rounded-md border border-[#e6e9f0] transition-shadow hover:shadow-[0_14px_30px_-20px_rgba(20,24,92,0.45)]">
                  <img src={g.eyecatch} alt="" width={1200} height={630} className="w-full" />
                  <div className="p-5">
                    <p className="text-[11.5px] font-medium tracking-[0.04em] text-brand">{g.category}</p>
                    <h2 className="mt-1.5 text-[16.5px] font-medium leading-[1.65] tracking-[0.02em] group-hover:text-brand">{g.h1}</h2>
                    <p className="mt-2.5 line-clamp-3 text-[13px] leading-[1.85] text-[#666]">{g.description}</p>
                    <p className="mt-3 text-[12px] tracking-[0.04em] text-[#999]">{g.updated.replace(/-/g, '.')} 更新</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-10 text-[14px] leading-[1.9] text-[#555]">
            美容クリニックの方は<Link href="/clinic/guide" className="text-brand underline underline-offset-4">美容クリニックの集客ガイド</Link>、海外ブランドの方は<Link href="/en/launch-ninja/guide" className="text-brand underline underline-offset-4">Japan marketing guides（英語）</Link>もご覧ください。
          </p>
        </div>
      </section>
      <CTA />
    </main>
  )
}
