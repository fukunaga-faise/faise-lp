import SubPage, { subPageMetadata } from '@/components/ninja/SubPage'
import { AnonCaseCard, CaseSection, GuidesList } from '@/components/ninja/sections'
import { SectionHead, container } from '@/components/ninja/ui'
import { moreCases, ninjaPage, trackRecord } from '@/lib/japan-ninja'
import { SITE_URL } from '@/lib/site'

// 事例一覧：Cyspera（実名・許可済み）＋匿名の事例。企業名・ロゴは出さない
export const metadata = subPageMetadata('cases')

export default function Page() {
  const url = `${SITE_URL}${ninjaPage('cases').path}`
  const ld = [
    {
      '@type': 'ItemList',
      '@id': `${url}#cases`,
      name: 'Japan launch case studies',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: ninjaPage('case').h1, url: `${SITE_URL}${ninjaPage('case').path}` },
        ...moreCases.map((c, i) => ({ '@type': 'ListItem', position: i + 2, name: c.title, url: `${url}#${c.key}` })),
      ],
    },
  ]
  return (
    <SubPage page="cases" ld={ld} lead={trackRecord.lead}>
      <CaseSection full={false} list={false} />
      <section className="bg-white py-20 md:py-28">
        <div className={container}>
          <SectionHead en="Cases" label="More Japan launches" title={['Gadgets and lifestyle products,', 'launched in Japan.']} />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {moreCases.map((c, i) => (
              <AnonCaseCard key={c.key} c={c} n={i + 2} detailed />
            ))}
          </div>
        </div>
      </section>
      <section className="bg-white pb-20">
        <GuidesList limit={4} />
      </section>
    </SubPage>
  )
}
