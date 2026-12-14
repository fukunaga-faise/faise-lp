import type { Metadata } from 'next'
import Image from 'next/image'
import { ArrowRight, Check, Handshake } from 'lucide-react'
import NinjaHeader from '@/components/NinjaHeader'
import LaunchNinjaLogo, { LaunchNinjaMark } from '@/components/LaunchNinjaLogo'
import JapanLaunchForm from '@/components/JapanLaunchForm'
import { ScrollFx, StickyCta } from '@/components/NinjaFx'
import { CaseSection, ClanCards, FaqSection, FounderSection, GuidesList, InfluencerSection, PromisesCompact } from '@/components/ninja/sections'
import { CtaButton, Eyebrow, H2, MoreLink, NinjaFooter, Pose, SectionHead, W, container, delay, edoAlt, print, section } from '@/components/ninja/ui'
import { display, serif } from '@/lib/jl-fonts-en'
import { SITE_URL, ORG_ID, FOUNDER_LINKEDIN_URL, COMPANY_LINKEDIN_URL } from '@/lib/site'
import { GUIDE_BASE, japanGuides } from '@/lib/japan-guides'
import { JAPAN_LAUNCH_PATH, JAPAN_LAUNCH_PATH_EN, form } from '@/lib/japan-launch'
import {
  CORPORATE_NUMBER,
  CTA_LABEL,
  CTA_SHORT,
  CTA_NOTE,
  LP_FAQ_COUNT,
  NINJA_NAME,
  SCAN_ANCHOR,
  about,
  finalCta,
  glance,
  midCta,
  ninjaFaq,
  ninjaHero,
  ninjaMeta,
  ninjaNav,
  ninjaPage,
  ninjaPages,
  service,
  trustBar,
  waysToWork,
  whoFor,
  clan,
  type NinjaKey,
} from '@/lib/japan-ninja'

// LAUNCH NINJA by Faise：英語LP（/en/launch-ninja）。日本語版（/japan-launch）は JapanLaunchView のまま。
// 構成：大事なこと（何者か・対象・サービス・協業の形・ひと目でわかる事実）はここに全文。
// 約束・実績・インフルエンサー・代表・FAQ は要約だけを載せ、詳細は下層ページ（/about, /case-studies/cyspera, /influencer-marketing, /faq）へ。
const lang = 'en' as const
const url = `${SITE_URL}${JAPAN_LAUNCH_PATH_EN}`
const OG = '/og/launch-ninja.jpg' // 生成: node scripts/generate-launch-ninja-brand.mjs
// 主CTA の行き先：ページ下部の問い合わせフォーム
const CTA_HREF = `#${SCAN_ANCHOR}`

export function japanNinjaMetadata(): Metadata {
  return {
    title: ninjaMeta.title,
    description: ninjaMeta.description,
    alternates: { canonical: JAPAN_LAUNCH_PATH_EN, languages: { en: JAPAN_LAUNCH_PATH_EN, ja: JAPAN_LAUNCH_PATH, 'x-default': JAPAN_LAUNCH_PATH_EN } },
    openGraph: {
      title: ninjaMeta.title,
      description: ninjaMeta.description,
      type: 'website',
      locale: 'en_US',
      url,
      siteName: 'Faise Inc.',
      images: [{ url: OG, width: 1200, height: 630, alt: NINJA_NAME }],
    },
    twitter: { card: 'summary_large_image', title: ninjaMeta.title, description: ninjaMeta.description, images: [OG] },
    // このページだけ LAUNCH NINJA のマークをファビコンにする
    icons: { icon: [{ url: '/images/japan-ninja/launch-ninja-icon.svg', type: 'image/svg+xml' }, { url: '/images/japan-ninja/launch-ninja-icon-192.png', sizes: '192x192', type: 'image/png' }], apple: '/images/japan-ninja/launch-ninja-apple.png' },
  }
}

const lpFaq = ninjaFaq.items.slice(0, LP_FAQ_COUNT)

const ld = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      // サイト共通の Organization（RootShell）に、英語LP向けの事実を補う（同じ @id）
      '@type': 'Organization',
      '@id': ORG_ID,
      name: 'Faise Inc.',
      legalName: '株式会社Faise',
      alternateName: ['Faise', '株式会社Faise'],
      foundingDate: '2025-12',
      founder: { '@type': 'Person', name: 'Haruto Fukunaga', sameAs: [FOUNDER_LINKEDIN_URL] },
      address: { '@type': 'PostalAddress', streetAddress: '4-18-25 Oi', addressLocality: 'Shinagawa-ku', addressRegion: 'Tokyo', postalCode: '140-0014', addressCountry: 'JP' },
      sameAs: [COMPANY_LINKEDIN_URL],
      areaServed: { '@type': 'Country', name: 'Japan' },
      knowsAbout: [
        'Marketing in Japan',
        'Japan market entry',
        'Influencer marketing in Japan',
        'Amazon Japan',
        'Rakuten Ichiba',
        'Localization for Japanese consumers',
        'Cross-border e-commerce',
        'PSE and Giteki certification (with partners)',
      ],
      contactPoint: { '@type': 'ContactPoint', contactType: 'sales', url: `${url}#${SCAN_ANCHOR}`, availableLanguage: ['English', 'Japanese'], areaServed: 'Worldwide' },
      ...(CORPORATE_NUMBER ? { identifier: { '@type': 'PropertyValue', propertyID: 'Japan Corporate Number', value: CORPORATE_NUMBER } } : {}),
    },
    {
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: ninjaMeta.title,
      description: ninjaMeta.description,
      inLanguage: 'en',
      dateModified: '2026-12-06',
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: { '@id': `${url}#service` },
      primaryImageOfPage: { '@type': 'ImageObject', url: `${SITE_URL}${OG}`, width: 1200, height: 630 },
      breadcrumb: { '@id': `${url}#breadcrumb` },
      hasPart: ninjaPages.map((p) => ({ '@type': 'WebPage', '@id': `${SITE_URL}${p.path}#webpage`, url: `${SITE_URL}${p.path}`, name: p.title })),
      // 音声・AI での読み上げに向く部分（定義文と FAQ）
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
      alternateName: 'LAUNCH NINJA',
      serviceType: ['Marketing agency in Japan', 'Influencer marketing in Japan', 'Japan market entry', 'E-commerce and marketplace management in Japan'],
      description: ninjaMeta.definition,
      url,
      inLanguage: 'en',
      provider: { '@id': ORG_ID },
      areaServed: { '@type': 'Country', name: 'Japan' },
      audience: { '@type': 'BusinessAudience', name: 'Overseas consumer brands that want to market and sell in Japan' },
      availableLanguage: ['English', 'Japanese'],
      subjectOf: japanGuides.map((g) => ({ '@id': `${SITE_URL}${GUIDE_BASE}/${g.slug}#article` })),
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Ways to work',
        itemListElement: [
          ...waysToWork.items.map((m) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: m.name, description: m.body } })),
          ...service.faise.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.name } })),
        ],
      },
    },
    {
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      mainEntity: lpFaq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ],
}

// セクションごとに登場させるポーズ
const servicePoses: Record<NinjaKey, string> = { hanzo: 'hanzo-map', basho: 'basho-write', chiyome: 'chiyome-film', kotaro: 'kotaro-leap' }
const waysPoses = ['hanzo-contract', 'kotaro-megaphone']

export default function JapanNinjaView() {
  return (
    <main className={`${display.variable} ${serif.variable} bg-white text-sumi`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <ScrollFx />
      <NinjaHeader home={JAPAN_LAUNCH_PATH_EN} links={ninjaNav} ctaHref={CTA_HREF} ctaLabel={CTA_LABEL} ctaShort={CTA_SHORT} altHref="/" />

      {/* 1. Hero：誰に・何をするかを最初の画面で。主CTA＝問い合わせフォーム。
          背景は LAUNCH NINJA のマークの透過 */}
      <section className="relative overflow-hidden bg-[#141A2E] pt-16 text-white md:pt-[76px]">
        {/* 背景：LAUNCH NINJA のマークを大きく透過させて置く（ゆっくり浮き沈み） */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-seigaiha-light">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_72%_45%,rgba(210,73,43,0.28),transparent_58%)]" />
          <div className="absolute right-[-30%] top-[46%] w-[150%] -translate-y-1/2 opacity-[0.14] sm:right-[-12%] sm:w-[90%] md:right-[-4%] md:top-1/2 md:w-[60%] md:opacity-[0.2] lg:w-[54%]">
            <div className="ninja-float">
              <LaunchNinjaMark tone="dark" className="h-auto w-full" />
            </div>
          </div>
        </div>
        <div className={`${container} relative flex min-h-[calc(100svh-64px)] flex-col justify-center py-12 md:min-h-[640px] md:py-20 lg:min-h-[calc(100svh-76px)]`}>
          <div className="max-w-[640px]">
            <p>
              <LaunchNinjaLogo tone="dark" markClassName="h-11 w-auto md:h-14" textClassName="text-[26px] md:text-[32px]" />
              <span className="sr-only">{ninjaHero.eyebrow}</span>
            </p>
            <p className="mt-6 font-mincho text-[16px] font-bold text-[#F2B4A2] md:text-[18px]">{ninjaHero.kicker}</p>
            <h1 className="mt-3 font-mincho font-bold tracking-[0.005em]">
              <span className="block text-[clamp(34px,9vw,46px)] leading-[1.12] md:text-[clamp(48px,5vw,68px)]">{ninjaHero.h1[0]}</span>
              <span className="mt-3 block text-[clamp(19px,4.8vw,24px)] leading-[1.45] text-white/90 md:text-[clamp(22px,2vw,28px)]">{ninjaHero.h1[1]}</span>
            </h1>
            <p className="mt-6 max-w-[34em] text-[16px] leading-[1.8] text-white/85 md:text-[17px]">{ninjaHero.sub}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
              <CtaButton placement="hero" ctaId="ninja_hero" />
              <a href="#about" className="text-[15px] font-semibold text-white underline decoration-1 underline-offset-[6px] hover:text-[#F2B4A2]">
                Meet the clan
              </a>
            </div>
            <p className="mt-4 text-[13px] text-white/75">{CTA_NOTE}</p>
          </div>
          {/* 信頼バー：実在する会社であることを最初に示す */}
          <ul className="mt-12 flex flex-wrap gap-x-6 gap-y-2 border-t border-white/15 pt-5 text-[13px] text-white/80">
            {trustBar.map((t) => (
              <li key={t} className="flex items-center gap-2">
                <Check size={14} strokeWidth={2.25} aria-hidden="true" className="text-[#F2B4A2]" />
                {t}
              </li>
            ))}
            {CORPORATE_NUMBER && <li>Corporate No. {CORPORATE_NUMBER}</li>}
          </ul>
        </div>
      </section>

      {/* 2. LAUNCH NINJA とは？：大見出し（1文字ずつ表示）＋4人のカード（PCは横並び、スマホはカルーセル）＋流れる帯 */}
      <section id="about" className="relative scroll-mt-16 overflow-hidden bg-washi bg-seigaiha pt-16 md:pt-24">
        <div className={container}>
          <div className="text-center">
            <p data-fx className="flex items-center justify-center gap-3 font-inter text-[12px] font-semibold uppercase tracking-[0.3em] text-beni">
              <span className="h-px w-8 bg-beni/50" />
              {about.label}
              <span className="h-px w-8 bg-beni/50" />
            </p>
            <p data-fx style={delay(80)} className="mt-6 font-mincho text-[clamp(22px,5vw,34px)] font-bold">
              {about.pre}
            </p>
            <h2 data-fx="type" aria-label={`${about.pre} ${about.title}`} className="mt-1 font-display text-[clamp(52px,14vw,128px)] uppercase leading-[0.95] tracking-[0.01em]">
              {about.title.split('').map((ch, i) => (
                <span key={i} aria-hidden="true" className={`fx-ch ${i >= 7 ? 'text-shu' : 'text-sumi'}`} style={{ ['--i' as string]: i }}>
                  {ch === ' ' ? ' ' : ch}
                </span>
              ))}
              <span aria-hidden="true" className="ninja-caret ml-1 inline-block h-[0.75em] w-[0.07em] translate-y-[0.04em] bg-sumi" />
            </h2>
            <p data-fx style={delay(150)} className="mt-6 font-mincho text-[clamp(20px,4.6vw,30px)] font-bold leading-[1.45]">
              {about.lead.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </p>
            <p id="definition" data-fx style={delay(220)} className="mx-auto mt-5 max-w-[46em] text-[15.5px] leading-[1.85] text-[#555]">
              {ninjaMeta.definition}
            </p>
          </div>
          <div className="mt-12">
            <ClanCards />
          </div>
        </div>
        {/* 流れる帯（装飾） */}
        <div aria-hidden="true" className="mt-14 overflow-hidden border-y-2 border-sumi bg-shu py-3 md:mt-20">
          <div className="ninja-marquee flex w-max">
            {[0, 1].map((k) => (
              <div key={k} className="flex shrink-0">
                {Array.from({ length: 8 }, (_, i) => (
                  <span key={i} className="flex items-center gap-6 px-6 font-display text-[22px] italic uppercase tracking-[0.04em] text-white md:text-[28px]">
                    {about.ribbon}
                    <span className="text-sumi">✦</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Who it's for：海外で売れている商品を持つメーカー */}
      <section id="who" className={`${section} scroll-mt-16 bg-white`}>
        <div className={container}>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)_minmax(0,0.55fr)] lg:items-center lg:gap-10">
            <div data-fx>
              <Eyebrow seal="客">{whoFor.label}</Eyebrow>
              <H2 lines={whoFor.h2} />
            </div>
            <ul className="space-y-3">
              {whoFor.items.map((it, i) => (
                <li key={it} data-fx="right" style={delay(i * 90)} className="flex gap-3 text-[16px] leading-[1.6]">
                  <Check size={19} strokeWidth={2.25} aria-hidden="true" className="mt-[0.15em] shrink-0 text-beni" />
                  {it}
                </li>
              ))}
            </ul>
            <div data-fx="pop" className="flex justify-center">
              <Pose name="hanzo-map" className="ninja-bob h-[300px] w-auto md:h-[380px]" />
            </div>
          </div>
          <ul className="mt-12 grid gap-8 md:grid-cols-3">
            {whoFor.categories.map((a, i) => (
              <li key={a.img} data-fx style={delay(i * 120)}>
                <div className={`group relative aspect-[3/2] overflow-hidden ${print}`}>
                  <Image unoptimized src={W(`edo-${a.img}`)} alt={edoAlt[a.img]} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <h3 className="mt-4 font-mincho text-[20px] font-bold">{a.title}</h3>
                <p className="mt-2 text-[15px] leading-[1.8] text-[#555]">{a.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4. 5つの約束（要約。詳細は About ページ） */}
      <PromisesCompact />

      {/* 中間CTA */}
      <section className="relative overflow-hidden bg-beni py-12 text-white md:py-16">
        <div className={`${container} flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between`}>
          <div data-fx="pop" className="self-center md:-my-12">
            <Pose name="kotaro-megaphone" className="ninja-bob h-[170px] w-auto md:h-[230px]" />
          </div>
          <div data-fx="left" className="md:flex-1">
            <p className="font-mincho text-[clamp(21px,5vw,30px)] font-bold leading-[1.4]">{midCta.h2}</p>
            <p className="mt-2 text-[15px] text-white/85">{midCta.body}</p>
          </div>
          <div data-fx="pop" className="flex shrink-0 flex-wrap items-center gap-x-7 gap-y-4">
            <CtaButton light placement="mid" ctaId="ninja_mid" />
          </div>
        </div>
      </section>

      {/* 5. 実績（要約。詳細は事例ページ） */}
      <CaseSection full={false} />

      {/* 5.5 インフルエンサーマーケティング（要約。詳細は専用ページ） */}
      <InfluencerSection full={false} />

      {/* 6. Service：4人それぞれの担当（色つきのカード）＋パートナー・販路 */}
      <section id="service" className="relative scroll-mt-16 overflow-hidden bg-washi bg-seigaiha py-20 md:py-28">
        <div className={container}>
          <SectionHead en="Service" label={service.label} title={service.h2} />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {clan.map((c, i) => (
              <li key={c.key} data-fx="pop" style={delay(i * 110)} className="group overflow-hidden rounded-2xl border-2 border-sumi bg-white shadow-[0_10px_24px_rgba(28,25,23,0.14)] transition-transform duration-300 hover:-translate-y-1.5">
                <div className="relative flex h-[230px] items-end justify-center overflow-hidden" style={{ backgroundColor: c.color }}>
                  <div aria-hidden="true" className="absolute inset-0 bg-seigaiha-light" />
                  <Pose name={servicePoses[c.key]} className="relative h-[215px] w-auto translate-y-4 transition-transform duration-500 group-hover:translate-y-0" />
                </div>
                <div className="flex items-baseline justify-between gap-2 border-y-2 border-sumi px-4 py-3">
                  <p className="whitespace-nowrap font-display text-[19px] uppercase leading-none tracking-[0.03em]" style={{ color: c.color }}>
                    #{c.role}
                  </p>
                  <p className="truncate text-[12px] text-[#595959]">{c.name}</p>
                </div>
                <ul className="space-y-2.5 p-5">
                  {service.faise
                    .filter((s) => s.ninja === c.key)
                    .map((s) => (
                      <li key={s.name} className="flex gap-2.5 text-[15px] font-medium leading-[1.5]">
                        <Check size={17} strokeWidth={2.5} aria-hidden="true" className="mt-[0.2em] shrink-0" style={{ color: c.color }} />
                        {s.name}
                      </li>
                    ))}
                </ul>
              </li>
            ))}
          </ul>
          <div className="mt-8 grid gap-4 lg:grid-cols-2">
            {[
              { title: service.partnerTitle, items: service.partner, icon: <Handshake size={18} strokeWidth={1.75} aria-hidden="true" className="text-beni" /> },
              { title: service.channelsTitle, items: service.channels, icon: <ArrowRight size={18} strokeWidth={2} aria-hidden="true" className="text-beni" /> },
            ].map((g) => (
              <div key={g.title} data-fx className="rounded-2xl border-2 border-dashed border-sumi/40 bg-white/80 p-5">
                <p className="flex items-center gap-2 font-mincho text-[17px] font-bold">
                  {g.icon}
                  {g.title}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {g.items.map((p) => (
                    <span key={p} className="rounded-full border-2 border-sumi bg-white px-3 py-1 text-[13.5px] font-medium">
                      {p}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div data-fx className="mt-10 flex justify-center">
            <MoreLink href={ninjaPage('services').path}>Our services in detail, and how a launch runs</MoreLink>
          </div>
        </div>
      </section>

      {/* 7. Ways to work：2つのモデル（独占ライセンス／マーケティングのみ） */}
      <section id="models" className="relative scroll-mt-16 overflow-hidden bg-white py-20 md:py-28">
        <div className={container}>
          <SectionHead en="Plans" label={waysToWork.label} title={waysToWork.h2} />
          <ul className="mx-auto mt-12 grid max-w-[1000px] gap-6 md:grid-cols-2">
            {waysToWork.items.map((m, i) => (
              <li key={m.name} data-fx style={delay(i * 120)} className="flex flex-col overflow-hidden rounded-2xl border-2 border-sumi bg-white shadow-[0_10px_24px_rgba(28,25,23,0.14)] transition-transform duration-300 hover:-translate-y-1.5">
                <div className={`flex items-center justify-between px-6 py-4 text-white ${['bg-beni', 'bg-sumi'][i]}`}>
                  <p className="font-display text-[22px] uppercase tracking-[0.03em]">{m.name}</p>
                  <span className="font-display text-[34px] leading-none text-white/40">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <div className="relative flex flex-1 flex-col p-6 sm:pr-[170px]">
                  <Pose name={waysPoses[i]} className="mx-auto mb-4 h-[160px] w-auto sm:absolute sm:bottom-3 sm:right-3 sm:mb-0 sm:h-[210px]" />
                  <h3 className="font-mincho text-[21px] font-bold leading-[1.4]">{m.title}</h3>
                  <p className="mt-3 text-[15px] leading-[1.85] text-[#555]">{m.body}</p>
                  <p className="mt-auto flex gap-2 border-t-2 border-dashed border-sumi/15 pt-4 text-[14px] font-semibold">
                    <Check size={17} strokeWidth={2.5} aria-hidden="true" className="mt-[0.15em] shrink-0 text-beni" />
                    {m.best}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 8. At a glance＋比較表（AI 検索・比較検討向けに、事実を表でまとめる） */}
      <section id="at-a-glance" className="relative scroll-mt-16 overflow-hidden bg-washi bg-seigaiha py-20 md:py-28">
        <div className={container}>
          <SectionHead en="Facts" label={glance.label} title={glance.h2} />
          <div data-fx className="mx-auto mt-12 max-w-[1000px] overflow-hidden rounded-2xl border-2 border-sumi bg-white shadow-[0_10px_24px_rgba(28,25,23,0.12)]">
            <dl className="divide-y divide-[#e6e1da]">
              {glance.rows.map((r) => (
                <div key={r.k} className="grid gap-1 px-5 py-4 sm:grid-cols-[200px_minmax(0,1fr)] sm:gap-6 md:px-8">
                  <dt className="font-mincho text-[15.5px] font-bold text-beni">{r.k}</dt>
                  <dd className="text-[15px] leading-[1.7] text-[#333]">{r.v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div data-fx className="mt-10 flex justify-center">
            <MoreLink href={`${ninjaPage('about').path}#compare`}>Compare your options for marketing in Japan</MoreLink>
          </div>
        </div>
      </section>

      {/* 9. 代表（要約。詳細は About ページ） */}
      <FounderSection full={false} />

      {/* 10. FAQ（上位の質問だけ。全問は FAQ ページ）＋ガイド */}
      <FaqSection items={lpFaq} title={ninjaFaq.h2} more />
      <section className="bg-white pb-20 md:pb-28">
        <GuidesList limit={4} latest />
      </section>

      {/* 11. Final CTA：問い合わせフォーム */}
      <section id={SCAN_ANCHOR} className="relative scroll-mt-16 overflow-hidden bg-[#141A2E] py-20 text-white md:py-28">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-35 bg-[url('/images/japan-ninja/web/hero-bg-sm.webp')] md:bg-[url('/images/japan-ninja/web/hero-bg.webp')]" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#141A2E] via-[#141A2E]/85 to-[#141A2E]/60" />
        </div>
        <div className="relative mx-auto grid w-full max-w-[1160px] gap-12 px-5 md:px-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <div data-fx="left">
            <LaunchNinjaLogo tone="dark" markClassName="h-10 w-auto" textClassName="text-[24px]" />
            <h2 className="mt-8 font-mincho text-[clamp(30px,7vw,52px)] font-bold leading-[1.2]">
              {finalCta.h2.map((l, i) => (
                <span key={l} className={`block ${i === 2 ? 'mt-2 text-[0.62em] text-[#F2B4A2]' : ''}`}>
                  {l}
                </span>
              ))}
            </h2>
            <p className="mt-6 text-[15.5px] leading-[1.85] text-white/85">{finalCta.body}</p>
            <ul className="mt-8 space-y-3">
              {form.assurances.map((a) => a.en).map((a) => (
                <li key={a} className="flex gap-3 text-[15px] leading-[1.6]">
                  <Check size={18} strokeWidth={2} aria-hidden="true" className="mt-[0.15em] shrink-0 text-[#F2B4A2]" />
                  {a}
                </li>
              ))}
            </ul>
            <Pose name="chiyome-letter" className="ninja-bob mx-auto mt-10 h-[240px] w-auto lg:mx-0 lg:h-[300px]" />
          </div>
          <div data-fx="right">
            <JapanLaunchForm lang={lang} />
          </div>
        </div>
      </section>

      <NinjaFooter />

      {/* スマホ：下部固定の CTA（問い合わせフォームへ） */}
      <StickyCta href={CTA_HREF} label={CTA_LABEL} external={false} />
    </main>
  )
}
