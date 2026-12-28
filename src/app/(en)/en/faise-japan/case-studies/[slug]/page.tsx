import Image from 'next/image'
import { notFound } from 'next/navigation'
import CaseMedia from '@/components/tokyo/CaseMedia'
import CaseNumbers from '@/components/tokyo/CaseNumbers'
import PageEvent from '@/components/tokyo/PageEvent'
import SubPage, { Block, Lines, LinkRows, Steps, caseLinks, subPageMetadata } from '@/components/tokyo/SubPage'
import { Button, TextLink, wrap } from '@/components/tokyo/ui'
import Zoom from '@/components/tokyo/Zoom'
import { caseDepth } from '@/lib/case-depth'
import { BOOK_HREF, CASES_PATH, CTA, GUIDES_PATH, LP_PATH, caseBySlug, casePath, cases, makuake, workItem, type CaseStudy } from '@/lib/faise-tokyo'
import type { PageMeta } from '@/lib/tokyo-pages'
import { ORG_ID, SITE_URL } from '@/lib/site'
import { situationPhotos } from '@/lib/tokyo-photos'

// 事例別ページ。数字と施策は faise-tokyo.ts の事実だけ。途中の推移など、資料のない情報は書かない
export const dynamicParams = false
export const generateStaticParams = () => cases.map((c) => ({ slug: c.slug }))
const meta = (c: CaseStudy): PageMeta => ({ path: casePath(c.slug), ...c.meta, h1: c.headline, crumb: c.name, parent: { name: 'Case studies', path: CASES_PATH } })

export function generateMetadata({ params }: { params: { slug: string } }) {
  const c = caseBySlug(params.slug)
  return c ? subPageMetadata(meta(c)) : {}
}

export default function Page({ params }: { params: { slug: string } }) {
  const c = caseBySlug(params.slug)
  if (!c) notFound()
  const url = `${SITE_URL}${casePath(c.slug)}`
  const ld = [{ '@type': 'Article', '@id': `${url}#article`, headline: c.headline, description: c.meta.description, url, mainEntityOfPage: url, inLanguage: 'en', dateModified: '2026-12-24', author: { '@id': ORG_ID }, publisher: { '@id': ORG_ID } }]
  const d = caseDepth[c.slug]
  const photo = situationPhotos[c.slug]
  const creative = c.workKeys.map(workItem).filter((w) => w !== undefined)
  return (
    <SubPage
      page={meta(c)}
      ld={ld}
      lead={c.summary}
      heroExtra={
        <p className="mt-7 text-[16px] font-semibold leading-[1.4] lg:mt-9">
          {c.name}
          <span className="block font-normal text-mute">{c.category}{c.origin ? `. Brand from ${c.origin}` : ''}</span>
        </p>
      }
      hero={<CaseMedia slug={c.slug} hero sizes="(min-width: 1024px) 60vw, 100vw" />}
    >
      <PageEvent event="case_study_view" id={c.slug} />
      <CaseNumbers stats={c.stats} compare={c.compare} />
      <section className="bg-paper py-14 md:py-24">
        <div className={`${wrap} grid gap-10 lg:grid-cols-3 lg:gap-12`}>
          {[
            { h: 'Business context', t: c.context },
            { h: 'The challenge', t: c.challenge },
            { h: c.role ? 'Our strategy' : 'The approach', t: c.strategy },
          ].map((x) => (
            <div key={x.h} className="border-t-2 border-ink pt-5">
              <h2 className="t-h3">{x.h}</h2>
              <p className="mt-4 text-[18px] leading-[1.6] text-[#2B2B2A]">{x.t}</p>
            </div>
          ))}
        </div>
      </section>
      {photo ? (
        <section className="bg-white py-14 md:py-24">
          <div className={`${wrap} grid gap-9 lg:grid-cols-12 lg:items-center lg:gap-14`}>
            <figure className="lg:order-2 lg:col-span-7">
              <Image src={photo.src} alt={photo.alt} width={1536} height={1024} sizes="(min-width: 1024px) 56vw, 100vw" quality={85} className="h-auto w-full" />
              <figcaption className="pt-2.5 text-[14px] text-mute">Illustrative image.</figcaption>
            </figure>
            <div className="lg:col-span-5">
              <h2 className="text-balance text-[clamp(28px,3.1vw,46px)] font-head leading-[1.02]">The situation in Japan</h2>
              <div className="mt-6 space-y-5 text-[18px] leading-[1.65] text-[#2B2B2A]">{d.background.map((t) => <p key={t}>{t}</p>)}</div>
            </div>
          </div>
        </section>
      ) : (
        <Block title="The situation in Japan">
          <div className="max-w-[40em] space-y-5 text-[18px] leading-[1.65]">{d.background.map((t) => <p key={t}>{t}</p>)}</div>
        </Block>
      )}
      <Block title="Why this approach suits Japan" tint>
        <Steps items={d.why} />
      </Block>
      {c.executed.length > 0 && (
        <Block title="What we executed">
          <Steps items={c.executed} />
        </Block>
      )}
      <Block title="How to read the numbers" tint={c.executed.length > 0}>
        <dl className="grid gap-x-10 gap-y-10 border-t-2 border-ink pt-7 sm:grid-cols-2">
          {d.numbers.map((n) => (
            <div key={n.title} className="flex flex-col">
              <dt className="order-2 mt-4 text-[19px] font-bold leading-[1.25] tracking-[-0.02em] text-ink">{n.title}</dt>
              <dd className="order-1 font-head text-[clamp(34px,3.4vw,50px)] leading-none text-accent-deep">{n.value}</dd>
              <dd className="order-3 mt-2 text-[16px] leading-[1.6] text-mute">{n.body}</dd>
            </div>
          ))}
        </dl>
        {c.related && <p className="mt-9 max-w-[40em] text-[16px] text-mute">{c.related}</p>}
        {c.slug === 'gaming-power-bank' && (
          <Zoom item={makuake.evidence} label="View the original campaign page" className="mt-10">
            <Image src={makuake.shot.src} alt={makuake.evidence.alt} width={makuake.shot.w} height={makuake.shot.h} sizes="(min-width: 1024px) 62vw, 100vw" quality={85} className="h-auto w-full" />
          </Zoom>
        )}
      </Block>
      {creative.length > 0 && (
        <section className="bg-sand py-14 md:py-24">
          <div className={`${wrap} grid gap-9 lg:grid-cols-12 lg:items-end lg:gap-14`}>
            <div className="lg:col-span-4">
              <h2 className="text-balance text-[clamp(28px,3.1vw,46px)] font-head leading-[1.02]">From the work</h2>
              <p className="mt-4 max-w-[24em] text-[17px] leading-[1.6] text-[#2B2B2A]">Stills from the Japanese creators’ Reels for this launch.</p>
            </div>
            <ul className="grid grid-cols-3 gap-2 sm:gap-5 lg:col-span-8">
              {creative.map((w) => (
                <li key={w.key}>
                  <Image src={w.img} alt={w.alt} width={w.w} height={w.h} sizes="(min-width: 1024px) 20vw, 33vw" quality={90} className="aspect-[8/13] h-auto w-full object-cover" />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
      <Block title="What you can use for your brand" tint={c.executed.length === 0}>
        <Steps items={d.lessons} />
      </Block>
      <section className="border-t border-line bg-white py-14 md:py-24">
        <div className={`${wrap} grid gap-12 md:grid-cols-2 md:gap-10`}>
          <div>
            <h2 className="t-h3 mb-5">This approach is a good fit if</h2>
            <Lines items={d.fit} />
          </div>
          <div>
            <h2 className="t-h3 mb-5">Consider something else if</h2>
            <Lines items={d.notFit} />
          </div>
        </div>
      </section>
      <Block title={c.role ? 'Faise’s role' : 'Related services'} tint>
        {c.role && <p className="t-lead max-w-[38em]">{c.role}</p>}
        {c.links?.map((l) => (
          <TextLink key={l.href} href={l.href} id="case_external" placement="case" className="mt-5">
            {l.label}
          </TextLink>
        ))}
        <div className={c.role ? 'mt-10' : ''}>
          <LinkRows items={[...c.services.map((s) => ({ title: s.label, body: 'How this service works', href: s.href })), { title: 'What you can verify', body: 'Company registration, our founder and named results.', href: `${LP_PATH}/reviews` }]} />
        </div>
      </Block>
      <Block title="Read next">
        <LinkRows items={d.guides.map((g) => ({ title: g.title, body: 'Guide', href: `${GUIDES_PATH}/${g.slug}` }))} />
      </Block>
      <section className="on-dark bg-accent py-16 text-white md:py-24">
        <div className={`${wrap} flex flex-col items-start gap-8 md:flex-row md:items-end md:justify-between`}>
          <h2 className="t-h2 max-w-[12em]">What could this look like for your brand?</h2>
          <Button href={BOOK_HREF} id={`case_cta_${c.slug}`} placement="case" lpEvent="case_study_cta_click" tone="white">
            {CTA.contact}
          </Button>
        </div>
      </section>
      <Block title="More case studies">
        <LinkRows items={caseLinks(c.slug)} />
      </Block>
    </SubPage>
  )
}
