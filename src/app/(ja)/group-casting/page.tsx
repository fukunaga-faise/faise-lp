import type { Metadata } from 'next'
import GroupCastingPage from '@/components/GroupCastingPage'
import { GROUP_CASTING_PATH, groupCasting as g } from '@/lib/group-casting'
import { SITE_URL, ORG_ID } from '@/lib/site'
import { GROUP_CASTING_RELEASE as R } from '@/lib/press'

const OG = '/images/group-casting/og.jpg'

export const metadata: Metadata = {
  title: g.title,
  description: g.description,
  alternates: { canonical: GROUP_CASTING_PATH },
  openGraph: {
    title: g.title,
    description: g.description,
    type: 'website',
    locale: 'ja_JP',
    url: `${SITE_URL}${GROUP_CASTING_PATH}`,
    siteName: '株式会社Faise',
    images: [{ url: OG, width: 1200, height: 630, alt: 'グループキャスティング割' }],
  },
  twitter: { card: 'summary_large_image', title: g.title, description: g.description, images: [OG] },
}

const url = `${SITE_URL}${GROUP_CASTING_PATH}`
// 構造化データ（ページに表示している内容と同じテキストのみ）
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      '@id': `${url}#service`,
      name: g.name,
      serviceType: 'インフルエンサーマーケティング（観光・施設PR向けグループキャスティング）',
      description: g.description,
      url,
      inLanguage: 'ja',
      image: `${SITE_URL}${OG}`,
      provider: { '@id': ORG_ID },
      areaServed: { '@type': 'Country', name: 'Japan' },
      audience: { '@type': 'BusinessAudience', audienceType: '宿泊施設、レジャー施設・エンターテインメント施設、自治体・観光協会' },
      isRelatedTo: { '@id': `${SITE_URL}/services/influencer-marketing` },
      subjectOf: {
        '@type': 'NewsArticle',
        headline: R.headline,
        url: R.url,
        datePublished: R.date,
        publisher: { '@type': 'Organization', name: R.publisher },
      },
    },
    {
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      mainEntity: g.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'ホーム', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'インフルエンサーマーケティング', item: `${SITE_URL}/services/influencer-marketing` },
        { '@type': 'ListItem', position: 3, name: g.name, item: url },
      ],
    },
  ],
}

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <GroupCastingPage />
    </>
  )
}
