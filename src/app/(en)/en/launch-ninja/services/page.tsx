import SubPage, { Block, LinkRows, Steps, subPageMetadata } from '@/components/tokyo/SubPage'
import { PricingSection, ServiceVisual } from '@/components/tokyo/Home'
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
          <ul className="space-y-16 md:space-y-28">
            {capabilities.map((c, i) => (
              <li key={c.id} id={c.id} data-anchor className="grid gap-x-12 gap-y-7 md:grid-cols-12 md:items-end">
                <ServiceVisual
                  id={c.id}
                  sizes="(min-width: 768px) 58vw, 100vw"
                  className={i % 2 ? 'aspect-[4/3] md:order-2 md:col-span-6 md:col-start-7' : 'aspect-[4/3] md:col-span-7 md:aspect-[3/2]'}
                />
                <div className={i % 2 ? 'md:order-1 md:col-span-5 md:row-start-1' : 'md:col-span-5'}>
                  <h2 className="font-head text-[clamp(32px,3.7vw,58px)] leading-[0.98]">{c.title}</h2>
                  <p className="mt-5 max-w-[30em] text-[18px] leading-[1.6] text-mute">{c.body}</p>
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
