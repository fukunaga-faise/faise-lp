import type { Metadata } from 'next'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import Nav from '@/components/Nav'
import TrackedAnchor from '@/components/TrackedAnchor'
import CTA from '@/components/CTA'
import { services } from '@/lib/services'
import { CONTACT_EMAIL, CORPORATE_NUMBER, FOUNDER_LINKEDIN_URL, NTA_CORPORATE_NUMBER_URL, SITE_URL } from '@/lib/site'

const title = '会社概要 | 株式会社Faise'
const description =
  '株式会社Faiseの会社概要です。代表取締役は福永遥斗。東京・品川のマーケティング会社として、戦略・コンセプト設計から広告制作、インフルエンサー、SNS、広告運用まで支援します。'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/company' },
  openGraph: {
    title,
    description,
    type: 'website',
    locale: 'ja_JP',
    url: `${SITE_URL}/company`,
    siteName: '株式会社Faise',
    images: [{ url: '/og/home.jpg', width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image', title, description, images: ['/og/home.jpg'] },
}

const rows: { label: string; value: string; href?: string }[] = [
  { label: '会社名', value: '株式会社Faise（Faise Inc.）' },
  { label: '法人番号', value: CORPORATE_NUMBER, href: NTA_CORPORATE_NUMBER_URL },
  { label: '代表取締役', value: '福永 遥斗' },
  { label: '設立', value: '2025年12月' },
  { label: '所在地', value: '〒140-0014 東京都品川区大井4-18-25' },
  { label: 'メール', value: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
]

const products = [
  { href: '/clinic', name: 'バズクル', note: '美容クリニック向けの成果報酬型集客' },
  { href: '/group-casting', name: 'グループキャスティング割', note: '宿泊施設・レジャー施設・自治体向けの観光PR' },
  { href: '/japan-launch', name: 'Japan Launch', note: '海外ブランドの日本マーケティング支援（日本語）' },
  { href: '/why-faise', name: 'なぜFaiseか', note: '向き不向き、進め方、公開している実績' },
  { href: '/industries/beauty-cosmetics-brand', name: '美容・コスメブランド', note: '化粧品・美容EC向けのマーケティング支援' },
]

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'AboutPage',
      '@id': `${SITE_URL}/company#page`,
      name: '会社概要',
      description,
      url: `${SITE_URL}/company`,
      inLanguage: 'ja',
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: { '@id': `${SITE_URL}/#organization` },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'ホーム', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: '会社概要', item: `${SITE_URL}/company` },
      ],
    },
  ],
}

export default function CompanyPage() {
  return (
    <main className="bg-white text-[#111]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Nav base="/" />
      <article className="pt-28 pb-16 md:pt-40 md:pb-24">
        <div className="mx-auto w-full max-w-[860px] px-6 md:px-10">
          <nav aria-label="breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-[12.5px] tracking-[0.04em] text-[#777]">
            <Link href="/" className="hover:text-brand">ホーム</Link>
            <ChevronRight size={13} strokeWidth={1.5} aria-hidden="true" />
            <span aria-current="page" className="text-[#111]">会社概要</span>
          </nav>
          <p className="flex items-center gap-3 font-inter text-[11px] font-medium uppercase tracking-[0.28em] text-brand md:text-[12px]">
            <span className="block h-px w-7 bg-gradient-to-r from-brand-sky to-brand" />
            Company
          </p>
          <h1 className="mt-5 text-[clamp(26px,4.6vw,42px)] font-medium leading-[1.5] tracking-[0.02em]">会社概要</h1>
          <p className="mt-6 text-[15.5px] leading-[2.05] tracking-[0.03em] text-[#333]">
            株式会社Faiseは、東京・品川のマーケティング会社です。「人が集まる理由を、設計する。」を掲げ、戦略・コンセプト設計、広告制作、インフルエンサーマーケティング、SNS運用、広告運用を、戦略から実行まで支援します。
          </p>

          <dl className="mt-10 border-t-2 border-brand-sky/40">
            {rows.map((row) => (
              <div key={row.label} className="grid grid-cols-[110px_1fr] gap-5 border-b border-[#ecebe7] py-5 md:grid-cols-[180px_1fr]">
                <dt className="text-[13.5px] tracking-[0.08em] text-brand">{row.label}</dt>
                <dd className="text-[15px] leading-[1.9] tracking-[0.03em] text-[#111]">
                  {row.href?.startsWith('mailto:') ? (
                    <TrackedAnchor href={row.href} event="contact" ctaText={row.value} className="underline underline-offset-4 hover:text-brand">{row.value}</TrackedAnchor>
                  ) : row.href ? (
                    <a href={row.href} className="underline underline-offset-4 hover:text-brand" target="_blank" rel="noopener">{row.value}</a>
                  ) : (
                    row.value
                  )}
                </dd>
              </div>
            ))}
          </dl>

          <p className="mt-8 text-[15px] leading-[2.05] tracking-[0.03em] text-[#444]">
            代表取締役の福永遥斗は、ソニー株式会社（2021–2023）、株式会社刀（2023–2025）を経て、2025年に株式会社Faiseを設立しました。
            <a href={FOUNDER_LINKEDIN_URL} className="ml-1 underline underline-offset-4 hover:text-brand" rel="noopener noreferrer">LinkedIn</a>
          </p>

          <h2 className="mt-12 border-l-[3px] border-brand pl-4 text-[clamp(19px,2.6vw,24px)] font-medium leading-[1.6]">マーケティング支援</h2>
          <ul className="mt-5 divide-y divide-[#ecebe7] border-y border-[#ecebe7]">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="group block py-4">
                  <p className="text-[16px] font-medium group-hover:text-brand">{s.title.ja.replace('\n', '')}</p>
                  <p className="mt-1 text-[14px] leading-[1.85] text-[#666]">{s.catch.ja}</p>
                </Link>
              </li>
            ))}
          </ul>

          <h2 className="mt-12 border-l-[3px] border-brand pl-4 text-[clamp(19px,2.6vw,24px)] font-medium leading-[1.6]">自社サービス</h2>
          <ul className="mt-5 divide-y divide-[#ecebe7] border-y border-[#ecebe7]">
            {products.map((p) => (
              <li key={p.href}>
                <Link href={p.href} className="group flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between">
                  <span className="text-[16px] font-medium group-hover:text-brand">{p.name}</span>
                  <span className="text-[13.5px] text-[#666]">{p.note}</span>
                </Link>
              </li>
            ))}
          </ul>

          <p className="mt-10 text-[14.5px] leading-[1.95] text-[#555]">
            ご相談は<a href="#contact-form" className="underline underline-offset-4 hover:text-brand">お問い合わせフォーム</a>、または {CONTACT_EMAIL} まで。個人情報の取り扱いは<Link href="/privacy" className="underline underline-offset-4 hover:text-brand">個人情報保護方針</Link>をご覧ください。英語での会社案内は<Link href="/en/faise-japan/about" className="underline underline-offset-4 hover:text-brand">英語サイトの会社紹介</Link>にまとめています。
          </p>
        </div>
      </article>
      <CTA />
    </main>
  )
}
