import SubPage, { subPageMetadata } from '@/components/ninja/SubPage'
import { FaqSection, LaunchPlanSection, PricingSection, ServiceSection } from '@/components/ninja/sections'
import { ServiceIndex } from '@/components/ninja/detail'
import { LP_PATH, ninjaFaq, ninjaPage, pricing, service } from '@/lib/japan-ninja'
import { SITE_URL, ORG_ID } from '@/lib/site'

// サービスと料金：4つの柱の詳細・進め方（例）・標準価格
export const metadata = subPageMetadata('services')

const faq = ninjaFaq.items.filter((f) => /cost|pick only|PR and crowdfunding|ads yourselves|how long/i.test(f.q))

export default function Page() {
  const url = `${SITE_URL}${ninjaPage('services').path}`
  const ld = [
    {
      '@type': 'Service',
      '@id': `${url}#services`,
      name: 'Japan marketing services for overseas brands',
      serviceType: 'Marketing agency in Japan',
      url,
      provider: { '@id': ORG_ID },
      isRelatedTo: { '@id': `${SITE_URL}${LP_PATH}#service` },
      areaServed: { '@type': 'Country', name: 'Japan' },
      availableLanguage: ['English', 'Japanese'],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Japan marketing services',
        itemListElement: [
          ...service.areas.map((a) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: a.title, description: a.body } })),
          ...pricing.rows.map((r) => ({ '@type': 'Offer', name: r.service, description: `${r.how} ${r.price}, ${r.unit}.` })),
        ],
      },
    },
    {
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ]
  return (
    <SubPage page="services" ld={ld} lead={service.lead}>
      <ServiceSection full />
      <ServiceIndex />
      <LaunchPlanSection />
      <PricingSection />
      <FaqSection items={faq} title="Questions about services and pricing" more />
    </SubPage>
  )
}
