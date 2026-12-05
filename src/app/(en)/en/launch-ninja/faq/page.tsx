import SubPage, { subPageMetadata } from '@/components/ninja/SubPage'
import { FaqSection, GuidesList } from '@/components/ninja/sections'
import { ninjaFaq, ninjaPage } from '@/lib/japan-ninja'
import { SITE_URL } from '@/lib/site'

// よくある質問（全問）。LP には上位の質問だけを載せる
export const metadata = subPageMetadata('faq')

export default function Page() {
  const url = `${SITE_URL}${ninjaPage('faq').path}`
  const ld = [
    {
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      mainEntity: ninjaFaq.items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ]
  return (
    <SubPage
      page="faq"
      ld={ld}
      lead="Straight answers to the questions overseas brands ask us most — about marketing in Japan, influencers, Amazon and Rakuten, costs, exclusive distribution, certification and working with a Tokyo agency in English."
    >
      <FaqSection items={ninjaFaq.items} title={ninjaFaq.h2} />
      <section className="bg-white pb-20">
        <GuidesList />
      </section>
    </SubPage>
  )
}
