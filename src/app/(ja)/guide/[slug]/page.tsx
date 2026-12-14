import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ChevronRight } from 'lucide-react'
import type { ReactNode } from 'react'
import Nav from '@/components/Nav'
import CTA from '@/components/CTA'
import GuideStickyCta from '@/components/GuideStickyCta'
import FaqList from '@/components/FaqList'
import GuideFigure from '@/components/guide/Figures'
import { renderInline } from '@/components/guide/inline'
import {
  ArticleCta,
  ArticleImage,
  BackToTop,
  BulletList,
  Callout,
  Checklist,
  DataTable,
  FactCards,
  FlowDiagram,
  LessonCards,
  PullQuote,
  RelatedCards,
  SectionHeading,
  StepFlow,
  SubHeading,
  TableOfContents,
  Takeaways,
  proseClass,
} from '@/components/guide/visuals'
import { GUIDE_AUTHOR } from '@/lib/clinic-guides'
import { MARKETING_GUIDE_BASE as BASE, marketingGuideBySlug, marketingGuidePlain, marketingGuides, type Block, type CtaTopic } from '@/lib/marketing-guides'
import { readingMinutes } from '@/lib/reading-time'
import { SITE_URL, ORG_ID, FOUNDER_ID, FOUNDER_LINKEDIN_URL } from '@/lib/site'

const prose = proseClass('faise')

const contact = { href: '#contact-form', label: '無料で相談する →' }

// 件名に合わせて既存のサービスページへつなぐ。数字はサイトに既にある料金条件だけ。
const TOPIC_CTA: Record<CtaTopic, { kicker: string; title: string; body: string; primary: { href: string; label: string }; secondary: { href: string; label: string } }> = {
  general: {
    kicker: 'CONTACT',
    title: 'マーケティングのご相談は、株式会社Faiseへ',
    body: '戦略・コンセプト設計、広告制作、インフルエンサーマーケティング、SNS運用、広告運用を、戦略から実行まで一貫して支援します。一部のサービスだけのご相談も可能です。お問い合わせから2営業日以内にご連絡します。',
    primary: contact,
    secondary: { href: '/#service', label: '支援内容を見る' },
  },
  clinic: {
    kicker: 'CLINIC',
    title: '美容クリニックの集客は、キレイキャストとバズクルへ',
    body: '美容クリニック向けに、インフルエンサーキャスティング「キレイキャスト」と、成果報酬型の集客サービス「バズクル」を提供しています。バズクルは初期費用・キャスティング費・月額固定費が0円で、広告費はクリニック様のご負担、成果報酬は成果1件ごとに個別に設定します。',
    primary: contact,
    secondary: { href: '/clinic', label: 'バズクルのページを見る' },
  },
  tourism: {
    kicker: 'TOURISM',
    title: '観光・施設のPRは、グループキャスティング割へ',
    body: '宿泊施設・レジャー施設・自治体・観光協会向けに、仲の良いインフルエンサー複数組を同じ旅に招き、それぞれのInstagramで発信してもらうサービスです。1組ずつ個別に招く場合と比べて、費用は1/3以下です。',
    primary: contact,
    secondary: { href: '/group-casting', label: 'グループキャスティング割を見る' },
  },
  overseas: {
    kicker: 'JAPAN LAUNCH',
    title: '海外ブランドの日本進出は、LAUNCH NINJAへ',
    body: '海外ブランドの日本進出を、日本語での伝え直し、インフルエンサー、広告、販売の支援としてご相談いただけます。日本語の案内は Japan Launch、英語の案内は LAUNCH NINJA です。無料の Japan Fit Check は、2営業日以内にご連絡します。',
    primary: contact,
    secondary: { href: '/japan-launch', label: '日本進出支援を見る' },
  },
}

export function generateStaticParams() {
  return marketingGuides.map((g) => ({ slug: g.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const g = marketingGuideBySlug(params.slug)
  if (!g) return {}
  const path = `${BASE}/${g.slug}`
  const socialTitle = g.seoTitle ?? g.title
  const documentTitle = g.seoTitle ?? `${g.title} | 株式会社Faise`
  return {
    title: { absolute: documentTitle },
    description: g.description,
    alternates: { canonical: path },
    openGraph: {
      title: socialTitle,
      description: g.description,
      type: 'article',
      locale: 'ja_JP',
      url: `${SITE_URL}${path}`,
      siteName: '株式会社Faise',
      publishedTime: g.published,
      modifiedTime: g.updated,
      images: [{ url: g.eyecatch, width: 1200, height: 630, alt: g.h1 }],
    },
    twitter: { card: 'summary_large_image', title: socialTitle, description: g.description, images: [g.eyecatch] },
  }
}

function rich(text: string): ReactNode[] {
  return renderInline(
    text,
    'font-medium text-brand underline decoration-brand/40 underline-offset-4 hover:decoration-brand',
    'font-semibold text-brand-navy bg-brand-tint box-decoration-clone rounded-sm px-0.5',
  )
}

function BlockView({ b, id }: { b: Block; id?: string }) {
  switch (b.t) {
    case 'p':
      return <p className={`mt-5 ${prose}`}>{rich(b.text)}</p>
    case 'h3':
      return <SubHeading id={id} tone="faise">{b.text}</SubHeading>
    case 'ul':
      return <BulletList tone="faise" items={b.items.map((li) => rich(li))} />
    case 'ol':
      return <StepFlow tone="faise" items={b.items.map((li) => ({ title: rich(li) }))} />
    case 'steps':
      return <StepFlow tone="faise" caption={b.caption} items={b.items.map((s) => ({ title: rich(s.title), text: s.text ? rich(s.text) : undefined }))} />
    case 'table':
      return <DataTable tone="faise" caption={b.caption} head={b.head} rows={b.rows} />
    case 'fig':
      return <GuideFigure id={b.id} caption={b.caption} />
    case 'image':
      return <ArticleImage src={b.src} alt={b.alt} caption={b.caption} width={b.width} height={b.height} creditText={b.creditText} creditUrl={b.creditUrl} licenseUrl={b.licenseUrl} />
    case 'point':
      return <Callout tone="faise" kind="point" title={b.title} items={b.items.map((li) => rich(li))} />
    case 'note':
      return <Callout tone="faise" kind="caution" title={b.title} text={rich(b.text)} />
    case 'caution':
      return <Callout tone="faise" kind="caution" title={b.title} text={b.text ? rich(b.text) : undefined} items={b.items?.map((li) => rich(li))} />
    case 'tip':
      return <Callout tone="faise" kind="tip" title={b.title} text={b.text ? rich(b.text) : undefined} items={b.items?.map((li) => rich(li))} />
    case 'check':
      return <Checklist tone="faise" title={b.title} items={b.items.map((li) => rich(li))} />
    case 'quote':
      return <PullQuote tone="faise">{rich(b.text)}</PullQuote>
    case 'facts':
      return <FactCards tone="faise" caption={b.caption} items={b.items.map((f) => ({ value: rich(f.value), label: rich(f.label), source: f.source, href: f.href }))} />
    case 'flow':
      return <FlowDiagram tone="faise" caption={b.caption} items={b.items.map((s) => ({ title: rich(s.title), text: s.text ? rich(s.text) : undefined }))} />
    case 'lessons':
      return <LessonCards tone="faise" caption={b.caption} items={b.items.map((s) => ({ title: rich(s.title), text: rich(s.text) }))} />
    case 'summary':
      return <Takeaways tone="faise" title={b.title ?? 'まとめ'} items={b.items.map((t) => rich(t))} variant={b.variant === 'cards' ? 'cards' : 'list'} headingId="article-summary" />
  }
}

const dotDate = (d: string) => d.replace(/-/g, '.')

export default function GuidePage({ params }: { params: { slug: string } }) {
  const g = marketingGuideBySlug(params.slug)
  if (!g) notFound()
  const url = `${SITE_URL}${BASE}/${g.slug}`
  const others = marketingGuides.filter((o) => o.slug !== g.slug)
  const minutes = readingMinutes(marketingGuidePlain(g), 'ja')
  const mid = Math.floor(g.sections.length / 2)
  const topic = g.ctaTopic ?? 'general'
  const cta = TOPIC_CTA[topic]

  const toc = [
    ...g.sections.map((s, i) => ({
      id: `s${i + 1}`,
      text: s.h2,
      children: s.blocks.flatMap((b, j) => (b.t === 'h3' ? [{ id: `s${i + 1}-${j}`, text: b.text }] : [])),
    })),
    ...(g.closing ? [{ id: 'closing', text: g.closing.title ?? 'まとめ' }] : []),
    { id: 'faq', text: 'よくあるご質問' },
  ]
  const summaryVariant = g.summaryVariant === 'cards' ? 'cards' : 'list'

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': `${url}#article`,
        headline: g.h1,
        description: g.description,
        url,
        mainEntityOfPage: url,
        inLanguage: 'ja',
        datePublished: g.published,
        dateModified: g.updated,
        image: `${SITE_URL}${g.eyecatch}`,
        articleSection: g.category,
        author: { '@type': 'Person', '@id': FOUNDER_ID, name: GUIDE_AUTHOR.name, jobTitle: GUIDE_AUTHOR.jobTitle, worksFor: { '@id': ORG_ID }, sameAs: [FOUNDER_LINKEDIN_URL] },
        publisher: { '@id': ORG_ID },
        about: { '@id': ORG_ID },
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        mainEntity: g.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'ホーム', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'マーケティングガイド', item: `${SITE_URL}${BASE}` },
          { '@type': 'ListItem', position: 3, name: g.h1, item: url },
        ],
      },
    ],
  }

  return (
    <main className="bg-white text-[#111]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Nav base="/" />

      <article id="guide-top" className="pt-24 pb-8 md:pt-32">
        <div className="mx-auto grid w-full max-w-[1100px] gap-x-12 px-5 md:px-8 lg:grid-cols-[minmax(0,720px)_232px] lg:justify-center">
          <div className="min-w-0">
            <nav aria-label="breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-[12.5px] tracking-[0.04em] text-[#777]">
              <Link href="/" className="transition-colors hover:text-brand">ホーム</Link>
              <ChevronRight size={13} strokeWidth={1.5} aria-hidden="true" />
              <Link href={BASE} className="transition-colors hover:text-brand">マーケティングガイド</Link>
              <ChevronRight size={13} strokeWidth={1.5} aria-hidden="true" />
              <span aria-current="page" className="text-[#111]">{g.category}</span>
            </nav>

            <p className="inline-block rounded-full bg-brand-tint px-3 py-1 text-[12px] font-medium tracking-[0.06em] text-brand">{g.category}</p>
            <h1 className="mt-4 text-[clamp(24px,4vw,36px)] font-medium leading-[1.5] tracking-[0.02em]">{g.h1}</h1>

            <div className="mt-5 flex items-center gap-3">
              <img src="/images/founder.jpg" alt="" width={40} height={40} className="h-10 w-10 rounded-full object-cover" />
              <p className="text-[12.5px] leading-[1.7] tracking-[0.03em] text-[#666]">
                執筆：<a href={FOUNDER_LINKEDIN_URL} target="_blank" rel="noopener" className="font-medium text-[#333] hover:text-brand">{GUIDE_AUTHOR.name}</a>（{GUIDE_AUTHOR.jobTitle}）
                <br />
                <time dateTime={g.published}>{dotDate(g.published)}</time> 公開
                <span aria-hidden="true"> · </span>
                <time dateTime={g.updated}>{dotDate(g.updated)}</time> 更新
                <span aria-hidden="true"> · </span>
                読了の目安 {minutes}分
              </p>
            </div>

            <img
              src={g.eyecatch}
              alt={g.h1}
              width={1200}
              height={630}
              fetchPriority="high"
              className="mt-7 aspect-[1200/630] w-full rounded-md border border-[#eceef3] object-cover"
            />

            {g.lead.map((p, i) => (
              <p key={i} className={`mt-6 ${prose}`}>{rich(p)}</p>
            ))}

            <Takeaways tone="faise" title="この記事の結論" items={g.summary.map((t) => rich(t))} variant={summaryVariant} />

            <TableOfContents label="目次" items={toc} tone="faise" collapsible className="mt-10 lg:hidden" />

            {g.sections.map((s, i) => (
              <section key={s.h2} className="mt-14 scroll-mt-28">
                <SectionHeading tone="faise" n={i + 1} id={`s${i + 1}`}>{s.h2}</SectionHeading>
                {s.blocks.map((b, j) => <BlockView key={j} b={b} id={b.t === 'h3' ? `s${i + 1}-${j}` : undefined} />)}
                {i === mid && <ArticleCta tone="faise" {...cta} placement="article_inline" ctaId={`guide_${topic}_inline`} />}
              </section>
            ))}

            {g.closing && (
              <Takeaways
                tone="faise"
                title={g.closing.title ?? 'まとめ'}
                items={g.closing.items.map((t) => rich(t))}
                variant={g.closing.variant ?? summaryVariant}
                headingId="closing"
              />
            )}

            <section id="faq" className="mt-16 scroll-mt-28">
              <SectionHeading tone="faise" n={g.sections.length + 1} id="faq-heading">よくあるご質問</SectionHeading>
              <FaqList items={g.faq} className="mt-2" />
            </section>

            <ArticleCta tone="faise" {...cta} placement="article_end" ctaId={`guide_${topic}_end`} />

            <aside aria-label="執筆者" className="mt-12 flex flex-col gap-5 rounded-md border border-[#e6e9f0] p-6 sm:flex-row">
              <img src="/images/founder.jpg" alt={GUIDE_AUTHOR.name} width={96} height={96} className="h-24 w-24 shrink-0 rounded-full object-cover" />
              <div>
                <p className="text-[12px] tracking-[0.1em] text-[#888]">この記事を書いた人</p>
                <p className="mt-1 text-[17px] font-medium">{GUIDE_AUTHOR.name}<span className="ml-2 text-[12.5px] font-normal text-[#666]">{GUIDE_AUTHOR.jobTitle}</span></p>
                <p className="mt-2.5 text-[13.5px] leading-[1.9] text-[#555]">ソニー株式会社（2021–2023）、株式会社刀（2023–2025）を経て、2025年に株式会社Faiseを設立。テーマパークや集客施設、美容クリニック、EC、海外ブランドの日本展開など、BtoCの事業のマーケティングを戦略から実行まで手がける。</p>
                <p className="mt-3 border-t border-[#eee] pt-3 text-[13px] leading-[1.85] text-[#555]">
                  <span className="font-medium text-brand-navy">株式会社Faise</span>
                  <br />
                  東京都品川区大井4-18-25　／　設立 2025年12月
                  <br />
                  戦略・コンセプト設計、広告制作、インフルエンサーマーケティング、SNS運用、広告運用。
                </p>
                <a href={FOUNDER_LINKEDIN_URL} target="_blank" rel="noopener" className="mt-2 inline-block text-[13px] font-medium text-brand hover:underline">LinkedIn →</a>
              </div>
            </aside>
          </div>

          <aside className="hidden lg:block">
            <div className="sticky top-24">
              <TableOfContents label="目次" items={toc} tone="faise" />
            </div>
          </aside>
        </div>

        <RelatedCards
          title="あわせて読みたい"
          items={others.map((o) => ({
            href: `${BASE}/${o.slug}`,
            category: o.category,
            heading: o.h1,
            cover: <img src={o.eyecatch} alt="" width={1200} height={630} loading="lazy" decoding="async" className="aspect-[1200/630] w-full object-cover" />,
          }))}
          footer={
            <>
              美容クリニックの方は<Link href="/clinic/guide" className="text-brand underline underline-offset-4">美容クリニックの集客ガイド</Link>もご覧ください。
            </>
          }
        />
      </article>

      <BackToTop href="#guide-top" label="ページ上部へ戻る" className="bottom-24 md:bottom-5" />
      <GuideStickyCta mode="modal" tone="faise" label="無料で相談する" ctaId={`guide_${topic}_sticky`} />
      <CTA />
    </main>
  )
}
