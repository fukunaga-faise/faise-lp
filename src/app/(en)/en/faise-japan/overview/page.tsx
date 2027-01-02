import LeadForm, { overviewForm } from '@/components/tokyo/LeadForm'
import SubPage, { Block, Lines, LinkRows, Stats, Steps, caseLinks, subPageMetadata } from '@/components/tokyo/SubPage'
import { TextLink } from '@/components/tokyo/ui'
import { capabilities, challenges, founder, lpMeta, model, plans, results, ways } from '@/lib/faise-tokyo'
import { pages } from '@/lib/tokyo-pages'

// 3分でわかる資料（HTML 版）。「まだ相談するほどではない人」の入口。配布する PDF はオーナー提供の会社概要デッキ（public/downloads/faise-japan-overview.pdf）
export const metadata = subPageMetadata(pages.overview)

export default function Page() {
  return (
    <SubPage page={pages.overview} lead={lpMeta.definition}>
      <div className="print:hidden">
        <Block title="Get it as a PDF">
          <LeadForm def={overviewForm} />
        </Block>
      </div>
      <Block title="Who we help" tint>
        <p className="t-lead mb-7">Beauty, skincare and consumer tech brands from outside Japan. Many already sell here and have one of these problems:</p>
        <Lines items={challenges.items} />
      </Block>
      <Block title="What we do">
        <Steps items={capabilities.map((c) => ({ title: c.title, body: c.body }))} />
      </Block>
      <Block title={model.h2} tint>
        <p className="t-lead">{model.body}</p>
      </Block>
      <Block title="Ways to work with us">
        <Steps items={plans.map((p) => ({ title: p.name, body: `${p.forWho} ${p.includes.map((t) => `${t.label ? `${t.label}, ${t.title.toLowerCase()}` : t.title}: ${t.body.replace(/\.$/, '')}.`).join(' ')}` }))} />
        <p className="mt-5 text-[15px] text-mute">{ways.note}</p>
      </Block>
      <Block title="Results" tint>
        <Stats items={results.map((r) => ({ value: r.value, label: `${r.title}. ${r.detail}` }))} />
        <div className="mt-10">
          <LinkRows items={caseLinks()} />
        </div>
      </Block>
      <Block title="Who runs it">
        <p className="font-medium text-ink">
          {founder.name}, {founder.title}
        </p>
        {founder.body.map((p) => (
          <p key={p} className="mt-4">
            {p}
          </p>
        ))}
        <TextLink href={pages.reviews.path} id="overview_reviews" placement="overview" className="mt-6">
          What you can verify
        </TextLink>
      </Block>
    </SubPage>
  )
}
