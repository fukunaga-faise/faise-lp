import type { Metadata } from 'next'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import Nav from '@/components/Nav'
import CTA from '@/components/CTA'
import FaqList from '@/components/FaqList'
import ContentInquiry from '@/components/ContentInquiry'
import type { JaDecisionPage } from '@/lib/ja-decision-pages'
import { SITE_URL, ORG_ID } from '@/lib/site'

const container = 'mx-auto w-full max-w-[860px] px-6 md:px-10'

export function jaDecisionMetadata(page: JaDecisionPage): Metadata {
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: page.path },
    openGraph: {
      title: page.title,
      description: page.description,
      type: 'website',
      locale: 'ja_JP',
      url: `${SITE_URL}${page.path}`,
      siteName: '株式会社Faise',
      images: [{ url: '/og/home.jpg', width: 1200, height: 630 }],
    },
    twitter: { card: 'summary_large_image', title: page.title, description: page.description, images: ['/og/home.jpg'] },
  }
}

export default function JaDecisionView({ page }: { page: JaDecisionPage }) {
  const url = `${SITE_URL}${page.path}`
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${url}#page`,
        name: page.h1,
        description: page.description,
        url,
        inLanguage: 'ja',
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': ORG_ID },
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        mainEntity: page.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'ホーム', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: page.crumb, item: url },
        ],
      },
    ],
  }

  return (
    <main className="bg-white text-[#111]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Nav base="/" />
      <article className="pt-28 pb-16 md:pt-40 md:pb-24">
        <div className={container}>
          <nav aria-label="breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-[12.5px] tracking-[0.04em] text-[#777]">
            <Link href="/" className="hover:text-brand">ホーム</Link>
            <ChevronRight size={13} strokeWidth={1.5} aria-hidden="true" />
            <span aria-current="page" className="text-[#111]">{page.crumb}</span>
          </nav>
          <p className="flex items-center gap-3 font-inter text-[11px] font-medium uppercase tracking-[0.28em] text-brand md:text-[12px]">
            <span className="block h-px w-7 bg-gradient-to-r from-brand-sky to-brand" />
            {page.kicker}
          </p>
          <h1 className="mt-5 text-[clamp(26px,4.6vw,42px)] font-medium leading-[1.5] tracking-[0.02em]">{page.h1}</h1>
          <p className="mt-6 text-[15.5px] leading-[2.05] tracking-[0.03em] text-[#333]">{page.lead}</p>

          <section className="mt-12">
            <h2 className="border-l-[3px] border-brand pl-4 text-[clamp(19px,2.6vw,24px)] font-medium leading-[1.6]">向いているケース</h2>
            <ul className="mt-5 space-y-3">
              {page.fit.map((t) => (
                <li key={t} className="rounded-sm bg-brand-tint px-4 py-4 text-[15px] leading-[1.8] text-[#222]">{t}</li>
              ))}
            </ul>
          </section>

          <section className="mt-12">
            <h2 className="border-l-[3px] border-brand pl-4 text-[clamp(19px,2.6vw,24px)] font-medium leading-[1.6]">向いていないケース</h2>
            <ul className="mt-5 space-y-3">
              {page.notFit.map((t) => (
                <li key={t} className="border border-[#ecebe7] px-4 py-4 text-[15px] leading-[1.8] text-[#333]">{t}</li>
              ))}
            </ul>
          </section>

          <section className="mt-12">
            <h2 className="border-l-[3px] border-brand pl-4 text-[clamp(19px,2.6vw,24px)] font-medium leading-[1.6]">対応すること</h2>
            <ul className="mt-5 grid gap-3">
              {page.does.map((t) => (
                <li key={t} className="flex gap-3 text-[15px] leading-[1.8] text-[#333]">
                  <span aria-hidden="true" className="mt-[0.7em] h-[6px] w-[6px] shrink-0 rounded-full bg-gradient-to-br from-brand-sky to-brand" />
                  {t}
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-12">
            <h2 className="border-l-[3px] border-brand pl-4 text-[clamp(19px,2.6vw,24px)] font-medium leading-[1.6]">ご相談から開始までの流れ</h2>
            <ol className="mt-5 divide-y divide-[#ecebe7] border-y border-[#ecebe7]">
              {page.steps.map((s, i) => (
                <li key={s.title} className="grid gap-2 py-5 sm:grid-cols-[140px_1fr]">
                  <p className="text-[15px] font-medium text-brand">{String(i + 1).padStart(2, '0')}　{s.title}</p>
                  <p className="text-[15px] leading-[1.9] text-[#444]">{s.body}</p>
                </li>
              ))}
            </ol>
          </section>

          <section className="mt-12">
            <h2 className="border-l-[3px] border-brand pl-4 text-[clamp(19px,2.6vw,24px)] font-medium leading-[1.6]">費用の考え方</h2>
            <p className="mt-5 text-[15px] leading-[2.05] text-[#444]">{page.fee}</p>
          </section>

          <section className="mt-12">
            <h2 className="border-l-[3px] border-brand pl-4 text-[clamp(19px,2.6vw,24px)] font-medium leading-[1.6]">公開している実績</h2>
            <ul className="mt-5 grid gap-4">
              {page.proofs.map((p) => (
                <li key={p.href}>
                  <Link href={p.href} className="block rounded-sm border border-[#ecebe7] px-5 py-5 hover:border-brand/40">
                    <p className="text-[16px] font-medium">{p.label}</p>
                    <p className="mt-2 text-[14.5px] leading-[1.85] text-[#555]">{p.detail}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-12">
            <h2 className="border-l-[3px] border-brand pl-4 text-[clamp(19px,2.6vw,24px)] font-medium leading-[1.6]">よくあるご質問</h2>
            <FaqList items={page.faq} className="mt-6" />
          </section>

          <ContentInquiry lang="ja" />

          <aside className="mt-14">
            <p className="text-[13px] font-medium tracking-[0.06em] text-[#777]">関連ページ</p>
            <ul className="mt-3 divide-y divide-[#ecebe7] border-y border-[#ecebe7]">
              {page.related.map((r) => (
                <li key={r.href}>
                  <Link href={r.href} className="block py-4 text-[15px] leading-[1.7] hover:text-brand">{r.label}</Link>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </article>
      <CTA />
    </main>
  )
}
