import Image from 'next/image'
import SubPage, { Block, LinkRows, Stats, Steps, subPageMetadata } from '@/components/tokyo/SubPage'
import { TextLink, wrap } from '@/components/tokyo/ui'
import VideoPlayer from '@/components/tokyo/VideoPlayer'
import { IMG, casePath, founder, founderExperience, founderVideo } from '@/lib/faise-tokyo'
import { pages } from '@/lib/tokyo-pages'
import { COMPANY_LINKEDIN_URL, FOUNDER_ID, FOUNDER_LINKEDIN_URL, ORG_ID, PRTIMES_COMPANY_URL, SITE_URL } from '@/lib/site'

// 代表紹介。「Haruto Fukunaga」「Faise CEO」で調べた人の受け皿
export const metadata = subPageMetadata(pages.founder)
const ANSWER =
  'Haruto Fukunaga is the founder and CEO of Faise Inc., the Tokyo company behind Faise Japan, a Japan growth partner for overseas consumer brands. Before founding Faise in December 2025, Haruto worked at Sony (2021–2023) and at Katana Inc., a Japanese marketing firm (2023–2025). Haruto lived in the United States for seven years and works with clients in English.'

export default function Page() {
  const url = `${SITE_URL}${pages.founder.path}`
  const ld = [
    { '@type': 'Person', '@id': FOUNDER_ID, name: founder.name, alternateName: '福永 遥斗', jobTitle: 'Founder & CEO', worksFor: { '@id': ORG_ID }, url, image: `${SITE_URL}${IMG('founder')}`, description: ANSWER, sameAs: [FOUNDER_LINKEDIN_URL], knowsLanguage: ['en', 'ja'], alumniOf: [{ '@type': 'Organization', name: 'Sony' }, { '@type': 'Organization', name: 'Katana Inc.' }] },
  ]
  return (
    <SubPage page={pages.founder} pageType="ProfilePage" ld={ld} lead={ANSWER}>
      <section className="bg-white py-14 md:py-24">
        <div className={`${wrap} grid gap-10 lg:grid-cols-12 lg:gap-14`}>
          <Image src={IMG('founder')} alt={`${founder.name}, ${founder.title}`} width={1120} height={1400} sizes="(min-width: 1024px) 40vw, 100vw" className="h-auto w-full lg:col-span-5" />
          <div className="lg:col-span-7 lg:self-center">
            <div className="max-w-[32em] space-y-6 text-[clamp(20px,2vw,28px)] leading-[1.4] tracking-[-0.018em]">
              {founder.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <TextLink href={FOUNDER_LINKEDIN_URL} id="founder_linkedin" placement="founder_page" className="mt-9">
              Haruto on LinkedIn
            </TextLink>
            {founderVideo && <VideoPlayer video={founderVideo} event="founder_video_play" className="mt-10 aspect-video" />}
          </div>
        </div>
      </section>
      <Block title="Career" tint>
        <Steps items={founder.career.map((c) => ({ title: `${c.org}, ${c.period}`, body: c.role }))} />
      </Block>
      <Block title={founderExperience.title}>
        <p className="font-medium text-ink">{founderExperience.label}</p>
        <p className="mt-1 text-mute">{founderExperience.note}</p>
        <div className="mt-9">
          <Stats items={founderExperience.stats} />
        </div>
        <p className="mt-8 text-mute">
          Covered by{' '}
          <a href="https://www.bloomberg.com/news/features/2024-05-23/review-new-immersive-fort-tokyo-theme-park-makes-you-star-of-the-show" target="_blank" rel="noopener" className="underline decoration-ink/35 underline-offset-4 hover:text-accent-deep hover:decoration-accent">
            Bloomberg
          </a>
          , South China Morning Post and The Japan Times.
        </p>
      </Block>
      <Block title="Faise Japan results" tint>
        <p className="mb-8 max-w-[40em] text-mute">These are Faise client results. The Immersive Fort Tokyo figures above are from Haruto’s work at Katana, not Faise client results.</p>
        <LinkRows
          items={[
            { title: 'Cyspera', body: '10,000+ skincare units sold in Japan within six months.', href: casePath('skincare-launch') },
            { title: 'Luxora', body: 'Monthly e-commerce revenue from ¥3M to ¥30M in 12 months.', href: casePath('luxora') },
            { title: pages.reviews.crumb, body: pages.reviews.h1, href: pages.reviews.path },
          ]}
        />
      </Block>
      <Block title="Where to find us">
        <div className="flex flex-col items-start gap-2">
          <TextLink href={COMPANY_LINKEDIN_URL} id="company_linkedin" placement="founder_page">Faise Inc. on LinkedIn</TextLink>
          <TextLink href={PRTIMES_COMPANY_URL} id="prtimes" placement="founder_page">Press releases on PR TIMES (Japanese)</TextLink>
        </div>
        <div className="mt-8">
          <LinkRows items={[pages.about, pages.reviews].map((p) => ({ title: p.crumb, body: p.h1, href: p.path }))} />
        </div>
      </Block>
    </SubPage>
  )
}
