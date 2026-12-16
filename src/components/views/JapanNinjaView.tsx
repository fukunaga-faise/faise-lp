import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Check } from 'lucide-react'
import NinjaHeader from '@/components/NinjaHeader'
import { LaunchNinjaMark } from '@/components/LaunchNinjaLogo'
import AssessmentForm from '@/components/AssessmentForm'
import TrackedAnchor from '@/components/TrackedAnchor'
import FaqList from '@/components/FaqList'
import { ScrollFx, StickyCta } from '@/components/NinjaFx'
import SampleReport from '@/components/ninja/SampleReport'
import { GuidesList, InfluencerSection } from '@/components/ninja/sections'
import { allServiceLinks } from '@/components/ninja/detail'
import { CtaButton, NinjaFooter, Pose, W, container } from '@/components/ninja/ui'
import { display, serif } from '@/lib/jl-fonts-en'
import { SITE_URL, ORG_ID, FOUNDER_ID, FOUNDER_LINKEDIN_URL, COMPANY_LINKEDIN_URL } from '@/lib/site'
import { GUIDE_BASE, japanGuides } from '@/lib/japan-guides'
import { JAPAN_LAUNCH_PATH, JAPAN_LAUNCH_PATH_EN, whyJapan } from '@/lib/japan-launch'
import { CORPORATE_NUMBER, CTA_LABEL, CTA_SHORT, NINJA_NAME, clan, ninjaMeta, ninjaNav, ninjaPages, service } from '@/lib/japan-ninja'
import { caseDetails } from '@/lib/ninja-detail'
import {
  ASSESSMENT_ANCHOR,
  CTA_OPTIONS,
  CTA_PRIMARY,
  CTA_PRIMARY_SHORT,
  CTA_SECONDARY,
  RESULTS_ANCHOR,
  assessment,
  clanGuide,
  companyTable,
  featuredCase,
  heroCopy,
  howItWorks,
  keyNumbers,
  lpFaqItems,
  lpMeta,
  plans,
  team,
  whyUs,
} from '@/lib/lp-assessment'

// LAUNCH NINJA by Faise：英語LP（/en/launch-ninja）。日本語版（/japan-launch）は JapanLaunchView のまま。
// 2026-12-16 改修：無料の日本市場診断（Free Japan Market Assessment）を主役に、
// Hero → 数字 → 無料診断 → 実績 → Why Japan → Why us → インフルエンサー → サービス → 進め方 → 契約モデル → チーム → FAQ → フォーム → ガイド の順。
// 詳しい内容（忍者の伝説・5つの約束・比較表・料金の仕組み）は下層ページ（/about, /services, /faq）に残す。
const url = `${SITE_URL}${JAPAN_LAUNCH_PATH_EN}`
const OG = '/og/launch-ninja.jpg' // 生成: node scripts/generate-launch-ninja-brand.mjs
const FORM_HREF = `#${ASSESSMENT_ANCHOR}`

export function japanNinjaMetadata(): Metadata {
  return {
    title: { absolute: lpMeta.title },
    description: lpMeta.description,
    alternates: { canonical: JAPAN_LAUNCH_PATH_EN, languages: { en: JAPAN_LAUNCH_PATH_EN, ja: JAPAN_LAUNCH_PATH, 'x-default': JAPAN_LAUNCH_PATH_EN } },
    openGraph: {
      title: lpMeta.title,
      description: lpMeta.description,
      type: 'website',
      locale: 'en_US',
      url,
      siteName: 'Faise Inc.',
      images: [{ url: OG, width: 1200, height: 630, alt: `${NINJA_NAME}: Japan market entry and marketing for international brands` }],
    },
    twitter: { card: 'summary_large_image', title: lpMeta.title, description: lpMeta.description, images: [OG] },
    icons: { icon: [{ url: '/images/japan-ninja/launch-ninja-icon.svg', type: 'image/svg+xml' }, { url: '/images/japan-ninja/launch-ninja-icon-192.png', sizes: '192x192', type: 'image/png' }], apple: '/images/japan-ninja/launch-ninja-apple.png' },
  }
}

// 構造化データ：ページに表示している内容と一致させる
const ld = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': ORG_ID,
      name: 'Faise Inc.',
      legalName: '株式会社Faise',
      alternateName: ['Faise', '株式会社Faise', 'LAUNCH NINJA by Faise'],
      foundingDate: '2025-12',
      founder: { '@id': FOUNDER_ID },
      address: { '@type': 'PostalAddress', streetAddress: '4-18-25 Oi', addressLocality: 'Shinagawa-ku', addressRegion: 'Tokyo', postalCode: '140-0014', addressCountry: 'JP' },
      sameAs: [COMPANY_LINKEDIN_URL],
      areaServed: { '@type': 'Country', name: 'Japan' },
      knowsLanguage: ['en', 'ja'],
      knowsAbout: ['Japan market entry', 'Marketing in Japan', 'Influencer marketing in Japan', 'Amazon Japan', 'Rakuten Ichiba', 'Crowdfunding in Japan', 'Localization for Japanese consumers', 'Distribution in Japan'],
      contactPoint: { '@type': 'ContactPoint', contactType: 'sales', url: `${url}#${ASSESSMENT_ANCHOR}`, availableLanguage: ['English', 'Japanese'], areaServed: 'Worldwide' },
      ...(CORPORATE_NUMBER ? { identifier: { '@type': 'PropertyValue', propertyID: 'Japan Corporate Number', value: CORPORATE_NUMBER } } : {}),
    },
    {
      '@type': 'Person',
      '@id': FOUNDER_ID,
      name: 'Haruto Fukunaga',
      jobTitle: 'CEO',
      worksFor: { '@id': ORG_ID },
      url: `${SITE_URL}/en/launch-ninja/founder`,
      image: `${SITE_URL}${W('founder')}`,
      sameAs: [FOUNDER_LINKEDIN_URL],
    },
    {
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: lpMeta.title,
      description: lpMeta.description,
      inLanguage: 'en',
      dateModified: '2026-12-16',
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: { '@id': `${url}#service` },
      primaryImageOfPage: { '@type': 'ImageObject', url: `${SITE_URL}${OG}`, width: 1200, height: 630 },
      breadcrumb: { '@id': `${url}#breadcrumb` },
      hasPart: ninjaPages.map((p) => ({ '@type': 'WebPage', '@id': `${SITE_URL}${p.path}#webpage`, url: `${SITE_URL}${p.path}`, name: p.title })),
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['#definition', '#faq h2'] },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Faise', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: NINJA_NAME, item: url },
      ],
    },
    {
      '@type': 'Service',
      '@id': `${url}#service`,
      name: NINJA_NAME,
      alternateName: 'Launch Ninja',
      serviceType: ['Japan market entry agency', 'Marketing agency in Japan for international brands', 'Influencer marketing agency in Japan', 'Amazon Japan and Rakuten marketing'],
      description: ninjaMeta.definition,
      url,
      inLanguage: 'en',
      provider: { '@id': ORG_ID },
      areaServed: { '@type': 'Country', name: 'Japan' },
      audience: { '@type': 'BusinessAudience', name: 'International consumer brands that want to sell in Japan' },
      availableLanguage: ['English', 'Japanese'],
      subjectOf: japanGuides.map((g) => ({ '@id': `${SITE_URL}${GUIDE_BASE}/${g.slug}#article` })),
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Launch Ninja services and partnership options',
        itemListElement: [
          { '@type': 'Offer', price: '0', priceCurrency: 'JPY', itemOffered: { '@type': 'Service', name: 'Free Japan Market Assessment', description: assessment.items.map((i) => i.title).join(', ') } },
          ...plans.items.filter((p) => p.show).map((p) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: p.name, description: `${p.for} ${p.points.join(', ')}.` } })),
          ...allServiceLinks.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.title, url: `${SITE_URL}${s.href}` } })),
        ],
      },
    },
    {
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      mainEntity: lpFaqItems.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ],
}

// 見出しの共通スタイル（和の明朝＋英字の小見出し）
function Head({ kicker, title, sub, light = false, center = false }: { kicker: string; title: string; sub?: string; light?: boolean; center?: boolean }) {
  return (
    <div className={center ? 'mx-auto max-w-[760px] text-center' : 'max-w-[760px]'}>
      <p className={`font-inter text-[12px] font-bold uppercase tracking-[0.24em] ${light ? 'text-[#F2B4A2]' : 'text-beni'}`}>{kicker}</p>
      <h2 className="mt-3 font-mincho text-[clamp(28px,6.4vw,46px)] font-bold leading-[1.18]">{title}</h2>
      {sub && <p className={`mt-4 text-[16px] leading-[1.8] md:text-[17px] ${light ? 'text-white/85' : 'text-[#4a4a4a]'}`}>{sub}</p>}
    </div>
  )
}

const ninjaByKey = Object.fromEntries(clan.map((c) => [c.key, c]))
const clanPose: Record<string, string> = { hanzo: 'hanzo-map', basho: 'basho-write', chiyome: 'chiyome-film', kotaro: 'kotaro-leap' }

export default function JapanNinjaView() {
  const caseFields = [
    { k: 'Brand', v: featuredCase.brand },
    { k: 'Country', v: featuredCase.country },
    { k: 'Industry', v: featuredCase.industry },
    { k: 'Business Challenge', v: featuredCase.challenge },
    { k: 'Our Strategy', v: featuredCase.strategy },
    { k: 'Timeline', v: featuredCase.timeline },
  ].filter((f): f is { k: string; v: string } => !!f.v)

  return (
    <main className={`${display.variable} ${serif.variable} bg-white text-sumi`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <ScrollFx />
      <NinjaHeader home={JAPAN_LAUNCH_PATH_EN} links={ninjaNav} ctaHref={FORM_HREF} ctaLabel={CTA_LABEL} ctaShort={CTA_SHORT} altHref="/" />

      {/* 02. Hero：自社の商品は日本で売れるのか？ に答える。左：コピーとCTA、右：診断レポートのサンプル */}
      <section className="relative overflow-hidden bg-[#141A2E] pt-16 text-white md:pt-[76px]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-seigaiha-light">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_40%,rgba(210,73,43,0.26),transparent_60%)]" />
          <div className="absolute -right-[20%] top-[10%] w-[80%] opacity-[0.07] md:-right-[6%] md:w-[46%]">
            <LaunchNinjaMark tone="dark" className="h-auto w-full" />
          </div>
        </div>
        <div className={`${container} relative grid gap-10 pb-10 pt-7 md:pb-14 md:pt-14 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:items-center lg:gap-14 lg:pb-16 lg:pt-16`}>
          <div>
            <p className="font-inter text-[11.5px] font-bold uppercase tracking-[0.22em] text-[#F2B4A2] md:text-[12.5px]">{heroCopy.eyebrow}</p>
            <h1 className="mt-3 font-mincho text-[clamp(34px,9vw,64px)] font-bold leading-[1.08]">{heroCopy.h1}</h1>
            <p className="mt-3 font-mincho text-[clamp(20px,5vw,28px)] font-bold text-[#F2B4A2]">{heroCopy.sub}</p>
            <p className="mt-4 max-w-[36em] text-[15.5px] leading-[1.7] text-white/90 md:text-[17.5px]">{heroCopy.description}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6">
              <CtaButton label={CTA_PRIMARY} href={FORM_HREF} placement="hero" ctaId="lp_hero_primary" lpEvent="hero_cta_click" className="w-full sm:w-auto" />
              <TrackedAnchor
                href={`#${RESULTS_ANCHOR}`}
                ctaId="lp_hero_secondary"
                ctaText={CTA_SECONDARY}
                placement="hero_secondary"
                lpEvent="hero_cta_click"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 text-[15px] font-semibold text-white underline decoration-white/40 underline-offset-[6px] hover:decoration-white"
              >
                {CTA_SECONDARY} <ArrowRight size={15} aria-hidden="true" />
              </TrackedAnchor>
            </div>
            <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-1.5 text-[13.5px] text-white/85 sm:flex sm:flex-wrap sm:gap-x-5">
              {heroCopy.checks.map((t) => (
                <li key={t} className="flex items-center gap-1.5">
                  <Check size={15} strokeWidth={2.5} aria-hidden="true" className="shrink-0 text-[#7FD3A4]" />
                  {t}
                </li>
              ))}
            </ul>
            <p className="mt-6 max-w-[36em] border-l-2 border-[#F2B4A2]/60 pl-4 text-[14.5px] leading-[1.7] text-white/75">{heroCopy.supporting}</p>
          </div>
          <div className="relative mx-auto w-full max-w-[460px] lg:max-w-none">
            <Pose name="hanzo-map" className="pointer-events-none absolute -left-24 -top-10 hidden h-[240px] w-auto xl:block" />
            <p className="mb-3 text-center text-[12.5px] font-semibold uppercase tracking-[0.16em] text-white/70 lg:text-right">What you’ll receive</p>
            <SampleReport placement="hero" />
          </div>
        </div>
        {/* 03. Trust Signals / Key Numbers */}
        <div className="relative border-t border-white/10 bg-[#10152A]">
          <ul className={`${container} grid grid-cols-2 gap-y-6 py-7 md:grid-cols-4 md:py-9`}>
            {keyNumbers.map((n) => (
              <li key={n.label} className="text-center md:border-l md:border-white/10 md:first:border-l-0">
                <p className="font-display text-[clamp(34px,8vw,52px)] leading-none text-white">{n.value}</p>
                <p className="mx-auto mt-2 max-w-[14em] text-[12.5px] leading-[1.4] text-white/70 md:text-[13.5px]">{n.label}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 04. Free Japan Market Assessment */}
      <section id="assessment" className="scroll-mt-20 bg-washi bg-seigaiha py-16 md:py-24">
        <div className={`${container} grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:items-start lg:gap-16`}>
          <div>
            <Head kicker="Free Japan Market Assessment" title={assessment.title} sub={assessment.sub} />
            <ol className="mt-8 divide-y divide-sumi/10 border-y border-sumi/10">
              {assessment.items.map((it, i) => (
                <li key={it.title} className="grid grid-cols-[48px_minmax(0,1fr)] gap-3 py-4">
                  <span className="font-display text-[28px] leading-none text-shu">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h3 className="font-mincho text-[18px] font-bold">{it.title}</h3>
                    <p className="mt-1 text-[15px] leading-[1.65] text-[#4a4a4a]">{it.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="lg:sticky lg:top-28">
            <p className="mb-3 text-[13px] font-semibold text-[#555]">Sample report — click to enlarge</p>
            <SampleReport placement="assessment" />
            <div className="mt-6 rounded-2xl border-2 border-sumi bg-white p-5 md:p-6">
              <CtaButton label={assessment.cta} href={FORM_HREF} placement="assessment" ctaId="lp_assessment" className="w-full" />
              <ul className="mt-4 space-y-1.5 text-[14px] text-[#444]">
                {assessment.note.map((t) => (
                  <li key={t} className="flex gap-2">
                    <Check size={16} strokeWidth={2.5} aria-hidden="true" className="mt-[0.15em] shrink-0 text-beni" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 05. Case Studies（データは lp-assessment.ts / ninja-detail.ts。未確認の項目は出さない） */}
      <section id={RESULTS_ANCHOR} className="scroll-mt-20 bg-white py-16 md:py-24">
        <div className={container}>
          <Head kicker="Case studies" title="Real Brands. Real Results in Japan." sub="Client names are shown only when the brand has agreed. Other results are shared without brand names." />
          <article className="mt-10 grid overflow-hidden rounded-2xl border-2 border-sumi md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
            <div className="flex flex-col items-center justify-center gap-6 bg-washi bg-seigaiha p-8">
              {featuredCase.image && <Image unoptimized src={featuredCase.image.src} alt={featuredCase.image.alt} width={featuredCase.image.w} height={featuredCase.image.h} sizes="160px" className="h-[200px] w-auto object-contain md:h-[260px]" />}
              <div className="text-center">
                <p className="font-display text-[clamp(56px,12vw,84px)] leading-none text-shu">{featuredCase.results[0].value}</p>
                <p className="mt-1 font-mincho text-[20px] font-bold">Units Sold</p>
                <p className="text-[15px] font-semibold text-[#555]">{featuredCase.timeline}</p>
              </div>
            </div>
            <div className="p-6 md:p-10">
              <dl className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
                {caseFields.map((f) => (
                  <div key={f.k}>
                    <dt className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#666]">{f.k}</dt>
                    <dd className="mt-0.5 text-[16px] font-semibold">{f.v}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-6 text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#666]">What We Delivered</p>
              <ul className="mt-2 grid gap-2 sm:grid-cols-2">
                {featuredCase.delivered.map((d) => (
                  <li key={d} className="flex gap-2 text-[15px] leading-[1.5]">
                    <Check size={17} strokeWidth={2.5} aria-hidden="true" className="mt-[0.15em] shrink-0 text-beni" />
                    {d}
                  </li>
                ))}
              </ul>
              <TrackedAnchor href={featuredCase.href} ctaId="lp_case_cyspera" ctaText="Read the full case study" placement="results_featured" lpEvent="case_study_click" className="mt-7 inline-flex min-h-[44px] items-center gap-2 font-bold text-beni underline underline-offset-4 hover:text-beni-deep">
                Read the full case study <ArrowRight size={16} aria-hidden="true" />
              </TrackedAnchor>
            </div>
          </article>
          {/* 匿名の事例：表形式で並べる（カードの羅列にしない） */}
          <ul className="mt-8 divide-y divide-sumi/10 border-y border-sumi/10">
            {caseDetails.map((d) => (
              <li key={d.slug}>
                <TrackedAnchor href={d.path} ctaId={`lp_case_${d.slug}`} ctaText={d.c.title} placement="results_list" lpEvent="case_study_click" className="group grid gap-2 py-5 md:grid-cols-[180px_minmax(0,1fr)_auto] md:items-center md:gap-6">
                  <span className="text-[13px] font-semibold text-[#666]">
                    {d.category} · {d.c.origin.replace(/^Brand from /, '')}
                  </span>
                  <span className="font-mincho text-[17px] font-bold leading-[1.45] group-hover:text-beni md:text-[18px]">{d.c.title}</span>
                  <span className="inline-flex items-center gap-1.5 text-[14px] font-bold text-beni">
                    Read case <ArrowRight size={15} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
                  </span>
                </TrackedAnchor>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-col items-center gap-3 text-center">
            <p className="font-mincho text-[20px] font-bold">Could your product be next?</p>
            <CtaButton label={CTA_PRIMARY} href={FORM_HREF} placement="after_results" ctaId="lp_after_results" />
          </div>
        </div>
      </section>

      {/* 06. Why Japan?（数字は出典付きのものだけ。現状は定性的な説明） */}
      <section id="why-japan" className="scroll-mt-20 bg-washi py-16 md:py-20">
        <div className={`${container} grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16`}>
          <Head kicker="Why Japan?" title="A market worth a closer look" sub={whyJapan.lead.en} />
          <ul className="grid gap-6 sm:grid-cols-3">
            {whyJapan.items.map((w) => (
              <li key={w.title.en} className="border-t-2 border-sumi pt-4">
                <h3 className="font-mincho text-[18px] font-bold leading-[1.35]">{w.title.en}</h3>
                <p className="mt-2 text-[14.5px] leading-[1.7] text-[#4a4a4a]">{w.body.en}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 07. Why Launch Ninja? */}
      <section id="why-us" className="scroll-mt-20 bg-white py-16 md:py-24">
        <div className={container}>
          <Head kicker="Why Launch Ninja" title={whyUs.title} />
          <ol className="mt-10 grid gap-x-12 gap-y-10 md:grid-cols-2">
            {whyUs.items.map((w, i) => (
              <li key={w.title} className="grid grid-cols-[56px_minmax(0,1fr)] gap-4">
                <span className="font-display text-[40px] leading-none text-shu">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3 className="font-mincho text-[21px] font-bold leading-[1.3]">{w.title}</h3>
                  <p className="mt-2 text-[15.5px] leading-[1.75] text-[#4a4a4a]">{w.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 08. Influencer Network（既存の要約セクション。投稿の掲載は SHOW_CREATOR_CONTENT が false の間は出さない） */}
      <InfluencerSection full={false} />

      {/* 09. Services：サービス別ページへの入口＋忍者（案内役）をコンパクトに */}
      <section id="service" className="scroll-mt-20 bg-washi bg-seigaiha py-16 md:py-24">
        <div className={container}>
          <Head kicker="Services" title="Everything your Japan launch needs, in one team" sub={service.lead} />
          <ul className="mt-10 grid gap-x-8 sm:grid-cols-2">
            {allServiceLinks.map((s) => (
              <li key={s.href} className="border-b border-sumi/15">
                <Link href={s.href} className="group flex min-h-[64px] items-center justify-between gap-4 py-4">
                  <span>
                    <span className="block font-mincho text-[18px] font-bold group-hover:text-beni">{s.title}</span>
                    {s.body && <span className="mt-0.5 block text-[14px] leading-[1.55] text-[#555]">{s.body}</span>}
                  </span>
                  <ArrowRight size={18} aria-hidden="true" className="shrink-0 text-beni transition-transform group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-[14.5px] leading-[1.7] text-[#4a4a4a]">
            <span className="font-bold text-sumi">With our partners: </span>
            {service.partner.join(', ')}. <span className="font-bold text-sumi">Where we sell: </span>
            {service.channels.join(', ')}.
          </p>

          {/* 忍者＝4つの役割の案内役（実在の社員ではない）。伝説は開閉式 */}
          <div className="mt-12 rounded-2xl border-2 border-sumi bg-white p-5 md:p-7">
            <p className="font-mincho text-[18px] font-bold">Meet your guides: four skills, four ninja</p>
            <p className="mt-1 text-[13.5px] text-[#555]">{clanGuide.note}</p>
            <ul className="mt-5 grid grid-cols-2 gap-4 lg:grid-cols-4">
              {clanGuide.roles.map((r) => {
                const c = ninjaByKey[r.key]
                return (
                  <li key={r.key} className="flex flex-col items-center text-center">
                    <div className="flex h-[120px] w-full items-end justify-center overflow-hidden rounded-xl" style={{ backgroundColor: c.color }}>
                      <Pose name={clanPose[r.key]} className="h-[118px] w-auto translate-y-2" />
                    </div>
                    <Link href={r.href} className="mt-1 inline-block py-1.5 font-display text-[17px] uppercase leading-tight tracking-[0.02em] hover:text-beni" style={{ color: c.color }}>
                      {r.role}
                    </Link>
                    <p className="text-[12.5px] text-[#555]">{r.name}</p>
                    <details className="mt-1 text-[12.5px] text-[#555]">
                      <summary className="cursor-pointer list-none py-1 underline decoration-dotted underline-offset-4 [&::-webkit-details-marker]:hidden">Legend says…</summary>
                      <p className="mt-1 leading-[1.55]">{c.legend}</p>
                    </details>
                  </li>
                )
              })}
            </ul>
          </div>
          <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center sm:gap-6">
            <CtaButton label={CTA_PRIMARY_SHORT} href={FORM_HREF} placement="after_services" ctaId="lp_after_services" lpEvent="service_cta_click" />
            <Link href="/en/launch-ninja/services" className="inline-block py-3 text-[15px] font-semibold underline underline-offset-4 hover:text-beni">
              How our pricing works
            </Link>
          </div>
        </div>
      </section>

      {/* 10. How It Works：販売開始日・売上は約束しない */}
      <section id="how-it-works" className="scroll-mt-20 bg-white py-16 md:py-24">
        <div className={container}>
          <Head kicker="How it works" title={howItWorks.title} />
          <ol className="relative mt-10 grid gap-6 lg:grid-cols-5 lg:gap-4">
            <span aria-hidden="true" className="absolute left-[19px] top-2 h-[calc(100%-16px)] w-px bg-sumi/20 lg:left-0 lg:top-[19px] lg:h-px lg:w-full" />
            {howItWorks.steps.map((s, i) => (
              <li key={s.title} className="relative grid grid-cols-[40px_minmax(0,1fr)] gap-4 lg:block">
                <span className={`relative z-10 flex h-10 w-10 items-center justify-center rounded-full font-display text-[16px] ${i < 2 ? 'bg-beni text-white' : 'border-2 border-sumi bg-white text-sumi'}`}>{String(i + 1).padStart(2, '0')}</span>
                <div className="lg:mt-4">
                  <p className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#666]">Step {String(i + 1).padStart(2, '0')}</p>
                  <h3 className="mt-1 font-mincho text-[18px] font-bold leading-[1.3]">{s.title}</h3>
                  <p className="mt-1.5 text-[14.5px] leading-[1.65] text-[#4a4a4a]">{s.body}</p>
                  <dl className="mt-3 space-y-1 text-[13px] leading-[1.5]">
                    <div>
                      <dt className="inline font-bold">You: </dt>
                      <dd className="inline text-[#555]">{s.you}</dd>
                    </div>
                    <div>
                      <dt className="inline font-bold text-beni">We: </dt>
                      <dd className="inline text-[#555]">{s.we}</dd>
                    </div>
                  </dl>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-[13.5px] text-[#666]">Timelines depend on your product and certification needs. We don’t promise launch dates or sales figures before we have reviewed your product.</p>
        </div>
      </section>

      {/* 11. Partnership Options（契約条件は書かない。Market Test は SHOW_MARKET_TEST で非表示） */}
      <section id="models" className="scroll-mt-20 bg-washi py-16 md:py-24">
        <div className={container}>
          <Head kicker="Partnership options" title={plans.title} sub={plans.sub} />
          <ul className={`mt-10 grid gap-6 ${plans.items.filter((p) => p.show).length > 2 ? 'lg:grid-cols-3' : 'md:grid-cols-2'}`}>
            {plans.items
              .filter((p) => p.show)
              .map((p, i) => (
                <li key={p.name} className={`flex flex-col rounded-2xl border-2 border-sumi bg-white p-6 md:p-8 ${i === 1 ? 'shadow-[6px_6px_0_#1D1B1A]' : ''}`}>
                  <p className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#666]">{p.model}</p>
                  <h3 className="mt-1 font-mincho text-[26px] font-bold">{p.name}</h3>
                  <p className="mt-2 text-[15.5px] leading-[1.6] text-[#4a4a4a]">{p.for}</p>
                  <ul className="mt-5 space-y-2 border-t border-sumi/10 pt-5">
                    {p.points.map((pt) => (
                      <li key={pt} className="flex gap-2.5 text-[15px]">
                        <Check size={17} strokeWidth={2.5} aria-hidden="true" className="mt-[0.2em] shrink-0 text-beni" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-7">
                    <CtaButton label={CTA_OPTIONS} href={FORM_HREF} placement={`plan_${i + 1}`} ctaId={`lp_plan_${p.name.toLowerCase().replace(/\s+/g, '_')}`} lpEvent="service_cta_click" light={false} className="w-full" />
                  </div>
                </li>
              ))}
          </ul>
          <p className="mt-6 text-[14px] text-[#555]">
            Not sure which fits? You can also start with a single service, such as influencer casting or website localization.{' '}
            <Link href="/en/launch-ninja/services/exclusive-distribution-japan" className="font-semibold text-beni underline underline-offset-4">
              How exclusive distribution works
            </Link>
          </p>
        </div>
      </section>

      {/* 12. Meet Our Team ＋ 会社情報の表（AI 検索向けの事実） */}
      <section id="team" className="scroll-mt-20 bg-white py-16 md:py-24">
        <div className={container}>
          <Head kicker="Our team" title={team.title} />
          <div className="mt-10 grid gap-10 md:grid-cols-[minmax(0,0.55fr)_minmax(0,1.45fr)] md:items-start">
            <div className="relative mx-auto aspect-[4/5] w-full max-w-[300px] overflow-hidden rounded-2xl border-2 border-sumi">
              <Image unoptimized src={W('founder')} alt="Haruto Fukunaga, CEO of Faise Inc." fill sizes="300px" className="object-cover object-top" />
            </div>
            <div>
              <p className="font-mincho text-[26px] font-bold">{team.name}</p>
              <p className="text-[15px] font-semibold text-beni">{team.role}</p>
              {team.bio.map((p) => (
                <p key={p} className="mt-4 text-[16px] leading-[1.8] text-[#333]">
                  {p}
                </p>
              ))}
              <p className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[14.5px] font-semibold">
                <a href={FOUNDER_LINKEDIN_URL} target="_blank" rel="noopener" className="inline-block py-2 text-beni underline underline-offset-4">
                  LinkedIn ↗
                </a>
                <Link href="/en/launch-ninja/founder" className="inline-block py-2 text-beni underline underline-offset-4">
                  Full profile
                </Link>
                <Link href="/en/launch-ninja/reviews" className="inline-block py-2 text-beni underline underline-offset-4">
                  What you can verify about us
                </Link>
              </p>
            </div>
          </div>
          <div className="mt-14">
            <h3 className="font-mincho text-[22px] font-bold">Faise Inc. and Launch Ninja at a glance</h3>
            <p id="definition" className="mt-3 max-w-[60em] text-[15px] leading-[1.8] text-[#4a4a4a]">
              {ninjaMeta.definition}
            </p>
            <dl className="mt-6 divide-y divide-[#e6e1da] overflow-hidden rounded-2xl border-2 border-sumi">
              {companyTable.map((r) => (
                <div key={r.k} className="grid gap-1 px-5 py-3.5 sm:grid-cols-[200px_minmax(0,1fr)] sm:gap-6 md:px-7">
                  <dt className="font-mincho text-[15px] font-bold text-beni">{r.k}</dt>
                  <dd className="text-[15px] leading-[1.65] text-[#333]">{r.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* 13. FAQ */}
      <section id="faq" className="scroll-mt-20 bg-washi py-16 md:py-24">
        <div className="mx-auto w-full max-w-[920px] px-5 md:px-10">
          <Head kicker="FAQ" title="Questions brands ask before working with us" center />
          <div className="mt-10">
            <FaqList items={lpFaqItems} divider="divide-[#e0d9cd] border-[#e0d9cd]" qClass="text-shu" />
          </div>
          <p className="mt-6 text-center text-[14.5px]">
            <Link href="/en/launch-ninja/faq" className="font-semibold text-beni underline underline-offset-4">
              See all questions
            </Link>
          </p>
        </div>
      </section>

      {/* 14. Contact Form（#scan は既存のアンカー） */}
      <section id={ASSESSMENT_ANCHOR} className="relative scroll-mt-16 overflow-hidden bg-[#141A2E] py-16 text-white md:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-seigaiha-light opacity-60" />
        <div className="relative mx-auto grid w-full max-w-[1160px] gap-10 px-5 md:px-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
          <div>
            <p className="font-inter text-[12px] font-bold uppercase tracking-[0.24em] text-[#F2B4A2]">Free · No commitment</p>
            <h2 className="mt-3 font-mincho text-[clamp(30px,6.6vw,46px)] font-bold leading-[1.15]">Find out if your product will sell in Japan.</h2>
            <p className="mt-4 text-[16px] leading-[1.8] text-white/85">Send us your product URL. Within 2 business days, our Tokyo team replies with your free assessment:</p>
            <ul className="mt-5 space-y-2.5">
              {assessment.items.map((it) => (
                <li key={it.title} className="flex gap-3 text-[15.5px]">
                  <Check size={18} strokeWidth={2.5} aria-hidden="true" className="mt-[0.15em] shrink-0 text-[#7FD3A4]" />
                  {it.title}
                </li>
              ))}
            </ul>
            <Pose name="chiyome-letter" className="mx-auto mt-10 hidden h-[260px] w-auto lg:mx-0 lg:block" />
          </div>
          <AssessmentForm />
        </div>
      </section>

      {/* 15. Guides & Insights */}
      <section className="bg-white py-16 md:py-20">
        <GuidesList limit={6} latest />
      </section>

      <NinjaFooter />
      <StickyCta href={FORM_HREF} label={CTA_PRIMARY_SHORT} external={false} />
    </main>
  )
}
