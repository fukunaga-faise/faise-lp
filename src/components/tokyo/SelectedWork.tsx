import TrackedAnchor from '@/components/TrackedAnchor'
import { CASES_PATH, LP_PATH, USD_NOTE, casePath, workTiles, type WorkTile } from '@/lib/faise-tokyo'
import { CaseTile } from './CaseMedia'
import Rail from './Rail'
import { Head, TextLink, keepHyphens, pad, wrap } from './ui'

// 実績。全件を同じ形のカードで横1列に並べる。並び順・数字・総数は src/lib/faise-tokyo.ts の workTiles だけで決まる
const ALL = 'View all case studies'

// 行は subgrid でそろえる（写真・名前・見出し・数字・説明・リンクの6行）
function Card({ t }: { t: WorkTile }) {
  return (
    <li id={t.id} data-anchor className="group relative row-span-6 grid content-start [grid-template-rows:subgrid]">
      <CaseTile slug={t.slug} sizes="(min-width: 1024px) 32vw, (min-width: 640px) 46vw, 82vw" className="aspect-[16/9] w-full" />
      <p className="mt-4 text-[15px] font-semibold leading-[1.3]">{t.name}</p>
      <h3 className="mt-2 font-head text-[clamp(22px,1.9vw,28px)] leading-[1.08]">{keepHyphens(t.headline)}</h3>
      <p className="t-num mt-6 text-[clamp(52px,5vw,72px)] text-accent">{t.kpi.value}</p>
      <p className="mt-2.5 text-[15px] leading-[1.35] text-mute">{t.kpi.label}</p>
      <div className="mt-2">
        <TrackedAnchor href={casePath(t.slug)} ctaId={t.slug === 'luxora' ? 'read_luxora' : `work_${t.slug}`} ctaText={t.name} placement="selected_work" className="inline-flex min-h-[44px] items-center gap-1.5 text-[16px] font-semibold underline decoration-ink/35 decoration-1 underline-offset-[6px] after:absolute after:inset-0 group-hover:text-accent-deep group-hover:decoration-accent">
          <span>View case<span className="sr-only">: {t.name}</span></span> <span aria-hidden="true">↗</span>
        </TrackedAnchor>
      </div>
    </li>
  )
}

export default function SelectedWork() {
  return (
    <section id="work" className={`bg-white ${pad}`}>
      <span id="cases" data-anchor aria-hidden="true" />
      <span id="results" data-anchor aria-hidden="true" />
      <div className={wrap}>
        <Rail label="Case studies" count={workTiles.length} heading={<Head jp="実績">Case studies</Head>} link={<TextLink href={CASES_PATH} id="work_all" placement="work">{ALL}</TextLink>}>
          {workTiles.map((t) => <Card key={t.id} t={t} />)}
          <li className="row-span-6 grid">
            {/* 文字だけのリンク。カードの高さの中央に置き、余白も含めてどこを押しても開く */}
            <TrackedAnchor href={CASES_PATH} ctaId="work_all_card" ctaText={ALL} placement="selected_work" className="group flex items-center md:pl-6">
              <span className="font-head text-[clamp(30px,2.9vw,42px)] leading-[1.08] transition-colors group-hover:text-accent-deep">
                View all <span className="block">case studies <span aria-hidden="true" className="inline-block text-accent transition-transform group-hover:translate-x-2 motion-reduce:transition-none">→</span></span>
              </span>
            </TrackedAnchor>
          </li>
        </Rail>
        <p className="mt-7 max-w-[52em] text-[14px] leading-[1.5] text-mute">{USD_NOTE}</p>
        <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
          <TextLink href={`${LP_PATH}/reviews`} id="work_reviews" placement="selected_work">What you can verify</TextLink>
          <TextLink href={`${LP_PATH}/overview`} id="work_overview" placement="selected_work">3-minute overview</TextLink>
        </p>
      </div>
    </section>
  )
}
