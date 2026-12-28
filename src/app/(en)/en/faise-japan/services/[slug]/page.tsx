import { notFound } from 'next/navigation'
import SubPage, { Block, LinkRows, Lines, Steps, faqLd, subPageMetadata } from '@/components/tokyo/SubPage'
import { FaqRows, TextLink } from '@/components/tokyo/ui'
import { INFLUENCER_PATH, WAYS_HREF } from '@/lib/faise-tokyo'
import { GROW_SALES_PATH } from '@/lib/phase1-pages'
import { serviceDetail, serviceDetails, serviceLinks } from '@/lib/tokyo-pages'
import { ORG_ID, SITE_URL } from '@/lib/site'

// サービス別ページ（1サービス1ページ）。検索される言葉を h1 に入れ、冒頭で結論を言う
export const dynamicParams = false
export const generateStaticParams = () => serviceDetails.map((s) => ({ slug: s.slug }))
export function generateMetadata({ params }: { params: { slug: string } }) {
  const s = serviceDetail(params.slug)
  return s ? subPageMetadata(s) : {}
}

export default function Page({ params }: { params: { slug: string } }) {
  const s = serviceDetail(params.slug)
  if (!s) notFound()
  const url = `${SITE_URL}${s.path}`
  const ld = [
    { '@type': 'Service', '@id': `${url}#service`, name: `${s.name} by Faise Japan`, serviceType: s.name, description: s.answer, url, provider: { '@id': ORG_ID }, areaServed: { '@type': 'Country', name: 'Japan' }, availableLanguage: ['English', 'Japanese'] },
    faqLd(url, s.faq),
  ]
  return (
    <SubPage page={s} ld={ld} lead={s.answer}>
      <Block title="Who it’s for">
        <Lines items={s.forWho} />
      </Block>
      <Block title="How we work" tint>
        <Steps items={s.steps} />
      </Block>
      <Block title="What’s included">
        <Lines items={s.includes} two />
      </Block>
      <Block title="Ways to start" tint>
        <p className="t-lead max-w-[38em]">{s.fee}</p>
        <TextLink href={WAYS_HREF} id="svc_pricing" placement="service" className="mt-4">
          Ways to work with us
        </TextLink>
      </Block>
      {s.proof && (
        <Block title="A result from this work">
          <TextLink href={s.proof.href} id="svc_proof" placement="service" className="!text-[clamp(22px,2.4vw,34px)] !font-semibold leading-[1.2] tracking-[-0.03em]">
            {s.proof.text}
          </TextLink>
        </Block>
      )}
      <Block title="Common questions" tint={!!s.proof}>
        <FaqRows items={s.faq} />
      </Block>
      <Block title="Related services" tint={!s.proof}>
        <LinkRows items={[
          ...serviceLinks.filter((l) => l.href === INFLUENCER_PATH || s.related.some((r) => l.href.endsWith(`/${r}`))),
          ...(s.slug === 'amazon-japan-rakuten' ? [{ title: 'Already selling in Japan', body: 'Start here when sales in Japan are live but growth is slow.', href: GROW_SALES_PATH }] : []),
        ]} />
      </Block>
    </SubPage>
  )
}
