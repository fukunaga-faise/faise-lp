import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ChevronRight } from 'lucide-react'
import GuideStickyCta from '@/components/GuideStickyCta'
import Nav from '@/components/Nav'
import CTA from '@/components/CTA'
import { renderInline } from '@/components/guide/inline'
import { GUIDE_AUTHOR, clinicGuidePlain, guideBySlug, guides } from '@/lib/clinic-guides'
import { SITE_URL, ORG_ID, FOUNDER_ID, FOUNDER_LINKEDIN_URL } from '@/lib/site'
import FaqList from '@/components/FaqList'
import {
  ArticleCta,
  ArticleImage,
  BackToTop,
  BulletList,
  Callout,
  Checklist,
  DataTable,
  PullQuote,
  RelatedCards,
  SectionHeading,
  StepFlow,
  SubHeading,
  TableOfContents,
  Takeaways,
  proseClass,
} from '@/components/guide/visuals'
import { readingMinutes } from '@/lib/reading-time'

const prose = proseClass('faise')

function rich(text: string) {
  return renderInline(
    text,
    'font-medium text-brand underline decoration-brand/40 underline-offset-4 hover:decoration-brand',
    'font-semibold text-brand-navy bg-brand-tint box-decoration-clone rounded-sm px-0.5',
  )
}

const CTA_COPY = {
  kicker: 'BAZUKURU',
  title: '美容クリニックの集客について相談する',
  body: '成果報酬型集客サービス「バズクル」は、初期費用・キャスティング費・月額固定費0円（広告費はクリニック様負担。成果報酬は成果1件ごとに個別設定）。',
  primary: { href: '#contact-form', label: '無料相談フォームを開く →' },
  secondary: { href: '/clinic', label: '支援内容を見る' },
}

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const g = guideBySlug(params.slug)
  if (!g) return {}
  const path = `/clinic/guide/${g.slug}`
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
      images: [{ url: '/og/clinic.jpg', width: 1200, height: 630, alt: g.h1 }],
    },
    twitter: { card: 'summary_large_image', title: socialTitle, description: g.description, images: ['/og/clinic.jpg'] },
  }
}

export default function GuidePage({ params }: { params: { slug: string } }) {
  const g = guideBySlug(params.slug)
  if (!g) notFound()
  const url = `${SITE_URL}/clinic/guide/${g.slug}`
  const others = guides.filter((o) => o.slug !== g.slug)
  const minutes = readingMinutes(clinicGuidePlain(g), 'ja')
  const mid = Math.floor(g.sections.length / 2)
  const toc = [
    ...g.sections.map((s, i) => ({ id: `s${i + 1}`, text: s.h2 })),
    { id: 'faq', text: 'よくあるご質問' },
  ]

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
        image: `${SITE_URL}/og/clinic.jpg`,
        author: { '@type': 'Person', '@id': FOUNDER_ID, name: GUIDE_AUTHOR.name, jobTitle: GUIDE_AUTHOR.jobTitle, worksFor: { '@id': ORG_ID }, sameAs: [FOUNDER_LINKEDIN_URL] },
        publisher: { '@id': ORG_ID },
        about: { '@id': `${SITE_URL}/clinic#service` },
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
          { '@type': 'ListItem', position: 2, name: '美容クリニックの集客支援', item: `${SITE_URL}/clinic` },
          { '@type': 'ListItem', position: 3, name: '集客ガイド', item: `${SITE_URL}/clinic/guide` },
          { '@type': 'ListItem', position: 4, name: g.h1, item: url },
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
              <Link href="/clinic" className="transition-colors hover:text-brand">美容クリニックの集客支援</Link>
              <ChevronRight size={13} strokeWidth={1.5} aria-hidden="true" />
              <Link href="/clinic/guide" className="transition-colors hover:text-brand">集客ガイド</Link>
            </nav>

            <p className="flex items-center gap-3 font-inter text-[11px] font-medium uppercase tracking-[0.28em] text-brand md:text-[12px]">
              <span className="block h-px w-7 bg-gradient-to-r from-brand-sky to-brand" />
              Clinic Guide
            </p>
            <h1 className="mt-4 text-[clamp(24px,4vw,36px)] font-medium leading-[1.5] tracking-[0.02em]">{g.h1}</h1>
            <p className="mt-4 text-[12.5px] leading-[1.7] tracking-[0.03em] text-[#666]">
              <time dateTime={g.published}>{g.published.replace(/-/g, '.')}</time> 公開
              <span aria-hidden="true"> · </span>
              <time dateTime={g.updated}>{g.updated.replace(/-/g, '.')}</time> 更新
              <span aria-hidden="true"> · </span>
              読了の目安 {minutes}分
              <span aria-hidden="true"> · </span>
              執筆：{GUIDE_AUTHOR.jobTitle}{' '}
              <a href={FOUNDER_LINKEDIN_URL} target="_blank" rel="noopener" className="underline decoration-[#ccc] underline-offset-4 hover:text-brand">{GUIDE_AUTHOR.name}</a>
            </p>
            <p className={`mt-8 ${prose}`}>{rich(g.lead)}</p>

            <Takeaways tone="faise" title="この記事の結論" items={g.summary} />
            <TableOfContents label="目次" items={toc} tone="faise" className="mt-10 lg:hidden" />

            {g.sections.map((s, i) => (
              <section key={s.h2} className="mt-14">
                <SectionHeading tone="faise" n={i + 1} id={`s${i + 1}`}>{s.h2}</SectionHeading>
                {s.body.map((p, j) => <p key={j} className={`mt-5 ${prose}`}>{rich(p)}</p>)}
                {s.image && (
                  <ArticleImage
                    src={s.image.src}
                    alt={s.image.alt}
                    caption={s.image.caption}
                    width={s.image.width}
                    height={s.image.height}
                    creditText={s.image.creditText}
                    creditUrl={s.image.creditUrl}
                    licenseUrl={s.image.licenseUrl}
                  />
                )}
                {s.quote && <PullQuote tone="faise">{s.quote}</PullQuote>}
                {s.callout && <Callout tone="faise" kind={s.callout.kind} title={s.callout.title} text={s.callout.text} items={s.callout.items} />}
                {s.steps && <StepFlow tone="faise" items={s.steps} />}
                {!s.steps && s.list && s.ordered && <StepFlow tone="faise" items={s.list.map((li) => ({ title: li }))} />}
                {s.checklist && <Checklist tone="faise" title={s.checklist.title} items={s.checklist.items} />}
                {s.list && !s.ordered && !s.checklist && <BulletList tone="faise" items={s.list} />}
                {s.table && <DataTable tone="faise" caption={s.table.caption} head={s.table.head} rows={s.table.rows} />}
                {s.subs?.map((sub, k) => (
                  <div key={sub.h3}>
                    <SubHeading tone="faise" id={`s${i + 1}-${k + 1}`}>{sub.h3}</SubHeading>
                    {sub.body.map((p, j) => <p key={j} className={`mt-5 ${prose}`}>{rich(p)}</p>)}
                  </div>
                ))}
                {i === mid && <ArticleCta tone="faise" {...CTA_COPY} placement="article_inline" ctaId="clinic_guide_inline" />}
              </section>
            ))}

            <section id="faq" className="mt-16 scroll-mt-28">
              <SectionHeading tone="faise" n={g.sections.length + 1} id="faq-heading">よくあるご質問</SectionHeading>
              <FaqList items={g.faq} className="mt-2" />
            </section>

            <ArticleCta tone="faise" {...CTA_COPY} placement="article_end" ctaId="clinic_guide_end" />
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
            href: `/clinic/guide/${o.slug}`,
            category: '美容クリニック',
            heading: o.h1,
            cover: <div aria-hidden="true" className="h-1.5 bg-gradient-to-r from-brand-sky to-brand" />,
          }))}
          footer={
            <>
              業種を問わない依頼先の選び方は、<Link href="/guide/choose-marketing-company" className="text-brand underline underline-offset-4">マーケティングを依頼するならどこ？</Link>と<Link href="/guide/marketing-company-types" className="text-brand underline underline-offset-4">マーケティング会社の種類と違い</Link>で解説しています。
            </>
          }
        />
      </article>

      <BackToTop href="#guide-top" label="ページ上部へ戻る" className="bottom-24 md:bottom-5" />
      <GuideStickyCta mode="modal" tone="faise" label="無料で相談する" ctaId="clinic_guide_sticky" />
      <CTA />
    </main>
  )
}
