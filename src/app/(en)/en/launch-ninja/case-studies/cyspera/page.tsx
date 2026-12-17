import Link from 'next/link'
import SubPage, { subPageMetadata } from '@/components/ninja/SubPage'
import { CaseSection, GuidesList } from '@/components/ninja/sections'
import { cyspera, ninjaPage } from '@/lib/japan-ninja'
import { SITE_URL, ORG_ID } from '@/lib/site'

// 実績：Cyspera（scientis）の日本展開。LP では要約、ここで全文と実際のクリエイター投稿
export const metadata = subPageMetadata('case')

export default function Page() {
  const p = ninjaPage('case')
  const url = `${SITE_URL}${p.path}`
  const ld = [
    {
      '@type': 'Article',
      '@id': `${url}#article`,
      headline: p.h1,
      description: p.description,
      url,
      mainEntityOfPage: url,
      inLanguage: 'en',
      dateModified: '2026-12-17',
      image: `${SITE_URL}/images/japan-ninja/web/case-cyspera.webp`,
      author: { '@id': ORG_ID },
      publisher: { '@id': ORG_ID },
      about: [
        { '@type': 'Brand', name: 'Cyspera' },
        { '@type': 'Organization', name: 'scientis' },
      ],
    },
  ]
  return (
    <SubPage page="case" ld={ld} lead={cyspera.lead}>
      <CaseSection full />
      <section className="bg-white py-20">
        <p className="mx-auto mb-10 max-w-[42em] px-5 text-center text-[15px] leading-[1.75] text-[#444]">
          Planning a beauty or skincare launch in Japan? Read our step-by-step guide:{' '}
          <Link href="/en/launch-ninja/guide/launch-beauty-brand-japan" className="font-semibold text-beni underline underline-offset-4">
            How to launch a beauty or skincare brand in Japan
          </Link>
          .
        </p>
        <GuidesList limit={4} />
      </section>
    </SubPage>
  )
}
