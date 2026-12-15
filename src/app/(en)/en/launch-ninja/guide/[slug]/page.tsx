import type { Metadata } from 'next'
import fs from 'node:fs'
import path from 'node:path'
import Link from 'next/link'
import Image from 'next/image'
import { display, serif } from '@/lib/jl-fonts-en'
import { notFound } from 'next/navigation'
import ArticleScanForm from '@/components/ArticleScanForm'
import FaqList from '@/components/FaqList'
import GuideStickyCta from '@/components/GuideStickyCta'
import GuideCardPhoto from '@/components/guide/GuideCardPhoto'
import TypographicCover, { coverVariant } from '@/components/guide/TypographicCover'
import { renderInline } from '@/components/guide/inline'
import {
  ArticleCta,
  ArticleImage,
  BackToTop,
  BulletList,
  Callout,
  Checklist,
  CreditText,
  DataTable,
  FactCards,
  FlowDiagram,
  LessonCards,
  PullQuote,
  RelatedCards,
  SectionHeading,
  StepFlow,
  TableOfContents,
  Takeaways,
  proseClass,
} from '@/components/guide/visuals'
import { GuideNav, GuideBreadcrumb, AuthorBox, CaseStudyBlock, GuideFigure, Footer, CONTACT_HREF } from '@/components/views/JapanGuideParts'
import { GUIDE_AUTHOR, GUIDE_BASE, guideCoverAsset, isTypographicCover, japanGuideBySlug, japanGuidePlain, japanGuides, type Guide, type GuideThumbnail } from '@/lib/japan-guides'
import { JAPAN_LAUNCH_PATH_EN } from '@/lib/japan-launch'
import { readingMinutes } from '@/lib/reading-time'
import { SITE_URL, ORG_ID, FOUNDER_ID, FOUNDER_LINKEDIN_URL } from '@/lib/site'

const prose = proseClass('ninja')
const LEGAL_NOTE = 'This guide is general information, not legal advice.'
const headingText = (h2: string) => h2.replace(/^\d+\.\s*/, '')

function enCoverPng(slug: string): string | null {
  const rel = `/images/guide/en/${slug}.png`
  const abs = path.join(process.cwd(), 'public', 'images', 'guide', 'en', `${slug}.png`)
  return fs.existsSync(abs) ? rel : null
}

function inline(text: string) {
  return renderInline(
    text,
    'font-medium text-beni underline decoration-beni/40 underline-offset-4 hover:decoration-beni',
    'font-semibold text-sumi bg-[#F8F1EF] box-decoration-clone rounded-sm px-0.5',
  )
}

const CTA_COPY = {
  kicker: 'LAUNCH NINJA',
  title: 'Looking for a marketing agency in Japan?',
  body: 'LAUNCH NINJA by Faise is a Tokyo-based marketing agency for overseas brands. Tell us about your product, and within 2 business days we’ll send you a free one-page Japan Scan with our honest view on whether Japan is right for you.',
  primary: { href: CONTACT_HREF, label: 'Contact us →' },
  secondary: { href: JAPAN_LAUNCH_PATH_EN, label: 'See how LAUNCH NINJA works' },
}

export function generateStaticParams() {
  return japanGuides.map((g) => ({ slug: g.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const g = japanGuideBySlug(params.slug)
  if (!g) return {}
  const path = `${GUIDE_BASE}/${g.slug}`
  const cover = guideCoverAsset(g)
  return {
    title: { absolute: g.title },
    description: g.description,
    alternates: { canonical: path },
    openGraph: {
      title: g.title,
      description: g.description,
      type: 'article',
      locale: 'en_US',
      url: `${SITE_URL}${path}`,
      siteName: 'Faise Inc.',
      publishedTime: g.published,
      modifiedTime: g.updated,
      images: [{ url: cover.src, width: cover.w, height: cover.h, alt: cover.alt }],
    },
    twitter: { card: 'summary_large_image', title: g.title, description: g.description, images: [cover.src] },
  }
}

const fmtDate = (d: string) => new Date(`${d}T00:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })

function thumbnailLinks(thumb: GuideThumbnail) {
  return [
    { label: thumb.sourceLabel, href: thumb.sourceUrl },
    ...(thumb.licenseLabel && thumb.licenseUrl ? [{ label: thumb.licenseLabel, href: thumb.licenseUrl }] : []),
  ]
}

function CoverThumb({ g }: { g: Guide }) {
  if (isTypographicCover(g.cover)) {
    return (
      <TypographicCover variant={coverVariant(g.slug)}>
        <p className="font-inter text-[10px] font-semibold uppercase tracking-[0.22em] text-beni">Launch Ninja</p>
        <p className="font-mincho text-[15px] font-bold leading-[1.35] text-sumi sm:text-[17px]">{g.h1}</p>
      </TypographicCover>
    )
  }
  const t = guideCoverAsset(g)
  return (
    <span className="relative block aspect-[3/2] bg-[#f3f1ec]">
      <Image src={t.src} alt="" fill sizes="(min-width: 640px) 480px, 100vw" className="object-cover" />
    </span>
  )
}

function Body({ text }: { text: string }) {
  if (text.startsWith(LEGAL_NOTE)) {
    return <Callout tone="ninja" kind="caution" title="Note" text={inline(text)} />
  }
  return <p className={`mt-5 ${prose}`}>{inline(text)}</p>
}

export default function JapanGuidePage({ params }: { params: { slug: string } }) {
  const g = japanGuideBySlug(params.slug)
  if (!g) notFound()
  const url = `${SITE_URL}${GUIDE_BASE}/${g.slug}`
  const others = japanGuides.filter((o) => o.slug !== g.slug).slice(0, 4)
  const cover = guideCoverAsset(g)
  const minutes = readingMinutes(japanGuidePlain(g), 'en')
  const mid = Math.floor(g.sections.length / 2)
  const typed = isTypographicCover(g.cover)
  const ogImage = enCoverPng(g.slug)
  const summaryVariant = g.summaryVariant === 'cards' ? 'cards' : 'list'

  const toc = [
    ...g.sections.map((s, i) => ({ id: `s${i + 1}`, text: headingText(s.h2) })),
    ...(g.closing ? [{ id: 'closing', text: g.closing.title ?? 'Key takeaways' }] : []),
    { id: 'faq', text: 'FAQ' },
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
        inLanguage: 'en',
        datePublished: g.published,
        dateModified: g.updated,
        image: `${SITE_URL}${cover.src}`,
        author: { '@type': 'Person', '@id': FOUNDER_ID, name: GUIDE_AUTHOR.name, jobTitle: GUIDE_AUTHOR.jobTitle, worksFor: { '@id': ORG_ID }, url: `${SITE_URL}/en/launch-ninja/founder`, sameAs: [FOUNDER_LINKEDIN_URL] },
        publisher: { '@id': ORG_ID },
        about: { '@id': `${SITE_URL}${JAPAN_LAUNCH_PATH_EN}#service` },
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
          { '@type': 'ListItem', position: 1, name: 'LAUNCH NINJA by Faise', item: `${SITE_URL}${JAPAN_LAUNCH_PATH_EN}` },
          { '@type': 'ListItem', position: 2, name: 'Guides', item: `${SITE_URL}${GUIDE_BASE}` },
          { '@type': 'ListItem', position: 3, name: g.h1, item: url },
        ],
      },
    ],
  }

  return (
    <main className={`${display.variable} ${serif.variable} bg-white text-[#111]`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <GuideNav />

      <article id="guide-top" className="pt-28 pb-8 md:pt-36">
        <div className="mx-auto grid w-full max-w-[1100px] gap-x-12 px-5 md:px-8 lg:grid-cols-[minmax(0,720px)_232px] lg:justify-center">
          <div className="min-w-0">
            <GuideBreadcrumb current={g.h1} />

            <p className="flex items-center gap-3 font-inter text-[11px] font-semibold uppercase tracking-[0.28em] text-beni md:text-[12px]">
              <span className="block h-px w-7 bg-beni/50" />
              Japan Guide
            </p>

            {g.thumbnail || ogImage ? (
              <h1 className="mt-5 font-mincho text-[clamp(26px,4.2vw,40px)] font-bold leading-[1.3]">{g.h1}</h1>
            ) : typed ? (
              <TypographicCover variant={coverVariant(g.slug)} className="mt-6">
                <p className="font-inter text-[11px] font-semibold uppercase tracking-[0.28em] text-beni">Launch Ninja</p>
                <h1 className="max-w-[18em] font-mincho text-[clamp(26px,4vw,40px)] font-bold leading-[1.25] text-sumi">{g.h1}</h1>
                <p className="font-inter text-[11px] font-medium uppercase tracking-[0.2em] text-sumi/60">Japan Guide · Faise</p>
              </TypographicCover>
            ) : (
              <>
                <h1 className="mt-5 font-mincho text-[clamp(26px,4.2vw,40px)] font-bold leading-[1.3]">{g.h1}</h1>
                {typeof g.cover === 'string' && <GuideFigure img={g.cover} priority />}
              </>
            )}

            <p className="mt-5 text-[13px] leading-[1.7] text-[#666]">
              Published <time dateTime={g.published}>{fmtDate(g.published)}</time>
              <span aria-hidden="true"> · </span>
              Updated <time dateTime={g.updated}>{fmtDate(g.updated)}</time>
              <span aria-hidden="true"> · </span>
              {minutes} min read
              <span aria-hidden="true"> · </span>
              By <a href={FOUNDER_LINKEDIN_URL} target="_blank" rel="noopener" className="underline decoration-[#ccc] underline-offset-4 hover:text-beni">{GUIDE_AUTHOR.name}</a>, {GUIDE_AUTHOR.jobTitle}
            </p>

            {g.thumbnail ? (
              <figure className="mt-7">
                <div className="relative aspect-[16/9] overflow-hidden rounded-md border border-[#e6e4df] bg-[#f3f1ec]">
                  <Image src={g.thumbnail.src} alt={g.thumbnail.alt} fill priority sizes="(min-width: 1024px) 720px, 100vw" className="object-cover" />
                </div>
                <figcaption className="mt-2 text-[12px] leading-[1.6] text-[#888]">
                  <CreditText text={g.thumbnail.credit} links={thumbnailLinks(g.thumbnail)} />
                </figcaption>
              </figure>
            ) : ogImage ? (
              <img
                src={ogImage}
                alt={g.h1}
                width={1200}
                height={630}
                fetchPriority="high"
                className="mt-7 aspect-[1200/630] w-full rounded-md border border-[#e6e4df] object-cover"
              />
            ) : null}

            <p className={`mt-8 ${prose}`}>{inline(g.lead)}</p>
            <Takeaways tone="ninja" title="Key takeaways" items={g.summary.map((t) => inline(t))} variant={summaryVariant} />
            <TableOfContents label="Contents" items={toc} tone="ninja" collapsible className="mt-10 lg:hidden" />

            {g.sections.map((s, i) => (
              <section key={s.h2} className="mt-14">
                <SectionHeading tone="ninja" n={i + 1} id={`s${i + 1}`}>{headingText(s.h2)}</SectionHeading>
                {s.body.map((p, j) => <Body key={j} text={p} />)}
                {s.facts && <FactCards tone="ninja" caption={s.facts.caption} items={s.facts.items} />}
                {s.quote && <PullQuote tone="ninja">{inline(s.quote)}</PullQuote>}
                {s.callout && (
                  <Callout
                    tone="ninja"
                    kind={s.callout.kind}
                    title={s.callout.title}
                    text={s.callout.text ? inline(s.callout.text) : undefined}
                    items={s.callout.items?.map((li) => inline(li))}
                  />
                )}
                {s.steps && <StepFlow tone="ninja" items={s.steps.map((step) => ({ title: inline(step.title), text: step.text ? inline(step.text) : undefined }))} />}
                {s.flow && <FlowDiagram tone="ninja" caption={s.flow.caption} items={s.flow.items.map((step) => ({ title: inline(step.title), text: step.text ? inline(step.text) : undefined }))} />}
                {!s.steps && s.list && s.ordered && <StepFlow tone="ninja" items={s.list.map((li) => ({ title: inline(li) }))} />}
                {s.checklist && <Checklist tone="ninja" title={s.checklist.title} items={s.checklist.items.map((li) => inline(li))} />}
                {s.list && !s.ordered && !s.checklist && <BulletList tone="ninja" items={s.list.map((li) => inline(li))} />}
                {s.lessons && <LessonCards tone="ninja" caption={s.lessons.caption} items={s.lessons.items.map((lesson) => ({ title: inline(lesson.title), text: inline(lesson.text) }))} />}
                {s.table && <DataTable tone="ninja" caption={s.table.caption} head={s.table.head} rows={s.table.rows} />}
                {s.takeaways && (
                  <Takeaways
                    tone="ninja"
                    title={s.takeaways.title ?? 'Key takeaways'}
                    items={s.takeaways.items.map((t) => inline(t))}
                    variant={s.takeaways.variant === 'cards' ? 'cards' : 'list'}
                    headingId={`s${i + 1}-takeaways`}
                  />
                )}
                {s.caseStudy && <CaseStudyBlock />}
                {s.figure && <GuideFigure img={s.figure.img} caption={s.figure.caption} />}
                {s.images?.map((img) => (
                  <ArticleImage key={img.src} src={img.src} alt={img.alt} caption={img.caption} width={img.width} height={img.height} creditText={img.creditText} creditUrl={img.creditUrl} licenseUrl={img.licenseUrl} />
                ))}
                {s.image && <ArticleImage src={s.image.src} alt={s.image.alt} caption={s.image.caption} width={s.image.width} height={s.image.height} creditText={s.image.creditText} creditUrl={s.image.creditUrl} licenseUrl={s.image.licenseUrl} />}
                {i === mid && <ArticleCta tone="ninja" {...CTA_COPY} placement="article_inline" ctaId="en_guide_inline" />}
              </section>
            ))}

            {g.closing && (
              <Takeaways
                tone="ninja"
                title={g.closing.title ?? 'Key takeaways'}
                items={g.closing.items.map((t) => inline(t))}
                variant={g.closing.variant ?? summaryVariant}
                headingId="closing"
              />
            )}

            <section id="faq" className="mt-16 scroll-mt-28">
              <SectionHeading tone="ninja" n={g.sections.length + 1} id="faq-heading">Frequently asked questions</SectionHeading>
              <FaqList items={g.faq} className="mt-4" qClass="text-beni" />
            </section>

            <ArticleCta tone="ninja" {...CTA_COPY} placement="article_end" ctaId="en_guide_end" />
            <ArticleScanForm slug={g.slug} />
            <AuthorBox />
          </div>

          <aside className="hidden lg:block">
            <div className="sticky top-24">
              <TableOfContents label="Contents" items={toc} tone="ninja" />
            </div>
          </aside>
        </div>

        <RelatedCards
          tone="ninja"
          title="More guides"
          items={others.map((o) => ({
            href: `${GUIDE_BASE}/${o.slug}`,
            heading: o.h1,
            category: o.thumbnail ? 'LAUNCH NINJA' : undefined,
            cover: o.thumbnail ? <GuideCardPhoto src={o.thumbnail.src} sizes="(min-width: 640px) 480px, 100vw" /> : <CoverThumb g={o} />,
          }))}
          footer={<Link href={GUIDE_BASE} className="font-medium text-beni underline underline-offset-4">All guides</Link>}
        />
      </article>

      <BackToTop href="#guide-top" label="Back to top" className="bottom-24 md:bottom-5" />
      <GuideStickyCta mode="anchor" tone="ninja" href="#article-scan" label="Free Japan Scan" ctaId="en_guide_sticky" />
      <Footer />
    </main>
  )
}
