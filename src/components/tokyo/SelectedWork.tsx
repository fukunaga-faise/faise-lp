import Image from 'next/image'
import TrackedAnchor from '@/components/TrackedAnchor'
import { CASES_PATH, caseBySlug, casePath, luxora, makuake, workItem, workTiles, type WorkTile } from '@/lib/faise-tokyo'
import { CasePhoto } from './CaseVisual'
import { Button, Head, TextLink, keepHyphens, pad, wrap } from './ui'
import Zoom from './Zoom'

// 実績。Luxora を左40%・写真60%で大きく見せ、その下に残り8件を4列で並べる（スマホは1列）。
// 数字は src/lib/faise-tokyo.ts だけに置く。

// スマホは ラベル→名前→写真→見出し→数字→説明→ボタン、PC は左に文字・右に写真
function Featured() {
  const l = luxora
  return (
    <article id="luxora" data-anchor className="grid lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:grid-rows-[auto_auto_1fr_auto_auto] lg:gap-x-14">
      <div className="lg:col-start-1 lg:row-start-1">
        <p className="text-[15px] font-semibold text-accent-deep">Featured case study</p>
        <h3 className="mt-1.5 font-head text-[clamp(34px,3vw,46px)] leading-none">Luxora</h3>
        <p className="mt-2 text-[15px] text-mute">{l.eyebrow}</p>
      </div>
      <div className="relative -mx-5 mt-6 aspect-[4/3] isolate overflow-hidden bg-sand md:mx-0 md:aspect-[16/9] lg:col-start-2 lg:row-span-5 lg:row-start-1 lg:mt-0 lg:aspect-auto lg:min-h-[620px]">
        <Image src="/images/tokyo/luxora-store-home.webp" alt="The Luxora online store, with the headline Doctor-Developed Skincare above a row of skincare products" fill sizes="(min-width: 1024px) 60vw, 100vw" quality={85} className="object-cover object-[5%_50%] mix-blend-multiply" />
      </div>
      <p className="mt-7 font-head text-[clamp(32px,3.5vw,54px)] leading-[1] [text-wrap:balance] lg:col-start-1 lg:row-start-2">{keepHyphens(l.headline)}</p>
      <dl className="mt-8 grid grid-cols-[minmax(0,3fr)_minmax(0,4fr)] gap-x-4 lg:col-start-1 lg:row-start-4 lg:mt-10 lg:gap-x-6">
        {l.kpis.map((k) => (
          <div key={k.value} className="flex flex-col">
            <dt className="order-2 mt-3 text-[15px] leading-[1.3] text-mute md:text-[16px]">{k.label}</dt>
            <dd className="t-num order-1 text-[clamp(52px,17vw,108px)] text-accent lg:text-[clamp(64px,6.5vw,104px)]">{k.value}</dd>
            <dd className="order-3 mt-1 whitespace-nowrap text-[17px] font-bold tracking-[-0.02em] md:text-[20px]">
              {k.before} <span aria-hidden="true">→</span><span className="sr-only">to</span> {k.after}
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-7 max-w-[34em] text-[16px] leading-[1.55] text-mute md:text-[17px] lg:col-start-1 lg:row-start-3 lg:mt-5">{l.sub}</p>
      <Button href={casePath('luxora')} id="read_luxora" placement="selected_work" tone="ink" arrow className="mt-7 w-full sm:w-auto sm:justify-self-start lg:col-start-1 lg:row-start-5 lg:mt-9">View case study</Button>
    </article>
  )
}

function TileImage({ t }: { t: WorkTile }) {
  const box = 'aspect-[4/3] w-full sm:aspect-[3/2]'
  const sizes = '(min-width: 1024px) 24vw, (min-width: 640px) 48vw, 100vw'
  // 実際のクリエイター投稿を3枚並べる
  if (t.image === 'posts')
    return (
      <div className={`grid grid-cols-3 gap-[3px] overflow-hidden bg-white ${box}`}>
        {['reel-2', 'reel-1', 'reel-3'].map((k) => {
          const w = workItem(k)
          return w && <div key={k} className="relative"><Image src={w.img} alt={w.alt} fill sizes="(min-width: 1024px) 9vw, (min-width: 640px) 17vw, 34vw" quality={85} className="object-cover object-[50%_35%]" /></div>
        })}
      </div>
    )
  // 実際の Makuake 画面の、商品が写っている左側
  if (t.image === 'campaign')
    return <div className={`relative overflow-hidden bg-ink ${box}`}><Image src={makuake.shot.src} alt={makuake.evidence.alt} fill sizes="(min-width: 1024px) 45vw, (min-width: 640px) 90vw, 180vw" quality={85} className="object-cover object-left" /></div>
  return <CasePhoto slug={t.slug!} sizes={sizes} className={box} note="Illustrative image" />
}

const cta = 'inline-flex min-h-[44px] items-center gap-1.5 text-[16px] font-semibold underline decoration-ink/35 decoration-1 underline-offset-[6px] after:absolute after:inset-0 group-hover:text-accent-deep group-hover:decoration-accent'

// 1枚の実績。subgrid で、同じ行の見出し・数字・リンクの高さをそろえる。スマホは写真のすぐ下に数字を出す
function Tile({ t }: { t: WorkTile }) {
  return (
    <li id={t.id} data-anchor className="group relative row-span-6 grid content-start pb-16 [grid-template-rows:subgrid] last:pb-0 sm:pb-14">
      <TileImage t={t} />
      <p className="mt-4 text-[15px] font-semibold leading-[1.3]">{t.name}</p>
      <h4 className="order-1 mt-4 font-head text-[25px] leading-[1.08] sm:order-none sm:mt-2 sm:text-[clamp(21px,1.75vw,27px)]">{keepHyphens(t.headline)}</h4>
      <p className="order-1 mt-2 max-w-[32em] text-[16px] leading-[1.45] text-mute sm:order-none">{keepHyphens(t.body)}</p>
      <div className="mt-3 sm:mt-6">
        <p className="t-num text-[clamp(60px,19vw,84px)] text-accent sm:text-[clamp(46px,4.5vw,70px)]">{t.kpi.value}</p>
        <p className="mt-2.5 text-[15px] leading-[1.35] text-mute">{t.kpi.label}</p>
      </div>
      <div className="order-1 mt-2 sm:order-none sm:mt-3">
        {t.slug ? (
          <TrackedAnchor href={casePath(t.slug)} ctaId={`work_${t.slug}`} ctaText={t.name} placement="selected_work" className={cta}>
            <span>View case<span className="sr-only">: {t.name}</span></span> <span aria-hidden="true">↗</span>
          </TrackedAnchor>
        ) : (
          <Zoom item={makuake.evidence} label={null}>
            <span className={cta}>View campaign <span aria-hidden="true">↗</span></span>
          </Zoom>
        )}
      </div>
    </li>
  )
}

export default function SelectedWork() {
  return (
    <section id="work" className={`bg-white ${pad}`}>
      <span id="cases" data-anchor aria-hidden="true" />
      <div className={wrap}>
        <Head jp="実績">Case studies</Head>
        <div className="mt-8 md:mt-12"><Featured /></div>
        <div className="mt-16 flex flex-wrap items-end justify-between gap-x-10 gap-y-2 border-t-2 border-ink pt-6 md:mt-24">
          <h3 className="font-head text-[clamp(28px,2.8vw,42px)] leading-none">More case studies</h3>
          <TextLink href={CASES_PATH} id="work_all" placement="work">All case studies</TextLink>
        </div>
        <ul className="mt-6 grid gap-x-6 sm:grid-cols-2 md:mt-8 lg:grid-cols-4">
          {workTiles.map((t) => <Tile key={t.id} t={t} />)}
        </ul>
        <p className="mt-10 max-w-[52em] text-[14px] leading-[1.5] text-mute sm:mt-0">{caseBySlug('luxora')!.related}</p>
      </div>
    </section>
  )
}
