import Image from 'next/image'
import SubPage, { Block, Facts, Lines, LinkRows, Steps, subPageMetadata } from '@/components/tokyo/SubPage'
import Backdrop, { backdropHost } from '@/components/tokyo/Backdrop'
import { CaseTile } from '@/components/tokyo/CaseMedia'
import { Button, TextLink, keepHyphens, wrap } from '@/components/tokyo/ui'
import TrackedAnchor from '@/components/TrackedAnchor'
import { AGENCY_PATH, CASES_PATH, IMG, LP_PATH, agencyTeaser, casePath, company, founder, model, workTiles } from '@/lib/faise-tokyo'
import { about, pages } from '@/lib/tokyo-pages'
import { COMPANY_LINKEDIN_URL, FOUNDER_ID, FOUNDER_LINKEDIN_URL, ORG_ID, SITE_URL } from '@/lib/site'

export const metadata = subPageMetadata(pages.about)

export default function Page() {
  const ld = [
    { '@type': 'Person', '@id': FOUNDER_ID, name: founder.name, jobTitle: 'Founder & CEO', worksFor: { '@id': ORG_ID }, url: `${SITE_URL}${pages.founder.path}`, image: `${SITE_URL}${IMG('founder')}`, sameAs: [FOUNDER_LINKEDIN_URL], knowsLanguage: ['en', 'ja'] },
  ]
  const work = about.work.slugs.map((s) => workTiles.find((t) => t.slug === s)!)
  return (
    <SubPage
      page={pages.about}
      pageType="AboutPage"
      mainEntity={ORG_ID}
      ld={ld}
      lead={about.lead}
      bookHref="#book"
      finalCopy={about.cta}
      heroExtra={<p className="mt-4 max-w-[42em] text-[17px] leading-[1.55] text-mute">{about.support}</p>}
    >
      <section className={`on-dark bg-ink py-16 text-white md:py-28 ${backdropHost}`}>
        <Backdrop name="waves-light" sizes="(min-width: 1024px) 100vw, 60vw" className="bottom-0 right-0 w-[200%] opacity-20 md:w-full md:opacity-25" />
        <div className={`${wrap} grid gap-10 lg:grid-cols-12 lg:gap-14`}>
          <Image src={IMG('founder')} alt={`${founder.name}, ${founder.title}`} width={1120} height={1400} sizes="(min-width: 1024px) 40vw, 100vw" className="h-auto w-full self-start lg:col-span-5" />
          <div className="lg:col-span-7">
            <h2 className="t-h2">{about.founder.h2.map((l) => <span key={l} className="block">{l} </span>)}</h2>
            <p className="mt-7 text-[18px] font-medium">
              {founder.name}
              <span className="block font-normal text-white/70">{founder.title}</span>
            </p>
            <div className="mt-6 max-w-[38em] space-y-4 text-[17px] leading-[1.6] text-white/85 md:text-[18px]">
              {about.founder.body.map((p) => <p key={p}>{p}</p>)}
            </div>
            <TextLink href={`${LP_PATH}/founder`} light id="about_founder" placement="about" className="mt-7">
              Haruto’s full profile
            </TextLink>
          </div>
        </div>
      </section>

      <Block id="team" title={about.team.h2} backdrop={<Backdrop name="alley" className="-left-[3%] bottom-0 hidden w-[34%] max-w-[560px] opacity-35 lg:block" />}>
        <p className="t-lead mb-8 max-w-[38em]">{about.team.body}</p>
        <Steps items={about.team.items} />
      </Block>

      <section id="why" className={`bg-paper pb-[42vw] pt-14 md:pb-[31vw] md:pt-24 ${backdropHost}`}>
        <Backdrop name="tokyo" sizes="100vw" className="bottom-0 left-0 w-full opacity-50 md:-bottom-[3vw]" />
        <div className={wrap}>
          <h2 className="t-h2">{about.why.h2}</h2>
          <ol className="mt-9 grid gap-x-8 gap-y-9 sm:grid-cols-2 md:mt-12 xl:grid-cols-4">
            {about.why.items.map((w, i) => (
              <li key={w.title} className="border-t-2 border-ink pt-5">
                <span aria-hidden="true" className="t-num block text-[34px] text-accent-deep">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-4 font-head text-[24px] leading-[1.1]">{keepHyphens(w.title)}</h3>
                <p className="mt-3 max-w-[34em] text-[16px] leading-[1.55] text-mute">{w.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Block title={about.roles.h2} backdrop={<Backdrop name="sakura" className="left-0 top-[34%] hidden w-[46%] max-w-[700px] opacity-40 lg:block" />}>
        <p className="t-lead text-ink">{about.roles.body}</p>
        <p className="mb-9 mt-3 font-semibold text-ink">{about.roles.line}</p>
        <div className="grid gap-10 sm:grid-cols-2">
          {[
            { h: 'Your team', l: model.yours },
            { h: 'Faise Japan', l: model.ours },
          ].map((s) => (
            <div key={s.h}>
              <h3 className="t-h3 mb-4">{s.h}</h3>
              <Lines items={s.l} />
            </div>
          ))}
        </div>
        <p className="mt-6 max-w-[44em] text-[15px] text-mute">{about.roles.note}</p>
        <p className="mt-3 flex flex-wrap items-center gap-x-3 text-[16px]">
          <span>{agencyTeaser.h}:</span>
          <TextLink href={AGENCY_PATH} id="agency" placement="about" lpEvent="agency_partner_click">{agencyTeaser.cta}</TextLink>
        </p>
      </Block>

      <section id="selected-work" className="bg-paper py-14 md:py-24">
        <div className={wrap}>
          <div className="grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-14">
            <h2 className="t-h2 lg:col-span-6">{about.work.h2}</h2>
            <p className="t-lead max-w-[34em] text-mute lg:col-span-6">{about.work.body}</p>
          </div>
          <ul className="mt-9 grid gap-x-6 gap-y-9 md:mt-12 md:grid-cols-3">
            {work.map((t) => (
              <li key={t.slug}>
                <TrackedAnchor href={casePath(t.slug)} ctaId={`about_${t.slug}`} ctaText={t.name} placement="about_work" className="group block">
                  <CaseTile slug={t.slug} sizes="(min-width: 768px) 32vw, 100vw" className="aspect-[16/9] w-full" />
                  <span className="mt-4 block text-[15px] font-semibold leading-[1.3]">{t.name}</span>
                  <span className="mt-1.5 block font-head text-[clamp(21px,1.8vw,26px)] leading-[1.12] group-hover:text-accent-deep">{t.headline}</span>
                </TrackedAnchor>
              </li>
            ))}
          </ul>
          <Button href={CASES_PATH} id="about_work_all" placement="about_work" tone="ink" className="mt-9 w-full sm:w-auto">{`${about.work.cta} →`}</Button>
        </div>
      </section>

      <Block title="Company Information" backdrop={<Backdrop name="pine" className="left-0 top-[30%] hidden w-[44%] max-w-[660px] -scale-x-100 opacity-30 lg:block" />}>
        <p className="mb-8 max-w-[40em]">{about.company}</p>
        <Facts items={company} />
        <div className="mt-10">
          <LinkRows
            items={[
              { title: 'What you can verify', body: 'Company registration, our founder and named results.', href: pages.reviews.path },
              { title: '3-minute overview', body: 'Everything on one page, with a PDF for your team.', href: pages.overview.path },
            ]}
          />
        </div>
        <TextLink href={COMPANY_LINKEDIN_URL} id="company_linkedin" placement="about" className="mt-5">Faise Inc. on LinkedIn</TextLink>
      </Block>
    </SubPage>
  )
}
