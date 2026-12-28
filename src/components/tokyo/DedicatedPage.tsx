import Link from 'next/link'
import SubPage, { Block, LinkRows, Lines, Steps, faqLd, subPageMetadata } from '@/components/tokyo/SubPage'
import { FaqRows } from '@/components/tokyo/ui'
import type { DedicatedPage } from '@/lib/phase1-pages'
import { ORG_ID, SITE_URL } from '@/lib/site'

export const dedicatedMetadata = (page: DedicatedPage) => subPageMetadata(page)

export default function DedicatedPageView({ page }: { page: DedicatedPage }) {
  const url = `${SITE_URL}${page.path}`
  const ld = [
    {
      '@type': 'Service',
      '@id': `${url}#service`,
      name: `${page.h1} by Faise Japan`,
      serviceType: page.serviceType,
      description: page.answer,
      url,
      provider: { '@id': ORG_ID },
      areaServed: { '@type': 'Country', name: 'Japan' },
      availableLanguage: ['English', 'Japanese'],
    },
    faqLd(url, page.faq),
  ]
  return (
    <SubPage page={page} ld={ld} lead={page.answer} finalCopy={page.cta}>
      <Block title="Who it’s for">
        <Lines items={page.forWho} />
      </Block>
      <Block title="What we do" tint>
        <Lines items={page.does} />
      </Block>
      <Block title="What we do not do">
        <Lines items={page.doesNot} />
      </Block>
      <Block title="How we work" tint>
        <Steps items={page.steps} />
        {page.notes?.map((n) => (
          <p key={n} className="mt-5 max-w-[42em] text-[16px] leading-[1.6] text-mute">
            {n}
          </p>
        ))}
      </Block>
      {page.mapping && (
        <Block title="From the stall to the next step">
          <ul className="border-t-2 border-ink">
            {page.mapping.map((m) => (
              <li key={m.symptom} className="border-b border-line py-5">
                <p className="text-[18px] font-semibold leading-[1.35] text-ink">{m.symptom}</p>
                <p className="mt-2 text-[16px] leading-[1.55] text-mute">{m.action}</p>
                <Link href={m.href} className="mt-2 inline-block text-[16px] font-medium underline decoration-ink/35 underline-offset-4 hover:decoration-accent">
                  {m.related}
                </Link>
              </li>
            ))}
          </ul>
        </Block>
      )}
      <Block title="Published results">
        <ul className="border-t-2 border-ink">
          {page.proofs.map((p) => (
            <li key={p.href + p.text} className="border-b border-line py-5">
              <Link href={p.href} className="text-[clamp(20px,2.2vw,30px)] font-semibold leading-[1.25] tracking-[-0.03em] underline decoration-ink/25 underline-offset-4 hover:decoration-accent">
                {p.text}
              </Link>
            </li>
          ))}
        </ul>
      </Block>
      <Block title="Common questions" tint>
        <FaqRows items={page.faq} />
      </Block>
      <Block title="Related pages">
        <LinkRows items={page.related} />
      </Block>
    </SubPage>
  )
}
