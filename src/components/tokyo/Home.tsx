import type { Metadata } from 'next'
import Image, { getImageProps } from 'next/image'
import {
  AGENCY_PATH, BOOK_HREF, BRAND, BRAND_LINE, CASES_PATH, CTA, IMG, LP_PATH, VIDEO_HREF,
  capabilities, casePath, faq, final, founder, founderExperience, founderVideo, hero, lpCases, lpMeta, phases,
  plans, results, ways, workItem, type CaseStudy, type Work,
} from '@/lib/faise-tokyo'
import { FOUNDER_ID, FOUNDER_LINKEDIN_URL, ORG_ID, SITE_URL } from '@/lib/site'
import TrackedAnchor from '@/components/TrackedAnchor'
import { photos, type Photo } from '@/lib/tokyo-photos'
import CaseVisual, { PhotoFill } from './CaseVisual'
import Gallery, { type Tile as GalleryTile } from './Gallery'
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
          '@type': 'Offer', name: p.name, description: p.forWho, url: `${url}#${p.id}`,
        })),
      },
    },
    { '@type': 'Person', '@id': FOUNDER_ID, name: founder.name, jobTitle: 'Founder & CEO', worksFor: { '@id': ORG_ID }, url: `${url}/founder`, image: `${SITE_URL}${IMG('founder')}`, sameAs: [FOUNDER_LINKEDIN_URL], knowsLanguage: ['en', 'ja'] },
    { '@type': 'FAQPage', '@id': `${url}#faq`, mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
  ],
}

const TOP_FAQ = [0, 4, 5, 6, 8, 12] // 先に見せる6問：子会社・英語・担当者・費用・単発・成果の測り方
const faqTop = TOP_FAQ.map((i) => faq[i])
const faqRest = faq.filter((f) => !faqTop.includes(f))

const pad2 = (n: number) => String(n).padStart(2, '0')

// ---- 写真の枠
function Pic({ w, className = '', priority = false, sizes, pos = 'object-top' }: { w: Work; className?: string; priority?: boolean; sizes: string; pos?: string }) {
  return (
    <div className={`relative overflow-hidden bg-sand ${className}`}>
      <Image src={w.img} alt={w.alt} fill priority={priority} sizes={sizes} className={`object-cover ${pos}`} />
    </div>
  )
}

// ---- ヒーロー：モノクロの渋谷に赤だけ。赤い円（CSS）と見出し（HTML）を写真に重ねる。PC とスマホで構図の違う写真を使う
function HeroSection() {
  const common = { alt: photos.hero.alt, sizes: '100vw', priority: true, quality: 72 }
  const { props: pc } = getImageProps({ ...common, src: photos.hero.src, width: 1536, height: 1024 })
  const { props: sp } = getImageProps({ ...common, src: photos.heroMobile.src, width: 1024, height: 1536 })
  return (
    <section className="bg-white pt-16 md:pt-[72px]">
      <div className="hero-stage relative overflow-hidden bg-ink">
        <picture>
          <source media="(min-width: 640px)" srcSet={pc.srcSet} sizes="100vw" />
          <img {...sp} alt={photos.hero.alt} className="hero-photo absolute inset-0 h-full w-full object-cover" />
        </picture>
        <div className={`${wrap} relative h-full`}>
          <span aria-hidden="true" className="hero-disc absolute rounded-full bg-accent" />
          <h1 className="hero-title relative text-white">
            <span className="block">Grow your</span> <span className="block">brand in</span> <span className="block">Japan.</span>
          </h1>
        </div>
      </div>
      <div className={`${wrap} flex flex-col gap-5 py-5 md:flex-row md:items-center md:justify-between md:gap-10`}>
        <p className="max-w-[40em] text-[19px] font-semibold leading-[1.3] tracking-[-0.02em] md:text-[22px]">{keepHyphens(hero.sub)}</p>
        <Button id="hero_book" placement="hero" lpEvent="hero_book_call_click" tone="ink" arrow className="w-full shrink-0 md:w-auto">{CTA.bookHero}</Button>
      </div>
    </section>
  )
}

// ---- 主な成果：黒い数字だけの帯
function KeyResults() {
  return (
    <section id="results" aria-label="Key results" className="bg-white">
      <div className={wrap}>
        <ul className="divide-y divide-ink border-y border-ink md:grid md:grid-cols-[1fr_1.25fr_1fr] md:divide-x md:divide-y-0">
          {results.slice(0, 3).map((r, i) => (
            <li key={r.caseSlug}>
              <TrackedAnchor href={casePath(r.caseSlug)} ctaId={`result_${r.caseSlug}`} ctaText={r.title} placement="results" className={`group flex items-center gap-4 py-5 md:h-full md:flex-col md:items-start md:gap-2 md:py-7 md:pr-3 min-[1360px]:flex-row min-[1360px]:items-center min-[1360px]:gap-5 ${i ? 'md:pl-6 lg:pl-8' : ''}`}>
                <span className="t-num text-[clamp(44px,13.6vw,53px)] md:text-[clamp(52px,5.4vw,84px)] group-hover:text-accent-deep">{r.value}</span>
                <span className="max-w-[9em] text-[16px] font-semibold leading-[1.2] tracking-[-0.015em] md:max-w-none md:text-[17px] min-[1360px]:max-w-[9em]">{keepHyphens(r.title)}</span>
              </TrackedAnchor>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

// ---- 実績：成果を説明する場所。写真を大きく、説明は短く。詳しい話は事例ページへ
function CaseRow({ c, flip }: { c: CaseStudy; flip: boolean }) {
  const k = c.card!
  return (
    <article className="grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-10">
      <TrackedAnchor href={casePath(c.slug)} ctaId={`work_${c.slug}`} ctaText={k.title} placement="selected_work" className={`block lg:col-span-8 ${flip ? 'lg:order-2' : ''}`}>
        <CaseVisual visual={c.visual} className="aspect-[4/3] lg:aspect-[16/9.4]" sizes="(min-width: 1024px) 66vw, 100vw" />
      </TrackedAnchor>
      <div className={`lg:col-span-4 ${flip ? 'lg:order-1' : ''}`}>
        <h3 className="text-[17px] font-semibold tracking-[-0.015em]"><span className="mr-3 text-accent-deep">{c.num}</span>{keepHyphens(k.title)}</h3>
        <p className="mt-4 flex flex-wrap items-end gap-x-4 gap-y-2 lg:block">
          <span className="t-num text-[clamp(60px,6.8vw,104px)]">{k.value}</span>
          <span className="block pb-1 text-[18px] font-semibold leading-[1.2] tracking-[-0.02em] lg:mt-3 lg:pb-0 lg:text-[21px]">{keepHyphens(k.result)}</span>
        </p>
        <p className="mt-4 max-w-[30em] text-[16px] leading-[1.5] text-mute">{keepHyphens(k.text)}</p>
        <dl className="mt-4 space-y-1 text-[15px] leading-[1.45]">
          {[['Industry', k.industry], ['Product', k.product], ['We did', k.scope]].map(([t, d]) => (
            <div key={t} className="grid grid-cols-[76px_1fr]">
              <dt className="text-mute">{t}</dt>
              <dd>{d}</dd>
            </div>
          ))}
        </dl>
        {k.note && <p className="mt-3 text-[14px] leading-[1.45] text-mute">{k.note}</p>}
        <TextLink href={casePath(c.slug)} id={`read_${c.slug}`} placement="selected_work" className="mt-2">Read the case</TextLink>
      </div>
    </article>
  )
}
function SelectedWork() {
  return (
    <section id="work" className={`bg-white ${pad}`}>
      <span id="cases" data-anchor aria-hidden="true" />
      <div className={wrap}>
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
          <Head jp="実績">Selected work</Head>
          <TextLink href={CASES_PATH} id="work_all" placement="work">All case studies</TextLink>
        </div>
        <div className="mt-8 space-y-14 md:mt-12 md:space-y-20">
          {lpCases.map((c, i) => <CaseRow key={c.slug} c={c} flip={i % 2 === 1} />)}
        </div>
      </div>
    </section>
  )
}

// ---- ギャラリー：制作力を見せる場所。実際に使われた広告・画面・投稿だけを、元の色のまま並べる。上の実績欄と同じ画像は使わない
const shelf: [string, Omit<GalleryTile, 'work'>][] = [
  ['reel-2', { box: 'h-[440px] md:h-[640px] aspect-[487/781]' }],
  ['texture', { box: 'h-[300px] md:h-[440px] aspect-square', drop: 'mt-10 md:mt-28' }],
  ['ad-portrait', { box: 'h-[440px] md:h-[640px] aspect-[2/3]' }],
  ['store', { box: 'h-[240px] md:h-[430px] aspect-[16/10]', pos: 'object-left-top', drop: 'mt-24 md:mt-[210px]' }],
  ['reel-1', { box: 'h-[400px] md:h-[560px] aspect-[327/531]' }],
]
function CreativeGallery() {
  const tiles = shelf.flatMap(([key, t]) => {
    const work = workItem(key)
    return work ? [{ ...t, work }] : []
  })
  return (
    <section id="gallery" className="on-dark overflow-hidden bg-ink py-16 text-white md:py-24">
      <div className={wrap}>
        <Head jp="制作" light>Made for Japan.</Head>
        <p className="t-lead mt-4 max-w-[34em] text-white/80">Ads, store pages and creator videos we made for Japanese shoppers. Select one to look closer or play it.</p>
      </div>
      <Gallery tiles={tiles} />
    </section>
  )
}

// ---- 創業者：自然な色の写真。前職の実績は Faise の実績と分けて書く
function FounderSection() {
  return (
    <section id="founder" className={`bg-paper ${pad}`}>
      <div className={`${wrap} grid gap-8 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-12 lg:gap-20`}>
        <div className="relative aspect-[4/5] self-start overflow-hidden">
          <Image src={IMG('founder')} alt={`${founder.name}, ${founder.title}`} fill sizes="(min-width: 768px) 42vw, 100vw" className="object-cover object-top" />
        </div>
        <div className="md:self-center">
          <h2 className="t-h2 max-w-[9em]">{founder.h2}</h2>
          <p className="mt-6">
            <span className="block font-head text-[24px] leading-none">{founder.name}</span>
          </p>
          <ul className="mt-5 border-t border-ink text-[18px] font-medium leading-[1.35] tracking-[-0.015em]">
            {founder.facts.map((f) => (
              <li key={f} className="border-b border-line py-2.5">{f}</li>
            ))}
          </ul>
          <p className="mt-6 max-w-[36em] text-[17px] leading-[1.55] text-mute">{founder.body[1]}</p>
          {founderVideo && <VideoPlayer video={founderVideo} event="founder_video_play" className="mt-8 aspect-video" />}
          <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3">
            <Button id="founder_book" placement="founder" lpEvent="founder_book_call_click" tone="ink" arrow>Talk to Haruto</Button>
            <TextLink href={FOUNDER_LINKEDIN_URL} id="founder_linkedin" placement="founder">LinkedIn</TextLink>
          </div>
          <div className="mt-8 border-l-4 border-line pl-5">
            <p className="text-[15px] font-semibold">{founderExperience.label}: {founderExperience.title}</p>
            <p className="mt-1 text-[15px] leading-[1.5] text-mute">{founderExperience.stats.map((x) => `${x.value} ${x.label}`).join(', ')}. {founderExperience.note}</p>
          </div>
        </div>
      </div>
    </section>
  )
}

// ---- 提供内容：カラー写真つきの3列×2段。広告と EC は実際の制作物、ほかは仕事の場面のイメージ写真
const visuals: Record<string, { photo?: Photo; work?: string; pos?: string }> = {
  strategy: { photo: photos.desk },
  creators: { photo: photos.creator },
  'paid-media': { work: 'ad-howto' },
  creative: { photo: photos.crew },
  ecommerce: { work: 'store-list', pos: 'object-top' },
  social: { photo: photos.social },
}
// サービスの写真（一覧ページと共用）
export function ServiceVisual({ id, className = '', sizes }: { id: string; className?: string; sizes: string }) {
  const t = visuals[id]
  const w = t.work ? workItem(t.work) : undefined
  return w ? <Pic w={w} sizes={sizes} pos={t.pos} className={className} /> : <div className={`relative overflow-hidden ${className}`}><PhotoFill p={t.photo!} sizes={sizes} /></div>
}
function ServicesSection() {
  return (
    <section id="services" className={`bg-white ${pad}`}>
      <div className={wrap}>
        <Head jp="サービス">Services</Head>
        <ul className="mt-8 grid gap-x-6 gap-y-6 sm:grid-cols-2 sm:gap-y-10 md:mt-10 lg:grid-cols-3">
          {capabilities.map((c) => (
            <li key={c.id} className="grid grid-cols-[112px_1fr] items-start gap-x-4 sm:block">
              <ServiceVisual id={c.id} className="aspect-square sm:aspect-[16/10]" sizes="(min-width: 1024px) 32vw, (min-width: 640px) 48vw, 112px" />
              <div>
                <h3 className="text-[20px] font-bold leading-[1.15] tracking-[-0.025em] sm:mt-4 md:text-[23px]">
                  <TrackedAnchor href={c.href} ctaId={`cap_${c.id}`} ctaText={c.title} placement="capabilities" className="underline-offset-4 hover:text-accent-deep hover:underline">{c.title}</TrackedAnchor>
                </h3>
                <p className="mt-1.5 max-w-[32em] text-[15px] leading-[1.45] text-mute sm:text-[16px]">{keepHyphens(c.body)}</p>
                {c.result && (
                  <TrackedAnchor href={c.result.href} ctaId={`cap_result_${c.id}`} ctaText={c.result.text} placement="capabilities" className="inline-block py-1.5 text-[15px] font-semibold text-accent-deep underline decoration-accent/40 underline-offset-[5px] hover:decoration-accent">{c.result.text}</TrackedAnchor>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

// ---- 90日：数字と見出しで読ませ、作業は1文にまとめる
function ProcessSection() {
  return (
    <section id="first-90-days" className="on-dark bg-ink py-16 text-white md:py-20">
      <div className={wrap}>
        <h2 className="t-h2">Your first 90 days</h2>
        <ol className="mt-9 grid gap-9 md:mt-12 md:grid-cols-3 md:gap-10">
          {phases.map((p, i) => (
            <li key={p.days} className="grid grid-cols-[112px_1fr] gap-x-4 md:block">
              <p aria-hidden="true" className={`t-num text-[clamp(72px,10vw,148px)] ${i === 2 ? 'text-accent' : ''}`}>{(i + 1) * 30}</p>
              <div>
                <p className="text-[15px] text-white/70 md:mt-5">{p.days}</p>
                <h3 className="t-h3 mt-0.5">{p.title}</h3>
                <p className="mt-2 max-w-[26em] text-[16px] leading-[1.5] text-white/80">{p.items.map((t, n) => (n && !/^[A-Z]{2}/.test(t) ? t.charAt(0).toLowerCase() + t.slice(1) : t)).join(', ')}.</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

// ---- 契約の形：写真と文章の一覧。金額は出さない（目安は FAQ の1問だけ）
export function WaysSection() {
  return (
    <section id="how-we-work" className={`bg-white ${pad}`}>
      <span id="pricing" data-anchor aria-hidden="true" />
      <div className={`${wrap} grid gap-8 lg:grid-cols-12 lg:gap-14`}>
        <div className="relative h-[260px] overflow-hidden sm:h-[420px] lg:col-span-5 lg:h-auto">
          <PhotoFill p={photos.board} sizes="(min-width: 1024px) 40vw, 100vw" />
        </div>
        <div className="lg:col-span-7">
          <Head jp="契約形態">{ways.h2}</Head>
          <ol className="mt-7 border-t-2 border-ink">
            {plans.map((p, i) => (
              <li key={p.id} id={p.id} data-anchor className="relative grid gap-x-8 border-b border-ink py-6 sm:grid-cols-[1fr_1.1fr] md:py-7">
                {p.alias && <span id={p.alias} data-anchor aria-hidden="true" className="absolute top-0" />}
                <div>
                  <h3 className="font-head text-[clamp(26px,2.3vw,34px)] leading-[1.02]">
                    <span className="mr-3 text-accent-deep">{pad2(i + 1)}</span>{p.name}
                  </h3>
                  <p className="mt-2 max-w-[22em] text-[17px] leading-[1.45] text-mute">{p.forWho}</p>
                </div>
                <div className="mt-3 sm:mt-0">
                  <ul className="space-y-1 text-[16px] leading-[1.45]">
                    {p.includes.map((t) => (
                      <li key={t}>{keepHyphens(t)}</li>
                    ))}
                  </ul>
                  <TrackedAnchor href={BOOK_HREF} ctaId={`plan_${p.id}`} ctaText={p.cta} placement="ways" lpEvent="pricing_cta_click" plan={p.name} className="mt-2 inline-flex min-h-[44px] items-center gap-2 text-[17px] font-semibold tracking-[-0.02em] text-accent-deep underline decoration-accent/40 underline-offset-[6px] hover:decoration-accent">{p.cta} <span aria-hidden="true">↗</span></TrackedAnchor>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-[15px] leading-[1.55] text-mute">{ways.note}</p>
          <TextLink href={AGENCY_PATH} id="agency" placement="ways" lpEvent="agency_partner_click">For agencies: white-label partnerships</TextLink>
        </div>
      </div>
    </section>
  )
}

// よく聞かれる6問を先に見せ、残りは1つにたたむ（構造化データと同じ14問がページ内にある）
function FaqSection() {
  return (
    <section id="faq" className="bg-paper py-14 md:py-20">
      <div className={`${wrap} grid gap-6 lg:grid-cols-[1fr_2fr] lg:gap-16`}>
        <div>
          <Head jp="質問">Questions</Head>
          <TextLink href={`${LP_PATH}/faq`} id="faq_all" placement="faq" className="mt-3">More on marketing in Japan</TextLink>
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
      <div className={`${wrap} relative grid gap-10 py-16 md:py-24 lg:grid-cols-[1fr_minmax(0,600px)] lg:gap-16`}>
        <div className="flex flex-col lg:min-h-[560px]">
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
            <TextLink href={VIDEO_HREF} id="video_review" placement="final" lpEvent="video_review_request" light>{CTA.review}</TextLink>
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
        <KeyResults />
        <SelectedWork />
        <CreativeGallery />
        <FounderSection />
        <ServicesSection />
        <ProcessSection />
        <WaysSection />
        <FaqSection />
        <FinalCta />
      </main>
      <Footer />
    </>
  )
}
