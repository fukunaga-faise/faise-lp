import { notFound } from 'next/navigation'
import Link from 'next/link'
import SubPage, { subPageMetadata } from '@/components/ninja/SubPage'
import FaqList from '@/components/FaqList'
import { Answer, Block, CheckList, LinkCards, ServiceIndex, Steps } from '@/components/ninja/detail'
import { serviceDetail, serviceDetails } from '@/lib/ninja-detail'
import { SITE_URL, ORG_ID } from '@/lib/site'

// サービス別ページ（1サービス1ページ）。検索される言葉を h1 に入れ、冒頭で結論を言う
export function generateStaticParams() {
  return serviceDetails.map((s) => ({ slug: s.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const s = serviceDetail(params.slug)
  return s ? subPageMetadata(s) : {}
}

export default function Page({ params }: { params: { slug: string } }) {
  const s = serviceDetail(params.slug)
  if (!s) notFound()
  const url = `${SITE_URL}${s.path}`
  const related = s.related.map((slug) => serviceDetail(slug)!).map((r) => ({ title: r.h1.split(':')[0], body: r.description.split('. ')[0] + '.', href: r.path }))
  const ld = [
    {
      '@type': 'Service',
      '@id': `${url}#service`,
      name: `${s.name} — LAUNCH NINJA by Faise`,
      serviceType: s.name,
      description: s.answer,
      url,
      provider: { '@id': ORG_ID },
      areaServed: { '@type': 'Country', name: 'Japan' },
      audience: { '@type': 'BusinessAudience', name: 'Overseas consumer brands selling in Japan' },
      availableLanguage: ['English', 'Japanese'],
    },
    {
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      mainEntity: s.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ]
  return (
    <SubPage page={s} ld={ld} lead={s.description}>
      <Answer>{s.answer}</Answer>
      <Block title="Who it’s for">
        <CheckList items={s.forWho} />
      </Block>
      <Block title="How it works" tint>
        <Steps items={s.steps} />
      </Block>
      <Block title="What’s included">
        <CheckList items={s.includes} />
        {s.proof && (
          <p className="mt-6 rounded-xl bg-washi p-5 text-[15px] leading-[1.7]">
            <span className="font-bold">Result: </span>
            {s.proof.text}.{' '}
            <Link href={s.proof.href} className="font-bold text-beni underline underline-offset-4 hover:text-beni-deep">
              Read the case study
            </Link>
          </p>
        )}
      </Block>
      <Block title="How it’s priced" tint>
        <p className="text-[16px] leading-[1.85] text-[#333]">{s.fee}</p>
        <p className="mt-3 text-[15px] leading-[1.8] text-[#555]">
          We quote each project after the free Japan Scan, and your proposal lists every cost line before you sign. You can pick only this service or bundle it with others.{' '}
          <Link href="/en/launch-ninja/services" className="font-bold text-beni underline underline-offset-4">
            How our pricing works
          </Link>
        </p>
      </Block>
      <Block title="Questions about this service">
        <FaqList items={s.faq} divider="divide-[#e6e1da] border-[#e6e1da]" qClass="text-shu" />
      </Block>
      <Block title="Often combined with" tint>
        <LinkCards items={related} />
      </Block>
      <ServiceIndex title="All LAUNCH NINJA services" exclude={s.path} />
    </SubPage>
  )
}
