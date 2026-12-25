import type { CSSProperties } from 'react'
import type { Metadata } from 'next'
import Image, { getImageProps } from 'next/image'
import {
  AGENCY_PATH, BOOK_HREF, BRAND, BRAND_LINE, CTA, IMG, LP_PATH,
  agencyTeaser, capabilities, clients, entry, faq, final, founder, founderExperience, founderVideo, hero, lpMeta,
  plans, ways, why, workItem, type Work,
} from '@/lib/faise-tokyo'
import { FOUNDER_ID, FOUNDER_LINKEDIN_URL, ORG_ID, SITE_URL } from '@/lib/site'
import TrackedAnchor from '@/components/TrackedAnchor'
import { photos, type Photo } from '@/lib/tokyo-photos'
import { PREVIEW } from '@/lib/preview'
import Backdrop, { backdropHost } from './Backdrop'
import { PhotoFill } from './CaseVisual'
import { CreativePortfolio, CreatorNetwork } from './Creative'
import Header from './Header'
import Inquiry from './Inquiry'
import { Button, FaqRows, Footer, Head, TextLink, keepHyphens, pad, wrap } from './ui'
import { PlaceholderTag } from './Placeholder'
import Partner from './Partner'
import SelectedWork from './SelectedWork'
import VideoPlayer from './VideoPlayer'

// FAISE JAPAN の英語トップ（/en/faise-japan）。文言と数字は src/lib/faise-tokyo.ts だけに置く。
export const OG_IMAGE = '/og/faise-japan.jpg'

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

const TOP_FAQ = [4, 0, 14, 15, 16, 6, 12] // 先に見せる7問：日本語・海外から・販売実績なし・Makuake のみ・担当範囲・費用・成果の測り方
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
  const common = { alt: photos.hero.alt, sizes: '100vw', priority: true, quality: 55 }
  const { props: pc } = getImageProps({ ...common, src: photos.hero.src, width: 2103, height: 1402 })
  const { props: sp } = getImageProps({ ...common, src: photos.heroMobile.src, width: 1122, height: 1402 })
  return (
    <section className="bg-white pt-16 md:pt-[72px]">
      <div className="hero-stage relative overflow-hidden bg-ink">
        <picture>
          <source media="(min-width: 640px)" srcSet={pc.srcSet} sizes="100vw" />
          <img {...sp} alt={photos.hero.alt} className="hero-photo absolute inset-0 h-full w-full object-cover" />
        </picture>
        <div className={`${wrap} relative h-full`}>
          <span aria-hidden="true" className="hero-disc absolute rounded-full" />
          <h1 className="hero-title relative text-white">
            <span className="block">Grow your</span> <span className="block">brand in</span> <span className="block">Japan.</span>
          </h1>
        </div>
      </div>
      {/* 写真には重ねず、最初の画面に収まる黒い帯にする（高さは globals.css の .hero-stage と合わせてある） */}
      <div className="on-dark bg-ink text-white">
        <div className={`${wrap} flex flex-col gap-3.5 py-4 sm:min-h-[106px] sm:flex-row sm:items-center sm:justify-between sm:gap-8 sm:py-4`}>
          <p className="text-[15px] leading-[1.4] tracking-[-0.01em] text-white/80 min-[380px]:text-[16px] md:text-[18px]">
            <span className="block text-[17px] font-semibold min-[380px]:text-[19px] tracking-[-0.025em] text-white md:text-[23px]">{hero.lead}</span>
            {keepHyphens(hero.sub)}
          </p>
          <Button id="hero_book" placement="hero" lpEvent="hero_book_call_click" arrow className="shrink-0">{CTA.consult}</Button>
        </div>
      </div>
    </section>
  )
}

// ---- クライアントのロゴ。端から端まで横に流れ続ける。同じ並びを4回つなげ、半分（2回分）進むと元の位置に重なるので、つなぎ目が見えない。
// 読み上げは1回分だけ。カーソルを乗せると止まり、動きを減らす設定の人には止めて折り返して見せる
function ClientLogos() {
  return (
    <section id="clients" aria-labelledby="clients-title" className="overflow-hidden border-b border-line bg-white py-7 md:py-9">
      <h2 id="clients-title" className="text-center text-[15px] font-semibold leading-none">Our clients</h2>
      <div className="faise-anim mt-6 flex w-max [animation:faiseMarqueeL_55s_linear_infinite] hover:[animation-play-state:paused] motion-reduce:w-auto">
        {[0, 1, 2, 3].map((n) => (
          <ul key={n} aria-hidden={n > 0 || undefined} className={`flex shrink-0 items-center ${n ? 'motion-reduce:hidden' : 'motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-y-6'}`}>
            {clients.map((c) => (
              <li key={c.id} className="mx-[22px] w-[calc(var(--w)*0.82)] shrink-0 md:mx-9 md:w-[var(--w)]" style={{ '--w': `${c.w}px` } as CSSProperties}>
                <Image src={`/images/tokyo/clients/${c.id}.webp`} alt={n ? '' : c.name} width={c.r[0]} height={c.r[1]} unoptimized loading="eager" className="h-auto w-full" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  )
}

// ---- 創業者：自然な色の写真。前職の実績は Faise の実績と分けて書く
function FounderSection() {
  return (
    <section id="founder" className={`bg-paper ${pad} ${backdropHost}`}>
      <Backdrop name="waves" sizes="100vw" className="bottom-0 left-0 w-[180%] opacity-[.13] md:w-full" />
      <div className={`${wrap} grid gap-8 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-12 lg:gap-20`}>
        <div className="self-start">
          <div className="relative aspect-[4/5] overflow-hidden">
            <Image src={IMG('founder')} alt={`${founder.name}, ${founder.title}`} fill sizes="(min-width: 768px) 42vw, 100vw" className="object-cover object-top" />
          </div>
          {PREVIEW && (
            <div className="relative mt-5 aspect-[16/9] overflow-hidden">
              <Image src="/placeholders/team-shoot.webp" alt="" fill sizes="40vw" className="object-cover" />
              <span className="absolute left-2 top-2"><PlaceholderTag>Placeholder: real team or shoot photo</PlaceholderTag></span>
            </div>
          )}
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
          <ul className="mt-6 max-w-[38em] space-y-3 text-[17px] leading-[1.5]">
            {founder.forYou.map((x) => (
              <li key={x.title}><span className="font-semibold">{x.title}</span> <span className="text-mute">{keepHyphens(x.body)}</span></li>
            ))}
          </ul>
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

// ---- 提供内容：カラー写真つきの3列×2段。クリエイティブと EC は実際の制作物、ほかは仕事の場面のイメージ写真
const visuals: Record<string, { photo?: Photo; work?: string; pos?: string }> = {
  strategy: { photo: photos.desk },
  creators: { photo: photos.creator },
  'paid-media': { photo: photos.paid },
  creative: { work: 'ads-crop' },
  ecommerce: { work: 'store-list', pos: 'object-center sm:object-left' },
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
        <div id="why-faise" data-anchor className="mt-14 grid gap-5 border-t-2 border-ink pt-6 md:mt-20 lg:grid-cols-[1fr_3fr] lg:gap-10">
          <h3 className="font-head text-[clamp(28px,2.8vw,42px)] leading-none">{why.h}</h3>
          <ul className="grid gap-x-10 sm:grid-cols-2">
            {why.items.map((x, i) => (
              <li key={x.title} className={`border-line py-4 sm:py-5 ${i ? 'border-t' : ''} ${i < 2 ? 'sm:border-t-0 sm:pt-0' : ''}`}>
                <p className="text-[18px] font-bold leading-[1.25] tracking-[-0.025em] md:text-[20px]">{x.title}</p>
                <p className="mt-1.5 max-w-[32em] text-[16px] leading-[1.45] text-mute">{keepHyphens(x.body)}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

// ---- 日本進出の流れ：試す → 出す → 売る → 広げる
function MarketEntry() {
  return (
    <section id="market-entry" className={`border-b border-line bg-white pb-[34vw] pt-16 md:pb-[20vw] md:pt-24 lg:pb-[17.5vw] ${backdropHost}`}>
      {/* 街並みは絵のある範囲だけに切ってあり、本文のすぐ下に置く。下の余白（pb）は絵の高さに合わせる */}
      <Image src="/images/tokyo/backdrop/tokyo-skyline.webp" alt="" aria-hidden="true" width={1600} height={377} sizes="(min-width: 768px) 100vw, 150vw" quality={60} className="pointer-events-none absolute bottom-0 right-0 -z-10 h-auto w-[150%] max-w-none select-none opacity-60 md:w-full" />
      <div className={wrap}>
        <Head jp="日本進出">{entry.h2}</Head>
        <ol className="mt-8 grid border-t-2 border-ink md:mt-10 md:grid-cols-2 md:gap-x-10 lg:grid-cols-4 lg:gap-x-8">
          {entry.steps.map((x) => (
            <li key={x.title} className="flex flex-col border-b border-line py-6 lg:border-b-0">
              <h3 className="font-head text-[clamp(30px,2.8vw,42px)] leading-none">{x.title}</h3>
              <p className="mt-3 max-w-[30em] text-[16px] leading-[1.5] text-mute">{keepHyphens(x.body)}</p>
              <TextLink href={x.link.href} id={`entry_${x.title.toLowerCase()}`} placement="market_entry" className="mt-2 self-start lg:mt-auto">{x.link.label}</TextLink>
            </li>
          ))}
        </ol>
        {/* 左の五重塔の先端と重ならないよう、PC では2列目から始める */}
        <p className="mt-3 max-w-[52em] text-[15px] leading-[1.55] text-mute lg:ml-[calc(25%+8px)] lg:max-w-[40em]">{entry.note}</p>
      </div>
    </section>
  )
}

// ---- 契約の形：写真と文章の一覧。金額は出さない（目安は FAQ の1問だけ）
export function WaysSection() {
  return (
    <section id="how-we-work" className={`bg-white ${pad} ${backdropHost}`}>
      <Backdrop name="pine" className="right-0 top-0 w-[110%] opacity-20 md:w-[62%] md:opacity-30" />
      <span id="pricing" data-anchor aria-hidden="true" />
      <span id="first-90-days" data-anchor aria-hidden="true" />
      <div className={`${wrap} grid gap-8 lg:grid-cols-12 lg:gap-14`}>
        <div className="relative h-[260px] overflow-hidden sm:h-[420px] lg:col-span-5 lg:h-auto">
          <PhotoFill p={photos.board} sizes="(min-width: 1024px) 40vw, 100vw" />
        </div>
        <div className="lg:col-span-7">
          <Head jp="契約形態">{ways.h2}</Head>
          <ol className="mt-7 border-t-2 border-ink">
            {plans.map((p, i) => (
              <li key={p.id} id={p.id} data-anchor className="relative grid gap-x-8 border-b border-ink py-6 sm:grid-cols-[1fr_1.1fr] md:py-7">
                {p.aliases.map((a) => <span key={a} id={a} data-anchor aria-hidden="true" className="absolute top-0" />)}
                <div>
                  <h3 className="font-head text-[clamp(26px,2.3vw,34px)] leading-[1.02]">
                    <span className="mr-3 text-accent-deep">{pad2(i + 1)}</span>{p.name}
                  </h3>
                  {p.badge && <p className="mt-3 inline-block border border-ink px-2.5 py-1 text-[14px] font-semibold leading-none">{p.badge}</p>}
                  <p className="mt-3 max-w-[22em] text-[17px] leading-[1.45] text-mute">{p.forWho}</p>
                  {p.services && <p className="mt-3 max-w-[22em] text-[16px] leading-[1.45]"><span className="text-mute">Included: </span>{p.services.join(', ')}</p>}
                </div>
                <div className="mt-3 sm:mt-0">
                  <ul className="space-y-3 text-[16px] leading-[1.45]">
                    {p.includes.map((t) => (
                      <li key={t.title}>
                        <p className="font-semibold">{t.label && <span className="mr-2 text-accent-deep">{t.label}</span>}{t.title}</p>
                        <p className="text-mute">{keepHyphens(t.body)}</p>
                      </li>
                    ))}
                  </ul>
                  <TrackedAnchor href={BOOK_HREF} ctaId={`plan_${p.id}`} ctaText={p.cta} placement="ways" lpEvent="pricing_cta_click" plan={p.name} className="mt-2 inline-flex min-h-[44px] items-center gap-2 text-[17px] font-semibold tracking-[-0.02em] text-accent-deep underline decoration-accent/40 underline-offset-[6px] hover:decoration-accent">{p.cta} <span aria-hidden="true">↗</span></TrackedAnchor>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-[15px] leading-[1.55] text-mute">{ways.note}</p>
          <div className="mt-8 flex flex-col items-start gap-5 bg-sand p-5 sm:flex-row sm:items-center sm:justify-between sm:gap-8 md:p-7">
            <div>
              <h3 className="text-[20px] font-bold leading-[1.15] tracking-[-0.025em] md:text-[23px]">{agencyTeaser.h}</h3>
              <p className="mt-2 max-w-[28em] text-[16px] leading-[1.45] text-mute">{agencyTeaser.body}</p>
            </div>
            <Button href={AGENCY_PATH} id="agency" placement="ways" lpEvent="agency_partner_click" tone="outline" className="shrink-0">{agencyTeaser.cta}</Button>
          </div>
        </div>
      </div>
    </section>
  )
}

// よく聞かれる7問を先に見せ、残りは1つにたたむ（構造化データと同じ全問がページ内にある）
function FaqSection() {
  return (
    <section id="faq" className={`bg-white py-14 md:py-20 ${backdropHost}`}>
      <Backdrop name="alley" className="-left-[4%] bottom-0 hidden w-[40%] max-w-[600px] opacity-30 lg:block" />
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
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/50 lg:via-transparent lg:to-ink/30" />
        <div aria-hidden="true" className="absolute inset-y-0 left-0 hidden w-[46%] bg-gradient-to-r from-ink/85 via-ink/60 to-transparent lg:block" />
      </div>
      <div className={`${wrap} relative grid gap-10 py-16 md:py-24 lg:grid-cols-[1fr_minmax(0,600px)] lg:grid-rows-[1fr_auto] lg:gap-x-16`}>
        <div>
          <h2 className="max-w-[8.8em] [text-wrap:balance] font-head text-[clamp(44px,4.8vw,78px)] leading-[0.97] tracking-[-0.02em]">{final.h2}</h2>
          <p className="t-lead mt-7 max-w-[26em] text-white/90">{keepHyphens(final.body)}</p>
          <p className="mt-8 text-[17px] font-semibold">{final.discussTitle}</p>
          <ul className="mt-3 max-w-[27em] border-t border-white/40 text-[17px] leading-[1.4]">
            {final.discuss.map((x) => <li key={x} className="border-b border-white/25 py-2.5">{x}</li>)}
          </ul>
        </div>
        <div className="form-panel self-start bg-paper p-5 text-ink sm:p-8 md:p-11 lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <Inquiry />
        </div>
        <div className="flex items-center gap-5 lg:col-start-1 lg:row-start-2">
          <Image src={IMG('founder-640')} alt={founder.name} width={88} height={110} className="h-[110px] w-[88px] object-cover" />
          <p className="text-[16px] leading-[1.5]">
            <span className="block font-medium">{founder.name}</span>
            <span className="block text-white/80">{founder.title}</span>
            <span className="block text-white/80">You’ll talk to Haruto, in English.</span>
          </p>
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
        <ClientLogos />
        <Partner />
        <SelectedWork />
        <CreatorNetwork />
        <CreativePortfolio />
        <MarketEntry />
        <ServicesSection />
        <WaysSection />
        <FounderSection />
        <FaqSection />
        <FinalCta />
      </main>
      <Footer />
    </>
  )
}
