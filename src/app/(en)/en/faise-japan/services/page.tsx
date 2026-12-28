import type { ReactNode } from 'react'
import Image from 'next/image'
import SubPage, { Block, faqLd, subPageMetadata } from '@/components/tokyo/SubPage'
import Backdrop, { backdropHost } from '@/components/tokyo/Backdrop'
import { ServiceVisual, WaysSection } from '@/components/tokyo/Home'
import { Button, FaqRows, TextLink, keepHyphens, wrap } from '@/components/tokyo/ui'
import TrackedAnchor from '@/components/TrackedAnchor'
import { AGENCY_PATH, CTA, capabilities, plans, workItem } from '@/lib/faise-tokyo'
import { pages, serviceSections, servicesFaq, servicesIntro, type ServiceSection } from '@/lib/tokyo-pages'
import { GROW_SALES_PATH, KBEAUTY_PATH } from '@/lib/phase1-pages'
import { ORG_ID, SITE_URL } from '@/lib/site'

// サービス一覧：トップはブランドと実績、このページは「何を頼めるか」を具体的に見せる。文言は tokyo-pages.ts の serviceSections
export const metadata = subPageMetadata(pages.services)

const BOOK = '#book' // このページの問い合わせボタンは、トップへ移らず同じページのフォームへ進む
const num = (i: number) => String(i + 1).padStart(2, '0')
const navCell = 'group flex h-full flex-col justify-between gap-5 px-3.5 pb-4 pt-4 xl:min-h-[164px] xl:px-4 xl:pb-5 xl:pt-5 transition-colors'
const navLabel = 'min-h-[2.4em] text-[16px] font-semibold leading-[1.2] tracking-[-0.02em]'
const SIZES = '(min-width: 1024px) 58vw, 100vw'

// 制作とSNSは実際の制作物・投稿を見せる。ほかは1枚の写真
function Visual({ id }: { id: string }) {
  if (id === 'creative') {
    const ads = workItem('ads')
    const reels = ['reel-2', 'reel-3'].map(workItem)
    return (
      <div className="grid grid-cols-2 gap-2 md:gap-3">
        {ads && <Image src={ads.img} alt={ads.alt} width={ads.w} height={ads.h} sizes={SIZES} className="col-span-2 h-auto w-full" />}
        {reels.map((r) => r && (
          <div key={r.key} className="relative aspect-square overflow-hidden bg-sand">
            <Image src={r.img} alt={r.alt} fill sizes="(min-width: 768px) 29vw, 50vw" className="object-cover object-[50%_72%]" />
          </div>
        ))}
      </div>
    )
  }
  if (id === 'social') {
    return (
      <div className="grid grid-cols-[1.2fr_1fr] gap-2 md:gap-3">
        <ServiceVisual id={id} sizes={SIZES} className="h-full" />
        <div className="relative aspect-[345/483] md:max-lg:aspect-square overflow-hidden bg-sand">
          <Image src="/images/tokyo/rappoel-post.webp" alt="A Japanese creator’s video about visiting Rappoel Clinic, with captions in Japanese" fill sizes="(min-width: 768px) 27vw, 46vw" className="object-cover" />
        </div>
      </div>
    )
  }
  // 画面の見本（EC・広告）は切らない比率のまま、写真は PC で文章の高さに合わせて伸ばす
  const shape = id === 'ecommerce' ? 'aspect-[16/9] lg:aspect-[4/3]' : id === 'paid-media' ? 'aspect-[4/3] md:max-lg:aspect-[16/9]' : 'aspect-[4/3] md:max-lg:aspect-[16/9] lg:aspect-auto lg:h-full'
  return <ServiceVisual id={id} sizes={SIZES} className={shape} />
}

// 文章の側にだけ薄く敷く水墨画。1つおきに入れて、写真と文字を主役にする
const sectionBackdrop: Record<string, ReactNode> = {
  creators: <Backdrop name="sakura" className="-top-[6%] left-0 hidden w-[56%] opacity-[.18] lg:block" />,
  creative: <Backdrop name="alley" className="bottom-0 left-0 hidden w-[52%] opacity-[.16] lg:block" />,
  social: <Backdrop name="waves" className="bottom-0 left-0 hidden w-[62%] opacity-[.18] lg:block" />,
}

function Section({ s, i }: { s: ServiceSection; i: number }) {
  const flip = i % 2 === 1
  return (
    <section id={s.id} aria-labelledby={`${s.id}-title`} className={`py-8 md:py-12 ${i % 2 ? 'bg-paper' : 'bg-white'} ${backdropHost}`}>
      {sectionBackdrop[s.id]}
      <div className={`${wrap} grid gap-x-16 gap-y-6 md:gap-y-8 lg:grid-cols-12 lg:items-center`}>
      <div className={`lg:col-span-7 ${flip ? 'lg:order-2' : ''} ${['strategy', 'creators', 'launch'].includes(s.id) ? 'lg:self-stretch' : ''}`}><Visual id={s.id} /></div>
      {/* タブレットは画像の下に文章を2列で流す */}
      <div className="gap-10 md:columns-2 lg:col-span-5 lg:columns-1">
        <div className="break-inside-avoid">
        <h2 id={`${s.id}-title`} className="font-head text-[clamp(32px,3.3vw,50px)] leading-[1]">
          <span className="mb-2 block text-[20px] leading-none text-accent-deep md:text-[22px]">{num(i)}</span>
          {keepHyphens(s.title)}
        </h2>
        <p className="mt-4 max-w-[32em] text-[17px] leading-[1.5] text-mute md:text-[18px]">{keepHyphens(s.body)}</p>
        </div>
        <div className="break-inside-avoid">
        <h3 className="mt-5 md:max-lg:mt-6 text-[16px] font-semibold">What we do</h3>
        <ul className="mt-2 space-y-1.5 text-[16px] leading-[1.45]">
          {s.does.map((d) => (
            <li key={d} className="relative pl-5 before:absolute before:left-0 before:top-[0.6em] before:h-[6px] before:w-[6px] before:bg-accent">{keepHyphens(d)}</li>
          ))}
        </ul>
        </div>
        <div className="break-inside-avoid">
        {s.bestFor && <p className="mt-5 text-[16px] leading-[1.5]"><span className="font-semibold">Best for: </span><span className="text-mute">{s.bestFor}</span></p>}
        {s.note && <p className="mt-5 max-w-[32em] text-[16px] font-semibold leading-[1.45]">{s.note}</p>}
        {s.proof && (
          <ul className="mt-5 grid grid-cols-2 gap-x-6 border-t border-line pt-5">
            {s.proof.map((x) => (
              <li key={x.value} className={s.proof!.length === 1 ? 'col-span-2' : ''}>
                <TrackedAnchor href={x.href} ctaId={`svc_result_${s.id}`} ctaText={`${x.value} ${x.label}`} placement="services" className="group block">
                  <span className="t-num block text-[clamp(34px,3vw,46px)] text-accent-deep">{x.value}</span>
                  <span className="mt-1.5 block text-[15px] leading-[1.4] text-mute underline decoration-ink/25 underline-offset-4 group-hover:decoration-accent">{x.label}</span>
                </TrackedAnchor>
              </li>
            ))}
          </ul>
        )}
        <ul className="mt-3">
          {s.links.map((l) => <li key={l.href}><TextLink href={l.href} id={`svc_${s.id}`} placement="services">{l.label}</TextLink></li>)}
        </ul>
        </div>
      </div>
      </div>
    </section>
  )
}

export default function Page() {
  const url = `${SITE_URL}${pages.services.path}`
  const ld = [
    {
      '@type': 'Service', '@id': `${url}#services`, name: 'Japan marketing services for overseas brands', serviceType: 'Marketing agency in Japan', url, provider: { '@id': ORG_ID }, areaServed: { '@type': 'Country', name: 'Japan' }, availableLanguage: ['English', 'Japanese'],
      hasOfferCatalog: {
        '@type': 'OfferCatalog', name: 'Japan marketing services',
        itemListElement: [
          ...serviceSections.map((s) => ({ '@type': 'Offer', url: `${url}#${s.id}`, itemOffered: { '@type': 'Service', name: s.title, description: `${s.body} Includes: ${s.does.join('; ')}.` } })),
          ...plans.map((p) => ({ '@type': 'Offer', name: p.name, description: p.forWho })),
        ],
      },
    },
    faqLd(url, servicesFaq),
  ]
  return (
    <SubPage
      page={pages.services}
      ld={ld}
      lead={servicesIntro.lead}
      bookHref={BOOK}
      heroExtra={
        <>
          <p className="mt-4 max-w-[42em] text-[17px] leading-[1.55] text-mute">{servicesIntro.support}</p>
          <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
            <TextLink href={KBEAUTY_PATH} id="svc_kbeauty" placement="services">K-beauty and cosmetics marketing</TextLink>
            <TextLink href={GROW_SALES_PATH} id="svc_grow" placement="services">Already selling in Japan</TextLink>
            <TextLink href={AGENCY_PATH} id="svc_agency" placement="services" lpEvent="agency_partner_click">Agency partnerships</TextLink>
          </p>
          <Button href={BOOK} id="services_hero" placement="services_hero" arrow className="mt-8 w-full sm:w-auto">{CTA.strategy}</Button>
        </>
      }
    >
      {/* 黒い帯の目次。最後のマスは問い合わせ */}
      <nav aria-label="Services on this page" className="on-dark bg-ink text-white">
        <div className="mx-auto max-w-[1480px] xl:px-10">
          <ul className="grid grid-cols-2 gap-px bg-white/20 sm:grid-cols-4 xl:grid-cols-8 xl:border-x xl:border-white/20">
            {capabilities.map((c, i) => (
              <li key={c.id} className="bg-ink">
                <TrackedAnchor href={`#${c.id}`} ctaId={`svc_nav_${c.id}`} ctaText={c.title} placement="services_nav" className={`${navCell} hover:bg-accent focus-visible:bg-accent`}>
                  <span className="flex items-start justify-between">
                    <span className="t-num text-[34px] xl:text-[44px]">{num(i)}</span>
                    <span aria-hidden="true" className="text-[18px] leading-none text-white/60 transition group-hover:translate-y-1 group-hover:text-white motion-reduce:transform-none">↓</span>
                  </span>
                  <span className={navLabel}>{keepHyphens(c.title)}</span>
                </TrackedAnchor>
              </li>
            ))}
            <li className="bg-accent">
              <TrackedAnchor href={BOOK} ctaId="svc_nav_contact" ctaText={CTA.contact} placement="services_nav" className={`${navCell} hover:bg-accent-deep`}>
                <span className="flex items-start justify-between">
                  <span className="t-num text-[34px] xl:text-[44px]" aria-hidden="true">?</span>
                  <span aria-hidden="true" className="text-[18px] leading-none transition group-hover:translate-x-1 motion-reduce:transform-none">→</span>
                </span>
                <span className={navLabel}>Not sure?<span className="block">{CTA.contact}</span></span>
              </TrackedAnchor>
            </li>
          </ul>
        </div>
      </nav>
      <div className="bg-white py-4 md:py-8">
        {serviceSections.map((s, i) => <Section key={s.id} s={s} i={i} />)}
      </div>
      <WaysSection bookHref={BOOK} />
      <Block id="faq" title="Questions about our services" tint backdrop={<Backdrop name="alley" className="-left-[3%] bottom-0 hidden w-[33%] max-w-[540px] opacity-35 lg:block" />}>
        <FaqRows items={servicesFaq} />
      </Block>
    </SubPage>
  )
}
