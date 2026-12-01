import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ChevronRight } from 'lucide-react'
import type { ReactNode } from 'react'
import Nav from '@/components/Nav'
import CTA from '@/components/CTA'
import FaqList from '@/components/FaqList'
import GuideFigure from '@/components/guide/Figures'
import { GUIDE_AUTHOR } from '@/lib/clinic-guides'
import { MARKETING_GUIDE_BASE as BASE, marketingGuideBySlug, marketingGuides, type Block } from '@/lib/marketing-guides'
import { SITE_URL, ORG_ID, FOUNDER_ID, FOUNDER_LINKEDIN_URL } from '@/lib/site'

const container = 'mx-auto w-full max-w-[780px] px-5 md:px-10'
const pText = 'text-[15.5px] leading-[2.05] tracking-[0.03em] text-[#3a3a3a]'

export function generateStaticParams() {
  return marketingGuides.map((g) => ({ slug: g.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const g = marketingGuideBySlug(params.slug)
  if (!g) return {}
  const path = `${BASE}/${g.slug}`
  return {
    title: `${g.title} | 株式会社Faise`,
    description: g.description,
    alternates: { canonical: path },
    openGraph: {
      title: g.title,
      description: g.description,
      type: 'article',
      locale: 'ja_JP',
      url: `${SITE_URL}${path}`,
      siteName: '株式会社Faise',
      publishedTime: g.published,
      modifiedTime: g.updated,
      images: [{ url: g.eyecatch, width: 1200, height: 630, alt: g.h1 }],
    },
    twitter: { card: 'summary_large_image', title: g.title, description: g.description, images: [g.eyecatch] },
  }
}

// 本文中の [ラベル](/path) をリンクにする
function rich(text: string): ReactNode[] {
  const out: ReactNode[] = []
  const re = /\[([^\]]+)\]\(([^)]+)\)/g
  let last = 0
  let m: RegExpExecArray | null
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index))
    out.push(
      <Link key={m.index} href={m[2]} className="font-medium text-brand underline decoration-brand/40 underline-offset-4 hover:decoration-brand">
        {m[1]}
      </Link>,
    )
    last = m.index + m[0].length
  }
  if (last < text.length) out.push(text.slice(last))
  return out
}

const Dot = () => <span aria-hidden="true" className="mt-[0.85em] h-[6px] w-[6px] shrink-0 rounded-full bg-gradient-to-br from-brand-sky to-brand" />

function BlockView({ b, id }: { b: Block; id?: string }) {
  switch (b.t) {
    case 'p':
      return <p className={`mt-5 ${pText}`}>{rich(b.text)}</p>
    case 'h3':
      return (
        <h3 id={id} className="mt-10 scroll-mt-28 border-b border-[#e6e9f0] pb-2.5 text-[17.5px] md:text-[19px] font-medium leading-[1.6] tracking-[0.02em] text-brand-navy">
          {b.text}
        </h3>
      )
    case 'ul':
      return (
        <ul className="mt-5 space-y-2 rounded-md bg-[#fafbfc] px-5 py-4 ring-1 ring-[#eef0f4]">
          {b.items.map((li) => (
            <li key={li} className="flex gap-3 text-[15px] leading-[1.9] tracking-[0.02em] text-[#333]"><Dot />{rich(li)}</li>
          ))}
        </ul>
      )
    case 'ol':
      return (
        <ol className="mt-5 list-decimal space-y-2 pl-6 text-[15px] leading-[1.9] text-[#333] marker:font-medium marker:text-brand">
          {b.items.map((li) => <li key={li}>{rich(li)}</li>)}
        </ol>
      )
    case 'table':
      return (
        <div className="mt-7 overflow-x-auto">
          <table className="w-full min-w-[600px] border-collapse text-left text-[14px] leading-[1.8]">
            <caption className="mb-2 text-left text-[13px] font-medium tracking-[0.04em] text-[#555]">{b.caption}</caption>
            <thead>
              <tr className="bg-brand-navy text-white">
                {b.head.map((h) => <th key={h} scope="col" className="border border-brand-navy px-4 py-3 font-medium">{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {b.rows.map((row, r) => (
                <tr key={row[0]} className={r % 2 ? 'bg-[#f7f9fc]' : 'bg-white'}>
                  {row.map((cell, k) =>
                    k === 0 ? (
                      <th key={k} scope="row" className="border border-[#e3e6ee] px-4 py-3 font-medium text-[#222]">{cell}</th>
                    ) : (
                      <td key={k} className="border border-[#e3e6ee] px-4 py-3 text-[#444]">{cell}</td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )
    case 'fig':
      return <GuideFigure id={b.id} caption={b.caption} />
    case 'point':
      return (
        <div className="mt-7 rounded-md border-2 border-brand/70 bg-white px-5 pb-5 pt-4">
          <p className="-mt-7 inline-block bg-white px-2 text-[14px] font-medium tracking-[0.06em] text-brand">💡 {b.title ?? 'ポイント'}</p>
          <ul className="mt-1 space-y-2">
            {b.items.map((li) => (
              <li key={li} className="flex gap-3 text-[15px] font-medium leading-[1.9] text-[#222]"><Dot />{rich(li)}</li>
            ))}
          </ul>
        </div>
      )
    case 'note':
      return (
        <div className="mt-7 rounded-md border-l-4 border-[#e0a43a] bg-[#fff9ec] px-5 py-4">
          <p className="text-[14px] font-medium text-[#9a6510]">⚠ {b.title ?? '注意'}</p>
          <p className="mt-1.5 text-[14.5px] leading-[1.95] text-[#4a4030]">{rich(b.text)}</p>
        </div>
      )
    case 'check':
      return (
        <div className="mt-7 rounded-md bg-brand-tint px-5 py-5">
          <p className="text-[14.5px] font-medium text-brand-navy">{b.title}</p>
          <ul className="mt-3 space-y-2">
            {b.items.map((li) => (
              <li key={li} className="flex gap-3 text-[14.5px] leading-[1.85] text-[#333]">
                <span aria-hidden="true" className="mt-[0.3em] inline-flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-[4px] border-2 border-brand bg-white text-[11px] font-bold text-brand">✓</span>
                {rich(li)}
              </li>
            ))}
          </ul>
        </div>
      )
  }
}

export default function GuidePage({ params }: { params: { slug: string } }) {
  const g = marketingGuideBySlug(params.slug)
  if (!g) notFound()
  const url = `${SITE_URL}${BASE}/${g.slug}`
  const others = marketingGuides.filter((o) => o.slug !== g.slug)

  // 目次（h2 と h3）
  const toc = g.sections.map((s, i) => ({
    id: `s${i + 1}`,
    text: s.h2,
    children: s.blocks.flatMap((b, j) => (b.t === 'h3' ? [{ id: `s${i + 1}-${j}`, text: b.text }] : [])),
  }))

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

      <article className="pt-24 pb-16 md:pt-36 md:pb-24">
        <div className={container}>
          <nav aria-label="breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-[12.5px] tracking-[0.04em] text-[#777]">
            <Link href="/" className="transition-colors hover:text-brand">ホーム</Link>
            <ChevronRight size={13} strokeWidth={1.5} aria-hidden="true" />
            <Link href={BASE} className="transition-colors hover:text-brand">マーケティングガイド</Link>
          </nav>

          <p className="inline-block rounded-full bg-brand-tint px-3 py-1 text-[12px] font-medium tracking-[0.06em] text-brand">{g.category}</p>
          <h1 className="mt-4 text-[clamp(23px,4.2vw,34px)] font-medium leading-[1.55] tracking-[0.02em]">{g.h1}</h1>

          <div className="mt-5 flex items-center gap-3">
            <img src="/images/founder.jpg" alt="" width={40} height={40} className="h-10 w-10 rounded-full object-cover" />
            <p className="text-[12.5px] leading-[1.6] tracking-[0.03em] text-[#666]">
              執筆：<a href={FOUNDER_LINKEDIN_URL} target="_blank" rel="noopener" className="font-medium text-[#333] hover:text-brand">{GUIDE_AUTHOR.name}</a>（{GUIDE_AUTHOR.jobTitle}）
              <br />
              <time dateTime={g.published}>{g.published.replace(/-/g, '.')}</time> 公開
              {g.updated !== g.published && <><time dateTime={g.updated}>{g.updated.replace(/-/g, '.')}</time> 更新</>}
            </p>
          </div>

          <img
            src={g.eyecatch}
            alt={g.h1}
            width={1200}
            height={630}
            className="mt-7 w-full rounded-md border border-[#eceef3]"
          />

          {g.lead.map((p, i) => (
            <p key={i} className={`mt-6 ${pText}`}>{rich(p)}</p>
          ))}

          {/* 結論を先に（AIの引用はページ上部に集中するため） */}
          <section aria-labelledby="summary" className="mt-8 overflow-hidden rounded-md ring-1 ring-brand/30">
            <h2 id="summary" className="bg-gradient-to-r from-brand-sky to-brand px-5 py-2.5 text-[14px] font-medium tracking-[0.08em] text-white">この記事の結論</h2>
            <ul className="space-y-3 bg-white px-5 py-5">
              {g.summary.map((t) => (
                <li key={t} className="flex gap-3 text-[15px] font-medium leading-[1.9] tracking-[0.02em] text-[#222]"><Dot />{t}</li>
              ))}
            </ul>
          </section>

          <nav aria-label="目次" className="mt-10 rounded-md bg-[#f7f9fc] px-5 py-6 md:px-7">
            <p className="text-[14px] font-medium tracking-[0.08em] text-brand-navy">目次</p>
            <ol className="mt-3 space-y-2.5 text-[14.5px] leading-[1.7] text-[#333]">
              {toc.map((s, i) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="flex gap-2 font-medium hover:text-brand">
                    <span className="font-inter text-brand">{i + 1}.</span>{s.text}
                  </a>
                  {s.children.length > 0 && (
                    <ul className="mt-1.5 space-y-1 border-l border-[#dde3ee] pl-4 ml-[0.4em] text-[13.5px] text-[#555]">
                      {s.children.map((c) => (
                        <li key={c.id}><a href={`#${c.id}`} className="hover:text-brand">{c.text}</a></li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
              <li>
                <a href="#faq" className="flex gap-2 font-medium hover:text-brand"><span className="font-inter text-brand">{toc.length + 1}.</span>よくあるご質問</a>
              </li>
            </ol>
          </nav>

          {g.sections.map((s, i) => (
            <section key={i} id={`s${i + 1}`} className="mt-16 scroll-mt-28">
              <h2 className="relative rounded-md bg-brand-navy px-5 py-4 text-[clamp(18.5px,2.6vw,23px)] font-medium leading-[1.55] tracking-[0.02em] text-white">
                <span aria-hidden="true" className="absolute inset-y-3 left-0 w-1 rounded-r bg-gradient-to-b from-brand-sky to-brand" />
                {s.h2}
              </h2>
              {s.blocks.map((b, j) => <BlockView key={j} b={b} id={b.t === 'h3' ? `s${i + 1}-${j}` : undefined} />)}
            </section>
          ))}

          <section id="faq" className="mt-16 scroll-mt-28">
            <h2 className="relative rounded-md bg-brand-navy px-5 py-4 text-[clamp(18.5px,2.6vw,23px)] font-medium leading-[1.55] tracking-[0.02em] text-white">
              <span aria-hidden="true" className="absolute inset-y-3 left-0 w-1 rounded-r bg-gradient-to-b from-brand-sky to-brand" />
              よくあるご質問
            </h2>
            <FaqList items={g.faq} className="mt-4" />
          </section>

          <div className="mt-14 overflow-hidden rounded-md bg-gradient-to-br from-brand-navy to-brand px-6 py-8 text-white md:px-9">
            <p className="font-inter text-[11px] font-medium tracking-[0.28em] text-white/70">CONTACT</p>
            <p className="mt-2 text-[19px] md:text-[21px] font-medium leading-[1.6]">マーケティングのご相談は、株式会社Faiseへ</p>
            <p className="mt-3 text-[14px] leading-[1.9] text-white/85">集客戦略・事業プロデュース、インフルエンサー・コンテンツマーケティング、デジタル集客・広告運用を、戦略から実行まで一貫して支援します。一部の領域だけのご相談も可能です。お問い合わせから2営業日以内にご連絡します。</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#contact-form" className="rounded-full bg-white px-6 py-3 text-[14px] font-medium text-brand-navy transition-opacity hover:opacity-90">無料で相談する →</a>
              <Link href="/#service" className="rounded-full border border-white/60 px-6 py-3 text-[14px] font-medium text-white hover:bg-white/10">支援内容を見る</Link>
            </div>
          </div>

          {/* 執筆者 */}
          <aside aria-label="執筆者" className="mt-12 flex flex-col gap-5 rounded-md border border-[#e6e9f0] p-6 sm:flex-row">
            <img src="/images/founder.jpg" alt={GUIDE_AUTHOR.name} width={96} height={96} className="h-24 w-24 shrink-0 rounded-full object-cover" />
            <div>
              <p className="text-[12px] tracking-[0.1em] text-[#888]">この記事を書いた人</p>
              <p className="mt-1 text-[17px] font-medium">{GUIDE_AUTHOR.name}<span className="ml-2 text-[12.5px] font-normal text-[#666]">{GUIDE_AUTHOR.jobTitle}</span></p>
              <p className="mt-2.5 text-[13.5px] leading-[1.9] text-[#555]">ソニー株式会社（2021–2023）、株式会社刀（2023–2025）を経て、2025年に株式会社Faiseを設立。テーマパークや集客施設、美容クリニック、EC、海外ブランドの日本展開など、BtoCの事業のマーケティングを戦略から実行まで手がける。</p>
              <a href={FOUNDER_LINKEDIN_URL} target="_blank" rel="noopener" className="mt-2 inline-block text-[13px] font-medium text-brand hover:underline">LinkedIn →</a>
            </div>
          </aside>
        </div>

        {/* 関連記事 */}
        <div className="mx-auto mt-14 w-full max-w-[1000px] px-5 md:px-10">
          <p className="text-[14px] font-medium tracking-[0.08em] text-brand-navy">あわせて読みたい</p>
          <ul className="mt-4 grid gap-5 sm:grid-cols-2">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`${BASE}/${o.slug}`} className="group block overflow-hidden rounded-md border border-[#e6e9f0] transition-shadow hover:shadow-[0_14px_30px_-20px_rgba(20,24,92,0.45)]">
                  <img src={o.eyecatch} alt="" width={1200} height={630} loading="lazy" className="w-full" />
                  <div className="p-4">
                    <p className="text-[11.5px] font-medium text-brand">{o.category}</p>
                    <p className="mt-1.5 text-[15px] font-medium leading-[1.65] group-hover:text-brand">{o.h1}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-[13.5px] text-[#666]">
            美容クリニックの方は<Link href="/clinic/guide" className="text-brand underline underline-offset-4">美容クリニックの集客ガイド</Link>もご覧ください。
          </p>
        </div>
      </article>

      <CTA />
    </main>
  )
}
