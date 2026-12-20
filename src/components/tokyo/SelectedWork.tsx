import Image from 'next/image'
import TrackedAnchor from '@/components/TrackedAnchor'
import { CASES_PATH, casePath, lpCases, luxora, makuake, type CaseStudy } from '@/lib/faise-tokyo'
import { PREVIEW } from '@/lib/preview'
import Backdrop, { backdropHost } from './Backdrop'
import CaseVisual from './CaseVisual'
import { MissingSlot, PlaceholderTag } from './Placeholder'
import { Head, TextLink, keepHyphens, pad, wrap } from './ui'
import Zoom from './Zoom'

// 実績。Luxora を主役に大きく、次に Makuake の実績画面、その下にほかの3件。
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
        <CaseVisual visual="revenue" className="aspect-[4/3] lg:aspect-auto lg:h-full" sizes="(min-width: 1024px) 60vw, 100vw" />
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

function MakuakeFeature() {
  const m = makuake
  return (
    <article id="makuake" data-anchor className="grid gap-6 border-t-2 border-ink pt-8 md:pt-10 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] lg:items-center lg:gap-12">
      <Zoom item={m.evidence} label="View the original campaign page">
        <span className="block overflow-hidden bg-ink">
          <Image src={m.shot.src} alt={m.evidence.alt} width={m.shot.w} height={m.shot.h} sizes="(min-width: 1024px) 66vw, 100vw" quality={85} className="h-auto w-full" />
        </span>
      </Zoom>
      <div>
        <p className="text-[15px] font-semibold text-accent-deep">{m.eyebrow}</p>
        <h3 className="mt-2 font-head text-[clamp(32px,3.3vw,50px)] leading-[0.99]">{keepHyphens(m.headline)}</h3>
        <dl className="mt-6 border-t border-ink">
          {m.kpis.map((k) => (
            <div key={k.label} className="flex items-baseline justify-between gap-4 border-b border-line py-3">
              <dt className="text-[16px] text-mute">{k.label}</dt>
              <dd className="text-[26px] font-bold tracking-[-0.03em]">{k.value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-3 text-[14px] leading-[1.5] text-mute">{m.caption}</p>
        <MissingSlot id="makuake-role" className="mt-4">Scope of work and campaign URL to be added.</MissingSlot>
      </div>
    </article>
  )
}

// 配信した広告の実物が届くまでの見え方：プレビューは仮素材、公開版は数字だけの面
function CreatorAdsVisual({ className }: { className: string }) {
  if (!PREVIEW)
    return (
      <div className={`flex flex-col justify-end bg-ink p-5 text-white md:p-6 ${className}`}>
        <p className="t-num text-[clamp(64px,6vw,92px)]">50M+</p>
        <p className="mt-3 text-[17px] font-semibold">views on creator posts</p>
      </div>
    )
  return (
    <div className={`relative flex gap-1.5 bg-sand ${className}`}>
      {[1, 2, 3].map((n) => (
        <div key={n} className="relative flex-1 overflow-hidden"><Image src={`/placeholders/video-${n}.webp`} alt="" fill sizes="16vw" className="object-cover" /></div>
      ))}
      <span className="absolute left-2 top-2"><PlaceholderTag /></span>
    </div>
  )
}

const slots: Record<string, string> = {
  cyspera: 'Waiting for 3 to 5 creator posts and post insights.',
  'power-station': 'Waiting for 3 to 5 real ad videos and the ad account screen.',
  'translation-earbuds': 'Waiting for the campaign screen and real product images.',
}
function CaseCard({ c }: { c: CaseStudy }) {
  const k = c.card!
  const show = !k.held || PREVIEW
  return (
    <li className="flex flex-col">
      <TrackedAnchor href={casePath(c.slug)} ctaId={`work_${c.slug}`} ctaText={k.title} placement="selected_work" className="block">
        {c.slug === 'power-station' ? <CreatorAdsVisual className="aspect-[4/3]" /> : <CaseVisual visual={c.visual} className="aspect-[4/3]" sizes="(min-width: 1024px) 32vw, 100vw" />}
      </TrackedAnchor>
      <p className="mt-4 text-[15px] font-semibold text-accent-deep">{k.title}</p>
      {show ? (
        <h3 className="mt-3">
          <span className="t-num block text-[clamp(52px,4.6vw,72px)]">{k.value}</span>
          <span className="mt-3 block text-[19px] font-semibold leading-[1.2] tracking-[-0.02em]">{keepHyphens(k.result)}</span>
        </h3>
      ) : (
        <h3 className="mt-2 max-w-[13em] font-head text-[clamp(27px,2.3vw,34px)] leading-[1.04]">{keepHyphens(k.plain!)}</h3>
      )}
      {k.held && PREVIEW && <p className="mt-3"><PlaceholderTag>Figure not shown in the public version</PlaceholderTag></p>}
      <p className="mt-4 text-[15px] font-semibold">What we delivered</p>
      <ul className="mt-1 text-[16px] leading-[1.5] text-mute">
        {k.delivered.map((t) => <li key={t}>{keepHyphens(t)}</li>)}
      </ul>
      {k.note && <p className="mt-2 text-[14px] leading-[1.45] text-mute">{k.note}</p>}
      <TextLink href={casePath(c.slug)} id={`read_${c.slug}`} placement="selected_work" className="mt-2 self-start">Read the case</TextLink>
      <MissingSlot id={c.slug} className="mt-3">{slots[c.slug]}</MissingSlot>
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
          <ul className="grid gap-12 border-t-2 border-ink pt-8 md:pt-10 lg:grid-cols-3 lg:gap-8">
            {lpCases.filter((c) => c.slug !== 'luxora').map((c) => <CaseCard key={c.slug} c={c} />)}
          </ul>
        </div>
      </div>
    </section>
  )
}
