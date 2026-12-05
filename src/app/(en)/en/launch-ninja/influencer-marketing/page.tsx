import SubPage, { subPageMetadata } from '@/components/ninja/SubPage'
import { FaqSection, GuidesList, InfluencerSection } from '@/components/ninja/sections'
import { influencer, ninjaFaq, ninjaPage } from '@/lib/japan-ninja'
import { SITE_URL, ORG_ID } from '@/lib/site'

// インフルエンサーマーケティング（検索で最も多いテーマ）の詳細ページ
export const metadata = subPageMetadata('influencer')

const faqs = ninjaFaq.items.filter((f) => /influencer/i.test(f.q))

export default function Page() {
  const url = `${SITE_URL}${ninjaPage('influencer').path}`
  const ld = [
    {
      '@type': 'Service',
      '@id': `${url}#service`,
      name: 'Influencer marketing in Japan — LAUNCH NINJA by Faise',
      serviceType: ['Influencer marketing agency in Japan', 'Influencer casting', 'Creator content for ads'],
      description: influencer.lead,
      url,
      provider: { '@id': ORG_ID },
      areaServed: { '@type': 'Country', name: 'Japan' },
      audience: { '@type': 'BusinessAudience', name: 'Overseas consumer brands that want to reach Japanese buyers' },
      availableLanguage: ['English', 'Japanese'],
    },
    {
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ]
  return (
    <SubPage
      page="influencer"
      ld={ld}
      lead="LAUNCH NINJA by Faise is a Tokyo-based influencer marketing agency for overseas brands. We work with a network of more than 1,000 Japanese influencers on Instagram, TikTok, YouTube and X, brief them in Japanese, check every post and report results in English."
    >
      <InfluencerSection full />
      <FaqSection items={faqs} title="Influencer marketing in Japan: common questions" />
      <section className="bg-white pb-20">
        <GuidesList limit={4} />
      </section>
    </SubPage>
  )
}
