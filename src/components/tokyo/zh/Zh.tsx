import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import TrackedAnchor from '@/components/TrackedAnchor'
import { BRAND, IMG, LP_PATH } from '@/lib/faise-tokyo'
import { CONTACT_EMAIL, COMPANY_LINKEDIN_URL, ORG_ID, SITE_URL, copyrightYear } from '@/lib/site'
import { photos, type Photo } from '@/lib/tokyo-photos'
import { zhContent, type QA, type ZhContent, type ZhTopic } from '@/lib/zh-content'
import { zhAlternates, zhHreflang, zhPairs, zhPath, type ZhLocale, type ZhPage } from '@/lib/zh-paths'
import Backdrop, { backdropHost } from '../Backdrop'
import { CaseTile } from '../CaseMedia'
import { PhotoFill } from '../CaseVisual'
import { creators } from '../Creative'
import CreativeWall from '../CreativeWall'
import Header from '../Header'
import { ClientLogos, HeroSection, OG_IMAGE, ServiceVisual } from '../Home'
import Rail from '../Rail'
import { Button, FaqRows, TextLink, pad, wrap } from '../ui'
import ZhInquiry from './ZhInquiry'

// 繁体字中国語ページ（台湾 /zh-tw・香港 /zh-hk）。文言は src/lib/zh-content.ts、見た目は英語トップの部品と同じ。
const slugs = Object.fromEntries((Object.keys(zhPairs) as ZhPage[]).map((k) => [zhPairs[k].zh.slice(1), k])) as Record<string, ZhPage>
export const zhParams = () => Object.keys(slugs).map((s) => ({ slug: s ? [s] : [] }))
const pageOf = (slug?: string[]) => slugs[(slug ?? []).join('/')]

export function zhMetadata(l: ZhLocale, slug?: string[]): Metadata {
  const k = pageOf(slug)
  if (!k) return {}
  const t = zhContent[l]
  const m = k === 'home' ? t.homeMeta : k === 'cases' ? t.casesPage : t.topics.find((x) => x.page === k)!
  const path = zhPath(l, k)
  const { title, description } = m
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path, languages: zhAlternates(path) },
    openGraph: { title, description, type: 'website', locale: l === 'tw' ? 'zh_TW' : 'zh_HK', url: `${SITE_URL}${path}`, siteName: BRAND, images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: BRAND }] },
    twitter: { card: 'summary_large_image', title, description, images: [OG_IMAGE] },
  }
}

export default function ZhPageView({ l, slug }: { l: ZhLocale; slug?: string[] }) {
  const k = pageOf(slug)
  if (!k) notFound()
  const t = zhContent[l]
  const topic = t.topics.find((x) => x.page === k)
  return (
    <>
      <Header bookHref="#book" t={t.header} />
      <main id="main" className="bg-paper text-ink">
        {k === 'home' ? <ZhHome l={l} t={t} /> : topic ? <Topic l={l} t={t} p={topic} /> : <Cases l={l} t={t} />}
        <Final l={l} t={t} />
      </main>
      <ZhFooter l={l} t={t} />
    </>
  )
}

// ---- 構造化データ。中国語ページごとに言語を付け、会社・代表は全ページ共通の @id を指す
function Ld({ l, path, title, description, crumbs, faq, extra = [] }: { l: ZhLocale; path: string; title: string; description: string; crumbs: { name: string; path: string }[]; faq?: QA[]; extra?: Record<string, unknown>[] }) {
  const url = `${SITE_URL}${path}`
  const inLanguage = zhHreflang[l]
  const graph = [
    { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: title, description, inLanguage, publisher: { '@id': ORG_ID }, about: { '@id': `${url}#service` }, breadcrumb: { '@id': `${url}#breadcrumb` } },
    { '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`, itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: `${SITE_URL}${c.path}` })) },
    { '@type': 'Service', '@id': `${url}#service`, name: title.split('｜')[0], description, url, inLanguage, provider: { '@id': ORG_ID }, areaServed: { '@type': 'Country', name: 'Japan' }, audience: { '@type': 'BusinessAudience', name: l === 'tw' ? '台灣品牌' : '香港品牌', geographicArea: { '@type': 'AdministrativeArea', name: l === 'tw' ? 'Taiwan' : 'Hong Kong' } } },
    ...(faq ? [{ '@type': 'FAQPage', '@id': `${url}#faq`, inLanguage, mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }] : []),
    ...extra,
  ]
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }) }} />
}

const body = 'text-[17px] leading-[1.75] text-mute md:text-[18px]'
const caseText = 'inline-block py-1.5 text-[15px] font-semibold text-accent-deep underline decoration-accent/40 underline-offset-[5px] hover:decoration-accent'

const whoPhoto: Record<string, Photo> = { kbeauty: photos.crew, d2c: photos.shop, gadgets: photos.gadget }
function ZhHome({ l, t }: { l: ZhLocale; t: ZhContent }) {
  return (
    <>
      <Ld l={l} path={t.base} {...t.homeMeta} crumbs={[{ name: 'Faise Inc.', path: '' }, { name: BRAND, path: t.base }]} faq={t.faq.items} />
      <HeroSection t={t.hero} />
      <ClientLogos t={t.clients} />

      <section id="partner" className={`bg-white ${backdropHost}`}>
        <Backdrop name="tokyo" sizes="(min-width: 768px) 100vw, 170vw" className="bottom-0 left-1/2 w-[170%] -translate-x-1/2 opacity-25 md:w-full md:opacity-35 lg:[mask-image:linear-gradient(to_right,black_48%,rgba(0,0,0,.5)_60%)]" />
        <div className={`${wrap} pb-24 pt-10 md:pb-28 md:pt-14 lg:pb-32 lg:pt-16`}>
          <p className="text-[15px] font-semibold leading-none text-accent-deep md:text-[17px]">{t.partner.eyebrow}</p>
          <div className="mt-5 grid gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-12">
            <h2 className="font-head text-[clamp(38px,11vw,72px)] leading-[1.14] lg:text-[clamp(60px,6vw,92px)]">{t.partner.h2.map((x) => <span key={x} className="block">{x}</span>)}</h2>
            <div className="lg:pt-2">
              <p className="max-w-[32em] text-[17px] leading-[1.75] text-[#2B2B2A] md:text-[19px]">{t.partner.body}</p>
              <p className={`mt-4 max-w-[32em] ${body}`}>{t.partner.audience}</p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:mt-8">
                <Button id="partner_book" placement="partner" href="#book" tone="ink" arrow>{t.header.contact}</Button>
                <Button id="hero_work" placement="partner" href="#work" tone="outline" className="bg-white">{t.partner.explore}</Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="work" className={`bg-white ${pad}`}>
        <div className={wrap}>
          <Rail label={t.work.h2} count={t.cases.length} words={t.work.rail} heading={<h2 className="t-h2">{t.work.h2}</h2>} link={<TextLink href={zhPath(l, 'cases')} id="work_all" placement="work">{t.work.all}</TextLink>}>
            {t.cases.map((c) => (
              <li key={c.slug} className="group relative row-span-6 grid content-start [grid-template-rows:subgrid]">
                <CaseTile slug={c.slug} alt={c.name} sizes="(min-width: 1024px) 32vw, (min-width: 640px) 46vw, 82vw" className="aspect-[16/9] w-full" />
                <p className="mt-4 text-[15px] font-semibold leading-[1.4]">{c.name}</p>
                <h3 className="mt-2 font-head text-[clamp(21px,1.75vw,26px)] leading-[1.3]">{c.headline}</h3>
                <p className="t-num mt-6 whitespace-nowrap text-[clamp(40px,3.7vw,56px)] text-accent">{c.value}</p>
                <p className="mt-3 text-[15px] leading-[1.45] text-mute">{c.label}</p>
                <div className="mt-2">
                  <TrackedAnchor href={c.href} ctaId={`work_${c.slug}`} ctaText={c.name} placement="selected_work" className="inline-flex min-h-[44px] items-center gap-1.5 text-[16px] font-semibold underline decoration-ink/35 decoration-1 underline-offset-[6px] after:absolute after:inset-0 group-hover:text-accent-deep">
                    <span>{t.work.view}<span className="sr-only">：{c.name}</span></span> <span aria-hidden="true">→</span>
                  </TrackedAnchor>
                </div>
              </li>
            ))}
          </Rail>
          <p className="mt-7 max-w-[52em] text-[14px] leading-[1.6] text-mute">{t.work.note}</p>
        </div>
      </section>

      <section id="local" className={`bg-paper ${pad} ${backdropHost}`}>
        <Backdrop name="fuji" className="right-0 top-0 hidden w-[44%] opacity-50 md:block" />
        <div className={wrap}>
          <h2 className="t-h2 max-w-[13em]">{seg(t.local.h2)}</h2>
          <ol className="mt-9 grid gap-x-8 gap-y-8 md:mt-12 md:grid-cols-3">
            {t.local.items.map((x, i) => (
              <li key={x.title} className="border-t-2 border-ink pt-5">
                <p aria-hidden="true" className="font-head text-[22px] leading-none text-accent-deep">0{i + 1}</p>
                <h3 className="mt-3 text-[21px] font-bold leading-[1.35] lg:text-[24px]">{x.title}</h3>
                <p className={`mt-3 ${body}`}>{x.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="services" className={`bg-white ${pad}`}>
        <div className={wrap}>
          <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
            <div><h2 className="t-h2">{t.services.h2}</h2><p className={`mt-4 ${body}`}>{t.services.lead}</p></div>
            <TextLink href={t.services.allHref} id="cap_all" placement="capabilities">{t.services.all}</TextLink>
          </div>
          <ul className="mt-8 grid gap-x-5 gap-y-6 sm:grid-cols-2 sm:gap-y-10 md:mt-10 lg:grid-cols-5 lg:gap-y-12">
            {t.services.items.map((s) => (
              <li key={s.id} className="grid grid-cols-[112px_1fr] items-start gap-x-4 sm:block">
                <ServiceVisual id={s.id} decorative className="aspect-square sm:aspect-[16/10] lg:aspect-[4/3]" sizes="(min-width: 1024px) 19vw, (min-width: 640px) 48vw, 112px" />
                <div>
                  <h3 className="text-[19px] font-bold leading-[1.35] sm:mt-4 xl:text-[20px]"><TrackedAnchor href={s.href} ctaId={`cap_${s.id}`} ctaText={s.title} placement="capabilities" className="underline-offset-4 hover:text-accent-deep hover:underline">{s.title}</TrackedAnchor></h3>
                  <p className="mt-1.5 text-[15px] leading-[1.6] text-mute">{s.body}</p>
                  {s.result && <TrackedAnchor href={s.result.href} ctaId={`cap_result_${s.id}`} ctaText={s.result.text} placement="capabilities" className={caseText}>{s.result.text}</TrackedAnchor>}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Network l={l} t={t} />

      <section id="who-we-help" className={`bg-paper ${pad}`}>
        <div className={wrap}>
          <h2 className="t-h2">{t.who.h2}</h2>
          <p className={`mt-4 max-w-[36em] ${body}`}>{t.who.lead}</p>
          <ul className="mt-8 grid gap-3 md:mt-10 md:grid-cols-3 md:gap-5">
            {t.who.items.map((x) => (
              <li key={x.id}>
                <TrackedAnchor href={x.href} ctaId={`who_${x.id}`} ctaText={x.title} placement="who_we_help" className="on-dark group relative isolate flex h-[200px] flex-col justify-end overflow-hidden bg-ink p-5 text-white md:h-[300px] md:p-6">
                  <span className="absolute inset-0 -z-20 grayscale transition duration-500 group-hover:grayscale-0 group-focus-visible:grayscale-0"><PhotoFill p={whoPhoto[x.id]} sizes="(min-width: 768px) 32vw, 100vw" decorative /></span>
                  <span aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/95 via-ink/45 to-transparent" />
                  <span className="flex items-end justify-between gap-4 text-[clamp(22px,1.9vw,28px)] font-bold leading-[1.25]">{x.title}<span aria-hidden="true">→</span></span>
                  <span className="mt-2 text-[15px] leading-[1.55] text-white/85 md:text-[16px]">{x.body}</span>
                </TrackedAnchor>
              </li>
            ))}
          </ul>
          <div className="mt-12 grid gap-x-5 gap-y-7 border-t border-line pt-10 md:mt-16 md:grid-cols-3 md:pt-12">
            <h3 className="max-w-[9em] font-head text-[clamp(28px,2.5vw,38px)] leading-[1.22]">{t.who.h3}</h3>
            {t.who.not.map((n) => <div key={n.title}><p className="text-[19px] font-bold text-accent-deep lg:text-[21px]">{n.title}</p><p className="mt-2 max-w-[28em] text-[16px] leading-[1.7]">{n.body}</p></div>)}
          </div>
        </div>
      </section>

      <section id="how-we-work" className={`bg-white ${pad} ${backdropHost}`}>
        <Backdrop name="pine" className="right-0 top-0 w-[110%] opacity-20 md:w-[62%] md:opacity-30" />
        <div className={`${wrap} grid gap-8 lg:grid-cols-12 lg:gap-14`}>
          <div className="relative h-[260px] overflow-hidden sm:h-[420px] lg:col-span-5 lg:h-auto"><PhotoFill p={photos.board} sizes="(min-width: 1024px) 40vw, 100vw" decorative /></div>
          <div className="lg:col-span-7">
            <h2 className="t-h2">{t.ways.h2}</h2>
            <ol className="mt-7 border-t-2 border-ink">
              {t.ways.plans.map((p, i) => (
                <li key={p.id} className="grid gap-x-8 gap-y-4 border-b border-ink py-7 sm:grid-cols-[1fr_1.1fr]">
                  <div>
                    <h3 className="font-head text-[clamp(24px,2.1vw,31px)] leading-[1.25]"><span className="mr-3 text-accent-deep">0{i + 1}</span>{p.name}</h3>
                    {p.badge && <p className="mt-3 inline-block border border-ink px-2.5 py-1 text-[14px] font-semibold leading-none">{p.badge}</p>}
                    <p className="mt-3 text-[16px] leading-[1.7] text-mute">{p.body}</p>
                  </div>
                  <div>
                    <ul className="space-y-3 text-[16px] leading-[1.65]">{p.includes.map((x) => <li key={x.title}><p className="font-semibold">{x.label && <span className="mr-2 text-accent-deep">{x.label}</span>}{x.title}</p><p className="text-mute">{x.body}</p></li>)}</ul>
                    <TrackedAnchor href="#book" ctaId={`plan_${p.id}`} ctaText={p.name} placement="ways" lpEvent="pricing_cta_click" plan={p.name} className="mt-2 inline-flex min-h-[44px] items-center gap-2 text-[17px] font-semibold text-accent-deep underline decoration-accent/40 underline-offset-[6px] hover:decoration-accent">{t.header.contact} <span aria-hidden="true">↗</span></TrackedAnchor>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-4 text-[15px] leading-[1.7] text-mute">{t.ways.note}</p>
          </div>
        </div>
      </section>

      <section id="founder" className={`bg-paper ${pad} ${backdropHost}`}>
        <Backdrop name="waves" sizes="100vw" className="bottom-0 left-0 w-[180%] opacity-[.13] md:w-full" />
        <div className={`${wrap} grid gap-8 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-12 lg:gap-20`}>
          <div className="relative aspect-[4/5] self-start overflow-hidden"><Image src={IMG('founder')} alt={t.founder.name} fill sizes="(min-width: 768px) 42vw, 100vw" className="object-cover object-top" /></div>
          <div className="md:self-center">
            <p className="text-[15px] font-bold leading-none text-accent-deep">{t.founder.label}</p>
            <h2 className="mt-4 font-head text-[clamp(32px,3.6vw,54px)] leading-[1.2]">{seg(t.founder.h2)}</h2>
            <div className="mt-7 max-w-[34em] space-y-4 text-[17px] leading-[1.8] text-[#2B2B2A] lg:text-[18px]">{t.founder.body.map((x) => <p key={x}>{x}</p>)}</div>
            <div className="mt-8 border-t border-line pt-5">
              <p className="text-[20px] font-bold leading-[1.2]">{t.founder.name}</p>
              <p className="mt-2 text-[16px] text-mute">{t.founder.title}</p>
              <p className="mt-3 text-[14px] leading-[1.6] text-mute">{t.founder.background.join('　/　')}</p>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-3">
              <Button id="founder_book" placement="founder" href="#book" tone="ink" arrow>{t.header.contact}</Button>
              <TextLink href={t.founder.profileHref} id="founder_profile" placement="founder">{t.founder.profile}</TextLink>
            </div>
          </div>
        </div>
      </section>

      <Faq h2={t.faq.h2} items={t.faq.items} />
    </>
  )
}

// 見出しの「|」は改行してよい位置。中国語は単語の途中でも改行されるので、まとまりごとに折り返す
const seg = (s: string) => s.split('|').map((x) => <span key={x} className="inline-block">{x}</span>)
const plain = (s: string) => s.replace(/\|/g, '')

// 484K → 48.4 萬
const wan = (k: string) => { const n = parseInt(k, 10) / 10; return `${n % 1 ? n.toFixed(1) : n} 萬` }
function Stats({ t }: { t: ZhContent }) {
  return (
    <dl className="mt-9 flex flex-wrap items-end gap-x-12 gap-y-8 border-t-2 border-ink pt-7 md:mt-12 md:pt-9 lg:gap-x-20">
      {t.creators.stats.map((s, i) => (
        <div key={s.label}>
          <dt className="sr-only">{s.label}</dt>
          <dd className={`t-num whitespace-nowrap ${i ? 'text-[clamp(44px,5vw,76px)]' : 'text-[clamp(68px,20vw,112px)] text-accent md:text-[clamp(84px,10vw,150px)]'}`}>{s.value}</dd>
          <dd aria-hidden="true" className="mt-4 text-[16px] font-semibold md:text-[18px]">{s.label}</dd>
        </div>
      ))}
    </dl>
  )
}
function Network({ l, t }: { l: ZhLocale; t: ZhContent }) {
  const n = t.network
  return (
    <section id="creators" className={`bg-paper pt-16 md:pt-24 ${backdropHost}`}>
      <Backdrop name="sakura" className="left-0 top-0 w-[115%] opacity-25 md:w-[58%] md:opacity-35" />
      <div className={wrap}>
        <div className="grid gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-14">
          <h2 className="t-h2 max-w-[11em]">{seg(t.creators.h2)}</h2>
          <div><p className={`max-w-[32em] ${body}`}>{t.creators.body}</p><TextLink href={zhPath(l, 'influencer')} id="creators_more" placement="creators" className="mt-3">{t.creators.more}</TextLink></div>
        </div>
        <Stats t={t} />
        <ul aria-label={n.aria} className="mt-10 grid grid-cols-3 gap-x-3 gap-y-7 sm:grid-cols-4 md:mt-12 md:gap-x-6 lg:grid-cols-6">
          {creators.map(([followers, field], i) => (
            <li key={followers} className="text-center">
              <Image src={`/images/tokyo/creators/v2-${String(i + 1).padStart(2, '0')}.webp`} alt="" width={240} height={240} sizes="(min-width: 640px) 176px, 30vw" quality={90} className="mx-auto aspect-square w-full max-w-[176px] rounded-full object-cover" />
              <p className="mt-3 whitespace-nowrap font-head text-[clamp(21px,2vw,30px)] leading-none">{wan(followers)}</p>
              <p className="mt-2 text-[15px] font-semibold text-accent-deep"><span className="sr-only">{n.followers}，</span>{n.fields[field]}</p>
            </li>
          ))}
        </ul>
        <p className="mt-9 text-[15px] leading-[1.6] text-mute">{n.note}</p>
      </div>
      <div className="on-dark mt-14 grid bg-ink text-white md:mt-20 lg:grid-cols-2">
        <div className="px-5 pb-10 pt-12 md:px-10 md:pt-16 lg:py-16 lg:pr-12 min-[1480px]:pl-[calc((100vw-1480px)/2+40px)]">
          <h3 className="t-h2 max-w-[9em] lg:text-[clamp(40px,3.8vw,62px)]">{seg(n.h2)}</h3>
          <p className="mt-5 max-w-[30em] text-[17px] leading-[1.75] text-white/80 md:text-[18px]">{n.body}</p>
          <ul className="mt-8 grid grid-cols-2 gap-x-5 border-t border-white/30 pt-6 md:max-w-[560px]">
            {n.proofs.map((x) => <li key={x.href}><TrackedAnchor href={x.href} ctaId="creative_case" ctaText={x.label} placement="creative" className="group block"><span className="t-num block whitespace-nowrap text-[clamp(40px,4.2vw,64px)] text-accent">{x.value}</span><span className="mt-3 block text-[16px] leading-[1.5] text-white/85 underline decoration-white/35 underline-offset-[5px] group-hover:decoration-white">{x.label}</span></TrackedAnchor></li>)}
          </ul>
        </div>
        <CreativeWall words={n.play} className="h-[340px] md:h-[440px] lg:h-auto lg:min-h-[560px]" />
      </div>
    </section>
  )
}

function Faq({ h2, items }: { h2: string; items: QA[] }) {
  return (
    <section id="faq" className={`bg-white py-14 md:py-20 ${backdropHost}`}>
      <Backdrop name="alley" className="-left-[4%] bottom-0 hidden w-[40%] max-w-[600px] opacity-30 lg:block" />
      <div className={`${wrap} grid gap-6 lg:grid-cols-[1fr_2fr] lg:gap-16`}><h2 className="t-h2">{h2}</h2><FaqRows items={items} /></div>
    </section>
  )
}

// ---- 下層ページの冒頭
const heroPhoto: Record<string, Photo> = { entry: photos.desk, influencer: photos.creator, makuake: photos.earbuds, cases: photos.shop }
function TopHero({ t, k, crumb, h1, lead }: { t: ZhContent; k: ZhPage; crumb: string; h1: string; lead: string }) {
  return (
    <header className="bg-paper pt-[88px] lg:grid lg:grid-cols-12 lg:items-center lg:pt-[72px]">
      <div className="px-5 pb-10 md:px-10 lg:col-span-7 lg:py-16 lg:pl-[max(40px,calc((100vw-1480px)/2+40px))] lg:pr-14">
        <nav aria-label="Breadcrumb"><ol className="flex gap-2 text-[14px] text-mute"><li><Link href={t.base} className="inline-block py-1 hover:text-ink hover:underline">{t.topicText.home}</Link></li><li aria-hidden="true" className="py-1">/</li><li aria-current="page" className="py-1">{crumb}</li></ol></nav>
        <h1 className="mt-4 font-head text-[clamp(34px,8.6vw,56px)] leading-[1.2] lg:text-[clamp(40px,3.8vw,62px)]">{seg(h1)}</h1>
        <p className="mt-6 max-w-[38em] text-[17px] leading-[1.8] text-[#3D3D3D] md:text-[18px]">{lead}</p>
        <Button id="topic_hero" placement="hero" href="#book" className="mt-7 w-full sm:w-auto" arrow>{t.header.contact}</Button>
      </div>
      <div className="relative h-[240px] sm:h-[380px] lg:col-span-5 lg:h-full lg:min-h-[460px]"><PhotoFill p={heroPhoto[k]} sizes="(min-width: 1024px) 42vw, 100vw" priority decorative /></div>
    </header>
  )
}

const anchors: Record<string, string[]> = { entry: ['steps', 'channels', 'partners', 'localization', 'roles'] }
function Topic({ l, t, p }: { l: ZhLocale; t: ZhContent; p: ZhTopic }) {
  const path = zhPath(l, p.page)
  const how = p.blocks.find((b) => 'steps' in b)
  return (
    <>
      <Ld l={l} path={path} title={p.title} description={p.description} crumbs={[{ name: BRAND, path: t.base }, { name: p.crumb, path }]} faq={p.faq}
        extra={how && 'steps' in how ? [{ '@type': 'ItemList', '@id': `${SITE_URL}${path}#steps`, name: plain(how.h2), itemListElement: how.steps.map((s, i) => ({ '@type': 'ListItem', position: i + 1, name: s.title, description: s.body })) }] : []} />
      <TopHero t={t} k={p.page} crumb={p.crumb} h1={p.h1} lead={p.answer} />
      {p.page === 'influencer' && <div className={`${wrap} pb-14`}><Stats t={t} /></div>}
      <div className="bg-white">
        <div className={`${wrap} divide-y divide-line`}>
          {p.blocks.map((b, i) => (
            <section key={b.h2} id={anchors[p.page]?.[i]} className="grid gap-6 py-12 md:py-16 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-14">
              <div><h2 className="font-head text-[clamp(27px,2.6vw,40px)] leading-[1.28]">{seg(b.h2)}</h2>{b.intro && <p className={`mt-4 ${body}`}>{b.intro}</p>}</div>
              {'steps' in b ? (
                <ol className="border-t-2 border-ink">{b.steps.map((s, n) => <li key={s.title} className="grid gap-x-8 gap-y-1.5 border-b border-line py-5 sm:grid-cols-[14em_1fr]"><h3 className="text-[19px] font-bold leading-[1.4]"><span className="mr-3 text-accent-deep">{n + 1}</span>{s.title}</h3><p className="text-[17px] leading-[1.75] text-mute">{s.body}</p></li>)}</ol>
              ) : 'list' in b ? (
                <ul className="border-t-2 border-ink">{b.list.map((x) => <li key={x} className="flex gap-4 border-b border-line py-4 text-[17px] leading-[1.75]"><span aria-hidden="true" className="mt-[0.68em] h-2 w-2 shrink-0 bg-accent" />{x}</li>)}</ul>
              ) : (
                <div role="region" aria-label={plain(b.h2)} tabIndex={0} className="overflow-x-auto">
                  <table className={`w-full border-t-2 border-ink text-left text-[16px] leading-[1.6] ${b.table.head.length > 2 ? 'min-w-[600px]' : ''}`}>
                    <thead><tr>{b.table.head.map((h, n) => <th key={n} scope="col" className="border-b border-ink py-3.5 pr-5 align-bottom font-bold">{h}</th>)}</tr></thead>
                    <tbody>{b.table.rows.map((r) => <tr key={r[0]}>{r.map((c, n) => (n || b.table.head.length < 3 ? <td key={n} className="border-b border-line py-3.5 pr-5 align-top">{c}</td> : <th key={n} scope="row" className="border-b border-line py-3.5 pr-5 align-top font-semibold">{c}</th>))}</tr>)}</tbody>
                  </table>
                </div>
              )}
            </section>
          ))}
        </div>
      </div>
      <section className={`bg-paper ${pad}`}>
        <div className={wrap}>
          <h2 className="t-h2">{t.topicText.proof}</h2>
          <ul className="mt-8 grid gap-8 border-t-2 border-ink pt-8 md:grid-cols-2">
            {p.proof.map((x) => <li key={x.slug}><p className="t-num whitespace-nowrap text-[clamp(56px,7vw,104px)] text-accent">{x.value}</p><p className="mt-4 max-w-[26em] text-[17px] leading-[1.65]">{x.text}</p><TextLink href={`${zhPath(l, 'cases')}#${x.slug}`} id={`proof_${x.slug}`} placement="proof">{t.topicText.view}</TextLink></li>)}
          </ul>
        </div>
      </section>
      <Faq h2={t.topicText.faq} items={p.faq} />
      <nav aria-label={t.topicText.related} className="border-t border-line bg-white py-8"><div className={`${wrap} flex flex-wrap items-center gap-x-8 gap-y-2`}><p className="font-bold">{t.topicText.related}</p>{p.related.map((r) => <TextLink key={r.href} href={r.href} placement="related">{r.label}</TextLink>)}</div></nav>
    </>
  )
}

function Cases({ l, t }: { l: ZhLocale; t: ZhContent }) {
  const c = t.casesPage
  const path = zhPath(l, 'cases')
  return (
    <>
      <Ld l={l} path={path} title={c.title} description={c.description} crumbs={[{ name: BRAND, path: t.base }, { name: t.work.h2, path }]}
        extra={[{ '@type': 'ItemList', '@id': `${SITE_URL}${path}#cases`, itemListElement: t.cases.map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: `${x.name}：${x.headline}`, url: `${SITE_URL}${x.href}` })) }]} />
      <TopHero t={t} k="cases" crumb={t.work.h2} h1={c.h1} lead={c.lead} />
      <div className="bg-white">
        <div className={`${wrap} py-6 md:py-10`}>
          {t.cases.map((x) => (
            <section key={x.slug} id={x.slug} className="grid gap-6 border-b border-line py-10 md:py-14 lg:grid-cols-2 lg:gap-14">
              <CaseTile slug={x.slug} alt={x.name} sizes="(min-width: 1024px) 46vw, 100vw" className="aspect-[16/9] w-full self-start" />
              <div>
                <p className="text-[15px] font-semibold text-accent-deep">{x.name}</p>
                <h2 className="mt-2 font-head text-[clamp(26px,2.5vw,38px)] leading-[1.28]">{x.headline}</h2>
                <p className="t-num mt-6 whitespace-nowrap text-[clamp(44px,4.6vw,68px)] text-accent">{x.value}</p>
                <p className="mt-3 text-[15px] text-mute">{x.label}</p>
                <p className="mt-5 max-w-[34em] text-[17px] leading-[1.75]">{x.body}</p>
                <h3 className="mt-5 text-[16px] font-bold">{c.did}</h3>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-[16px] leading-[1.65] text-mute marker:text-accent">{x.did.map((d) => <li key={d}>{d}</li>)}</ul>
                <TextLink href={x.en} id={`case_${x.slug}`} placement="case_studies" className="mt-3">{c.en}</TextLink>
              </div>
            </section>
          ))}
          <p className="mt-7 max-w-[52em] text-[14px] leading-[1.65] text-mute">{c.note}</p>
        </div>
      </div>
    </>
  )
}

function Final({ l, t }: { l: ZhLocale; t: ZhContent }) {
  const f = t.final
  return (
    <section id="book" className="on-dark relative bg-ink text-white">
      <div className="absolute inset-x-0 top-0 h-[560px] overflow-hidden lg:h-full">
        <div className="absolute inset-0 lg:-left-[55%] lg:right-auto lg:w-[125%] lg:[mask-image:linear-gradient(to_right,black_78%,transparent_98%)]"><PhotoFill p={photos.tower} sizes="125vw" decorative /></div>
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/50 lg:via-transparent lg:to-ink/30" />
        <div aria-hidden="true" className="absolute inset-y-0 left-0 hidden w-[46%] bg-gradient-to-r from-ink/85 via-ink/60 to-transparent lg:block" />
      </div>
      <div className={`${wrap} relative grid gap-10 py-16 md:py-24 lg:grid-cols-[1fr_minmax(0,600px)] lg:grid-rows-[1fr_auto] lg:gap-x-16`}>
        <div>
          <h2 className="max-w-[9em] font-head text-[clamp(38px,4.2vw,66px)] leading-[1.18]">{seg(f.h2)}</h2>
          <p className="mt-6 max-w-[26em] text-[17px] leading-[1.75] text-white/90 md:text-[19px]">{f.body}</p>
          <p className="mt-8 text-[17px] font-semibold">{f.listTitle}</p>
          <ul className="mt-3 max-w-[27em] border-t border-white/40 text-[17px] leading-[1.5]">{f.list.map((x) => <li key={x} className="border-b border-white/25 py-2.5">{x}</li>)}</ul>
        </div>
        <div className="form-panel self-start bg-paper p-5 text-ink sm:p-8 md:p-11 lg:col-start-2 lg:row-span-2 lg:row-start-1"><ZhInquiry l={l} copy={t.form} /></div>
        <div className="flex items-center gap-5 lg:col-start-1 lg:row-start-2">
          <Image src={IMG('founder-640')} alt="" width={88} height={110} className="h-[110px] w-[88px] object-cover" />
          <p className="text-[16px] leading-[1.6]"><span className="block font-medium">{t.founder.name}</span><span className="block text-white/80">{f.talk}</span></p>
        </div>
      </div>
    </section>
  )
}

function ZhFooter({ l, t }: { l: ZhLocale; t: ZhContent }) {
  const a = 'inline-block py-0.5 underline-offset-4 hover:text-white hover:underline'
  return (
    <footer className="on-dark bg-ink py-12 text-white md:py-16 print:hidden">
      <div className={wrap}>
        <div className="grid gap-x-6 gap-y-10 md:grid-cols-[5fr_3fr_3fr]">
          <div><p aria-hidden="true" className="t-num text-[clamp(56px,7vw,104px)]">Faise<br />Japan</p><p className="mt-7 max-w-[20em] text-[17px] leading-[1.65] text-white/75">{t.footer.tagline}</p></div>
          <nav aria-label={t.footer.pages}><p className="mb-4 text-[15px] font-medium">{t.footer.pages}</p><ul className="space-y-3 text-[15px] text-white/75">
            <li><Link href={t.base} className={a}>Faise Japan</Link></li>
            <li><Link href={zhPath(l, 'cases')} className={a}>{t.work.h2}</Link></li>
            {t.topics.map((x) => <li key={x.page}><Link href={zhPath(l, x.page)} className={a}>{x.crumb}</Link></li>)}
            <li><a href={LP_PATH} hrefLang="en" className={a}>{t.footer.en}</a></li>
          </ul></nav>
          <div><p className="mb-4 text-[15px] font-medium">{t.footer.contact}</p><ul className="space-y-3 text-[15px] text-white/75">
            <li><a href="#book" className={a}>{t.header.contact}</a></li><li><a href={`mailto:${CONTACT_EMAIL}`} className={a}>{CONTACT_EMAIL}</a></li><li><a href={COMPANY_LINKEDIN_URL} target="_blank" rel="noopener" className={a}>LinkedIn</a></li>
          </ul></div>
        </div>
        <div className="mt-10 flex flex-col gap-3 border-t border-white/20 pt-6 text-[14px] text-white/65 md:flex-row md:justify-between"><p>{t.footer.company}</p><p className="flex shrink-0 gap-6"><a href={`${LP_PATH}/privacy`} className="hover:text-white">{t.footer.privacy}</a><span>© {copyrightYear()} Faise Inc.</span></p></div>
      </div>
    </footer>
  )
}
