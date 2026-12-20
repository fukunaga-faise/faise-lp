import type { Metadata } from 'next'
import Image from 'next/image'
import {
  AGENCY_PATH, BRAND, BRAND_LINE, CASES_PATH, CTA, IMG, LP_PATH, VIDEO_HREF,
  agency, capabilities, casePath, challenges, faq, final, founder, founderExperience, founderVideo, hero, lpCases, lpMeta, model, phases,
  plans, pricingNote, pricingScope, results, workItem, type Plan, type Work,
} from '@/lib/faise-tokyo'
import { FOUNDER_ID, FOUNDER_LINKEDIN_URL, ORG_ID, SITE_URL } from '@/lib/site'
import TrackedAnchor from '@/components/TrackedAnchor'
import { photos, type Photo } from '@/lib/tokyo-photos'
import CaseVisual, { PhotoFill } from './CaseVisual'
import Header from './Header'
import Inquiry from './Inquiry'
import { Button, FaqRows, Footer, Head, TextLink, keepHyphens, pad, wrap } from './ui'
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

const TOP_FAQ = [0, 4, 5, 6, 8, 12] // 開いた状態で見せる6問：子会社・英語・担当者・予算・単発・成果の測り方
const faqTop = TOP_FAQ.map((i) => faq[i])
const faqRest = faq.filter((f) => !faqTop.includes(f))

// ---- 写真の枠
function Pic({ w, className = '', priority = false, sizes, pos = 'object-top' }: { w: Work; className?: string; priority?: boolean; sizes: string; pos?: string }) {
  return (
    <div className={`relative overflow-hidden bg-sand ${className}`}>
      <Image src={w.img} alt={w.alt} fill priority={priority} sizes={sizes} className={`object-cover ${pos}`} />
    </div>
  )
}

// ---- ヒーロー：極太の見出し、赤い円（CSS）、モノクロの人物（透過画像）。文字と図形は画像にしない
function HeroSection() {
  return (
    <section className="overflow-hidden bg-paper pt-16 md:pt-[72px]">
      <div className={`${wrap} relative`}>
        <div className="relative border-b-2 border-ink lg:h-[min(calc(100svh-72px),58vw,860px)] lg:min-h-[560px]">
          <span aria-hidden="true" lang="ja" className="writing-vertical absolute right-0 max-[359px]:hidden top-7 z-10 font-jp text-[26px] leading-none md:text-[34px] lg:top-9 lg:text-[clamp(30px,3vw,44px)]">東京発</span>
          <div className="relative z-10 pt-7 lg:flex lg:h-full lg:flex-col lg:pb-12 lg:pt-8">
            <h1 className="t-display -ml-[0.04em]">
              <span className="block">Grow your</span> <span className="block">brand in</span> <span className="block">Japan.</span>
            </h1>
            <p className="mt-6 max-w-[21em] text-[18px] font-medium leading-[1.35] tracking-[-0.015em] lg:mt-auto lg:max-w-[min(24vw,380px)] lg:text-[19px] xl:text-[21px]">{keepHyphens(hero.sub)}</p>
            <div className="mt-6 flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-6 lg:mt-7">
              <Button id="hero_book" placement="hero" lpEvent="hero_book_call_click" tone="ink" arrow className="w-full sm:w-auto">{CTA.bookHero}</Button>
            </div>
          </div>
          {/* 円と人物は同じ枠に置き、比率で位置を決める（枠の下端で切れる） */}
          <div className="relative -mx-5 mt-2 aspect-[830/700] overflow-hidden md:mx-auto md:max-w-[720px] lg:absolute lg:bottom-0 lg:right-0 lg:mt-0 lg:h-[96%] lg:max-w-none">
            <span aria-hidden="true" className="absolute left-0 top-0 aspect-square w-[83.6%] rounded-full bg-accent" />
            <Image src={photos.figure.src} alt={photos.figure.alt} fill priority sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover object-bottom" />
          </div>
        </div>
      </div>
    </section>
  )
}

// ---- 実績：写真2点と大きな数字を組にする。実物の素材を先に使い、イメージ写真には必ず注記を付ける
function Proof({ slug, className = '', box, sizes }: { slug: string; className?: string; box: string; sizes: string }) {
  const r = results.find((x) => x.caseSlug === slug)!
  const c = lpCases.find((x) => x.slug === slug)!
  return (
    <article className={className}>
      <TrackedAnchor href={casePath(slug)} ctaId={`result_${slug}`} ctaText={r.title} placement="results" className="group block">
        <CaseVisual visual={c.visual} className={box} sizes={sizes} />
        <div className="mt-5 flex flex-wrap items-end gap-x-6 gap-y-5 md:mt-7 md:gap-x-8">
          <p className="t-num text-[clamp(64px,7.6vw,118px)] transition-colors group-hover:text-accent-deep">{r.value}</p>
          <h3 className="max-w-[12em] pb-1 text-[18px] font-medium leading-[1.3] md:pb-2 md:text-[21px]">{keepHyphens(r.title)}</h3>
        </div>
        <p className="mt-4 max-w-[36em] text-[16px] leading-[1.55] text-mute">{r.detail} {c.summary}</p>
        {r.note && <p className="mt-2 max-w-[38em] text-[14px] leading-[1.5] text-mute">{r.note}</p>}
        <span className="mt-4 inline-block text-[16px] font-medium underline decoration-ink/35 underline-offset-[6px] group-hover:decoration-accent">Read the case</span>
      </TrackedAnchor>
    </article>
  )
}
function ResultsSection() {
  const half = '(min-width: 768px) 48vw, 100vw'
  return (
    <section id="results" className="bg-paper pb-24 pt-8 md:pb-40 md:pt-10">
      <span id="cases" data-anchor aria-hidden="true" />
      <div className={wrap}>
        <Head jp="実績">Selected work</Head>
        <div className="mt-6 grid gap-x-4 gap-y-16 md:mt-8 md:grid-cols-12 md:gap-y-28">
          <Proof slug="luxora" className="md:col-span-6" box="aspect-[4/3] md:aspect-[10/7]" sizes={half} />
          <Proof slug="translation-earbuds" className="md:col-span-6" box="aspect-[4/3] md:aspect-[10/7]" sizes={half} />
          <Proof slug="cyspera" className="md:col-span-5" box="aspect-[4/5]" sizes="(min-width: 768px) 40vw, 100vw" />
          <Proof slug="power-station" className="md:col-span-7 md:pt-32 lg:pl-16" box="aspect-[4/3] md:aspect-[3/2]" sizes="(min-width: 768px) 56vw, 100vw" />
        </div>
      </div>
    </section>
  )
}

// ---- 制作物：すべて実際に使われた画面・広告・投稿。横に流して見せる
function WorkSection() {
  const shelf: [string, string, string][] = [
    ['ad-portrait', 'h-[430px] md:h-[600px] aspect-[2/3]', 'object-top'],
    ['store', 'h-[300px] md:h-[440px] aspect-[16/10]', 'object-left-top'],
    ['reel-3', 'h-[430px] md:h-[600px] aspect-[495/805]', 'object-top'],
    ['ad-howto', 'h-[300px] md:h-[440px] aspect-square', 'object-top'],
    ['mobile', 'h-[430px] md:h-[600px] aspect-[9/16]', 'object-top'],
    ['reel-1', 'h-[430px] md:h-[600px] aspect-[327/531]', 'object-top'],
    ['reel-2', 'h-[430px] md:h-[600px] aspect-[487/781]', 'object-top'],
  ]
  return (
    <section id="work" className="on-dark overflow-hidden bg-ink py-20 text-white md:py-32">
      <div className={`${wrap} flex flex-col gap-5 md:flex-row md:items-end md:justify-between`}>
        <Head jp="制作" light className="max-w-[900px]">What Japan actually sees.</Head>
        <TextLink href={CASES_PATH} id="work_all" placement="work" light>All case studies</TextLink>
      </div>
      <ul tabIndex={0} aria-label="Store pages, ads and creator posts we made for Japan" className="no-scrollbar mt-10 flex snap-x scroll-px-5 items-end gap-3 overflow-x-auto px-5 pb-1 md:mt-14 md:scroll-px-10 md:gap-4 md:px-10 min-[1480px]:px-[calc((100vw-1480px)/2+40px)] min-[1480px]:scroll-px-[calc((100vw-1480px)/2+40px)]">
        {shelf.map(([key, box, pos]) => {
          const w = workItem(key)
          if (!w) return null
          const body = (
            <>
              <Pic w={w} sizes="(min-width: 768px) 700px, 480px" pos={pos} className={box} />
              <span className="mt-3 block text-[15px] text-white/80">{w.title}</span>
            </>
          )
          return (
            <li key={key} className="shrink-0 snap-start">
              {w.href ? <a href={w.href} target="_blank" rel="noopener" className="block hover:underline underline-offset-4">{body}</a> : body}
            </li>
          )
        })}
      </ul>
    </section>
  )
}

// ---- 課題：写真を左端まで広げ、悩みは見出し書体の短い文で読ませる
function ChallengesSection() {
  return (
    <section className="bg-paper lg:grid lg:grid-cols-2">
      <div className="relative h-[320px] overflow-hidden sm:h-[460px] lg:h-auto lg:min-h-[820px]">
        <PhotoFill p={photos.shop} sizes="(min-width: 1024px) 50vw, 100vw" />
      </div>
      <div className="px-5 py-16 md:px-10 lg:flex lg:flex-col lg:justify-center lg:py-28 lg:pl-20 lg:pr-[max(40px,calc((100vw-1480px)/2+40px))]">
        <h2 className="t-h2 max-w-[11em]">{challenges.h2}</h2>
        <ul className="mt-10 max-w-[33em] space-y-4 text-[17px] leading-[1.5] text-mute md:text-[18px]">
          {challenges.items.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <p className="t-h3 mt-10 max-w-[18em] text-accent-deep">{keepHyphens(challenges.close)}</p>
        <div className="mt-9 text-[16px] text-mute">
          <p>{challenges.firstLaunch.text}</p>
          <TextLink href={challenges.firstLaunch.href} id="first_launch" placement="challenges" className="text-ink">{challenges.firstLaunch.link}</TextLink>
        </div>
      </div>
    </section>
  )
}

// ---- 創業者
function FounderSection() {
  return (
    <section id="founder" className="bg-sand">
      <div className="lg:grid lg:grid-cols-[1.08fr_1fr]">
        <div className="px-5 pb-14 pt-20 md:px-10 lg:order-1 lg:flex lg:flex-col lg:justify-center lg:py-28 lg:pl-[max(40px,calc((100vw-1480px)/2+40px))] lg:pr-20">
          <h2 className="t-h2">{founder.h2}</h2>
          <div className="mt-8 max-w-[34em] space-y-5 text-[18px] leading-[1.6] md:text-[20px]">
            {founder.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          {founderVideo && <VideoPlayer video={founderVideo} event="founder_video_play" className="mt-10 aspect-video" />}
          <p className="mt-9">
            <span className="block font-head text-[26px] leading-none">{founder.name}</span>
            <span className="mt-2 block text-[16px] text-mute">{founder.title}</span>
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
            <Button id="founder_book" placement="founder" lpEvent="founder_book_call_click" tone="ink" arrow>Talk to Haruto</Button>
            <TextLink href={FOUNDER_LINKEDIN_URL} id="founder_linkedin" placement="founder">LinkedIn</TextLink>
          </div>
        </div>
        <div className="relative aspect-[4/5] overflow-hidden lg:order-2 lg:aspect-auto lg:min-h-[860px]">
          <Image src={IMG('founder')} alt={`${founder.name}, ${founder.title}`} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover object-top" />
        </div>
      </div>
      <div className="on-dark bg-ink py-14 text-white md:py-20">
        <div className={`${wrap} grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-20`}>
          <dl className="space-y-4 text-[16px] leading-[1.45]">
            {founder.career.map((c) => (
              <div key={c.org} className="grid grid-cols-[112px_1fr] gap-x-4">
                <dt className="text-white/65">{c.period}</dt>
                <dd>
                  {c.org}
                  <span className="block text-white/65">{c.role}</span>
                </dd>
              </div>
            ))}
          </dl>
          <div>
            <p className="text-[15px] text-white/65">{founderExperience.label}</p>
            <h3 className="t-h3 mt-1">{founderExperience.title}</h3>
            <dl className="mt-6 flex flex-wrap gap-x-10 gap-y-5">
              {founderExperience.stats.map((s) => (
                <div key={s.label} className="flex flex-col-reverse">
                  <dt className="mt-2 text-[15px] text-white/65">{s.label}</dt>
                  <dd className="t-num text-[clamp(36px,3.8vw,58px)]">{s.value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 max-w-[40em] text-[15px] leading-[1.55] text-white/65">{founderExperience.note} {founderExperience.media}</p>
          </div>
        </div>
      </div>
    </section>
  )
}

// ---- 提供内容：大きさの違う写真で見せる。EC・広告・SNS は実際の制作物を使う
type Tile = { id: string; span: string; box: string; photo?: Photo; work?: string; pos?: string }
const tiles: Tile[] = [
  { id: 'creators', span: 'md:col-span-7', box: 'aspect-[4/3] md:aspect-[16/10]', photo: photos.creator },
  { id: 'strategy', span: 'md:col-span-5 md:self-end', box: 'aspect-[4/3]', photo: photos.desk },
  { id: 'paid-media', span: 'md:col-span-4', box: 'aspect-[2/3]', work: 'ad-portrait' },
  { id: 'creative', span: 'md:col-span-8', box: 'aspect-[4/3] md:aspect-[1.357]', photo: photos.crew },
  { id: 'ecommerce', span: 'md:col-span-8', box: 'aspect-[4/3] md:aspect-[1.637]', work: 'catalog', pos: 'object-left-top' },
  { id: 'social', span: 'md:col-span-4', box: 'aspect-[4/5]', work: 'reel-3' },
]
// サービスの写真（一覧ページと共用）
export function ServiceVisual({ id, className = '', sizes }: { id: string; className?: string; sizes: string }) {
  const t = tiles.find((x) => x.id === id)!
  const w = t.work ? workItem(t.work) : undefined
  return w ? <Pic w={w} sizes={sizes} pos={t.pos} className={className} /> : <div className={`relative overflow-hidden ${className}`}><PhotoFill p={t.photo!} sizes={sizes} /></div>
}
function CapabilitiesSection() {
  return (
    <section id="services" className={`bg-paper ${pad}`}>
      <div className={wrap}>
        <h2 className="t-h2 max-w-[10em]">One team for your growth in Japan.</h2>
        <ul className="mt-12 grid gap-x-4 gap-y-12 md:mt-20 md:grid-cols-12 md:gap-y-20">
          {tiles.map((t) => {
            const c = capabilities.find((x) => x.id === t.id)!
            return (
              <li key={t.id} className={t.span}>
                <TrackedAnchor href={c.href} ctaId={`cap_${c.id}`} ctaText={c.title} placement="capabilities" className="group block">
                  <ServiceVisual id={t.id} className={t.box} sizes="(min-width: 768px) 60vw, 100vw" />
                  <h3 className="t-h3 mt-5 group-hover:text-accent-deep">{keepHyphens(c.title)}</h3>
                </TrackedAnchor>
                <p className="mt-2 max-w-[32em] text-[16px] leading-[1.55] text-mute">{c.body}</p>
                {c.result && (
                  <TrackedAnchor href={c.result.href} ctaId={`cap_result_${c.id}`} ctaText={c.result.text} placement="capabilities" className="mt-1 inline-block py-2 text-[15px] font-medium text-accent-deep underline decoration-accent/40 underline-offset-[5px] hover:decoration-accent">{c.result.text}</TrackedAnchor>
                )}
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

// ---- 役割分担：赤い面
function ModelSection() {
  return (
    <section className="lg:grid lg:grid-cols-2">
      <div className="on-dark bg-accent px-5 py-16 text-white md:px-10 lg:flex lg:flex-col lg:justify-between lg:py-28 lg:pl-[max(40px,calc((100vw-1480px)/2+40px))] lg:pr-16">
        <h2 className="t-h2 max-w-[9em]">{model.h2}</h2>
        <p className="mt-8 max-w-[26em] text-[20px] leading-[1.45] md:text-[24px]">{model.body}</p>
      </div>
      <div className="bg-white px-5 py-16 md:px-10 lg:py-28 lg:pl-20 lg:pr-[max(40px,calc((100vw-1480px)/2+40px))]">
        <div className="grid gap-10 sm:grid-cols-2">
          {[{ h: 'You keep', l: model.yours }, { h: 'We run', l: model.ours }].map((s) => (
            <div key={s.h}>
              <h3 className="t-h3">{s.h}</h3>
              <ul className="mt-5 space-y-3 text-[17px] leading-[1.4]">
                {s.l.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-10 max-w-[34em] text-[15px] leading-[1.55] text-mute">{model.note}</p>
      </div>
    </section>
  )
}

// ---- 90日：日数を大きく置き、段を下げながら進む
function ProcessSection() {
  const drop = ['', 'md:mt-24', 'md:mt-48']
  return (
    <section id="how-we-work" className={`bg-paper ${pad}`}>
      <div className={wrap}>
        <h2 className="t-h2 max-w-[9em]">Your first 90 days with Faise.</h2>
        <ol className="mt-12 grid gap-14 md:mt-6 md:grid-cols-3 md:gap-10">
          {phases.map((p, i) => (
            <li key={p.days} className={drop[i]}>
              <p aria-hidden="true" className={`t-num text-[clamp(104px,14vw,212px)] ${i === 2 ? 'text-accent' : ''}`}>{(i + 1) * 30}</p>
              <p className="mt-5 text-[15px] text-mute">{p.days}</p>
              <h3 className="t-h3 mt-1">{p.title}</h3>
              <ul className="mt-4 space-y-1.5 text-[16px] leading-[1.5] text-mute">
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

// ---- 料金：主力は写真と組み、ほかの2つは文章として読ませる（同じ形のカードを並べない）
function Price({ p, big = false }: { p: Plan; big?: boolean }) {
  return (
    <p className="leading-none">
      <span className={`block text-[16px] ${big ? 'text-white/75' : 'text-mute'}`}>From</span>
      <span className={`t-num mt-3 inline-block !leading-none ${big ? 'text-[clamp(62px,8.4vw,128px)]' : 'text-[clamp(48px,4.6vw,68px)]'}`}>{p.price.replace('From ', '')}</span>
      {p.unit && <span className={`ml-2 whitespace-nowrap text-[17px] ${big ? 'text-white/75' : 'text-mute'}`}>/ month</span>}
      <span className={`mt-4 block text-[16px] ${big ? 'text-white/75' : 'text-mute'}`}>{p.term}</span>
    </p>
  )
}
function FlagshipPanel({ p }: { p: Plan }) {
  return (
    <article id={p.id} data-anchor className="on-dark bg-ink text-white lg:grid lg:grid-cols-[1fr_1.25fr]">
      <div className="relative h-[300px] overflow-hidden sm:h-[420px] lg:h-auto">
        <PhotoFill p={photos.set} sizes="(min-width: 1024px) 45vw, 100vw" />
      </div>
      <div className="p-6 py-10 md:p-14 lg:p-16">
        <p className="mb-3 text-[16px] text-white/75">Our core engagement</p>
        <h3 className="font-head text-[clamp(34px,3.6vw,54px)] leading-[1.02] tracking-[-0.012em]">{p.name}</h3>
        <p className="mt-3 max-w-[26em] text-[18px] leading-[1.5] text-white/80">{p.forWho}</p>
        <div className="mt-9"><Price p={p} big /></div>
        <ul className="mt-9 grid gap-x-8 gap-y-2.5 text-[16px] leading-[1.45] text-white/90 sm:grid-cols-2">
          {p.includes.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <Button id={`plan_${p.id}`} placement="pricing" lpEvent="pricing_cta_click" arrow className="mt-10 w-full sm:w-auto">{p.cta}</Button>
      </div>
    </article>
  )
}
function PlanPanel({ p }: { p: Plan }) {
  return (
    <article id={p.id} data-anchor className="flex flex-col items-start">
      <h3 className="font-head text-[clamp(30px,2.9vw,42px)] leading-[1.04] tracking-[-0.01em]">{p.name}</h3>
      <p className="mt-3 max-w-[26em] text-[17px] leading-[1.5] text-mute">{p.forWho}</p>
      <div className="mt-7"><Price p={p} /></div>
      <p className="mb-7 mt-6 max-w-[34em] text-[16px] leading-[1.65]">{p.includes.map((t, i) => (i ? t.charAt(0).toLowerCase() + t.slice(1) : t)).join(', ')}.</p>
      <Button id={`plan_${p.id}`} placement="pricing" lpEvent="pricing_cta_click" tone="outline" className="mt-auto w-full sm:w-auto">{p.cta}</Button>
    </article>
  )
}
export function PricingSection({ heading = 'Engagements and pricing.' }: { heading?: string }) {
  return (
    <section id="pricing" className={`bg-white ${pad}`}>
      <div className={wrap}>
        <Head jp="料金">{heading}</Head>
        <p className="t-lead mt-6 max-w-[34em] text-mute">{pricingScope}</p>
        <div className="mt-10 md:mt-16">
          {plans.filter((p) => p.flagship).map((p) => <FlagshipPanel key={p.id} p={p} />)}
        </div>
        <div className="mt-16 grid gap-16 md:mt-24 md:grid-cols-[1fr_1.15fr] md:gap-20 lg:gap-28">
          {plans.filter((p) => !p.flagship).map((p) => <PlanPanel key={p.id} p={p} />)}
        </div>
        <p className="mt-14 max-w-[52em] text-[15px] leading-[1.6] text-mute">{pricingNote}</p>
      </div>
    </section>
  )
}

function AgencySection() {
  return (
    <section id="agencies" className="relative bg-ink text-white on-dark">
      <div className="absolute inset-0 overflow-hidden">
        <PhotoFill p={photos.city} sizes="100vw" decorative />
        <div className="absolute inset-0 bg-ink/80" />
      </div>
      <div className={`${wrap} relative py-24 md:py-40`}>
        <h2 className="t-h2 max-w-[12em]">{agency.h2}</h2>
        <p className="t-lead mt-7 max-w-[34em] text-white/85">{agency.body}</p>
        <ul className="mt-8 flex max-w-[52em] flex-wrap gap-x-8 gap-y-2 text-[16px] text-white/85">
          {agency.items.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <Button href={AGENCY_PATH} id="agency" placement="agency" lpEvent="agency_partner_click" tone="white" className="mt-10">{agency.cta}</Button>
      </div>
    </section>
  )
}

// よく聞かれる6問だけを開いておき、残りは1つにたたむ（構造化データと同じ14問がページ内にある）
function FaqSection() {
  return (
    <section id="faq" className="bg-paper py-20 md:py-28">
      <div className={`${wrap} grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-16`}>
        <div>
          <Head jp="質問">Questions</Head>
          <TextLink href={`${LP_PATH}/faq`} id="faq_all" placement="faq" className="mt-4">More on marketing in Japan</TextLink>
        </div>
        <div>
          <FaqRows items={faqTop} />
          <details className="group/more mt-2">
            <summary className="inline-flex min-h-[48px] cursor-pointer list-none items-center text-[16px] font-medium underline decoration-ink/35 underline-offset-[6px] hover:decoration-accent group-open/more:hidden [&::-webkit-details-marker]:hidden">Show {faqRest.length} more questions</summary>
            <FaqRows items={faqRest} bare />
          </details>
        </div>
      </div>
    </section>
  )
}

// 最終CTA（下層ページでも同じものを使う）。夜の東京タワーの上に見出し、右にフォーム。#scan は旧リンク用の別名
export function FinalCta() {
  return (
    <section id="book" className="on-dark relative bg-ink text-white">
      <span id="scan" data-anchor aria-hidden="true" />
      <span id="video-review" data-anchor aria-hidden="true" />
      <div className="absolute inset-x-0 top-0 h-[560px] overflow-hidden lg:h-full">
        {/* PC ではタワーが見出しとフォームの間に見えるよう、写真を左へずらす */}
        <div className="absolute inset-0 lg:-left-[55%] lg:right-auto lg:w-[125%] lg:[mask-image:linear-gradient(to_right,black_78%,transparent_98%)]"><PhotoFill p={photos.tower} sizes="125vw" /></div>
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-ink/30 lg:via-transparent" />
        <div aria-hidden="true" className="absolute inset-y-0 left-0 hidden w-[46%] bg-gradient-to-r from-ink/85 via-ink/60 to-transparent lg:block" />
      </div>
      <div className={`${wrap} relative grid gap-12 py-20 md:py-28 lg:grid-cols-[1fr_minmax(0,600px)] lg:gap-16`}>
        <div className="flex flex-col lg:min-h-[640px]">
          <h2 className="font-head text-[clamp(46px,6.2vw,96px)] leading-[0.97] tracking-[-0.02em]">{final.h2}</h2>
          <p className="t-lead mt-7 max-w-[26em] text-white/90">{final.body}</p>
          <div className="mt-10 lg:mt-auto">
            <div className="flex items-center gap-5">
              <Image src={IMG('founder-640')} alt={founder.name} width={88} height={110} className="h-[110px] w-[88px] object-cover" />
              <p className="text-[16px] leading-[1.5]">
                <span className="block font-medium">{founder.name}</span>
                <span className="block text-white/80">{founder.title}</span>
                <span className="block text-white/80">You’ll talk to Haruto, in English.</span>
              </p>
            </div>
            <p className="mt-7 text-[16px] text-white/80">Not ready for a call?</p>
            <TextLink href={VIDEO_HREF} id="video_review" placement="final" lpEvent="video_review_request" light>{CTA.video}</TextLink>
          </div>
        </div>
        <div className="form-panel bg-paper p-5 text-ink sm:p-8 md:p-11">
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
        <FounderSection />
        <CapabilitiesSection />
        <ModelSection />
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
