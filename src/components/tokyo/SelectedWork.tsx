import Image from 'next/image'
import TrackedAnchor from '@/components/TrackedAnchor'
import { CASES_PATH, casePath, crowdfunding, lpCases, luxora, makuake, type CaseStudy } from '@/lib/faise-tokyo'
import Backdrop, { backdropHost } from './Backdrop'
import CaseVisual, { Illustrative } from './CaseVisual'
import CrowdfundingResult from './CrowdfundingResult'
import Figures from './Figures'
import { casePhotos } from '@/lib/tokyo-photos'
import { MissingSlot } from './Placeholder'
import { Head, TextLink, keepHyphens, pad, wrap } from './ui'
import Zoom from './Zoom'

// 実績。Luxora を主役に大きく、次に Makuake、その下にほかの4件。
// 数字は src/lib/faise-tokyo.ts だけに置く。Makuake の画面写真は実物で、押すと原本が開く。

// 前→後の比較。棒の長さは実際の値の比率
function BeforeAfter({ k }: { k: (typeof luxora.kpis)[number] }) {
  return (
    <div className="border-t-2 border-ink pt-5">
      <div className="flex flex-wrap items-end gap-x-4 gap-y-2">
        <span className="t-num text-[clamp(72px,7.4vw,116px)]">{k.value}</span>
        <span className="max-w-[9em] pb-1 text-[18px] font-semibold leading-[1.2] tracking-[-0.02em] md:text-[20px]">{k.label}</span>
      </div>
      <dl className="mt-5 space-y-2 text-[16px]">
        {[{ t: 'Before', v: k.before, w: k.ratio * 100 }, { t: 'After', v: k.after, w: 100 }].map((r, i) => (
          <div key={r.t} className="grid grid-cols-[56px_1fr_64px] items-center gap-3">
            <dt className="text-mute">{r.t}</dt>
            <dd aria-hidden="true" className="h-5 bg-sand"><span className={`block h-full ${i ? 'bg-accent' : 'bg-ink'}`} style={{ width: `${r.w}%` }} /></dd>
            <dd className="text-right text-[18px] font-bold tracking-[-0.02em]">{r.v}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-2 text-[15px] text-mute">{k.note}</p>
    </div>
  )
}

function LuxoraFeature() {
  const l = luxora
  return (
    <article id="luxora" data-anchor>
      <p className="text-[15px] font-semibold text-accent-deep">{l.eyebrow}</p>
      <h3 className="mt-2 max-w-[15em] font-head text-[clamp(34px,4.4vw,68px)] leading-[0.98]">{keepHyphens(l.headline)}</h3>
      <p className="t-lead mt-4 max-w-[38em] text-mute">{l.sub}</p>
      <div className="mt-8 grid gap-10 md:mt-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
        <div className="space-y-9">
          {l.kpis.map((k) => <BeforeAfter key={k.value} k={k} />)}
        </div>
        <CaseVisual visual="revenue" className="lg:self-center" sizes="(min-width: 1024px) 60vw, 100vw" />
      </div>
      <div className="mt-10 md:mt-12">
        <h4 className="t-h3">What we delivered</h4>
        <ol className="mt-5 grid border-t-2 border-ink md:grid-cols-3 md:gap-10">
          {l.delivered.map((d) => (
            <li key={d.title} className="border-b border-line py-5 md:border-b-0">
              <p className="text-[19px] font-bold leading-[1.2] tracking-[-0.02em]">{d.title}</p>
              <ul className="mt-2 space-y-1 text-[16px] leading-[1.45] text-mute">
                {d.items.map((t) => <li key={t}>{keepHyphens(t)}</li>)}
              </ul>
            </li>
          ))}
        </ol>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-x-10 gap-y-2">
          <p className="max-w-[44em] text-[17px] font-semibold leading-[1.45] tracking-[-0.012em]">{l.bottom}</p>
          <TextLink href={casePath('luxora')} id="read_luxora" placement="selected_work">Read the Luxora case</TextLink>
        </div>
      </div>
    </article>
  )
}

// Makuake：¥32.4M の案件を主役に大きく、もう1件は実績画面つきで小さく続ける
function MakuakeFeature() {
  const c = crowdfunding
  const m = makuake
  return (
    <article id="makuake" data-anchor>
      <p className="text-[15px] font-semibold text-accent-deep">{c.eyebrow}</p>
      <h3 className="mt-2 max-w-[15em] font-head text-[clamp(34px,4.4vw,68px)] leading-[0.98]">{keepHyphens(c.headline)}</h3>
      <p className="t-lead mt-4 max-w-[38em] text-mute">{c.sub}</p>
      <CrowdfundingResult className="mt-8 md:mt-10" />
      <h4 className="t-h3 mt-9 md:mt-10">What we ran</h4>
      <ul className="mt-5 grid border-t-2 border-ink md:grid-cols-3 md:gap-10">
        {c.ran.map((r) => (
          <li key={r.title} className="border-b border-line py-5 md:border-b-0">
            <p className="text-[19px] font-bold leading-[1.2] tracking-[-0.02em]">{r.title}</p>
            <p className="mt-2 text-[16px] leading-[1.45] text-mute">{r.body}</p>
          </li>
        ))}
      </ul>
      <TextLink href={casePath('translation-earbuds')} id="read_translation-earbuds" placement="selected_work" className="mt-3">Read the Makuake case</TextLink>

      <div className="mt-10 grid gap-6 border-t border-ink pt-8 md:mt-12 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:items-center md:gap-10">
        <Zoom item={m.evidence} label="View the original campaign page">
          <span className="block overflow-hidden bg-ink">
            <Image src={m.shot.src} alt={m.evidence.alt} width={m.shot.w} height={m.shot.h} sizes="(min-width: 768px) 42vw, 100vw" quality={85} className="h-auto w-full" />
          </span>
        </Zoom>
        <div>
          <p className="text-[15px] font-semibold text-accent-deep">Another Makuake campaign</p>
          <h4 className="t-h3 mt-2">{keepHyphens(m.headline)}</h4>
          <dl className="mt-4 flex flex-wrap gap-x-10 gap-y-3">
            {m.kpis.map((k) => (
              <div key={k.label}>
                <dt className="text-[15px] text-mute">{k.label}</dt>
                <dd className="text-[22px] font-bold tracking-[-0.03em]">{k.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-[14px] leading-[1.5] text-mute">{m.caption}</p>
          <MissingSlot id="makuake-role" className="mt-4">Scope of work and campaign URL to be added.</MissingSlot>
        </div>
      </div>
    </article>
  )
}

// ほかの4件：ブランド名は出さず、数字と担当した内容だけを見せる
function CaseCard({ c, dark }: { c: CaseStudy; dark: boolean }) {
  const k = c.card!
  return (
    <li id={c.slug} data-anchor className="flex flex-col">
      <TrackedAnchor href={casePath(c.slug)} ctaId={`work_${c.slug}`} ctaText={k.title} placement="selected_work" className="flex flex-col">
        <Illustrative p={casePhotos[c.slug]} sizes="(min-width: 768px) 50vw, 100vw" className="aspect-[3/2] w-full" />
        <Figures items={c.stats} compare={c.compare} dark={dark} card className="w-full md:min-h-[330px]" />
      </TrackedAnchor>
      <p className="mt-5 text-[15px] font-semibold text-accent-deep">{k.title}</p>
      <h3 className="mt-2 max-w-[16em] font-head text-[clamp(27px,2.5vw,38px)] leading-[1.04]">{keepHyphens(k.headline)}</h3>
      <p className="mt-4 text-[15px] font-semibold">What we did</p>
      <ul className="mt-1 text-[16px] leading-[1.5] text-mute">
        {k.delivered.map((t) => <li key={t}>{keepHyphens(t)}</li>)}
      </ul>
      <TextLink href={casePath(c.slug)} id={`read_${c.slug}`} placement="selected_work" className="mt-2 self-start">Read the case</TextLink>
    </li>
  )
}

export default function SelectedWork() {
  return (
    <section id="work" className={`bg-white ${pad} ${backdropHost}`}>
      <Backdrop name="fuji" className="-right-[18%] top-[56px] w-[120%] opacity-25 md:right-0 md:top-[72px] md:w-[58%] md:opacity-30 lg:opacity-55" />
      <span id="cases" data-anchor aria-hidden="true" />
      <div className={wrap}>
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
          <Head jp="実績">Selected work</Head>
          <TextLink href={CASES_PATH} id="work_all" placement="work">All case studies</TextLink>
        </div>
        <div className="mt-9 space-y-16 md:mt-12 md:space-y-24">
          <LuxoraFeature />
          <MakuakeFeature />
          <ul className="grid gap-x-8 gap-y-14 border-t-2 border-ink pt-8 md:pt-10 md:grid-cols-2">
            {lpCases.filter((c) => c.card).map((c, i) => <CaseCard key={c.slug} c={c} dark={i % 4 === 0 || i % 4 === 3} />)}
          </ul>
        </div>
      </div>
    </section>
  )
}
