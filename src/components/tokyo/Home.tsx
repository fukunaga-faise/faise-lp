import type { Metadata } from 'next'
import Image from 'next/image'
import {
  AGENCY_PATH, BRAND, BRAND_LINE, CASES_PATH, CTA, IMG, LP_PATH, VIDEO_HREF,
  agency, capabilities, casePath, challenges, faq, final, founder, founderExperience, founderVideo, hero, lpCases, lpMeta, model, phases,
  plans, pricingNote, pricingScope, results, showreel, visibleWork, workItem, type CaseStudy, type Plan, type Work,
} from '@/lib/faise-tokyo'
import { FOUNDER_ID, FOUNDER_LINKEDIN_URL, ORG_ID, SITE_URL } from '@/lib/site'
import TrackedAnchor from '@/components/TrackedAnchor'
import CaseVisual from './CaseVisual'
import Header from './Header'
import Inquiry from './Inquiry'
import { Button, FaqRows, Footer, TextLink, keepHyphens, pad, wrap } from './ui'
import VideoPlayer from './VideoPlayer'

// FAISE TOKYO の英語トップ（/en/launch-ninja）。文言と数字は src/lib/faise-tokyo.ts だけに置く。
export const OG_IMAGE = '/og/faise-tokyo.jpg'

export function homeMetadata(): Metadata {
  const { title, description } = lpMeta
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: LP_PATH, languages: { en: LP_PATH, ja: '/japan-launch', 'x-default': LP_PATH } },
    openGraph: { title, description, type: 'website', locale: 'en_US', url: `${SITE_URL}${LP_PATH}`, siteName: BRAND, images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: `${BRAND}: ${BRAND_LINE}` }] },
    twitter: { card: 'summary_large_image', title, description, images: [OG_IMAGE] },
  }
}

const url = `${SITE_URL}${LP_PATH}`
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: lpMeta.title, description: lpMeta.description, inLanguage: 'en', about: { '@id': `${url}#service` }, publisher: { '@id': ORG_ID }, breadcrumb: { '@id': `${url}#breadcrumb` } },
    { '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`, itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Faise Inc.', item: SITE_URL }, { '@type': 'ListItem', position: 2, name: BRAND, item: url }] },
    {
      '@type': 'Service', '@id': `${url}#service`, name: `${BRAND}: ${BRAND_LINE}`, serviceType: ['Japan marketing agency', 'Influencer marketing in Japan', 'Paid media in Japan', 'E-commerce optimization in Japan'],
      description: lpMeta.definition, url, provider: { '@id': ORG_ID }, areaServed: { '@type': 'Country', name: 'Japan' }, availableLanguage: ['English', 'Japanese'],
      audience: { '@type': 'BusinessAudience', name: 'Overseas consumer brands in beauty and consumer technology' },
      hasOfferCatalog: {
        '@type': 'OfferCatalog', name: 'Engagements',
        itemListElement: plans.map((p) => ({
          '@type': 'Offer', name: p.name, description: `${p.forWho} ${p.term}.`, url: `${url}#${p.id}`,
          priceSpecification: { '@type': p.unit ? 'UnitPriceSpecification' : 'PriceSpecification', minPrice: p.usd, priceCurrency: 'USD', ...(p.unit ? { unitCode: 'MON' } : {}) },
        })),
      },
    },
    { '@type': 'Person', '@id': FOUNDER_ID, name: founder.name, jobTitle: 'Founder & CEO', worksFor: { '@id': ORG_ID }, url: `${url}/founder`, image: `${SITE_URL}${IMG('founder')}`, sameAs: [FOUNDER_LINKEDIN_URL], knowsLanguage: ['en', 'ja'] },
    { '@type': 'FAQPage', '@id': `${url}#faq`, mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
  ],
}

// ---- ヒーロー
function Pic({ w, className = '', priority = false, sizes, pos = 'object-top' }: { w: Work; className?: string; priority?: boolean; sizes: string; pos?: string }) {
  return (
    <div className={`relative overflow-hidden bg-[#E6E6E1] ${className}`}>
      <Image src={w.img} alt={w.alt} fill priority={priority} sizes={sizes} className={`object-cover ${pos}`} />
    </div>
  )
}
function HeroSection() {
  const store = workItem('store')!
  const reel = workItem('reel-2')
  return (
    <section className="bg-paper pb-14 pt-[88px] md:pb-20 md:pt-[120px]">
      <div className={wrap}>
        <p className="whitespace-nowrap text-[11.5px] font-medium uppercase tracking-[0.02em] text-mute sm:text-[13px] sm:tracking-[0.06em] md:text-[14px]">{hero.eyebrow}</p>
        <h1 className="t-display mt-4 md:mt-6">
          {hero.h1.map((l) => (
            <span key={l} className="block">{l}</span>
          ))}
        </h1>
        <div className="mt-6 grid gap-12 md:mt-10 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5 xl:col-span-4">
            <p className="t-lead text-[#3D3D3D]">{hero.sub}</p>
            <div className="mt-7 flex flex-col items-start gap-3 md:mt-9">
              <Button id="hero_book" placement="hero" lpEvent="hero_book_call_click" className="w-full sm:w-auto">{CTA.book}</Button>
              <TextLink id="hero_results" placement="hero" href="#results">{CTA.results}</TextLink>
            </div>
            <div className="mt-7 flex items-center gap-4 border-t border-line pt-6 md:mt-9">
              <Image src={IMG('founder-640')} alt="" width={56} height={56} className="h-14 w-14 object-cover object-top" />
              <p className="text-[15px] leading-[1.45] text-mute">
                <span className="block font-medium text-ink">{founder.name}</span>
                {hero.trust}
              </p>
            </div>
          </div>
          <div className="lg:col-span-7 xl:col-span-8">
            {showreel ? (
              <VideoPlayer video={showreel} event="showreel_play" className="aspect-[16/9]" />
            ) : (
              <figure>
                {reel ? (
                  <div className="grid h-[280px] grid-cols-[1.45fr_1fr] gap-2 sm:h-[400px] md:h-[500px] md:gap-3">
                    <Pic w={store} priority sizes="(min-width: 1024px) 45vw, 60vw" pos="object-left-top" />
                    <Pic w={reel} priority sizes="(min-width: 1024px) 30vw, 40vw" />
                  </div>
                ) : (
                  <Pic w={store} priority sizes="(min-width: 1024px) 62vw, 100vw" className="aspect-[16/10]" />
                )}
                <figcaption className="mt-3 text-[14px] text-mute">Our work for Cyspera, a Swiss skincare brand, in Japan.</figcaption>
              </figure>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

// ---- 実績
function ResultsSection() {
  return (
    <section id="results" className="bg-white py-20 md:py-28">
      <div className={wrap}>
        <h2 className="t-h2">Growth you can measure.</h2>
        <ul className="mt-10 border-t border-ink md:mt-16">
          {results.map((r) => (
            <li key={r.title} className="border-b border-line">
              <TrackedAnchor href={casePath(r.caseSlug)} ctaId={`result_${r.caseSlug}`} ctaText={r.title} placement="results" className="group grid items-baseline gap-x-8 gap-y-3 py-7 md:grid-cols-12 md:py-9">
                <span className="t-num text-[clamp(64px,9.2vw,136px)] transition-colors group-hover:text-accent md:col-span-5 lg:col-span-6">{r.value}</span>
                <span className="md:col-span-4">
                  <span className="t-h3 block">{keepHyphens(r.title)}</span>
                  <span className="mt-1.5 block text-[16px] leading-[1.5] text-mute">{r.detail}</span>
                  {r.note && <span className="mt-1.5 block text-[14px] leading-[1.5] text-mute">{r.note}</span>}
                </span>
                <span className="whitespace-nowrap text-[16px] font-medium underline decoration-ink/35 underline-offset-[6px] group-hover:text-accent md:col-span-3 md:text-right lg:col-span-2">Read the case</span>
              </TrackedAnchor>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

// ---- 制作物（幅と比率を変えて並べる。許可待ちの素材がなくても崩れない）
function Figure({ w, box, sizes, pos }: { w: Work; box: string; sizes: string; pos?: string }) {
  const body = (
    <>
      <Pic w={w} sizes={sizes} pos={pos} className={box} />
      <figcaption className="mt-3 text-[15px] leading-[1.45]">
        <span className="font-medium">{w.title}</span>
        <span className="block text-mute">{w.category}</span>
      </figcaption>
    </>
  )
  return <figure>{w.href ? <a href={w.href} target="_blank" rel="noopener" className="block hover:text-accent">{body}</a> : body}</figure>
}
function WorkSection() {
  const get = (k: string) => visibleWork.find((w) => w.key === k)
  const store = get('store')!
  const mobile = get('mobile')!
  const catalog = get('catalog')!
  const ad = get('ad-portrait')
  const howto = get('ad-howto')
  const reels = visibleWork.filter((w) => w.key.startsWith('reel-'))
  return (
    <section id="work" className={`bg-paper ${pad}`}>
      <div className={wrap}>
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <h2 className="t-h2 max-w-[12em]">See what we actually build in Japan.</h2>
          <TextLink href={CASES_PATH} id="work_all" placement="work">All case studies</TextLink>
        </div>
        <div className="mt-10 space-y-8 md:mt-16 md:space-y-14">
          {/* 店舗の画面（16:10）と縦長の広告（2:3）を、どちらも切り取らずに同じ高さで並べる */}
          <div className="md:grid md:grid-cols-[1.6fr_0.6667fr] md:gap-5">
            <Figure w={reels.length ? store : catalog} box="aspect-[16/10]" sizes="(min-width: 768px) 70vw, 100vw" />
            <div className="hidden md:block"><Figure w={ad ?? mobile} box="aspect-[2/3]" sizes="30vw" /></div>
          </div>
          <ul className="no-scrollbar -mx-5 flex snap-x snap-mandatory scroll-pl-5 gap-3 overflow-x-auto px-5 md:hidden" aria-label="More work">
            {[...(reels[0] ? [reels[0]] : []), ...(ad ? [ad] : []), ...reels.slice(1), mobile].map((w) => (
              <li key={w.key} className="w-[62%] shrink-0 snap-start"><Figure w={w} box="aspect-[9/14]" sizes="62vw" /></li>
            ))}
          </ul>
          {reels.length > 0 && (
            <ul className="hidden gap-5 md:grid md:grid-cols-4">
              {[...reels, ...(ad ? [mobile] : [])].map((w) => (
                <li key={w.key}><Figure w={w} box="aspect-[9/14]" sizes="25vw" /></li>
              ))}
            </ul>
          )}
          {/* 許可待ちの素材がないときは、最初の画面と同じ商品ページを繰り返さず、店舗の一覧だけを上に出す */}
          {reels.length > 0 && (
            <div className={howto ? 'md:grid md:grid-cols-[1fr_1.6fr] md:gap-5' : ''}>
              {howto && <div className="hidden md:block"><Figure w={howto} box="aspect-square" sizes="38vw" /></div>}
              <Figure w={catalog} box="aspect-[16/10]" sizes="(min-width: 768px) 62vw, 100vw" />
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

// ---- 課題
function ChallengesSection() {
  return (
    <section className={`bg-white ${pad}`}>
      <div className={`${wrap} grid gap-10 lg:grid-cols-12`}>
        <h2 className="t-h2 lg:col-span-6">{challenges.h2}</h2>
        <div className="lg:col-span-5 lg:col-start-8">
          <ul className="border-t border-ink">
            {challenges.items.map((t) => (
              <li key={t} className="border-b border-line py-5 text-[18px] leading-[1.45] tracking-[-0.012em] md:text-[20px]">{t}</li>
            ))}
          </ul>
          <p className="t-h3 mt-10 text-accent">{challenges.close}</p>
          <p className="mt-10 text-[16px] text-mute">{challenges.firstLaunch.text}</p>
          <TextLink href={challenges.firstLaunch.href} id="first_launch" placement="challenges">{challenges.firstLaunch.link}</TextLink>
        </div>
      </div>
    </section>
  )
}

// ---- 事例
function CaseText({ c, light = false }: { c: CaseStudy; light?: boolean }) {
  return (
    <div className="flex h-full flex-col">
      <p className={`flex gap-4 text-[15px] ${light ? 'text-white/75' : 'text-mute'}`}>
        <span className={light ? 'text-white' : 'text-ink'}>{c.num}</span> {c.name}, {c.category}
      </p>
      <h3 className="mt-4 text-[clamp(26px,2.9vw,42px)] font-semibold leading-[1.1] tracking-[-0.035em]">{keepHyphens(c.headline)}</h3>
      <p className={`mt-5 max-w-[34em] text-[17px] leading-[1.6] ${light ? 'text-white/80' : 'text-mute'}`}>{c.summary}</p>
      <dl className="mt-7 flex flex-wrap gap-x-10 gap-y-4">
        {c.stats.map((s) => (
          <div key={s.label} className="flex flex-col-reverse">
            <dt className={`mt-1 text-[14px] ${light ? 'text-white/75' : 'text-mute'}`}>{s.label}</dt>
            <dd className="text-[28px] font-semibold leading-none tracking-[-0.04em] md:text-[34px]">{s.value}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-6 lg:mt-auto lg:pt-8">
        <TextLink href={casePath(c.slug)} id={`case_${c.slug}`} placement="cases" light={light}>Read the case study</TextLink>
      </div>
    </div>
  )
}
function CasesSection() {
  const [a, b, c, d] = lpCases
  return (
    <section id="cases" className={`bg-paper ${pad}`}>
      <div className={wrap}>
        <h2 className="t-h2">Selected results from Japan.</h2>
        <article className="mt-10 grid gap-8 md:mt-16 lg:grid-cols-12 lg:gap-12">
          <CaseVisual visual={a.visual} className="min-h-[400px] lg:col-span-7 lg:min-h-[560px]" />
          <div className="lg:col-span-5 lg:py-2"><CaseText c={a} /></div>
        </article>
        <div className="mt-16 grid gap-16 md:mt-24 lg:grid-cols-2 lg:gap-12">
          {[b, c].map((x) => (
            <article key={x.slug} className="flex flex-col gap-8">
              <CaseVisual visual={x.visual} className="min-h-[380px] shrink-0 lg:min-h-[590px]" />
              <CaseText c={x} />
            </article>
          ))}
        </div>
        <article className="mt-16 grid gap-8 md:mt-24 lg:grid-cols-12 lg:gap-12">
          <div className="order-2 lg:order-1 lg:col-span-5 lg:py-2">
            <CaseText c={d} />
          </div>
          <CaseVisual visual={d.visual} className="order-1 h-[420px] lg:order-2 lg:col-span-7 lg:h-[520px]" />
        </article>
      </div>
    </section>
  )
}

// ---- 創業者
function FounderSection() {
  return (
    <section id="founder" className={`on-dark bg-ink text-white ${pad}`}>
      <div className={wrap}>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <Image src={IMG('founder')} alt={`${founder.name}, ${founder.title}`} width={1120} height={1400} sizes="(min-width: 1024px) 40vw, 100vw" className="h-auto w-full" />
          </div>
          <div className="lg:col-span-7 lg:pl-4">
            <h2 className="t-h2">{founder.h2}</h2>
            <p className="mt-7 text-[18px] font-medium">
              {founder.name}
              <span className="block font-normal text-white/70">{founder.title}</span>
            </p>
            <div className="mt-7 max-w-[36em] space-y-5 text-[18px] leading-[1.6] text-white/85 md:text-[20px]">
              {founder.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            {founderVideo && <VideoPlayer video={founderVideo} event="founder_video_play" className="mt-10 aspect-video" />}
            <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-3">
              <Button id="founder_book" placement="founder" lpEvent="founder_book_call_click" tone="white">Talk to Haruto</Button>
              <TextLink href={FOUNDER_LINKEDIN_URL} light id="founder_linkedin" placement="founder">LinkedIn</TextLink>
            </div>
            <dl className="mt-12 border-t border-white/25">
              {founder.career.map((c) => (
                <div key={c.org} className="grid grid-cols-[112px_1fr] gap-4 border-b border-white/25 py-4 text-[16px] gap-y-0.5 sm:grid-cols-[140px_130px_1fr]">
                  <dt className="text-white/70">{c.period}</dt>
                  <dd className="font-medium">{c.org}</dd>
                  <dd className="col-start-2 text-white/70 sm:col-start-3">{c.role}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <div className="mt-16 grid gap-8 border-t border-white/25 pt-10 lg:mt-24 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <p className="text-[15px] text-white/70">{founderExperience.label}</p>
            <h3 className="t-h3 mt-2">{founderExperience.title}</h3>
            <p className="mt-3 max-w-[28em] text-[15px] leading-[1.55] text-white/70">{founderExperience.note}</p>
          </div>
          <div className="lg:col-span-7 lg:pl-4">
            <dl className="grid grid-cols-3 gap-4">
              {founderExperience.stats.map((s) => (
                <div key={s.label} className="flex flex-col-reverse justify-end">
                  <dt className="mt-2 text-[14px] text-white/70 md:text-[15px]">{s.label}</dt>
                  <dd className="text-[clamp(22px,3.4vw,44px)] font-semibold leading-none tracking-[-0.045em]">{s.value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-[15px] text-white/70">{founderExperience.media}</p>
          </div>
        </div>
      </div>
    </section>
  )
}

// ---- 提供内容・役割分担
function CapabilitiesSection() {
  return (
    <section id="services" className={`bg-white ${pad}`}>
      <div className={wrap}>
        <h2 className="t-h2">One team for your growth in Japan.</h2>
        <ul className="mt-10 border-t border-ink md:mt-16">
          {capabilities.map((c) => (
            <li key={c.id} className="grid gap-x-8 gap-y-2 border-b border-line py-7 md:grid-cols-12 md:py-8">
              <h3 className="flex gap-4 text-[clamp(22px,2.3vw,32px)] font-semibold leading-[1.15] tracking-[-0.03em] md:col-span-6 md:gap-6">
                <span className="w-[1.5em] shrink-0 font-normal text-mute">{c.num}</span>
                <TrackedAnchor href={c.href} ctaId={`cap_${c.id}`} ctaText={c.title} placement="capabilities" className="underline-offset-[6px] hover:text-accent hover:underline">{c.title}</TrackedAnchor>
              </h3>
              <p className="text-[16px] leading-[1.6] text-mute md:col-span-4">{c.body}</p>
              {c.result && (
                <p className="md:col-span-2 md:text-right">
                  <TrackedAnchor href={c.result.href} ctaId={`cap_result_${c.id}`} ctaText={c.result.text} placement="capabilities" className="inline-block py-1 text-[15px] font-medium text-accent underline decoration-accent/35 underline-offset-[5px] hover:decoration-accent">{c.result.text}</TrackedAnchor>
                </p>
              )}
            </li>
          ))}
        </ul>
        <div className="mt-24 md:mt-36">
          <div className="grid gap-6 lg:grid-cols-12">
            <h2 className="t-h2 lg:col-span-7">{model.h2}</h2>
            <p className="t-lead text-mute lg:col-span-5 lg:pt-2">{model.body}</p>
          </div>
          <div className="mt-10 grid md:mt-14 md:grid-cols-2">
            {[{ h: 'Your team', l: model.yours, c: 'bg-paper' }, { h: 'Faise Tokyo', l: model.ours, c: 'on-dark bg-accent text-white' }].map((s) => (
              <div key={s.h} className={`p-6 md:p-12 ${s.c}`}>
                <h3 className="t-h3">{s.h}</h3>
                <ul className="mt-6 space-y-3 text-[17px] leading-[1.4] md:text-[19px]">
                  {s.l.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-5 text-[15px] text-mute">{model.note}</p>
        </div>
      </div>
    </section>
  )
}

// ---- 90日
function ProcessSection() {
  return (
    <section id="how-we-work" className={`bg-paper ${pad}`}>
      <div className={wrap}>
        <h2 className="t-h2">Your first 90 days with Faise.</h2>
        <ol className="mt-10 grid gap-12 md:mt-16 md:grid-cols-3 md:gap-0">
          {phases.map((p, i) => (
            <li key={p.days} className="md:pr-10">
              <div className="flex items-center" aria-hidden="true">
                <span className={`h-3 w-3 shrink-0 ${i === 0 ? 'bg-accent' : 'bg-ink'}`} />
                <span className="h-px flex-1 bg-ink/30 md:-mr-10" />
              </div>
              <p className="mt-6 text-[16px] text-mute">{p.days}</p>
              <h3 className="t-h3 mt-1">{p.title}</h3>
              <ul className="mt-5 space-y-2.5 text-[16px] leading-[1.5] text-[#3D3D3D]">
                {p.items.map((t) => (
                  <li key={t}>{t}</li>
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
function Price({ p, big = false }: { p: Plan; big?: boolean }) {
  return (
    <>
      <p className={`font-semibold leading-none tracking-[-0.045em] ${big ? 'text-[clamp(46px,6.4vw,92px)]' : 'text-[38px]'}`}>
        <span className={big ? 'block text-[0.36em] tracking-[-0.03em]' : ''}>{big ? 'From' : p.price}</span>
        {big && p.price.replace('From ', '')}
        {p.unit && <span className={`whitespace-nowrap font-normal tracking-[-0.01em] ${big ? 'text-[20px] text-white/75' : 'text-[17px] text-mute'}`}> / month</span>}
      </p>
      <p className={`mt-3 text-[16px] ${big ? 'text-white/80' : 'text-mute'}`}>{p.term}</p>
    </>
  )
}
// 主力の Japan Growth Team を全幅で大きく、ほかの2つはその下に並べる
function FlagshipPanel({ p }: { p: Plan }) {
  return (
    <article id={p.id} data-anchor className="on-dark grid gap-10 bg-ink p-6 text-white md:p-12 lg:col-span-2 lg:grid-cols-2 lg:gap-16 lg:p-16">
      <div className="flex flex-col items-start">
        <p className="bg-accent px-3 py-1.5 text-[14px] font-medium">Our core engagement</p>
        <h3 className="mt-5 text-[clamp(28px,3.4vw,48px)] font-semibold leading-[1.08] tracking-[-0.038em]">{p.name}</h3>
        <p className="mt-3 text-[18px] leading-[1.5] text-white/80">{p.forWho}</p>
        <div className="mt-10 lg:mt-auto lg:pt-16"><Price p={p} big /></div>
      </div>
      <div className="flex flex-col">
        <ul className="border-t border-white/30 text-[18px] lg:text-[20px]">
          {p.includes.map((t) => (
            <li key={t} className="border-b border-white/20 py-3.5 leading-[1.4]">{t}</li>
          ))}
        </ul>
        <Button id={`plan_${p.id}`} placement="pricing" lpEvent="pricing_cta_click" className="mt-9 w-full">{p.cta}</Button>
      </div>
    </article>
  )
}
function PlanPanel({ p }: { p: Plan }) {
  return (
    <article id={p.id} data-anchor className="flex flex-col border border-line bg-paper p-6 md:p-10">
      <h3 className="t-h3">{p.name}</h3>
      <p className="mt-3 text-[17px] leading-[1.5] text-mute md:min-h-[3em]">{p.forWho}</p>
      <div className="mt-7"><Price p={p} /></div>
      <ul className="mb-9 mt-7 space-y-3 border-t border-line pt-6 text-[16px] leading-[1.4]">
        {p.includes.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
      <Button id={`plan_${p.id}`} placement="pricing" lpEvent="pricing_cta_click" tone="outline" className="mt-auto w-full">{p.cta}</Button>
    </article>
  )
}
export function PricingSection({ heading = 'Engagements and pricing.' }: { heading?: string }) {
  return (
    <section id="pricing" className={`bg-white ${pad}`}>
      <div className={wrap}>
        <div className="grid gap-6 lg:grid-cols-12">
          <h2 className="t-h2 lg:col-span-7">{heading}</h2>
          <p className="t-lead text-mute lg:col-span-5 lg:pt-2">{pricingScope}</p>
        </div>
        <div className="mt-10 grid gap-4 md:mt-14 lg:grid-cols-2 lg:gap-5">
          {plans.map((p) => (
            p.flagship ? <FlagshipPanel key={p.id} p={p} /> : <PlanPanel key={p.id} p={p} />
          ))}
        </div>
        <p className="mt-6 max-w-[52em] text-[15px] leading-[1.6] text-mute">{pricingNote}</p>
      </div>
    </section>
  )
}

function AgencySection() {
  return (
    <section id="agencies" className="on-dark bg-accent py-20 text-white md:py-28">
      <div className={`${wrap} grid gap-10 lg:grid-cols-12`}>
        <div className="lg:col-span-7">
          <h2 className="t-h2">{agency.h2}</h2>
          <p className="t-lead mt-6 max-w-[34em] text-white/90">{agency.body}</p>
          <Button href={AGENCY_PATH} id="agency" placement="agency" lpEvent="agency_partner_click" tone="white" className="mt-9">{agency.cta}</Button>
        </div>
        <ul className="border-t border-white/50 text-[18px] lg:col-span-4 lg:col-start-9 lg:self-end">
          {agency.items.map((t) => (
            <li key={t} className="border-b border-white/30 py-4">{t}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function FaqSection() {
  return (
    <section id="faq" className={`bg-paper ${pad}`}>
      <div className={`${wrap} grid gap-10 lg:grid-cols-12`}>
        <div className="lg:col-span-4">
          <h2 className="t-h2">Questions brands ask us.</h2>
          <TextLink href={`${LP_PATH}/faq`} id="faq_all" placement="faq" className="mt-5">More on marketing in Japan</TextLink>
        </div>
        <div className="lg:col-span-8">
          <FaqRows items={faq} />
        </div>
      </div>
    </section>
  )
}

// 最終CTA（下層ページでも同じものを使う）。#scan は旧リンク用の別名
export function FinalCta() {
  return (
    <section id="book" className={`bg-white ${pad}`}>
      <span id="scan" data-anchor aria-hidden="true" />
      <span id="video-review" data-anchor aria-hidden="true" />
      <div className={`${wrap} grid gap-12 lg:grid-cols-12 lg:gap-14`}>
        <div className="lg:col-span-5">
          <h2 className="t-h2">{final.h2}</h2>
          <p className="t-lead mt-6 text-mute">{final.body}</p>
          <div className="mt-9 flex items-center gap-5">
            <Image src={IMG('founder-640')} alt={founder.name} width={112} height={140} className="h-[140px] w-[112px] object-cover" />
            <p className="text-[16px] leading-[1.5]">
              <span className="block font-medium">{founder.name}</span>
              <span className="block text-mute">{founder.title}</span>
              <span className="mt-2 block text-mute">You’ll talk to Haruto, in English.</span>
            </p>
          </div>
          <p className="mt-9 text-[16px] text-mute">Not ready for a call?</p>
          <TextLink href={VIDEO_HREF} id="video_review" placement="final" lpEvent="video_review_request">{CTA.video}</TextLink>
        </div>
        <div className="bg-paper p-5 sm:p-8 md:p-12 lg:col-span-7">
          <Inquiry />
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />
      <main id="main" className="bg-paper text-ink">
        <HeroSection />
        <ResultsSection />
        <WorkSection />
        <ChallengesSection />
        <CasesSection />
        <FounderSection />
        <CapabilitiesSection />
        <ProcessSection />
        <PricingSection />
        <AgencySection />
        <FaqSection />
        <FinalCta />
      </main>
      <Footer />
    </>
  )
}
