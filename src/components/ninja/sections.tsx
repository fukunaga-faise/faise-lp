import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Check, X } from 'lucide-react'
import FaqList from '@/components/FaqList'
import { CardRail } from '@/components/NinjaFx'
import { FOUNDER_LINKEDIN_URL } from '@/lib/site'
import { GUIDE_BASE, japanGuides } from '@/lib/japan-guides'
import { SHOW_CREATOR_CONTENT, images, track } from '@/lib/japan-launch'
import {
  CORPORATE_NUMBER,
  clan,
  clanSection,
  companyFacts,
  compare,
  cyspera,
  influencer,
  leader,
  ninjaPage,
  launchPlan,
  moreCases,
  pricing,
  promises,
  service,
  trackRecord,
  type AnonCase,
  type ServiceArea,
} from '@/lib/japan-ninja'
import { serviceLinkByAreaKey } from '@/lib/ninja-detail'
import { CtaButton, Eyebrow, H2, MoreLink, Pose, SectionHead, W, container, delay } from './ui'

const OVERVIEW_PATH = '/en/launch-ninja/overview'

// LAUNCH NINJA のセクション部品。LP では要約（compact）、下層ページでは全文（full）を使う。

const promisePoses = ['basho-write', 'basho-read', 'chiyome-film', 'kotaro-leap', 'hanzo-shield']

// ---- 4人のカード（PCは横並び、スマホはカルーセル）
export function ClanCards() {
  return (
    <CardRail label="The four LAUNCH NINJA specialists">
      {clan.map((c, i) => (
        <li key={c.key} data-fx="pop" style={delay(i * 120)} className="w-[78%] shrink-0 snap-center sm:w-[46%] lg:w-auto">
          <article
            className="group flex h-full flex-col overflow-hidden rounded-2xl border-2 border-sumi shadow-[0_10px_24px_rgba(28,25,23,0.18)] transition-transform duration-300 hover:-translate-y-2 hover:-rotate-1"
            style={{ backgroundColor: c.color }}
          >
            <h3 className="whitespace-nowrap px-3 pt-5 text-center font-display text-[22px] uppercase tracking-[0.03em] text-white lg:text-[19px] xl:text-[23px]">#{c.role}</h3>
            <div className="relative mx-4 mt-3 aspect-[4/5] overflow-hidden rounded-xl border-2 border-sumi bg-washi">
              <Image unoptimized src={W(c.key)} alt={c.alt} fill sizes="(min-width: 1024px) 22vw, 70vw" className="object-cover object-top transition-transform duration-500 group-hover:scale-105" />
            </div>
            <div className="mt-5 flex flex-1 flex-col border-t-2 border-sumi bg-white px-4 py-4 text-center">
              <p className="font-inter text-[12px] font-semibold italic text-[#595959]">{c.name}</p>
              <p className="mt-1 text-[15px] font-bold leading-[1.4]" style={{ color: c.color }}>
                {c.does}
              </p>
              <p className="mt-3 text-[13px] leading-[1.6] text-[#444]">“{c.catch}”</p>
              <p className="mt-auto pt-3 text-[11.5px] leading-[1.6] text-[#595959]">
                <span className="font-semibold italic">{clanSection.legendNote}</span> {c.legend}
              </p>
            </div>
          </article>
        </li>
      ))}
    </CardRail>
  )
}

// ---- 5つの約束
function PromisesHead() {
  return (
    <div data-fx className="mx-auto max-w-3xl text-center">
      <p className="flex items-center justify-center gap-3 font-inter text-[12px] font-semibold uppercase tracking-[0.3em] text-[#F2B4A2]">
        <span className="h-px w-8 bg-[#F2B4A2]/60" />
        {promises.label}
        <span className="h-px w-8 bg-[#F2B4A2]/60" />
      </p>
      <H2 lines={promises.h2} light />
      <p className="mt-5 text-[15.5px] leading-[1.9] text-white/80">{promises.lead}</p>
    </div>
  )
}
export function PromisesFull() {
  return (
    <section id="promises" className="scroll-mt-16 bg-[#141A2E] bg-seigaiha-light py-16 text-white md:py-24">
      <div className={container}>
        <PromisesHead />
        <ol className="mt-12 space-y-5">
          {promises.items.map((p, i) => (
            <li key={i} data-fx={i % 2 ? 'right' : 'left'} className="grid gap-5 rounded-2xl border-2 border-white/15 bg-white/[0.03] p-5 md:grid-cols-[120px_minmax(0,1fr)_32px_minmax(0,1.1fr)_150px] md:items-center md:gap-6 md:p-7">
              <p className="flex items-baseline gap-2 md:block">
                <span className="font-inter text-[12px] font-bold uppercase tracking-[0.2em] text-white/70">Promise</span>
                <span className="font-display text-[44px] leading-none text-shu md:block md:text-[64px]">{String(i + 1).padStart(2, '0')}</span>
              </p>
              <div className="rounded-xl border-2 border-white/25 bg-white/5 p-4">
                <p className="font-inter text-[11px] font-bold uppercase tracking-[0.2em] text-[#F5A3B1]">The myth</p>
                <p className="mt-1.5 flex gap-2 text-[16px] leading-[1.55] text-white/80">
                  <X size={18} strokeWidth={2.25} aria-hidden="true" className="mt-[0.2em] shrink-0 text-[#F5A3B1]" />“{p.myth}”
                </p>
              </div>
              <p aria-hidden="true" className="text-center text-[22px] text-[#F2B4A2] md:rotate-[-90deg]">↓</p>
              <p>
                <span className="inline-block rounded-full bg-beni px-3 py-1 font-inter text-[11.5px] font-bold uppercase tracking-[0.14em] text-white">Our promise</span>
                <span className="mt-2 block text-[17px] font-bold leading-[1.5] text-white">{p.so}</span>
              </p>
              <div className="flex justify-center md:-my-10 md:justify-end">
                <Pose name={promisePoses[i]} className="h-[180px] w-auto transition-transform duration-500 hover:-translate-y-2 md:h-[200px]" />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
// LP 用：約束の一文だけを並べ、詳細は About ページへ
export function PromisesCompact() {
  return (
    <section id="promises" className="scroll-mt-16 bg-[#141A2E] bg-seigaiha-light py-16 text-white md:py-24">
      <div className={container}>
        <PromisesHead />
        <ol className="mt-10 grid gap-4 md:grid-cols-5">
          {promises.items.map((p, i) => (
            <li key={i} data-fx="pop" style={delay(i * 80)} className="rounded-2xl border-2 border-white/15 bg-white/[0.04] p-5">
              <span className="font-display text-[34px] leading-none text-shu">{String(i + 1).padStart(2, '0')}</span>
              <p className="mt-2 text-[15px] font-bold leading-[1.5]">{p.so}</p>
            </li>
          ))}
        </ol>
        <div data-fx className="mt-10 flex justify-center">
          <MoreLink href={`${ninjaPage('about').path}#promises`} light>
            See the myths behind our promises
          </MoreLink>
        </div>
      </div>
    </section>
  )
}

// ---- 実績：Cyspera
const featured = track.featured
function CaseCard({ detailed }: { detailed: boolean }) {
  return (
    <div data-fx className="mt-12 grid overflow-hidden rounded-2xl border-2 border-sumi bg-white text-sumi shadow-[0_20px_50px_-20px_rgba(0,0,0,0.6)] md:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)]">
      <div className="relative flex flex-col items-center justify-center gap-6 bg-washi bg-seigaiha p-8">
        <span className="absolute left-4 top-4 rounded-full border-2 border-sumi bg-white px-3 py-1 font-inter text-[11px] font-bold uppercase tracking-[0.18em]">Case 01</span>
        <Image unoptimized src={W('case-cyspera')} alt={featured.image.alt.en} width={featured.image.w} height={featured.image.h} sizes="200px" className="ninja-bob mt-6 h-[200px] w-auto object-contain md:h-[250px]" />
        <div className="w-full rounded-xl border-2 border-sumi bg-white px-4 py-4 text-center shadow-[4px_4px_0_#1D1B1A]">
          <p className="font-display text-[clamp(44px,8vw,60px)] leading-none text-shu">{cyspera.stat.value}</p>
          <p className="mt-2 text-[13.5px] font-semibold leading-[1.4]">{cyspera.stat.label}</p>
        </div>
      </div>
      <div className="p-6 md:p-10">
        <p className="font-inter text-[11px] font-bold uppercase tracking-[0.22em] text-beni">{featured.brand}</p>
        <p className="mt-3 text-[16.5px] font-medium leading-[1.8] text-[#222]">{cyspera.lead}</p>
        <p className="mt-7 font-inter text-[11px] font-bold uppercase tracking-[0.22em] text-[#666]">{cyspera.workLabel}</p>
        {detailed ? (
          <ul className="mt-3 divide-y divide-dashed divide-sumi/15 border-y border-dashed border-sumi/15">
            {cyspera.work.map((w) => (
              <li key={w.title} className="flex gap-3 py-3">
                <Check size={18} strokeWidth={2.5} aria-hidden="true" className="mt-[0.2em] shrink-0 text-beni" />
                <p className="text-[14.5px] leading-[1.65] text-[#444]">
                  <span className="font-bold text-sumi">{w.title}: </span>
                  {w.body}
                  {w.link && (
                    <>
                      {' '}
                      <a href={w.link.href} target="_blank" rel="noopener" className="font-semibold text-beni underline underline-offset-4 hover:text-beni-deep">
                        {w.link.label} ↗
                      </a>
                    </>
                  )}
                </p>
              </li>
            ))}
          </ul>
        ) : (
          <ul className="mt-3 flex flex-wrap gap-2">
            {cyspera.work.map((w) => (
              <li key={w.title} className="inline-flex items-center gap-1.5 rounded-full border-2 border-sumi bg-washi px-3.5 py-1.5 text-[13.5px] font-semibold">
                <Check size={14} strokeWidth={2.5} aria-hidden="true" className="text-beni" />
                {w.title}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
export function CreatorReels() {
  if (!SHOW_CREATOR_CONTENT) return null
  return (
    <div className="mt-14 md:mx-auto md:max-w-[900px]">
      <p data-fx className="text-center font-mincho text-[20px] font-bold md:text-[22px]">
        {featured.videosLabel.en}
      </p>
      <ul className="no-scrollbar -mx-5 mt-6 flex snap-x snap-mandatory scroll-pl-5 gap-4 overflow-x-auto px-5 pb-2 md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0">
        {featured.videos.map((v, i) => (
          <li key={i} data-fx="pop" style={delay(i * 120)} className="w-[70%] shrink-0 snap-start sm:w-[44%] md:w-auto">
            <a href={v.url ?? '#'} target="_blank" rel="noopener" className="group block" aria-label={`${v.platform} — watch the creator video ${i + 1}`}>
              <div className="relative aspect-[9/16] overflow-hidden rounded-2xl border-2 border-white/80 bg-sumi transition-transform duration-300 group-hover:-translate-y-1.5 group-hover:-rotate-1">
                <Image unoptimized src={W(`reel-${i + 1}`)} alt={v.alt.en} fill sizes="(min-width: 768px) 30vw, 70vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.05]" />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-black/20" />
                <span className="absolute left-3 top-3 rounded-full bg-black/60 px-2.5 py-1 font-inter text-[11px] font-medium text-white">{v.platform}</span>
                <span aria-hidden="true" className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-beni shadow-lg transition-transform group-hover:scale-110">
                  <svg viewBox="0 0 24 24" className="ml-0.5 h-6 w-6" fill="currentColor">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </span>
                <span className="absolute bottom-3 right-3 text-[12px] text-white">{featured.watch.en} ↗</span>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
export function CaseSection({ full, list = true }: { full: boolean; list?: boolean }) {
  return (
    <section id="case" className="relative scroll-mt-16 overflow-hidden bg-[#141A2E] py-20 text-white md:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Image unoptimized src={W('edo-night-street')} alt="" fill sizes="100vw" className="object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#141A2E]/70 via-[#141A2E]/40 to-[#141A2E]" />
      </div>
      <div className={`${container} relative`}>
        <Pose name="kotaro-box" className="ninja-bob absolute -top-6 right-0 hidden h-[220px] w-auto lg:block" />
        {full ? (
          <SectionHead en="Voice" label={featured.label.en} title="What we did, step by step" light />
        ) : (
          <SectionHead en="Voice" label={featured.label.en} title={cyspera.title} light />
        )}
        <div className="mt-6 flex justify-center lg:hidden">
          <Pose name="kotaro-box" className="h-[150px] w-auto" />
        </div>
        {!full && !list && <TrackStats light />}
        <CaseCard detailed={full} />
        {full ? (
          <CreatorReels />
        ) : (
          <>
            <div data-fx className="mt-5 flex justify-center">
              <MoreLink href={ninjaPage('case').path} light>
                Read the full case study
              </MoreLink>
            </div>
            {list && (
              <>
                <div className="mt-12 grid gap-5 lg:grid-cols-3">
                  {moreCases.map((c, i) => (
                    <AnonCaseCard key={c.key} c={c} n={i + 2} detailed={false} />
                  ))}
                </div>
                <div data-fx className="mt-10 flex justify-center">
                  <MoreLink href={ninjaPage('cases').path} light>
                    See all case studies
                  </MoreLink>
                </div>
              </>
            )}
          </>
        )}
      </div>
    </section>
  )
}

// ---- インフルエンサーマーケティング（国内5,000人以上のネットワーク）
function InfluencerTop() {
  return (
    <>
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-center">
        <div>
          <SectionHead en="Creators" label={influencer.label} title={influencer.h2} light />
          <p data-fx className="mx-auto mt-6 max-w-[40em] text-center text-[16px] leading-[1.85] text-white/90 lg:text-left">
            {influencer.lead}
          </p>
        </div>
        <div data-fx="pop" className="flex justify-center">
          <Pose name="chiyome-film" className="ninja-bob h-[300px] w-auto md:h-[380px]" />
        </div>
      </div>
      <ul className="mt-12 grid gap-4 sm:grid-cols-3">
        {influencer.stats.map((s, i) => (
          <li key={s.label} data-fx="pop" style={delay(i * 100)} className="rounded-2xl border-2 border-white/30 bg-white/10 p-6 text-center backdrop-blur-sm">
            <p className="font-display text-[clamp(44px,8vw,64px)] leading-none">{s.value}</p>
            <p className="mt-2 text-[14px] font-semibold leading-[1.4] text-white/90">{s.label}</p>
          </li>
        ))}
      </ul>
    </>
  )
}
export function InfluencerSection({ full }: { full: boolean }) {
  return (
    <section id="influencer" className="relative scroll-mt-16 overflow-hidden bg-[#9E1F35] py-20 text-white md:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-seigaiha-light" />
      <div className={`${container} relative`}>
        <InfluencerTop />
        {full ? (
          <>
            <h2 data-fx className="mt-16 text-center font-mincho text-[clamp(21px,4.6vw,28px)] font-bold">
              How we run influencer campaigns in Japan
            </h2>
            <ol className="mt-8 grid gap-4 md:grid-cols-5">
              {influencer.steps.map((s, i) => (
                <li key={s.title} data-fx style={delay(i * 90)} className="rounded-2xl border-2 border-sumi bg-white p-5 text-sumi shadow-[4px_4px_0_#1D1B1A]">
                  <span className="font-display text-[30px] leading-none text-shu">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="mt-2 font-mincho text-[17px] font-bold">{s.title}</h3>
                  <p className="mt-2 text-[14px] leading-[1.7] text-[#444]">{s.body}</p>
                </li>
              ))}
            </ol>
            <div data-fx className="mt-10 grid gap-4 md:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)]">
              <div className="rounded-2xl border-2 border-white/30 bg-white/10 p-6">
                <h2 className="font-mincho text-[17px] font-bold">Influencer campaign types</h2>
                <div className="mt-3 flex flex-wrap gap-2">
                  {influencer.types.map((t) => (
                    <span key={t} className="rounded-full border-2 border-white/60 px-3 py-1 text-[13.5px] font-medium">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <div className="rounded-2xl border-2 border-white/30 bg-white/10 p-6">
                <h2 className="font-mincho text-[17px] font-bold">Categories</h2>
                <p className="mt-3 text-[15px] leading-[1.7] text-white/90">{influencer.categories}</p>
              </div>
            </div>
            <CreatorReels />
            <div data-fx className="mt-12 flex flex-wrap items-center justify-center gap-x-7 gap-y-4">
              <CtaButton light placement="mid" ctaId="ninja_influencer" />
              <Link href={`${GUIDE_BASE}/influencer-marketing-japan`} className="text-[15px] font-semibold underline decoration-1 underline-offset-[6px] hover:text-[#F2B4A2]">
                Read our guide to influencer marketing in Japan
              </Link>
            </div>
          </>
        ) : (
          <div data-fx className="mt-10 flex justify-center">
            <MoreLink href={ninjaPage('influencer').path} light>
              How we run influencer campaigns in Japan
            </MoreLink>
          </div>
        )}
      </div>
    </section>
  )
}

// ---- 選択肢の比較
export function CompareSection() {
  return (
    <section id="compare" className="scroll-mt-16 bg-washi bg-seigaiha py-20 md:py-28">
      <div className={container}>
        <SectionHead en="Compare" label={compare.label} title={compare.h2} />
        <div data-fx className="mt-12 hidden overflow-hidden rounded-2xl border-2 border-sumi bg-white shadow-[0_10px_24px_rgba(28,25,23,0.12)] lg:block">
          <table className="w-full text-left text-[14px] leading-[1.55]">
            <caption className="sr-only">{compare.h2.join(' ')}</caption>
            <thead>
              <tr className="border-b-2 border-sumi">
                <th scope="col" className="p-4" />
                {compare.cols.map((col, i) => (
                  <th key={col} scope="col" className={`p-4 font-mincho text-[15px] font-bold ${i === compare.cols.length - 1 ? 'bg-beni text-white' : ''}`}>
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e6e1da]">
              {compare.rows.map((r) => (
                <tr key={r.k}>
                  <th scope="row" className="p-4 font-semibold">
                    {r.k}
                  </th>
                  {r.v.map((v, i) => (
                    <td key={i} className={`p-4 ${i === r.v.length - 1 ? 'bg-beni/[0.06] font-semibold text-sumi' : 'text-[#555]'}`}>
                      {v}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <ul className="mt-10 space-y-4 lg:hidden">
          {compare.rows.map((r) => (
            <li key={r.k} data-fx className="rounded-2xl border-2 border-sumi bg-white p-5">
              <p className="font-mincho text-[16px] font-bold">{r.k}</p>
              <dl className="mt-3 space-y-1.5 text-[14px]">
                {compare.cols.map((col, i) => (
                  <div key={col} className={`flex justify-between gap-4 rounded-md px-2 py-1 ${i === compare.cols.length - 1 ? 'bg-beni/[0.08] font-semibold' : ''}`}>
                    <dt className="text-[#555]">{col}</dt>
                    <dd className="text-right">{r.v[i]}</dd>
                  </div>
                ))}
              </dl>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-center text-[13px] text-[#595959]">{compare.note}</p>
      </div>
    </section>
  )
}

// ---- 代表（the clan leader）と会社情報
export function FounderSection({ full }: { full: boolean }) {
  return (
    <section id="leader" className="relative scroll-mt-16 overflow-hidden bg-washi bg-seigaiha py-20 md:py-28">
      <div className={`${container} grid gap-12 md:grid-cols-[minmax(0,0.65fr)_minmax(0,1.35fr)] md:items-start lg:gap-16`}>
        <div data-fx="left" className="relative mx-auto w-full max-w-[340px]">
          <span aria-hidden="true" className="absolute inset-0 translate-x-3 translate-y-3 rounded-2xl bg-shu" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border-2 border-sumi">
            <Image unoptimized src={W('founder')} alt={images.founder.alt.en} fill sizes="340px" className="object-cover object-top" />
          </div>
        </div>
        <div data-fx="right">
          <Eyebrow seal="頭">{leader.label}</Eyebrow>
          <H2 lines={leader.h2} />
          <div className="relative mt-6 rounded-2xl border-2 border-sumi bg-white p-6 md:p-8">
            <span aria-hidden="true" className="absolute -top-6 left-5 font-mincho text-[72px] leading-none text-shu">
              “
            </span>
            {(full ? leader.body : leader.body.slice(0, 1)).map((p, i) => (
              <p key={i} className={`text-[16px] leading-[1.9] text-[#333] ${i ? 'mt-4' : ''}`}>
                {p}
              </p>
            ))}
            <p className="mt-5 font-mincho text-[16px] font-bold">{leader.signature}</p>
          </div>
          {full ? (
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              <ol className="space-y-1.5 text-[14px] text-[#444]">
                {track.founder.career.map((c) => (
                  <li key={c.period}>
                    <span className="mr-3 font-mono text-[13px] text-[#555]">{c.period}</span>
                    {c.org.en}
                  </li>
                ))}
                <li className="pt-2">
                  <a href={FOUNDER_LINKEDIN_URL} target="_blank" rel="noopener" className="inline-flex items-center gap-2 font-inter text-[13px] font-semibold uppercase tracking-[0.18em] text-beni hover:text-beni-deep">
                    LinkedIn <span aria-hidden="true">↗</span>
                  </a>
                </li>
              </ol>
              <dl id="company" className="space-y-1.5 text-[13.5px]">
                {[...companyFacts.rows, ...(CORPORATE_NUMBER ? [{ k: 'Corporate No.', v: CORPORATE_NUMBER }] : [])]
                  .filter((r) => r.k !== 'Service' && r.k !== 'CEO')
                  .map((r) => (
                    <div key={r.k} className="flex gap-3">
                      <dt className="w-[78px] shrink-0 font-semibold text-[#555]">{r.k}</dt>
                      <dd className="text-[#333]">{r.v}</dd>
                    </div>
                  ))}
              </dl>
            </div>
          ) : (
            <div className="mt-6">
              <MoreLink href={`${ninjaPage('about').path}#leader`}>About us and our company</MoreLink>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

// ---- FAQ
export function FaqSection({ items, title, more }: { items: { q: string; a: string }[]; title: string; more?: boolean }) {
  return (
    <section id="faq" className="relative scroll-mt-16 overflow-hidden bg-white py-20 md:py-28">
      <div className="relative mx-auto w-full max-w-[920px] px-5 md:px-10">
        <Pose name="basho-read" className="ninja-bob absolute -left-56 top-4 hidden h-[260px] w-auto 2xl:block" />
        <SectionHead en="Q&A" label="FAQ" title={title} />
        <div className="mt-6 flex justify-center 2xl:hidden">
          <Pose name="basho-read" className="h-[150px] w-auto" />
        </div>
        <div data-fx className="mt-12 rounded-2xl border-2 border-sumi bg-white px-5 shadow-[0_10px_24px_rgba(28,25,23,0.12)] md:px-8">
          <FaqList items={items} divider="divide-[#e6e1da] border-transparent" qClass="text-shu" />
        </div>
        {more && (
          <div data-fx className="mt-8 flex justify-center">
            <MoreLink href={ninjaPage('faq').path}>See all questions</MoreLink>
          </div>
        )}
      </div>
    </section>
  )
}

// ---- ガイド記事への内部リンク
export function GuidesList({ limit, latest = false }: { limit?: number; latest?: boolean }) {
  const list = limit ? japanGuides.slice(0, limit) : japanGuides
  return (
    <div data-fx className="mx-auto w-full max-w-[920px] px-5 md:px-10">
      <p className="text-center font-mincho text-[19px] font-bold">{latest ? 'Latest guides' : 'Guides to marketing and selling in Japan'}</p>
      {latest && (
        <p className="mx-auto mt-3 max-w-[42em] text-center text-[14.5px] leading-[1.7] text-[#444]">
          New:{' '}
          <Link href={`${GUIDE_BASE}/japanese-instagram-marketing-overseas-brands`} className="font-semibold text-beni underline underline-offset-4">
            Instagram marketing in Japan for overseas brands
          </Link>
          {' '}and{' '}
          <Link href={`${GUIDE_BASE}/yogibo-japan-success-case`} className="font-semibold text-beni underline underline-offset-4">
            how Yogibo won in Japan
          </Link>
          .
        </p>
      )}
      <ul className="mt-5 grid gap-3 sm:grid-cols-2">
        {list.map((g) => (
          <li key={g.slug}>
            <Link href={`${GUIDE_BASE}/${g.slug}`} className="group flex h-full items-center justify-between gap-3 rounded-xl border-2 border-sumi/15 bg-washi px-4 py-3.5 text-[14.5px] font-medium leading-[1.5] transition-colors hover:border-beni hover:text-beni">
              {g.h1}
              <ArrowRight size={16} strokeWidth={2} aria-hidden="true" className="shrink-0 transition-transform group-hover:translate-x-1" />
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-5 text-center text-[14px] text-[#555]">
        <Link href={GUIDE_BASE} className="font-semibold text-beni underline underline-offset-4">
          See all {japanGuides.length} guides
        </Link>
      </p>
    </div>
  )
}

// ---- 下層ページの最後に置く問い合わせ帯
export function CtaBand() {
  return (
    <section className="relative overflow-hidden bg-beni py-14 text-white md:py-20">
      <div className={`${container} flex flex-col items-center gap-6 text-center md:flex-row md:justify-between md:text-left`}>
        <div className="flex items-center gap-6">
          <Pose name="chiyome-letter" className="hidden h-[170px] w-auto md:block" />
          <div>
            <p className="font-mincho text-[clamp(22px,5vw,32px)] font-bold leading-[1.35]">Ready to launch in Japan?</p>
            <p className="mt-2 text-[15px] text-white/85">Tell us about your product. We reply within 2 business days with a free one-page Japan Scan.</p>
          </div>
        </div>
        <div className="flex shrink-0 flex-col items-center gap-3 md:items-end">
          <CtaButton light placement="page_end" ctaId="ninja_band" />
          <Link href={`${OVERVIEW_PATH}#get-pdf`} data-cta="ninja_overview_band" className="text-[14px] font-semibold text-white underline decoration-white/50 underline-offset-4 hover:decoration-white">
            Not ready to talk? Get the 3-minute overview (PDF)
          </Link>
        </div>
      </div>
    </section>
  )
}

// ---- サービス：4つの柱（インフルエンサー・ローカライズ・PR・パフォーマンス）
const ninjaByKey = Object.fromEntries(clan.map((c) => [c.key, c]))
function ServiceAreaCard({ a, i, full }: { a: ServiceArea; i: number; full: boolean }) {
  const c = ninjaByKey[a.ninja]
  return (
    <li id={a.key} data-fx="pop" style={delay(i * 110)} className="group flex scroll-mt-20 flex-col overflow-hidden rounded-2xl border-2 border-sumi bg-white shadow-[0_10px_24px_rgba(28,25,23,0.14)] transition-transform duration-300 hover:-translate-y-1.5">
      <div className="relative flex h-[220px] items-end justify-center overflow-hidden" style={{ backgroundColor: c.color }}>
        <div aria-hidden="true" className="absolute inset-0 bg-seigaiha-light" />
        <span className="absolute left-4 top-4 font-display text-[34px] leading-none text-white/45">{String(i + 1).padStart(2, '0')}</span>
        <Pose name={a.pose} className="relative h-[205px] w-auto translate-y-4 transition-transform duration-500 group-hover:translate-y-0" />
      </div>
      <div className="flex items-baseline justify-between gap-2 border-y-2 border-sumi px-4 py-3">
        <p className="whitespace-nowrap font-display text-[18px] uppercase leading-none tracking-[0.03em]" style={{ color: c.color }}>
          #{c.role}
        </p>
        <p className="truncate text-[12px] text-[#595959]">{c.name}</p>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-mincho text-[20px] font-bold leading-[1.3]">
          {serviceLinkByAreaKey[a.key] ? (
            <Link href={serviceLinkByAreaKey[a.key]} className="underline decoration-sumi/25 underline-offset-4 hover:text-beni">
              {a.title}
            </Link>
          ) : (
            a.title
          )}
        </h3>
        <p className="mt-1.5 text-[14.5px] font-bold leading-[1.45]" style={{ color: c.color }}>
          {a.headline}
        </p>
        <p className="mt-3 text-[14.5px] leading-[1.75] text-[#555]">{a.body}</p>
        {full && (
          <ol className="mt-4 space-y-2.5 border-t-2 border-dashed border-sumi/15 pt-4">
            {a.points.map((p) => (
              <li key={p.title} className="flex gap-2.5 text-[14px] leading-[1.6]">
                <Check size={17} strokeWidth={2.5} aria-hidden="true" className="mt-[0.2em] shrink-0" style={{ color: c.color }} />
                <span>
                  <span className="font-bold">{p.title}: </span>
                  <span className="text-[#444]">{p.body}</span>
                </span>
              </li>
            ))}
          </ol>
        )}
        <p className="mt-auto pt-4">
          <span className="inline-block rounded-full border-2 border-sumi bg-washi px-3 py-1 text-[12.5px] font-semibold leading-[1.4]">{a.proof}</span>
        </p>
      </div>
    </li>
  )
}
export function ServiceSection({ full }: { full: boolean }) {
  return (
    <section id="service" className="relative scroll-mt-16 overflow-hidden bg-washi bg-seigaiha py-20 md:py-28">
      <div className={container}>
        <SectionHead en="Service" label={service.label} title={service.h2} />
        <p data-fx className="mx-auto mt-6 max-w-[44em] text-center text-[15.5px] leading-[1.85] text-[#555]">
          {service.lead}
        </p>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {service.areas.map((a, i) => (
            <ServiceAreaCard key={a.key} a={a} i={i} full={full} />
          ))}
        </ul>
        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {[
            { title: service.alsoTitle, items: service.also },
            { title: service.partnerTitle, items: service.partner },
            { title: service.channelsTitle, items: service.channels },
          ].map((g) => (
            <div key={g.title} data-fx className="rounded-2xl border-2 border-dashed border-sumi/40 bg-white/80 p-5">
              <p className="font-mincho text-[17px] font-bold">{g.title}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {g.items.map((p) => (
                  <span key={p} className="rounded-full border-2 border-sumi bg-white px-3 py-1 text-[13px] font-medium">
                    {p}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
        {!full && (
          <div data-fx className="mt-10 flex justify-center">
            <MoreLink href={ninjaPage('services').path}>How we price and run a launch</MoreLink>
          </div>
        )}
      </div>
    </section>
  )
}

// ---- 進め方（例）
export function LaunchPlanSection() {
  const colors = ['bg-sumi', 'bg-beni', 'bg-[#2B3A67]']
  return (
    <section id="how-we-work" className="scroll-mt-16 bg-white py-20 md:py-28">
      <div className={container}>
        <SectionHead en="Timeline" label={launchPlan.label} title={launchPlan.h2} />
        <p data-fx className="mx-auto mt-6 max-w-[40em] text-center text-[15px] leading-[1.8] text-[#555]">
          {launchPlan.lead}
        </p>
        <ol className="mt-12 grid gap-5 md:grid-cols-3">
          {launchPlan.phases.map((p, i) => (
            <li key={p.name} data-fx style={delay(i * 120)} className="overflow-hidden rounded-2xl border-2 border-sumi bg-white shadow-[4px_4px_0_#1D1B1A]">
              <div className={`${colors[i]} px-5 py-4 text-white`}>
                <p className="font-display text-[26px] uppercase leading-none tracking-[0.03em]">{p.name}</p>
                <p className="mt-1.5 text-[13px] text-white/80">{p.when}</p>
              </div>
              <ul className="space-y-2 p-5">
                {p.items.map((it) => (
                  <li key={it} className="flex gap-2.5 text-[14.5px] leading-[1.6]">
                    <Check size={16} strokeWidth={2.5} aria-hidden="true" className="mt-[0.25em] shrink-0 text-beni" />
                    {it}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

// ---- 料金
export function PricingSection() {
  return (
    <section id="pricing" className="scroll-mt-16 bg-washi bg-seigaiha py-20 md:py-28">
      <div className={container}>
        <SectionHead en="Pricing" label={pricing.label} title={pricing.h2} />
        <p data-fx className="mx-auto mt-6 max-w-[44em] text-center text-[15.5px] leading-[1.85] text-[#555]">
          {pricing.lead}
        </p>
        <div data-fx className="mx-auto mt-12 max-w-[1000px] overflow-hidden rounded-2xl border-2 border-sumi bg-white shadow-[0_10px_24px_rgba(28,25,23,0.12)]">
          <table className="w-full text-left">
            <caption className="sr-only">How LAUNCH NINJA by Faise prices each service</caption>
            <thead className="hidden border-b-2 border-sumi bg-sumi text-white md:table-header-group">
              <tr>
                <th scope="col" className="p-4 font-mincho text-[15px]">Service</th>
                <th scope="col" className="p-4 font-mincho text-[15px]">How it’s priced</th>
                <th scope="col" className="p-4 text-right font-mincho text-[15px]">Fee model</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e6e1da]">
              {pricing.rows.map((r) => (
                <tr key={r.service} className="grid gap-1 px-5 py-4 md:table-row md:p-0">
                  <th scope="row" className="font-mincho text-[16px] font-bold md:p-4 md:align-top">
                    {r.service}
                  </th>
                  <td className="text-[14px] leading-[1.65] text-[#555] md:p-4">{r.how}</td>
                  <td className="md:p-4 md:text-right md:align-top">
                    <span className="block font-display text-[20px] leading-none text-beni">{r.price}</span>
                    <span className="mt-1 block text-[12.5px] text-[#595959]">{r.unit}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="flex flex-col gap-2 border-t-2 border-sumi bg-[#141A2E] px-5 py-5 text-white md:flex-row md:items-center md:justify-between md:px-6">
            <div>
              <p className="font-display text-[20px] uppercase tracking-[0.04em] text-[#F2B4A2]">{pricing.package.title}</p>
              <p className="mt-1 max-w-[40em] text-[14px] leading-[1.6] text-white/85">{pricing.package.body}</p>
            </div>
            <p className="shrink-0 font-display text-[24px]">{pricing.package.price}</p>
          </div>
        </div>
        <p className="mt-5 text-center text-[13px] text-[#595959]">{pricing.note}</p>
        <div data-fx className="mt-8 flex justify-center">
          <CtaButton placement="mid" ctaId="ninja_pricing" />
        </div>
      </div>
    </section>
  )
}

// ---- 実績：数字の帯と匿名の事例
export function TrackStats({ light = false }: { light?: boolean }) {
  return (
    <ul className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
      {trackRecord.stats.map((s, i) => (
        <li key={s.label} data-fx="pop" style={delay(i * 90)} className={`rounded-2xl border-2 p-5 text-center ${light ? 'border-white/30 bg-white/10 backdrop-blur-sm' : 'border-sumi bg-white shadow-[4px_4px_0_#1D1B1A]'}`}>
          <p className={`font-display text-[clamp(34px,6vw,52px)] leading-none ${light ? 'text-white' : 'text-shu'}`}>{s.value}</p>
          <p className={`mt-2 text-[13px] font-semibold leading-[1.4] ${light ? 'text-white/90' : 'text-[#444]'}`}>{s.label}</p>
        </li>
      ))}
    </ul>
  )
}
export function AnonCaseCard({ c, n, detailed }: { c: AnonCase; n: number; detailed: boolean }) {
  return (
    <article id={c.key} data-fx className="flex scroll-mt-20 flex-col overflow-hidden rounded-2xl border-2 border-sumi bg-white text-sumi shadow-[0_14px_34px_-18px_rgba(0,0,0,0.55)]">
      <div className="flex items-center justify-between gap-3 border-b-2 border-sumi bg-washi px-5 py-3">
        <span className="font-inter text-[11px] font-bold uppercase tracking-[0.18em]">Case {String(n).padStart(2, '0')}</span>
        <span className="text-[12px] font-semibold text-[#595959]">{c.origin}</span>
      </div>
      <div className="flex flex-1 flex-col p-5 md:p-6">
        <p className="font-inter text-[11px] font-bold uppercase tracking-[0.2em] text-beni">{c.product}</p>
        <h3 className="mt-2 font-mincho text-[19px] font-bold leading-[1.4]">
          <Link href={`/en/launch-ninja/case-studies/${c.key}`} className="hover:text-beni">
            {c.title}
          </Link>
        </h3>
        {detailed && <p className="mt-3 text-[15px] leading-[1.75] text-[#444]">{c.summary}</p>}
        <ul className={`mt-4 grid gap-2 ${c.stats.length > 3 ? 'grid-cols-2' : 'grid-cols-3'}`}>
          {c.stats.map((s) => (
            <li key={s.label} className="rounded-lg bg-washi px-2 py-2.5 text-center">
              <p className="font-display text-[24px] leading-none text-shu">{s.value}</p>
              <p className="mt-1 text-[11.5px] leading-[1.35] text-[#555]">{s.label}</p>
            </li>
          ))}
        </ul>
        {detailed ? (
          <ul className="mt-5 divide-y divide-dashed divide-sumi/15 border-y border-dashed border-sumi/15">
            {c.work.map((w) => (
              <li key={w.title} className="flex gap-3 py-2.5">
                <Check size={17} strokeWidth={2.5} aria-hidden="true" className="mt-[0.2em] shrink-0 text-beni" />
                <p className="text-[14.5px] leading-[1.6] text-[#444]">
                  <span className="font-bold text-sumi">{w.title}: </span>
                  {w.body}
                </p>
              </li>
            ))}
          </ul>
        ) : (
          <ul className="mt-auto flex flex-wrap gap-1.5 pt-4">
            {c.services.map((s) => (
              <li key={s} className="rounded-full border border-sumi/40 px-2.5 py-0.5 text-[12px] font-medium text-[#444]">
                {s}
              </li>
            ))}
          </ul>
        )}
        <p className="pt-4">
          <Link href={`/en/launch-ninja/case-studies/${c.key}`} className="inline-flex items-center gap-1.5 text-[13.5px] font-bold text-beni hover:text-beni-deep">
            Read the case study <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </p>
      </div>
    </article>
  )
}
