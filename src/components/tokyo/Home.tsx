import type { CSSProperties } from 'react'
import type { Metadata } from 'next'
import Image, { getImageProps } from 'next/image'
import HeroSlides from './HeroSlides'
import { BRANDS_SUPPORTED, AGENCY_PATH, BOOK_HREF, BRAND, BRAND_LINE, CTA, IMG, LP_PATH, SERVICES_PATH, agencyTeaser, clients, ENTRY_NOTE, faq, final, founder, founderVideo, hero, lpMeta, plans, ways, workItem, type Work } from '@/lib/faise-tokyo'
import { coreServices, whoWeAre, whoWeHelp } from '@/lib/phase1-pages'
import { FOUNDER_ID, FOUNDER_LINKEDIN_URL, ORG_ID, SITE_URL } from '@/lib/site'
import TrackedAnchor from '@/components/TrackedAnchor'
import { photos, type Photo } from '@/lib/tokyo-photos'
import { PREVIEW } from '@/lib/preview'
import { zhAlternates } from '@/lib/zh-paths'
import Backdrop, { backdropHost } from './Backdrop'
import { PhotoFill } from './CaseVisual'
import { CreatorNetwork } from './Creative'
import Header from './Header'
import Inquiry from './Inquiry'
import { Button, FaqRows, Footer, Head, TextLink, keepHyphens, pad, wrap } from './ui'
import { PlaceholderTag } from './Placeholder'
import Partner from './Partner'
import SelectedWork from './SelectedWork'
import Testimonials from './Testimonials'
import VideoPlayer from './VideoPlayer'

// FAISE JAPAN の英語トップ（/en/faise-japan）。文言と数字は src/lib/faise-tokyo.ts だけに置く。
export const OG_IMAGE = '/og/faise-japan.jpg'

export function homeMetadata(): Metadata {
  const { title, description } = lpMeta
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: LP_PATH, languages: { ...zhAlternates(LP_PATH), ja: '/japan-launch' } },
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

const TOP_FAQ_Q = [
  'Is Faise Japan a distributor?',
  'Do you buy or hold inventory?',
  'Do we need to speak Japanese?',
  'Can we work with you from overseas, without a Japanese subsidiary?',
  'We have no sales in Japan yet. Can we still talk?',
  'How much does it cost to work with Faise?',
  'What do you handle, and what stays with us?',
]
const faqTop = TOP_FAQ_Q.map((q) => faq.find((f) => f.q === q)!)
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
  // 1枚目（侍）と街並みの位置がぴったり同じ写真。スマホ用はその右側を切り出したもの。すべて AI 生成の架空の人物・商品
  const slides = ['maiko', 'kabuki', 'ninja'].map((k) => {
    const { props: w } = getImageProps({ ...common, src: `/images/tokyo/photo/hero-${k}.webp`, width: 2103, height: 1402 })
    const { props: m } = getImageProps({ ...common, src: `/images/tokyo/photo/hero-${k}-m.webp`, width: 1122, height: 1402 })
    return { src: m.src, srcSet: m.srcSet, wide: w.srcSet }
  })
  const { props: sp } = getImageProps({ ...common, src: photos.heroMobile.src, width: 1122, height: 1402 })
  return (
    <section className="bg-white pt-16 md:pt-[72px]">
      <div className="hero-stage relative overflow-hidden bg-ink">
        <picture>
          <source media="(min-width: 640px)" srcSet={pc.srcSet} sizes="100vw" />
          <img {...sp} alt={photos.hero.alt} className="hero-photo absolute inset-0 h-full w-full object-cover" />
        </picture>
        <HeroSlides slides={slides} />
        <div className={`${wrap} pointer-events-none relative h-full`}>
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
          <Button id="hero_book" placement="hero" lpEvent="hero_book_call_click" arrow className="shrink-0">{CTA.contact}</Button>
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
      <h2 id="clients-title" className="text-center text-[15px] font-semibold leading-none">Our clients <span className="font-normal text-mute">/ {BRANDS_SUPPORTED}</span></h2>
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

// ---- 代表メッセージ：会社の考え方が主役。前職の実績はここに出さず、プロフィールページに置く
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
          <p className="text-[14px] font-bold uppercase leading-none tracking-[0.02em] text-accent-deep md:text-[15px]">{founder.message.label}</p>
          <h2 className="mt-4 text-balance font-head text-[clamp(36px,4.1vw,64px)] leading-[1]">{founder.message.h2}</h2>
          <div className="mt-7 max-w-[36em] space-y-4 text-[18px] leading-[1.6] text-[#2B2B2A] lg:text-[19px]">
            {founder.message.body.map((t) => <p key={t}>{t}</p>)}
          </div>
          <div className="mt-8 border-t border-line pt-5">
            <p className="font-head text-[20px] leading-none">{founder.name}</p>
            <p className="mt-2 text-[16px] leading-none text-mute">{founder.title}</p>
            <ul aria-label="Career background" className="mt-3.5 flex flex-wrap gap-y-1 text-[14px] leading-[1.4] text-mute">
              {founder.message.background.map((t, i) => <li key={t} className="whitespace-nowrap">{t}{i < founder.message.background.length - 1 && <span aria-hidden="true" className="px-2 text-ink/30">/</span>}</li>)}
            </ul>
          </div>
          {founderVideo && <VideoPlayer video={founderVideo} event="founder_video_play" className="mt-8 aspect-video" />}
          <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-3">
            <Button id="founder_book" placement="founder" lpEvent="founder_book_call_click" tone="ink" arrow>{CTA.contact}</Button>
            <TextLink href={`${LP_PATH}/founder`} id="founder_profile" placement="founder">Founder profile</TextLink>
            <TextLink href={`${LP_PATH}/reviews`} id="founder_reviews" placement="founder">What you can verify</TextLink>
            <TextLink href={FOUNDER_LINKEDIN_URL} id="founder_linkedin" placement="founder">LinkedIn</TextLink>
          </div>
        </div>
      </div>
    </section>
  )
}

// ---- 提供内容：10のコアサービスをカラー写真つきの5列×2段で見せる。クリエイティブと EC は実際の制作物、ほかは仕事の場面のイメージ写真
const visuals: Record<string, { photo?: Photo; work?: string; pos?: string }> = {
  strategy: { photo: photos.desk },
  creators: { photo: photos.creator },
  'paid-media': { photo: photos.paid },
  creative: { work: 'ads-crop' },
  ecommerce: { work: 'store-list', pos: 'object-center sm:object-left' },
  social: { photo: photos.social },
  launch: { photo: photos.earbuds },
  brand: { photo: photos.studio },
  localization: { photo: photos.storePage },
  'white-label': { photo: photos.dusk },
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
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
          <div>
            <Head jp="サービス">Services</Head>
            <p className="mt-4 text-[17px] leading-[1.45] text-mute md:text-[19px]">Ten core services, run by one team in Tokyo.</p>
          </div>
          <TextLink href={SERVICES_PATH} id="cap_all" placement="capabilities">All services in detail</TextLink>
        </div>
        <ul className="mt-8 grid gap-x-5 gap-y-6 sm:grid-cols-2 sm:gap-y-10 md:mt-10 lg:grid-cols-5 lg:gap-y-12">
          {coreServices.map((s) => (
            <li key={s.id} className="grid grid-cols-[112px_1fr] items-start gap-x-4 sm:block">
              <ServiceVisual id={s.id} className="aspect-square sm:aspect-[16/10] lg:aspect-[4/3]" sizes="(min-width: 1024px) 19vw, (min-width: 640px) 48vw, 112px" />
              <div>
                <h3 className="text-balance text-[20px] font-bold leading-[1.15] tracking-[-0.025em] sm:mt-4 xl:text-[21px]">
                  <TrackedAnchor href={s.href} ctaId={`cap_${s.id}`} ctaText={s.title} placement="capabilities" className="underline-offset-4 hover:text-accent-deep hover:underline">{keepHyphens(s.title)}</TrackedAnchor>
                </h3>
                <p className="mt-1.5 max-w-[32em] text-[15px] leading-[1.45] text-mute">{keepHyphens(s.body)}</p>
                {s.result && (
                  <TrackedAnchor href={s.result.href} ctaId={`cap_result_${s.id}`} ctaText={s.result.text} placement="capabilities" className="inline-block py-1.5 text-[15px] font-semibold text-accent-deep underline decoration-accent/40 underline-offset-[5px] hover:decoration-accent">{s.result.text}</TrackedAnchor>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

// ---- 対象企業と立ち位置：「できること」の後、「契約の形」の前。業種は写真のタイル、段階は文字、最後に「何ではないか」
const industryPhoto: Record<string, Photo> = { kbeauty: photos.crew, d2c: photos.shop, gadgets: photos.gadget }
function WhoWeHelpSection() {
  return (
    <section id="who-we-help" aria-label="Who we help" className={`bg-paper ${pad} ${backdropHost}`}>
      <Backdrop name="fuji" className="right-0 top-0 hidden w-[44%] opacity-50 md:block lg:w-[52%]" />
      <div className={wrap}>
        <Head jp="対象企業">{whoWeHelp.h2}</Head>
        <p className="mt-4 max-w-[34em] text-[17px] leading-[1.45] text-mute md:text-[19px]">{whoWeHelp.lead}</p>
        <ul className="mt-8 grid gap-3 md:mt-10 md:grid-cols-3 md:gap-5">
          {whoWeHelp.industries.map((x) => (
            <li key={x.id}>
              <TrackedAnchor href={x.href} ctaId={`who_${x.id}`} ctaText={x.title} placement="who_we_help" className="on-dark group relative isolate flex h-[200px] flex-col justify-end overflow-hidden bg-ink p-5 text-white md:h-[300px] md:p-6 lg:h-[340px]">
                <span className="absolute inset-0 -z-20 grayscale transition duration-500 group-hover:scale-[1.03] group-hover:grayscale-0 group-focus-visible:grayscale-0 motion-reduce:transform-none"><PhotoFill p={industryPhoto[x.id]} sizes="(min-width: 768px) 32vw, 100vw" decorative /></span>
                <span aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/95 via-ink/45 to-transparent" />
                <span className="flex items-end justify-between gap-4 text-[clamp(24px,2.1vw,32px)] font-bold leading-[1.08] tracking-[-0.03em]">{x.title}<span aria-hidden="true" className="text-[22px] leading-none transition-transform group-hover:translate-x-1 motion-reduce:transform-none">→</span></span>
                <span className="mt-2 max-w-[24em] text-[15px] leading-[1.4] text-white/85 md:text-[16px]">{x.body}</span>
              </TrackedAnchor>
            </li>
          ))}
        </ul>
        <ul className="mt-10 grid gap-x-5 gap-y-8 md:mt-12 md:grid-cols-3">
          {whoWeHelp.stages.map((x) => (
            <li key={x.id} className="flex flex-col border-t-2 border-ink pt-5">
              <h3 className="text-[22px] font-bold leading-[1.1] tracking-[-0.03em] lg:text-[26px]">{x.title}</h3>
              <p className="mt-2.5 max-w-[28em] text-[16px] leading-[1.5] text-mute">{x.body}</p>
              <div className="mt-auto pt-2"><TextLink href={x.href} id={`who_${x.id}`} placement="who_we_help">{x.cta}</TextLink></div>
            </li>
          ))}
        </ul>
        <div className="mt-12 grid gap-x-5 gap-y-7 border-t border-line pt-10 md:mt-16 md:grid-cols-3 md:pt-12">
          <h3 className="max-w-[11em] text-balance font-head text-[clamp(28px,2.6vw,40px)] leading-[1.02]">{keepHyphens(whoWeAre.h3)}</h3>
          {whoWeAre.not.map((n) => (
            <div key={n.title}>
              <p className="text-[19px] font-bold leading-[1.2] tracking-[-0.025em] text-accent-deep lg:text-[21px]">{keepHyphens(n.title)}</p>
              <p className="mt-2 max-w-[28em] text-[16px] leading-[1.5]">{keepHyphens(n.body)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ---- 契約の形：写真と文章の一覧。金額は出さない（目安は FAQ の1問だけ）
export function WaysSection({ bookHref = BOOK_HREF }: { bookHref?: string }) {
  return (
    <section id="how-we-work" className={`bg-white ${pad} ${backdropHost}`}>
      <Backdrop name="pine" className="right-0 top-0 w-[110%] opacity-20 md:w-[62%] md:opacity-30" />
      <span id="pricing" data-anchor aria-hidden="true" />
      <span id="first-90-days" data-anchor aria-hidden="true" />
      <span id="market-entry" data-anchor aria-hidden="true" />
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
                <div className={p.includes.length > 4 ? 'sm:col-span-2' : ''}>
                  <h3 className="font-head text-[clamp(26px,2.3vw,34px)] leading-[1.02]">
                    <span className="mr-3 text-accent-deep">{pad2(i + 1)}</span>{p.name}
                  </h3>
                  {p.badge && <p className="mt-3 inline-block border border-ink px-2.5 py-1 text-[14px] font-semibold leading-none">{p.badge}</p>}
                  <p className={`mt-3 text-[17px] leading-[1.45] text-mute ${p.includes.length > 4 ? 'max-w-[34em]' : 'max-w-[22em]'}`}>{p.forWho}</p>
                  {p.note && <p className="mt-3 max-w-[24em] text-[16px] leading-[1.45]">{p.note}</p>}
                </div>
                <div className={p.includes.length > 4 ? 'mt-4 sm:col-span-2 sm:mt-5' : 'mt-3 sm:mt-0'}>
                  <ul className={`text-[16px] leading-[1.45] ${p.includes.length > 4 ? 'grid gap-x-8 gap-y-3 sm:grid-cols-2' : 'space-y-3'}`}>
                    {p.includes.map((t) => (
                      <li key={t.title}>
                        <p className="font-semibold">{t.label && <span className="mr-2 text-accent-deep">{t.label}</span>}{t.title}</p>
                        <p className="text-mute">{keepHyphens(t.body)}</p>
                      </li>
                    ))}
                  </ul>
                  <TrackedAnchor href={bookHref} ctaId={`plan_${p.id}`} ctaText={p.cta} placement="ways" lpEvent="pricing_cta_click" plan={p.name} className="mt-2 inline-flex min-h-[44px] items-center gap-2 text-[17px] font-semibold tracking-[-0.02em] text-accent-deep underline decoration-accent/40 underline-offset-[6px] hover:decoration-accent">{p.cta} <span aria-hidden="true">↗</span></TrackedAnchor>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-[15px] leading-[1.55] text-mute">{ways.note}</p>
          <p className="mt-2 text-[15px] leading-[1.55] text-mute">{ENTRY_NOTE}</p>
          <p className="mt-5 flex flex-wrap items-center gap-x-3 text-[16px]">
            <span className="hidden sm:inline">{agencyTeaser.h}:</span><TextLink href={AGENCY_PATH} id="agency" placement="ways" lpEvent="agency_partner_click">{agencyTeaser.cta}</TextLink>
          </p>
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
// copy：About だけ見出し・本文を変え、フォームへ進むボタンを付ける（スマホではフォームが下にあるため）
export function FinalCta({ copy }: { copy?: { h2: string; body: string } }) {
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
          <h2 className="max-w-[8.8em] [text-wrap:balance] font-head text-[clamp(44px,4.8vw,78px)] leading-[0.97] tracking-[-0.02em]">{copy?.h2 ?? final.h2}</h2>
          <p className="t-lead mt-7 max-w-[26em] text-white/90">{keepHyphens(copy?.body ?? final.body)}</p>
          {copy && <Button href="#contact-form-title" id="final_cta" placement="final_cta" className="mt-7 w-full sm:w-auto" arrow>{CTA.strategy}</Button>}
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
      <Header bookHref="#book" />
      <main id="main" className="bg-paper text-ink">
        <HeroSection />
        <ClientLogos />
        <Partner />
        <SelectedWork />
        <Testimonials />
        <ServicesSection />
        <CreatorNetwork />
        <WhoWeHelpSection />
        <WaysSection />
        <FounderSection />
        <FaqSection />
        <FinalCta />
      </main>
      <Footer bookHref="#book" />
    </>
  )
}
