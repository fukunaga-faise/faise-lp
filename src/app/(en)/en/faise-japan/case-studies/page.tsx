import CaseVisual, { CasePhoto } from '@/components/tokyo/CaseVisual'
import Figures from '@/components/tokyo/Figures'
import SubPage, { subPageMetadata } from '@/components/tokyo/SubPage'
import { TextLink, keepHyphens, wrap } from '@/components/tokyo/ui'
import { caseDepth } from '@/lib/case-depth'
import { casePath, orderedCases } from '@/lib/faise-tokyo'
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
          {cases.map((c) => (
            <article key={c.slug} className="grid gap-8 lg:grid-cols-12 lg:gap-12">
              {c.visual === 'figures' ? <div className="lg:col-span-7"><CasePhoto slug={c.slug} sizes="(min-width: 1024px) 58vw, 100vw" className="aspect-[3/2] lg:aspect-[16/9]" /><Figures items={c.stats} compare={c.compare} dark card /></div> : c.visual !== 'none' && <CaseVisual visual={c.visual} className={`lg:col-span-7 ${c.visual === 'revenue' || c.visual === 'goal' ? 'lg:self-center' : 'aspect-[4/3] lg:aspect-[3/2]'}`} sizes="(min-width: 1024px) 58vw, 100vw" />}
              <div className={c.visual === 'none' ? 'border-t-2 border-ink pt-8 lg:col-span-12' : 'lg:col-span-5 lg:self-center'}>
                <p className="text-[15px] text-mute">
                  {c.name}, {c.category}
                  {c.origin ? `. Brand from ${c.origin}` : ''}
                </p>
                <h2 className="mt-3 max-w-[16em] text-[clamp(32px,3.7vw,58px)] font-head leading-[0.98]">{keepHyphens(c.headline)}</h2>
                <p className="mt-5 max-w-[36em] text-[17px] leading-[1.6] text-mute">{c.summary}</p>
                <div className="mt-6 max-w-[36em] border-t border-line pt-5">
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
