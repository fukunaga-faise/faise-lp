import { zhAlternates, type ZhLocale } from '@/lib/zh-paths'
import { zhLocalGuide } from '@/lib/zh/local-guides'
import { Fragment, type ReactNode } from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import ArticleScanForm from '@/components/ArticleScanForm'
import FaqList from '@/components/FaqList'
import GuideStickyCta from '@/components/GuideStickyCta'
import GuideCardPhoto from '@/components/guide/GuideCardPhoto'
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
import { GuideNav, GuideBreadcrumb, AuthorBox, CaseStudyBlock, GuideFigure, Footer, MoreDetails, SectionPhotos } from '@/components/views/JapanGuideParts'
import { GUIDE_AUTHOR, GUIDE_BASE, guideCoverAsset, japanGuideBySlug, japanGuidePlain, japanGuides, splitSectionBody, type Guide, type GuideBlockKey, type GuideSection, type GuideThumbnail } from '@/lib/japan-guides'
import { guidePhoto, nextGuides } from '@/lib/guide-goals'
import { BRAND, BOOK_HREF, CTA, LP_PATH } from '@/lib/faise-tokyo'
import { readingMinutes } from '@/lib/reading-time'
import { SITE_URL, ORG_ID, FOUNDER_ID, FOUNDER_LINKEDIN_URL } from '@/lib/site'

const prose = proseClass('ninja')
const LEGAL_NOTE = 'This guide is general information, not legal advice.'
const headingText = (h2: string) => h2.replace(/^\d+\.\s*/, '')

function inline(text: string) {
  return renderInline(
    text,
    'font-medium text-beni underline decoration-beni/40 underline-offset-4 hover:decoration-beni',
    'font-semibold text-ink',
  )
}

const CTA_COPY = {
  kicker: '',
  title: 'Planning to sell in Japan?',
  body: 'Tell us about your brand and what you’d like to do. Our Tokyo team replies within 2 business days.',
  primary: { href: BOOK_HREF, label: CTA.contact },
  secondary: { href: LP_PATH, label: 'See how Faise Japan works' },
}

export function generateStaticParams() {
  return japanGuides.map((g) => ({ slug: g.slug }))
}

// params.l は中国語ページからだけ渡される。その地域だけの記事（zh/local-guides.ts）も引く
type Params = { params: { slug: string; l?: ZhLocale } }
const guideFor = ({ slug, l }: Params['params']) => zhLocalGuide(slug, l) ?? japanGuideBySlug(slug)

export function generateMetadata({ params }: Params): Metadata {
  const g = guideFor(params)
  if (!g) return {}
  const path = `${GUIDE_BASE}/${g.slug}`
  const cover = guideCoverAsset(g)
  return {
    title: { absolute: g.title },
    description: g.description,
    alternates: { canonical: path, languages: zhAlternates(path) },
    openGraph: {
      title: g.title,
      description: g.description,
      type: 'article',
      locale: 'en_US',
      url: `${SITE_URL}${path}`,
      siteName: BRAND,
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
    ...(thumb.sourceLabel && thumb.sourceUrl ? [{ label: thumb.sourceLabel, href: thumb.sourceUrl }] : []),
    ...(thumb.licenseLabel && thumb.licenseUrl ? [{ label: thumb.licenseLabel, href: thumb.licenseUrl }] : []),
  ]
}

function Body({ text }: { text: string }) {
  if (text.startsWith(LEGAL_NOTE)) {
    return <Callout tone="ninja" kind="caution" title="Note" text={inline(text)} />
  }
  return <p className={`mt-5 ${prose}`}>{inline(text)}</p>
}

// 要点は1段大きく出す。「Short answer:」と全文の太字は、要点だけになった今は不要なので外す
const gistText = (t: string) => {
  const m = t.match(/^\*\*Short answer: ([\s\S]*?)\*\*/i)
  return m ? m[1].charAt(0).toUpperCase() + m[1].slice(1) + t.slice(m[0].length) : t
}

// 出典の節は、見出しごと閉じておく。並びと番号は変えない
const isSources = (s: GuideSection) => /^(\d+\.\s*)?(sources|資料來源)/i.test(s.h2) && !!s.list

function NoteBox({ c }: { c: NonNullable<GuideSection['callout']> }) {
  return <Callout tone="ninja" kind={c.kind} title={c.title} text={c.text ? inline(c.text) : undefined} items={c.items?.map((li) => inline(li))} />
}

// 1つの節の中身。見せるのは「要点 → 写真 → 図や表を2つまで」。残りと詳しい文章は「Read the details」に入れる
const MAX_BLOCKS = 2
function SectionContent({ s, id }: { s: GuideSection; id: string }) {
  const { open, more, pinned } = splitSectionBody(s)
  const blocks: { key: GuideBlockKey; node: ReactNode }[] = []
  const add = (key: GuideBlockKey, node: ReactNode) => blocks.push({ key, node })
  if (s.facts) add('facts', <FactCards tone="ninja" caption={s.facts.caption} items={s.facts.items} />)
  if (s.flow) add('flow', <FlowDiagram tone="ninja" caption={s.flow.caption} items={s.flow.items.map((x) => ({ title: inline(x.title), text: x.text ? inline(x.text) : undefined }))} />)
  if (s.steps) add('steps', <StepFlow tone="ninja" items={s.steps.map((x) => ({ title: inline(x.title), text: x.text ? inline(x.text) : undefined }))} />)
  if (!s.steps && s.list && s.ordered) add('list', <StepFlow tone="ninja" items={s.list.map((li) => ({ title: inline(li) }))} />)
  if (s.lessons) add('lessons', <LessonCards tone="ninja" caption={s.lessons.caption} items={s.lessons.items.map((x) => ({ title: inline(x.title), text: inline(x.text) }))} />)
  if (s.checklist) add('checklist', <Checklist tone="ninja" title={s.checklist.title} items={s.checklist.items.map((li) => inline(li))} />)
  if (s.list && !s.ordered && !s.checklist) add('list', <BulletList tone="ninja" items={s.list.map((li) => inline(li))} />)
  if (s.table) add('table', <DataTable tone="ninja" caption={s.table.caption} head={s.table.head} rows={s.table.rows} />)
  if (s.takeaways) add('takeaways', <Takeaways tone="ninja" title={s.takeaways.title ?? 'Key takeaways'} items={s.takeaways.items.map((x) => inline(x))} variant={s.takeaways.variant === 'cards' ? 'cards' : 'list'} headingId={`${id}-takeaways`} />)

  // 教訓カードと表が両方ある節は、表が同じ内容の言い換えなので閉じる。記事側の fold が優先
  const fold: GuideBlockKey[] = s.fold ?? (s.lessons && s.table ? ['table'] : [])
  const shown = blocks.filter((b) => !fold.includes(b.key)).slice(0, MAX_BLOCKS)
  const rest = blocks.filter((b) => !shown.includes(b))
  // 注意の囲みは隠さない。ポイントやヒントの囲みと引用は、ほかに図や表があれば閉じる
  const boxOpen = !!s.callout && (s.callout.kind === 'caution' || shown.length === 0)
  const quoteOpen = !!s.quote && shown.length === 0 && !s.photos
  const hasMore = more.length > 0 || rest.length > 0 || (!!s.callout && !boxOpen) || (!!s.quote && !quoteOpen)
  return (
    <>
      {open.map((p, j) => (j === 0 ? <p key={j} className="mt-5 text-[18px] leading-[1.7] text-ink md:text-[19px]">{inline(gistText(p))}</p> : <Body key={j} text={p} />))}
      <SectionPhotos photos={s.photos} />
      {s.figure && <GuideFigure img={s.figure.img} caption={s.figure.caption} />}
      {s.images?.map((img) => (
        <ArticleImage key={img.src} src={img.src} alt={img.alt} caption={img.caption} width={img.width} height={img.height} creditText={img.creditText} creditUrl={img.creditUrl} licenseUrl={img.licenseUrl} />
      ))}
      {s.image && <ArticleImage src={s.image.src} alt={s.image.alt} caption={s.image.caption} width={s.image.width} height={s.image.height} creditText={s.image.creditText} creditUrl={s.image.creditUrl} licenseUrl={s.image.licenseUrl} />}
      {pinned.map((p, j) => <Body key={j} text={p} />)}
      {quoteOpen && s.quote && <PullQuote tone="ninja">{inline(s.quote)}</PullQuote>}
      {shown.map((b) => <Fragment key={b.key}>{b.node}</Fragment>)}
      {boxOpen && s.callout && <NoteBox c={s.callout} />}
      {hasMore && (
        <MoreDetails label="Read the details">
          {more.map((p, j) => <Body key={j} text={gistText(p)} />)}
          {!quoteOpen && s.quote && <PullQuote tone="ninja">{inline(s.quote)}</PullQuote>}
          {!boxOpen && s.callout && <NoteBox c={s.callout} />}
          {rest.map((b) => <Fragment key={b.key}>{b.node}</Fragment>)}
        </MoreDetails>
      )}
    </>
  )
}

// 読了時間は、開かなくても見える文章で数える（FAQ と出典は閉じているので除く）
function visiblePlain(g: Guide) {
  return japanGuidePlain({
    ...g,
    faq: [],
    sections: g.sections.filter((s) => !isSources(s)).map((s) => {
      const { open, pinned } = splitSectionBody(s)
      return { ...s, gist: undefined, body: [...open, ...pinned] }
    }),
  })
}

export default function JapanGuidePage({ params }: Params) {
  const g = guideFor(params)
  if (!g) notFound()
  const url = `${SITE_URL}${GUIDE_BASE}/${g.slug}`
  const others = nextGuides(g)
  const cover = guideCoverAsset(g)
  const minutes = readingMinutes(visiblePlain(g), zhLocalGuide(g.slug, params.l) ? 'ja' : 'en')
  const mid = Math.floor(g.sections.length / 2)
  const photo = guidePhoto(g)
  const summaryVariant = g.summaryVariant === 'cards' ? 'cards' : 'list'

  const toc = [
    ...g.sections.map((s, i) => ({ id: `s${i + 1}`, text: headingText(s.h2) })),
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
        author: { '@type': 'Person', '@id': FOUNDER_ID, name: GUIDE_AUTHOR.name, jobTitle: GUIDE_AUTHOR.jobTitle, worksFor: { '@id': ORG_ID }, url: `${SITE_URL}/en/faise-japan/founder`, sameAs: [FOUNDER_LINKEDIN_URL] },
        publisher: { '@id': ORG_ID },
        about: { '@id': `${SITE_URL}${LP_PATH}#service` },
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
          { '@type': 'ListItem', position: 1, name: BRAND, item: `${SITE_URL}${LP_PATH}` },
          { '@type': 'ListItem', position: 2, name: 'Insights', item: `${SITE_URL}${GUIDE_BASE}` },
          { '@type': 'ListItem', position: 3, name: g.h1, item: url },
        ],
      },
    ],
  }

  return (
    <main id="main" className="bg-white text-ink">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <GuideNav />

      <article id="guide-top" className="pt-28 pb-8 md:pt-36">
        <div className="mx-auto grid w-full max-w-[1100px] gap-x-12 px-5 md:px-8 lg:grid-cols-[minmax(0,720px)_232px] lg:justify-center">
          <div className="min-w-0">
            <GuideBreadcrumb current={g.h1} />

            <h1 className="text-balance text-[clamp(32px,4.4vw,54px)] font-head leading-[1.08]">{g.h1}</h1>

            <p className="mt-5 text-[13px] leading-[1.7] text-[#666]">
              Published <time dateTime={g.published}>{fmtDate(g.published)}</time>
              <span aria-hidden="true"> · </span>
              Updated <time dateTime={g.updated}>{fmtDate(g.updated)}</time>
              <span aria-hidden="true"> · </span>
              {minutes} min read
              <span aria-hidden="true"> · </span>
              By <a href={FOUNDER_LINKEDIN_URL} target="_blank" rel="noopener" className="underline decoration-[#ccc] underline-offset-4 hover:text-beni">{GUIDE_AUTHOR.name}</a>, {GUIDE_AUTHOR.jobTitle}
            </p>

            <figure className="mt-7">
              <div className="relative aspect-[16/9] overflow-hidden bg-paper">
                <Image src={photo.src} alt={photo.alt} fill priority sizes="(min-width: 1024px) 720px, 100vw" className="object-cover" />
                {g.logo && (
                  <div className="absolute bottom-0 left-0 bg-white px-5 py-4 md:px-7 md:py-5">
                    <img src={g.logo.src} alt={g.logo.alt} width={g.logo.w} height={g.logo.h} className="h-7 w-auto md:h-9" />
                  </div>
                )}
              </div>
              {g.logo && <p className="mt-2 text-[12px] leading-[1.6] text-[#666]">{g.logo.note}</p>}
              {photo.credit && (
                <figcaption className="mt-2 text-[12px] leading-[1.6] text-[#888]">
                  <CreditText text={photo.credit} links={thumbnailLinks(photo)} />
                </figcaption>
              )}
            </figure>

            <p className="mt-8 text-[19px] leading-[1.65] text-ink md:text-[21px]">{inline(g.lead)}</p>
            {g.note && <p className="mt-3 text-[13px] leading-[1.7] text-[#666]">{g.note}</p>}
            <Takeaways tone="ninja" title="Key takeaways" items={g.summary.slice(0, 3).map((t) => inline(t))} variant={summaryVariant} />
            {g.summary.length > 3 && (
              <MoreDetails label={g.summary.length === 4 ? 'One more point' : `${g.summary.length - 3} more points`}>
                <BulletList tone="ninja" items={g.summary.slice(3).map((t) => inline(t))} />
              </MoreDetails>
            )}
            <TableOfContents label="Contents" items={toc} tone="ninja" collapsible className="mt-10 lg:hidden" />

            {g.sections.map((s, i) => (
              <section key={s.h2} className="mt-14">
                <SectionHeading tone="ninja" n={i + 1} id={`s${i + 1}`}>{headingText(s.h2)}</SectionHeading>
                {isSources(s) ? (
                  <MoreDetails label={`Show ${s.list?.length ?? ''} sources`}>
                    {s.body.map((p, j) => <Body key={j} text={p} />)}
                    <BulletList tone="ninja" items={(s.list ?? []).map((li) => inline(li))} />
                    {s.callout && <NoteBox c={s.callout} />}
                  </MoreDetails>
                ) : <SectionContent s={s} id={`s${i + 1}`} />}
                {s.caseStudy && <CaseStudyBlock />}
                {i === mid && <ArticleCta tone="ninja" {...CTA_COPY} {...g.cta} placement="article_inline" ctaId="en_guide_inline" />}
              </section>
            ))}

            {/* まとめは冒頭の要点と重なるので、閉じておく */}
            {g.closing && (
              <div className="mt-14">
                <MoreDetails label={`Recap: ${(g.closing.title ?? 'key takeaways').toLowerCase()}`}>
                  <BulletList tone="ninja" items={g.closing.items.map((t) => inline(t))} />
                </MoreDetails>
              </div>
            )}

            <section id="faq" className="mt-16 scroll-mt-28">
              <SectionHeading tone="ninja" n={g.sections.length + 1} id="faq-heading">Frequently asked questions</SectionHeading>
              <FaqList items={g.faq} className="mt-4" qClass="text-beni" />
            </section>

            <ArticleCta tone="ninja" {...CTA_COPY} {...g.cta} placement="article_end" ctaId="en_guide_end" />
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
            cover: <GuideCardPhoto src={guidePhoto(o).src} sizes="(min-width: 640px) 480px, 100vw" />,
          }))}
          footer={<Link href={GUIDE_BASE} className="font-medium text-beni underline underline-offset-4">All guides</Link>}
        />
      </article>

      <BackToTop href="#guide-top" label="Back to top" className="bottom-24 md:bottom-5" />
      <GuideStickyCta mode="anchor" tone="ninja" href="#article-scan" label={CTA.contact} ctaId="en_guide_sticky" />
      <Footer />
    </main>
  )
}
