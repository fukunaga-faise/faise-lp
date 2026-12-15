import SubPage, { subPageMetadata } from '@/components/ninja/SubPage'
import OverviewPdfForm from '@/components/OverviewPdfForm'
import { Answer, Block, CaseIndex, CheckList, LinkCards, Stats, allServiceLinks, prose } from '@/components/ninja/detail'
import { launchPlan, ninjaMeta, pricing, trackRecord, waysToWork, whoFor } from '@/lib/japan-ninja'

// 3分でわかる資料（HTML 版）。「まだ相談するほどではない人」の入口。同じ内容の PDF をフォームで渡す
export const metadata = subPageMetadata('overview')

export default function Page() {
  return (
    <SubPage page="overview" lead="Everything an overseas brand needs to decide whether to talk to us: who we help, what we do, how a Japan launch runs, how pricing works and what we have done. Read it here in three minutes, or get the PDF to share with your team.">
      <section className="bg-white pt-14 md:pt-20">
        <div className={prose}>
          <OverviewPdfForm />
        </div>
      </section>
      <Answer>{ninjaMeta.definition}</Answer>
      <Block title="1. Who we help">
        <CheckList items={whoFor.items} />
        <p className="mt-5 text-[15.5px] leading-[1.8] text-[#444]">Categories: {whoFor.categories.map((c) => c.title.toLowerCase()).join(', ')}.</p>
      </Block>
      <Block title="2. Two ways to work" tint>
        <div className="grid gap-4 sm:grid-cols-2">
          {waysToWork.items.map((w) => (
            <div key={w.name} className="rounded-xl border-2 border-sumi bg-white p-5">
              <p className="font-inter text-[11px] font-bold uppercase tracking-[0.2em] text-beni">{w.name}</p>
              <h3 className="mt-2 font-mincho text-[18px] font-bold leading-[1.4]">{w.title}</h3>
              <p className="mt-2 text-[14.5px] leading-[1.75] text-[#444]">{w.body}</p>
              <p className="mt-3 text-[14px] font-bold">{w.best}</p>
            </div>
          ))}
        </div>
      </Block>
      <Block title="3. Services">
        <LinkCards items={allServiceLinks} />
      </Block>
      <Block title="4. How a Japan launch runs" tint>
        <div className="grid gap-4 md:grid-cols-3">
          {launchPlan.phases.map((ph) => (
            <div key={ph.name} className="rounded-xl border-2 border-sumi bg-white p-5">
              <h3 className="font-mincho text-[18px] font-bold">{ph.name}</h3>
              <p className="text-[13px] font-semibold text-beni">{ph.when}</p>
              <ul className="mt-3 list-disc space-y-1 pl-5 text-[14px] leading-[1.6] text-[#444]">
                {ph.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-4 text-[13.5px] text-[#666]">{launchPlan.lead}</p>
      </Block>
      <Block title="5. How pricing works">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] border-collapse text-left text-[14px]">
            <thead>
              <tr className="border-b-2 border-sumi">
                <th className="py-2 pr-4">Service</th>
                <th className="py-2 pr-4">Fee model</th>
                <th className="py-2">How it works</th>
              </tr>
            </thead>
            <tbody>
              {pricing.rows.map((r) => (
                <tr key={r.service} className="border-b border-sumi/15 align-top">
                  <td className="py-3 pr-4 font-bold">{r.service}</td>
                  <td className="py-3 pr-4">
                    {r.price}, {r.unit}
                  </td>
                  <td className="py-3 text-[#444]">{r.how}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-[14.5px] leading-[1.75] text-[#444]">{pricing.note}</p>
      </Block>
      <Block title="6. What we have done" tint>
        <Stats items={trackRecord.stats} />
        <div className="mt-8">
          <CaseIndex />
        </div>
      </Block>
      <Block title="7. Next step">
        <p className="text-[16px] leading-[1.85] text-[#333]">
          Send us your product. Within 2 business days we reply with a free one-page Japan Scan: your target buyer in Japan, price range, key selling points and best channels, plus our honest view on whether Japan is right for you.
        </p>
      </Block>
    </SubPage>
  )
}
