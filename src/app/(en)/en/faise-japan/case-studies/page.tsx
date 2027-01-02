import CaseMedia from '@/components/tokyo/CaseMedia'
import SubPage, { subPageMetadata } from '@/components/tokyo/SubPage'
import { TextLink, keepHyphens, wrap } from '@/components/tokyo/ui'
import { caseDepth } from '@/lib/case-depth'
import { INFLUENCER_PATH, LP_PATH, SERVICES_PATH, casePath, orderedCases } from '@/lib/faise-tokyo'
import { GROW_SALES_PATH, KBEAUTY_PATH } from '@/lib/phase1-pages'
import { pages } from '@/lib/tokyo-pages'
import { SITE_URL } from '@/lib/site'

// 事例一覧。許可のないブランド名は出さず、商品の種類と国だけを書く
export const metadata = subPageMetadata(pages.cases)

const cases = orderedCases()

export default function Page() {
  const url = `${SITE_URL}${pages.cases.path}`
  const ld = [{ '@type': 'ItemList', '@id': `${url}#cases`, name: pages.cases.h1, itemListElement: cases.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.headline, url: `${SITE_URL}${casePath(c.slug)}` })) }]
  return (
    <SubPage page={pages.cases} pageType="CollectionPage" ld={ld} lead="We have supported more than 40 product launches in Japan. These are the results we can share. Most client names are kept confidential, so we describe the product instead.">
      <section className="bg-white py-14 md:py-24">
        <div className={`${wrap} space-y-16 md:space-y-24`}>
          <p className="flex flex-wrap gap-x-6 gap-y-2">
            <TextLink href={KBEAUTY_PATH} id="cases_kbeauty" placement="cases_index">Beauty and cosmetics</TextLink>
            <TextLink href={GROW_SALES_PATH} id="cases_grow" placement="cases_index">E-commerce growth</TextLink>
            <TextLink href={`${SERVICES_PATH}/japan-pr-crowdfunding`} id="cases_launch" placement="cases_index">Crowdfunding launches</TextLink>
            <TextLink href={INFLUENCER_PATH} id="cases_creators" placement="cases_index">Creator campaigns</TextLink>
            <TextLink href={`${LP_PATH}/reviews`} id="cases_reviews" placement="cases_index">What you can verify</TextLink>
          </p>
          {cases.map((c) => (
            <article key={c.slug} className="grid gap-8 lg:grid-cols-12 lg:gap-12">
              <CaseMedia slug={c.slug} sizes="(min-width: 1024px) 58vw, 100vw" className="-mx-5 md:mx-0 lg:col-span-7 lg:self-start" />
              <div className="lg:col-span-5">
                <p className="text-[15px] text-mute">
                  {c.name}, {c.category}
                  {c.origin ? `. Brand from ${c.origin}` : ''}
                </p>
                <h2 className="mt-3 max-w-[16em] text-[clamp(32px,3.7vw,58px)] font-head leading-[0.98]">{keepHyphens(c.headline)}</h2>
                <p className="mt-5 max-w-[36em] text-[17px] leading-[1.6] text-mute">{c.summary}</p>
                <dl className="mt-7 flex flex-wrap items-end gap-x-9 gap-y-5">
                  {c.stats.slice(0, 2).map((f, i) => (
                    <div key={f.label} className="flex flex-col-reverse">
                      <dt className="mt-2.5 max-w-[14em] text-[15px] leading-[1.35] text-mute">{f.label}</dt>
                      <dd className={`t-num ${i ? 'text-[clamp(36px,3.4vw,52px)]' : 'text-[clamp(60px,6vw,96px)] text-accent'}`}>{f.value}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-7 max-w-[36em] border-t border-line pt-5">
                  <p className="text-[15px] font-semibold text-accent-deep">What you can take from it</p>
                  <p className="mt-1.5 text-[18px] font-bold leading-[1.3] tracking-[-0.02em]">{caseDepth[c.slug].lessons[0].title}</p>
                  <p className="mt-1.5 text-[16px] leading-[1.55] text-mute">{caseDepth[c.slug].lessons[0].body}</p>
                </div>
                {c.related && <p className="mt-4 max-w-[36em] text-[15px] leading-[1.55] text-mute">{c.related}</p>}
                <TextLink href={casePath(c.slug)} id={`case_${c.slug}`} placement="cases_index" className="mt-6">
                  Read the case study
                </TextLink>
              </div>
            </article>
          ))}
        </div>
      </section>
    </SubPage>
  )
}
