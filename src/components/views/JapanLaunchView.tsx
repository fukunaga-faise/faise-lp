import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Check, ChevronRight, Handshake } from 'lucide-react'
import Nav from '@/components/Nav'
import TrackedAnchor from '@/components/TrackedAnchor'
import { Footer } from '@/components/CTA'
import FaqList from '@/components/FaqList'
import PageCurtain from '@/components/PageCurtain'
import JapanLaunchForm from '@/components/JapanLaunchForm'
import { Reveal, ScrollProgress } from '@/components/ui'
import { display, mincho } from '@/lib/jl-fonts'
import type { Lang } from '@/lib/locale'
import { SITE_URL, ORG_ID, FOUNDER_LINKEDIN_URL } from '@/lib/site'
import { GUIDE_BASE, japanGuides } from '@/lib/japan-guides'
import {
  FORM_ANCHOR,
  JAPAN_LAUNCH_PATH,
  JAPAN_LAUNCH_PATH_EN,
  SERVICE_NAME,
  audience,
  breadcrumb,
  channels,
  images,
  kanji,
  kanjiNumerals,
  lowLift,
  message,
  faq,
  form,
  hero,
  meta,
  models,
  scope,
  track,
  whyJapan,
  SHOW_CREATOR_CONTENT,
} from '@/lib/japan-launch'

const pathFor = (lang: Lang) => (lang === 'ja' ? JAPAN_LAUNCH_PATH : JAPAN_LAUNCH_PATH_EN)

// LP の上部メニュー（LP 内のセクションへ）。英語サイトはこの LP（とガイド記事）だけなので、会社サイトには飛ばさない
export const navLinks = [
  { label: 'Why Japan', href: '#why-japan' },
  { label: 'Partnership', href: '#partnership' },
  { label: 'Why Faise', href: '#why-faise' },
  { label: 'Message', href: '#message' },
  { label: 'FAQ', href: '#faq' },
]
// 英語版がメインのページなので x-default は英語
const languages = { en: JAPAN_LAUNCH_PATH_EN, ja: JAPAN_LAUNCH_PATH, 'x-default': JAPAN_LAUNCH_PATH_EN }

export function japanLaunchMetadata(lang: Lang): Metadata {
  const m = meta[lang]
  const path = pathFor(lang)
  // 生成: node scripts/generate-og-japan-launch.mjs
  const og = lang === 'ja' ? '/og/japan-launch.jpg' : '/og/japan-launch-en.jpg'
  return {
    title: { absolute: m.title },
    description: m.description,
    alternates: { canonical: path, languages },
    openGraph: {
      title: m.title,
      description: m.description,
      type: 'website',
      locale: lang === 'ja' ? 'ja_JP' : 'en_US',
      alternateLocale: lang === 'ja' ? ['en_US'] : ['ja_JP'],
      url: `${SITE_URL}${path}`,
      siteName: lang === 'ja' ? '株式会社Faise' : 'Faise Inc.',
      images: [{ url: og, width: 1200, height: 630, alt: m.title }],
    },
    twitter: { card: 'summary_large_image', title: m.title, description: m.description, images: [og] },
  }
}

const buildLd = (lang: Lang) => {
  const url = `${SITE_URL}${pathFor(lang)}`
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${url}#service`,
        name: SERVICE_NAME,
        serviceType: lang === 'ja' ? '海外ブランドの日本マーケティング支援' : 'Japan market entry for overseas brands',
        description: hero.sub[lang],
        url,
        inLanguage: lang,
        provider: { '@id': ORG_ID },
        areaServed: { '@type': 'Country', name: lang === 'ja' ? '日本' : 'Japan' },
        audience: {
          '@type': 'BusinessAudience',
          name: lang === 'ja' ? '日本展開を目指す海外の消費者向けブランド' : 'Overseas consumer brands expanding into Japan',
        },
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: lang === 'ja' ? 'Faiseが引き受けること' : 'What Faise takes on',
          itemListElement: scope.items
            .filter((s) => s.by === 'faise')
            .map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.name[lang] } })),
        },
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        mainEntity: faq.items.map((f) => ({ '@type': 'Question', name: f.q[lang], acceptedAnswer: { '@type': 'Answer', text: f.a[lang] } })),
      },
      // パンくずは日本語版のみ（英語サイトはこの LP がトップ）
      ...(lang === 'ja'
        ? [
            {
              '@type': 'BreadcrumbList',
              '@id': `${url}#breadcrumb`,
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: breadcrumb.home[lang], item: SITE_URL },
                { '@type': 'ListItem', position: 2, name: breadcrumb.here[lang], item: url },
              ],
            },
          ]
        : []),
    ],
  }
}

// ui.tsx の container と同じ値。ui.tsx は 'use client' のため、サーバーコンポーネントから文字列定数を import すると
// クライアント参照オブジェクトになってしまう。ここで同じ値を持つ
const container = 'mx-auto w-full max-w-[1360px] px-6 md:px-10 lg:px-14'
const bodyClass = 'text-[14.5px] md:text-[15px] leading-[2] tracking-[0.03em] text-[#555]'
const section = 'py-16 md:py-28'
const cardShadow = 'shadow-[0_18px_40px_-30px_rgba(78,29,27,0.55)]'

// 和のトーンのセクション見出し：漢字（明朝・えんじ）＋英字ラベル＋明朝の見出し
function SecHead({ label, kanji: k, lines, light = false, className = '' }: { label: string; kanji: string; lines: string[]; light?: boolean; className?: string }) {
  return (
    <div className={className}>
      <p className={`flex items-center gap-4 ${light ? 'text-white' : 'text-beni'}`}>
        <span aria-hidden="true" className="font-mincho text-[30px] font-bold leading-none md:text-[36px]">{k}</span>
        <span className={`h-px w-8 ${light ? 'bg-white/60' : 'bg-beni/50'}`} />
        <span className="font-inter text-[11px] font-medium uppercase tracking-[0.28em] md:text-[12px]">{label}</span>
      </p>
      <h2 className={`mt-6 font-mincho text-[clamp(23px,6.2vw,30px)] font-bold leading-[1.55] tracking-[0.03em] md:text-[clamp(28px,3vw,42px)] ${light ? 'text-white' : 'text-sumi'}`}>
        {lines[0]}
        {lines[1] && (
          <>
            <br />
            {lines[1]}
          </>
        )}
      </h2>
    </div>
  )
}

// セクション背景：和の写真を半透明で敷き、上から色のグラデーションを重ねて文字の読みやすさを保つ
function SectionBg({ src, imgClass = '', overlay = '' }: { src: string; imgClass?: string; overlay?: string }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <Image src={src} alt="" fill sizes="100vw" className={`object-cover ${imgClass}`} />
      {overlay && <div className={`absolute inset-0 ${overlay}`} />}
    </div>
  )
}

// 落款（はんこ）風のマーク
function Hanko({ text = '上陸', className = '' }: { text?: string; className?: string }) {
  return (
    <span aria-hidden="true" className={`inline-flex h-12 w-12 items-center justify-center rounded-[3px] border-2 border-shu font-mincho text-[14px] font-bold leading-[1.05] text-shu writing-vertical ${className}`}>
      {text}
    </span>
  )
}

export default function JapanLaunchView({ lang }: { lang: Lang }) {
  const faise = scope.items.filter((i) => i.by === 'faise')
  const partner = scope.items.filter((i) => i.by === 'partner')

  return (
    <main className={`${display.variable} ${mincho.variable} bg-white text-sumi`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildLd(lang)) }} />
      <PageCurtain />
      <ScrollProgress />
      {/* メニューは LP 内の各セクションへ。Contact は LP のフォーム（Japan Fit Check）へスクロール */}
      <Nav base={pathFor(lang)} links={navLinks} contactHref={`#${FORM_ANCHOR}`} />

      {/* 1. Hero：同じ商品を「海外の部屋｜日本の和室」で見せる左右分割の写真 */}
      <section className="relative bg-washi pt-16 md:pt-[76px]">
        <div className="lg:grid lg:min-h-[min(calc(100svh-76px),860px)] lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
          {/* 写真（モバイルは上、デスクトップは右） */}
          <div className="relative aspect-[4/3] overflow-hidden sm:aspect-[16/9] lg:order-2 lg:aspect-auto">
            <Image src={hero.image.src} alt={hero.image.alt[lang]} fill priority sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover object-center" />
            {/* 分割線の左右に「海外 → 日本」のラベル */}
            <div aria-hidden="true" className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-3 md:bottom-8">
              <span className="rounded-full bg-black/55 px-3.5 py-1.5 font-mincho text-[13px] font-bold tracking-[0.12em] text-white backdrop-blur-sm md:px-4 md:text-[15px]">{hero.split.abroad[lang]}</span>
              <span className="text-[16px] font-bold text-white drop-shadow">→</span>
              <span className="rounded-full bg-beni px-3.5 py-1.5 font-mincho text-[13px] font-bold tracking-[0.12em] text-white md:px-4 md:text-[15px]">{hero.split.japan[lang]}</span>
            </div>
          </div>

          <div className="relative flex flex-col justify-center px-6 py-10 md:px-10 md:py-14 lg:order-1 lg:py-20 lg:pl-14 lg:pr-12 xl:pl-[max(56px,calc((100vw-1360px)/2+56px))]">
            <div aria-hidden="true" className="bg-seigaiha pointer-events-none absolute inset-x-0 bottom-0 h-1/3 opacity-70 [mask-image:linear-gradient(to_top,black,transparent)]" />
            {lang === 'ja' && (
              <nav aria-label="breadcrumb" className="relative flex items-center gap-2 text-[12.5px] tracking-[0.04em] text-[#777] lg:absolute lg:top-8">
                <Link href="/" className="transition-colors hover:text-beni">{breadcrumb.home[lang]}</Link>
                <ChevronRight size={13} strokeWidth={1.5} aria-hidden="true" />
                <span aria-current="page" className="text-sumi">{breadcrumb.here[lang]}</span>
              </nav>
            )}
            <Reveal className="relative mt-6 max-w-[620px] lg:mt-0">
              <p className="flex items-center gap-4 text-beni">
                <Hanko />
                <span className="font-inter text-[11px] font-medium uppercase tracking-[0.3em] md:text-[12px]">{hero.label}</span>
              </p>
              <h1 className={`mt-6 font-mincho ${lang === 'ja' ? 'text-[clamp(26px,7vw,40px)] lg:text-[clamp(30px,2.7vw,44px)]' : 'text-[clamp(32px,8vw,52px)] lg:text-[clamp(36px,3.3vw,56px)]'} font-bold leading-[1.3] tracking-[0.02em] text-sumi`}>
                {hero.h1[lang][0]}
                <br />
                <span className="text-beni">{hero.h1[lang][1]}</span>
              </h1>
              <p className={`mt-6 ${bodyClass}`}>{hero.sub[lang]}</p>
              <TrackedAnchor
                href={`#${FORM_ANCHOR}`}
                ctaId="japan_launch_hero"
                ctaText={hero.cta[lang]}
                placement="hero"
                className="group mt-8 inline-flex items-center gap-3 rounded-sm bg-beni px-7 py-4 text-[14px] font-bold tracking-[0.06em] text-white transition-colors hover:bg-beni-deep"
              >
                {hero.cta[lang]}
                <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
              </TrackedAnchor>
              <p className="mt-4 max-w-[30em] text-[12.5px] leading-[1.8] tracking-[0.03em] text-[#6b625e]">{hero.note[lang]}</p>
            </Reveal>
          </div>
        </div>
      </section>

      {lang === 'ja' && (
        <section id="nihon-joriku" className="scroll-mt-16 bg-white px-6 py-14 md:px-10 md:py-20">
          <div className={container}>
            <h2 className="font-mincho text-[clamp(24px,4vw,34px)] font-bold leading-[1.45] tracking-[0.03em] text-sumi">日本上陸とは</h2>
            <p className={`mt-6 max-w-[46em] ${bodyClass}`}>
              「日本上陸」とは、海外で売っている商品やブランドを、日本の買い手に合わせて届け始めることです。説明の言葉、知ってもらう場所、買える場所を日本向けに整えます。株式会社Faiseは、商品・在庫・価格をブランドが持ったまま、日本のマーケティングを実行するパートナーです。在庫の買い取りや独占販売は行いません。
            </p>
            <p className={`mt-4 max-w-[46em] ${bodyClass}`}>
              公開情報にもとづく事例は、
              <Link href="/guide/kleiner-feigling-japan-success-case" className="mx-1 text-beni underline underline-offset-4">クライナーが日本で広がった経緯</Link>
              と
              <Link href="/guide/yogibo-japan-success-case" className="mx-1 text-beni underline underline-offset-4">Yogiboが日本で広がった経緯</Link>
              に整理しています。
            </p>
          </div>
        </section>
      )}

      {/* 機会：日本という市場（日本展開を考えていなかったブランド向けに冒頭へ） */}
      <section id="why-japan" className={`${section} relative scroll-mt-16 bg-white`}>
        <SectionBg src="/images/japan-launch/bg-tea.jpg" overlay="bg-gradient-to-r from-white/95 via-white/70 to-white/25" />
        <div className={`${container} relative`}>
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16">
            <Reveal>
              <SecHead label={whyJapan.label} kanji={kanji.whyJapan} lines={whyJapan.h2[lang]} />
              <p className={`mt-6 ${bodyClass}`}>{whyJapan.lead[lang]}</p>
              <div className="mt-8 aspect-[16/9] overflow-hidden bg-washi">
                <Image src={images.tokyo.src} alt={images.tokyo.alt[lang]} width={images.tokyo.w} height={images.tokyo.h} sizes="(min-width: 1024px) 33vw, 100vw" className="h-full w-full object-cover" />
              </div>
            </Reveal>
            <ul className="grid gap-5 self-start md:grid-cols-3">
              {whyJapan.items.map((w, i) => (
                <li key={i} className="h-full rounded-sm border-t-2 border-beni/70 bg-white/85 p-6 backdrop-blur-sm">
                  <Reveal delay={i * 0.06}>
                    {/* TODO: 出典確認 — 数字は出典付きで whyJapan.items[].stat / source に入れたときだけ表示する */}
                    {w.stat && <p className="font-display text-[48px] leading-none text-beni">{w.stat}</p>}
                    <h3 className="font-mincho text-[18px] md:text-[19px] font-bold leading-[1.6] tracking-[0.03em]">{w.title[lang]}</h3>
                    <p className="mt-3 text-[14.5px] md:text-[14px] leading-[2] tracking-[0.03em] text-[#555]">{w.body[lang]}</p>
                    {w.source && <p className="mt-2 text-[11.5px] text-[#888]">{w.source}</p>}
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Who it's for */}
      <section className={`${section} bg-washi`}>
        <div className={container}>
          <Reveal className="max-w-3xl">
            <SecHead label={audience.label} kanji={kanji.audience} lines={audience.h2[lang]} />
            <p className={`mt-6 ${bodyClass}`}>{audience.lead[lang]}</p>
          </Reveal>
          <ul className="mt-10 grid gap-10 md:mt-14 md:grid-cols-3 md:gap-8">
            {audience.items.map((a, i) => {
              const img = images[a.img]
              return (
                <li key={a.img} className="group">
                  <Reveal delay={i * 0.06}>
                    <div className="relative aspect-[3/2] overflow-hidden bg-washi">
                      <span className="absolute bottom-0 left-0 z-10 h-[3px] w-full origin-left scale-x-0 bg-beni transition-transform duration-500 group-hover:scale-x-100" />
                      <Image src={img.src} alt={img.alt[lang]} width={img.w} height={img.h} sizes="(min-width: 768px) 33vw, 100vw" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                    </div>
                    <p className="mt-5 flex items-baseline gap-3">
                      <span aria-hidden="true" className="font-mincho text-[20px] font-bold text-beni">{kanjiNumerals[i]}</span>
                      <span className="font-mincho text-[19px] font-bold leading-[1.55] tracking-[0.03em]">{a.title[lang]}</span>
                    </p>
                    <p className="mt-2.5 text-[14.5px] md:text-[14px] leading-[1.95] tracking-[0.02em] text-[#555]">{a.body[lang]}</p>
                  </Reveal>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      {/* 負担が少ないこと（旧：課題・対応範囲・役割を統合） */}
      <section className={`${section} relative bg-white`}>
        <SectionBg src="/images/japan-launch/bg-shoji.jpg" overlay="bg-gradient-to-b from-white/80 via-white/30 to-white/50" />
        <div className={`${container} relative`}>
          <Reveal className="max-w-3xl">
            <SecHead label={lowLift.label} kanji={kanji.lowLift} lines={lowLift.h2[lang]} />
            <p className={`mt-6 ${bodyClass}`}>{lowLift.lead[lang]}</p>
          </Reveal>

          <div className="mt-10 grid gap-5 md:mt-14 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
            <Reveal>
              <div className={`h-full rounded-sm bg-white px-6 py-7 md:px-8 ${cardShadow}`}>
                <h3 className="font-mincho text-[20px] font-bold text-sumi">{lowLift.brand.title[lang]}</h3>
                <ul className="mt-5 space-y-3">
                  {lowLift.brand.items.map((it) => (
                    <li key={it.en} className="flex gap-3 text-[15px] leading-[1.75] text-[#333]">
                      <Check size={18} strokeWidth={2} aria-hidden="true" className="mt-[0.2em] shrink-0 text-beni" />
                      {it[lang]}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="relative h-full overflow-hidden rounded-sm bg-beni px-6 py-7 text-white md:px-8">
                <div aria-hidden="true" className="bg-seigaiha-light pointer-events-none absolute inset-0" />
                <div className="relative">
                  <h3 className="font-mincho text-[20px] font-bold">{lowLift.faise.title[lang]}</h3>
                  <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                    {faise.map((it) => (
                      <li key={it.name.en} className="flex gap-3 text-[15px] leading-[1.7] text-white/95">
                        <Check size={18} strokeWidth={2} aria-hidden="true" className="mt-[0.2em] shrink-0" />
                        {it.name[lang]}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 border-t border-white/25 pt-5">
                    <p className="flex items-center gap-2 font-inter text-[11px] font-medium uppercase tracking-[0.22em] text-white/80">
                      <Handshake size={16} strokeWidth={1.5} aria-hidden="true" />
                      {scope.legend.partner[lang]}
                    </p>
                    <p className="mt-2.5 text-[14.5px] leading-[1.8] text-white/90">{partner.map((it) => it.name[lang]).join(lang === 'ja' ? '・' : ' / ')}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal className="mt-10">
            <div className="rounded-sm border border-beni/20 bg-white/90 px-6 py-7 backdrop-blur-sm md:px-8">
              <p className="font-mincho text-[17px] font-bold text-sumi md:text-[18px]">{lowLift.hurdles.title[lang]}</p>
              <ul className="mt-5 grid gap-x-8 gap-y-3 md:grid-cols-2">
                {lowLift.hurdles.items.map((h, i) => (
                  <li key={h.en} className="flex gap-3 text-[14.5px] leading-[1.8] text-[#333]">
                    <span aria-hidden="true" className="font-mincho font-bold text-beni">{kanjiNumerals[i]}</span>
                    {h[lang]}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 8. Partnership models */}
      <section id="partnership" className={`${section} relative scroll-mt-16 bg-washi`}>
        <SectionBg src="/images/japan-launch/bg-garden.jpg" overlay="bg-gradient-to-b from-washi/80 via-washi/25 to-washi/50" />
        <div className={`${container} relative`}>
          <Reveal className="max-w-3xl">
            <SecHead label={models.label} kanji={kanji.models} lines={models.h2[lang]} />
          </Reveal>
          <ul className="mt-10 grid gap-4 md:mt-14 md:grid-cols-2 md:gap-6">
            {models.items.map((m, i) => (
              <li key={m.name}>
                <Reveal delay={i * 0.06} className="h-full">
                  <div className={`flex h-full flex-col rounded-sm border-t-[3px] border-beni bg-white px-6 py-7 ${cardShadow}`}>
                    <p className="font-inter text-[13px] font-semibold uppercase tracking-[0.18em] text-beni">{m.name}</p>
                    <h3 className="mt-3 font-mincho text-[19px] font-bold leading-[1.55] tracking-[0.02em]">{m.title[lang]}</h3>
                    <p className="mt-3 text-[14.5px] md:text-[14px] leading-[1.95] tracking-[0.02em] text-[#555]">{m.body[lang]}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
          <p className="mt-6 inline-block rounded-sm bg-white/85 px-3 py-1.5 text-[13px] leading-[1.9] tracking-[0.03em] text-[#6b625e] backdrop-blur-sm">{models.note[lang]}</p>
        </div>
      </section>

      {/* 5. Channels（販路） */}
      <section className={`${section} relative bg-sumi`}>
        <SectionBg src="/images/japan-launch/bg-street.jpg" overlay="bg-gradient-to-b from-sumi/70 via-sumi/20 to-sumi/65" />
        <div className={`${container} relative`}>
          <Reveal className="max-w-3xl">
            <SecHead label={channels.label} kanji={kanji.channels} lines={channels.h2[lang]} light />
          </Reveal>
          <ul className="mt-10 grid gap-px overflow-hidden rounded-sm border border-white/15 bg-white/15 md:mt-14 md:grid-cols-2 lg:grid-cols-4">
            {channels.items.map((c, i) => (
              <li key={i} className="bg-white/[0.94] px-6 py-7 backdrop-blur-sm">
                <Reveal delay={i * 0.05}>
                  <p aria-hidden="true" className="font-mincho text-[15px] font-bold text-beni">{kanjiNumerals[i]}</p>
                  <h3 className="mt-2 font-mincho text-[19px] font-bold leading-[1.5]">{c.title[lang]}</h3>
                  <p className="mt-2 font-inter text-[12.5px] font-medium tracking-[0.04em] text-beni">{typeof c.names === 'string' ? c.names : c.names[lang]}</p>
                  <p className="mt-3 text-[14px] leading-[1.95] tracking-[0.02em] text-[#555]">{c.body[lang]}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 9. Why Faise / Track record */}
      <section id="why-faise" className={`${section} scroll-mt-16 bg-white`}>
        <div className={container}>
          <Reveal className="max-w-3xl">
            <SecHead label={track.label} kanji={kanji.track} lines={track.h2[lang]} />
          </Reveal>

          <div className="mt-10 grid items-center gap-8 md:mt-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-14">
            <Reveal>
              <div className="aspect-[3/2] overflow-hidden bg-washi">
                <Image src={images.shoot.src} alt={images.shoot.alt[lang]} width={images.shoot.w} height={images.shoot.h} sizes="(min-width: 1024px) 50vw, 100vw" className="h-full w-full object-cover" />
              </div>
            </Reveal>
            <ul className="grid gap-6">
              {track.strengths.map((s, i) => (
                <li key={i} className="flex gap-4 border-t border-[#ece6df] pt-5 first:border-t-0 first:pt-0 lg:first:border-t lg:first:pt-5">
                  <span aria-hidden="true" className="font-mincho text-[22px] font-bold leading-[1.3] text-beni">{kanjiNumerals[i]}</span>
                  <Reveal delay={i * 0.06}>
                    <h3 className="font-mincho text-[18px] md:text-[19px] font-bold leading-[1.55] tracking-[0.02em]">{s.title[lang]}</h3>
                    <p className="mt-2 text-[14.5px] md:text-[14px] leading-[1.95] tracking-[0.02em] text-[#555]">{s.body[lang]}</p>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>

          {/* 実績：海外ブランドの日本展開（シスペラ） */}
          <Reveal className="mt-12">
            <div className="overflow-hidden rounded-sm bg-beni text-white sm:flex">
              <div className="flex items-center justify-center bg-white px-6 py-6 sm:w-[32%] sm:shrink-0 lg:w-[26%]">
                <Image
                  src={track.featured.image.src}
                  alt={track.featured.image.alt[lang]}
                  width={track.featured.image.w}
                  height={track.featured.image.h}
                  sizes="160px"
                  className="h-[220px] w-auto object-contain sm:h-[280px]"
                />
              </div>
              <div className="relative flex items-center px-6 py-8 md:px-10">
                <div aria-hidden="true" className="bg-seigaiha-light pointer-events-none absolute inset-0" />
                <div className="relative max-w-[720px]">
                  <p className="font-inter text-[11px] font-medium uppercase tracking-[0.24em] text-white/80">
                    {track.featured.label[lang]} — {track.featured.brand}
                  </p>
                  <h3 className="mt-2 font-mincho text-[21px] font-bold leading-[1.5] md:text-[24px]">{track.featured.title[lang]}</h3>
                  <p className="mt-3 text-[14.5px] leading-[1.95] text-white/90">{track.featured.body[lang]}</p>
                  <p className="mt-6 font-inter text-[11px] font-medium uppercase tracking-[0.22em] text-white/75">{track.featured.workLabel[lang]}</p>
                  <ul className="mt-3 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
                    {track.featured.work.map((w) => (
                      <li key={w.en} className="flex gap-2.5 text-[14.5px] leading-[1.7] text-white">
                        <Check size={17} strokeWidth={2} aria-hidden="true" className="mt-[0.25em] shrink-0" />
                        {w[lang]}
                      </li>
                    ))}
                  </ul>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {track.featured.tags.map((t) => (
                      <li key={t.en} className="rounded-full border border-white/40 px-3 py-1 text-[12px] tracking-[0.04em] text-white">{t[lang]}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Reveal>

          {/* インフルエンサー投稿：PCは3列、スマホは横スワイプのカルーセル（SHOW_CREATOR_CONTENT で一時非表示） */}
          {SHOW_CREATOR_CONTENT && (
          <div className="mt-10 md:mx-auto md:max-w-[880px]">
            <p className="font-mincho text-[18px] font-bold text-sumi md:text-[20px]">{track.featured.videosLabel[lang]}</p>
            <ul className="no-scrollbar -mx-6 mt-5 flex snap-x snap-mandatory scroll-pl-6 gap-4 overflow-x-auto px-6 pb-2 md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0">
              {track.featured.videos.map((v, i) => {
                const card = (
                  <>
                    <div className="relative aspect-[9/16] overflow-hidden rounded-sm bg-sumi">
                      <Image src={v.thumb} alt={v.alt[lang]} fill sizes="(min-width: 768px) 30vw, 72vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-black/20" />
                      <span className="absolute left-3 top-3 rounded-full bg-black/55 px-2.5 py-1 font-inter text-[11px] font-medium tracking-[0.04em] text-white backdrop-blur-sm">{v.platform}</span>
                      <span aria-hidden="true" className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-beni shadow-lg transition-transform duration-300 group-hover:scale-110">
                        <svg viewBox="0 0 24 24" className="ml-0.5 h-6 w-6" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
                      </span>
                      <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 text-white [&>*:only-child]:ml-auto">
                        <span className="truncate text-[13px] font-medium">{v.creator}</span>
                        {v.url && <span className="shrink-0 text-[12px] text-white/85">{track.featured.watch[lang]} ↗</span>}
                      </div>
                    </div>
                  </>
                )
                return (
                  <li key={i} className="w-[72%] shrink-0 snap-start sm:w-[44%] md:w-auto">
                    {v.url ? (
                      <a href={v.url} target="_blank" rel="noopener" className="group block" aria-label={`${v.platform}${v.creator ? ` ${v.creator}` : ""} — ${track.featured.watch[lang]}`}>
                        {card}
                      </a>
                    ) : (
                      <div className="group">{card}</div>
                    )}
                  </li>
                )
              })}
            </ul>
          </div>
          )}
        </div>
      </section>

      {/* 代表の想い */}
      <section id="message" className={`${section} relative scroll-mt-16 bg-washi`}>
        <SectionBg src="/images/japan-launch/bg-path.jpg" imgClass="object-right" overlay="bg-gradient-to-l from-washi/90 via-washi/75 to-washi/30" />
        <div className={`${container} relative`}>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-16">
            <Reveal>
              {/* 代表の写真（縦長・ほぼ4:5の原寸 499x618 なので、表示幅は最大 440px に抑える） */}
              <div className="relative aspect-[4/5] max-w-[440px] overflow-hidden bg-white">
                <Image src={images.founder.src} alt={images.founder.alt[lang]} fill sizes="440px" className="object-cover object-top" />
              </div>
              <div className="mt-6 max-w-[440px]">
                <p className="font-mincho text-[19px] font-bold">{track.founder.name[lang]}</p>
                <ol className="mt-4 space-y-2.5">
                  {track.founder.career.map((c) => (
                    <li key={c.period} className="grid grid-cols-[6.5em_1fr] gap-3 text-[14px] leading-[1.7]">
                      <span className="font-inter text-[13px] tracking-[0.06em] text-[#888]">{c.period}</span>
                      <span className="text-[#222]">{c.org[lang]}</span>
                    </li>
                  ))}
                </ol>
                <a
                  href={FOUNDER_LINKEDIN_URL}
                  target="_blank"
                  rel="noopener"
                  className="mt-5 inline-flex items-center gap-2 font-inter text-[12px] font-medium uppercase tracking-[0.22em] text-beni transition-colors hover:text-beni-deep"
                >
                  LinkedIn <span aria-hidden="true">↗</span>
                </a>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <SecHead label={message.label} kanji={message.kanji} lines={message.h2[lang]} />
              <div className="mt-8 space-y-5">
                {message.body[lang].map((p, i) => (
                  <p key={i} className={`${i === 0 ? 'font-mincho text-[18px] font-bold leading-[1.9] text-sumi md:text-[20px]' : 'text-[15px] leading-[2.1] tracking-[0.03em] text-[#444]'}`}>
                    {p}
                  </p>
                ))}
              </div>
              <p className="mt-8 text-right font-mincho text-[15px] font-bold tracking-[0.06em] text-sumi">{message.signature[lang]}</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 10. FAQ */}
      <section id="faq" className={`${section} relative scroll-mt-16 bg-white`}>
        <SectionBg src="/images/japan-launch/bg-kumiko.jpg" overlay="bg-white/[0.86]" />
        <div className="relative mx-auto w-full max-w-[860px] px-6 md:px-10">
          <SecHead label={faq.label} kanji={kanji.faq} lines={[faq.h2[lang]]} />
          <FaqList items={faq.items.map((f) => ({ q: f.q[lang], a: f.a[lang] }))} className="mt-8" divider="divide-[#e6e1da] border-[#e6e1da]" />
          {/* 英語のガイド記事（検索・AI からの入口。英語版のみ） */}
          {lang === 'en' && (
            <div className="mt-12">
              <p className="text-[13px] font-medium tracking-[0.08em] text-[#777]">
                Guides for entering Japan · <Link href={GUIDE_BASE} className="underline decoration-[#ccc] underline-offset-4 hover:text-beni">See all</Link>
              </p>
              <ul className="mt-3 divide-y divide-[#e6e1da] border-y border-[#e6e1da]">
                {japanGuides.map((g) => (
                  <li key={g.slug}>
                    <Link href={`${GUIDE_BASE}/${g.slug}`} className="group flex items-center justify-between gap-4 py-4 text-[15.5px] leading-[1.6] text-sumi hover:text-beni">
                      {g.h1}
                      <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" className="shrink-0 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      {/* 11. CTA + Form */}
      <section id={FORM_ANCHOR} className="relative scroll-mt-16 overflow-hidden bg-beni py-16 md:py-28">
        <SectionBg src="/images/japan-launch/bg-torii.jpg" imgClass="mix-blend-multiply" overlay="bg-gradient-to-r from-beni-deep/75 via-beni/20 to-beni/40" />
        <p aria-hidden="true" className="pointer-events-none absolute -bottom-[0.12em] left-1/2 -translate-x-1/2 select-none whitespace-nowrap font-display text-[clamp(120px,26vw,360px)] uppercase leading-none text-white/[0.06]">
          Japan
        </p>
        <div className="relative mx-auto grid w-full max-w-[1120px] gap-10 px-4 md:px-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-14">
          <div className="px-2">
            <SecHead label={form.label} kanji={kanji.form} lines={[form.h2[lang]]} light />
            <p className="mt-4 max-w-[34em] text-[14.5px] leading-[1.95] tracking-[0.03em] text-white/85">{form.lead[lang]}</p>
            <ul className="mt-8 space-y-3">
              {form.assurances.map((a) => (
                <li key={a.en} className="flex gap-3 text-[14.5px] leading-[1.7] text-white">
                  <Check size={18} strokeWidth={2} aria-hidden="true" className="mt-[0.2em] shrink-0 text-white" />
                  {a[lang]}
                </li>
              ))}
            </ul>
          </div>
          <JapanLaunchForm lang={lang} />
        </div>
      </section>

      <Footer />
    </main>
  )
}
