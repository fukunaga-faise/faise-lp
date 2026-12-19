import SubPage, { Block, LinkRows, Steps, subPageMetadata } from '@/components/tokyo/SubPage'
import { PricingSection } from '@/components/tokyo/Home'
import { TextLink, wrap } from '@/components/tokyo/ui'
import { capabilities, phases, plans } from '@/lib/faise-tokyo'
import { pages, serviceLinks } from '@/lib/tokyo-pages'
import { ORG_ID, SITE_URL } from '@/lib/site'

export const metadata = subPageMetadata(pages.services)

export default function Page() {
  const url = `${SITE_URL}${pages.services.path}`
  const ld = [
    {
      '@type': 'Service', '@id': `${url}#services`, name: 'Japan marketing services for overseas brands', serviceType: 'Marketing agency in Japan', url, provider: { '@id': ORG_ID }, areaServed: { '@type': 'Country', name: 'Japan' }, availableLanguage: ['English', 'Japanese'],
      hasOfferCatalog: {
        '@type': 'OfferCatalog', name: 'Japan marketing services',
        itemListElement: [
          ...capabilities.map((c) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: c.title, description: c.body } })),
          ...plans.map((p) => ({ '@type': 'Offer', name: p.name, description: `${p.forWho} ${p.price}${p.unit ? ' per month' : ''}. ${p.term}.` })),
        ],
      },
    },
  ]
  return (
    <SubPage page={pages.services} ld={ld} lead="One team in Tokyo for strategy, creators, paid media, creative, e-commerce and social. We plan and run them together, so your ads, creators and store say the same thing.">
      <section className="bg-white py-14 md:py-24">
        <div className={wrap}>
          <ul className="border-t border-ink">
            {capabilities.map((c) => (
              <li key={c.id} id={c.id} data-anchor className="grid gap-x-8 gap-y-3 border-b border-line py-9 md:grid-cols-12 md:py-12">
                <h2 className="text-[clamp(26px,2.9vw,42px)] font-semibold leading-[1.08] tracking-[-0.036em] md:col-span-6">{c.title}</h2>
                <div className="md:col-span-6">
                  <p className="text-[18px] leading-[1.6] text-mute">{c.body}</p>
                  <div className="mt-3 flex flex-wrap gap-x-8">
                    {!c.href.includes('#') && <TextLink href={c.href} id={`svc_${c.id}`} placement="services">How it works</TextLink>}
                    {c.result && <TextLink href={c.result.href} id={`svc_result_${c.id}`} placement="services">{`Case: ${c.result.text}`}</TextLink>}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Block title="Your first 90 days" tint>
        <Steps items={phases.map((p) => ({ title: `${p.days}: ${p.title}`, body: `${p.items.join('. ')}.` }))} />
      </Block>
      <PricingSection heading="Pricing." />
      <Block title="Each service in detail" tint>
        <LinkRows items={serviceLinks} />
      </Block>
    </SubPage>
  )
}
