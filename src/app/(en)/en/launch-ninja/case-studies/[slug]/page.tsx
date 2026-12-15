import { notFound } from 'next/navigation'
import Link from 'next/link'
import SubPage, { subPageMetadata } from '@/components/ninja/SubPage'
import { Answer, Block, CaseIndex, CheckList, LinkCards, Stats, Steps } from '@/components/ninja/detail'
import { caseDetail, caseDetails } from '@/lib/ninja-detail'
import { SITE_URL, ORG_ID } from '@/lib/site'

// 事例別ページ（1事例1ページ）。業種・依頼内容・やったこと・数字。企業名・ブランド名・ロゴは出さない
export function generateStaticParams() {
  return caseDetails.map((d) => ({ slug: d.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const d = caseDetail(params.slug)
  return d ? subPageMetadata(d) : {}
}

export default function Page({ params }: { params: { slug: string } }) {
  const d = caseDetail(params.slug)
  if (!d) notFound()
  const { c } = d
  const url = `${SITE_URL}${d.path}`
  const ld = [
    {
      '@type': 'Article',
      '@id': `${url}#article`,
      headline: d.h1,
      description: d.description,
      url,
      mainEntityOfPage: url,
      inLanguage: 'en',
      dateModified: '2026-12-15',
      author: { '@id': ORG_ID },
      publisher: { '@id': ORG_ID },
      about: { '@type': 'Product', name: c.product, category: d.category },
    },
  ]
  return (
    <SubPage page={d} ld={ld} lead={c.summary}>
      <Answer>{d.description}</Answer>
      <Block title="At a glance">
        <dl className="grid gap-3 text-[15px] sm:grid-cols-3">
          {[
            { k: 'Product', v: c.product },
            { k: 'Category', v: d.category },
            { k: 'Brand from', v: c.origin.replace(/^Brand from /, '') },
          ].map((r) => (
            <div key={r.k} className="rounded-xl bg-washi p-4">
              <dt className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#666]">{r.k}</dt>
              <dd className="mt-1 font-bold text-sumi">{r.v}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 text-[16px] leading-[1.85] text-[#333]">
          <span className="font-bold">The brief: </span>
          {d.brief}
        </p>
        <p className="mt-3 text-[13.5px] leading-[1.7] text-[#666]">We keep client names confidential unless the brand has agreed to be named.</p>
      </Block>
      <Block title="What we did" tint>
        <Steps items={c.work} />
      </Block>
      <Block title="Results">
        <Stats items={c.stats} />
      </Block>
      <Block title="Services used" tint>
        <CheckList items={c.services} />
        <div className="mt-6">
          <LinkCards items={d.serviceLinks.map((l) => ({ title: l.label, href: l.href }))} />
        </div>
      </Block>
      <Block title="More Japan launch case studies">
        <CaseIndex exclude={d.path} />
        <p className="mt-6 text-[15px]">
          <Link href="/en/launch-ninja/case-studies" className="font-bold text-beni underline underline-offset-4">
            All case studies
          </Link>
        </p>
      </Block>
    </SubPage>
  )
}
