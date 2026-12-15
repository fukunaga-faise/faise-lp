import SubPage, { subPageMetadata } from '@/components/ninja/SubPage'
import { FounderSection, GuidesList } from '@/components/ninja/sections'
import { Answer, Block, CheckList, LinkCards } from '@/components/ninja/detail'
import { track } from '@/lib/japan-launch'
import { leader } from '@/lib/japan-ninja'
import { SITE_URL, ORG_ID, FOUNDER_ID, FOUNDER_LINKEDIN_URL, COMPANY_LINKEDIN_URL, PRTIMES_COMPANY_URL } from '@/lib/site'

// 代表紹介。「Haruto Fukunaga」「Faise CEO」で調べた人の受け皿。事実は経歴と「幼少期にアメリカで7年間」のみ
export const metadata = subPageMetadata('founder')

const ANSWER =
  'Haruto Fukunaga is the CEO of Faise Inc., the Tokyo company behind LAUNCH NINJA, a marketing agency that helps overseas consumer brands launch and sell in Japan. Before founding Faise in December 2025, he worked in marketing and business development at Sony (2021–2023) and at Katana Inc., a Japanese marketing firm (2023–2025). He spent seven years of his childhood in the United States and works with clients in English.'

export default function Page() {
  const url = `${SITE_URL}/en/launch-ninja/founder`
  const ld = [
    {
      '@type': 'Person',
      '@id': FOUNDER_ID,
      name: 'Haruto Fukunaga',
      alternateName: '福永 遥斗',
      jobTitle: 'CEO',
      worksFor: { '@id': ORG_ID },
      url,
      image: `${SITE_URL}/images/japan-ninja/web/founder.webp`,
      description: ANSWER,
      sameAs: [FOUNDER_LINKEDIN_URL],
      knowsLanguage: ['en', 'ja'],
      alumniOf: [{ '@type': 'Organization', name: 'Sony' }, { '@type': 'Organization', name: 'Katana Inc.' }],
    },
  ]
  return (
    <SubPage page="founder" pageType="ProfilePage" ld={ld} lead={leader.h2}>
      <Answer>{ANSWER}</Answer>
      <FounderSection full />
      <Block title="Career">
        <ol className="space-y-3">
          {track.founder.career.map((c) => (
            <li key={c.period} className="flex gap-4 rounded-xl border border-sumi/15 p-4 text-[15.5px]">
              <span className="w-[92px] shrink-0 font-mono text-[14px] text-[#555]">{c.period}</span>
              <span className="font-bold text-sumi">{c.org.en}</span>
            </li>
          ))}
        </ol>
      </Block>
      <Block title="What he does at LAUNCH NINJA" tint>
        <CheckList
          items={[
            'Leads the Faise team in Tokyo that works with every client',
            'Works with clients in English, by email and video call',
            'Writes and reviews our guides on marketing and selling in Japan',
          ]}
        />
      </Block>
      <Block title="Where to find him and Faise">
        <ul className="space-y-3 text-[15.5px]">
          {[
            { label: 'Haruto Fukunaga on LinkedIn', href: FOUNDER_LINKEDIN_URL },
            { label: 'Faise Inc. on LinkedIn', href: COMPANY_LINKEDIN_URL },
            { label: 'Faise Inc. press releases (PR TIMES, Japanese)', href: PRTIMES_COMPANY_URL },
          ].map((l) => (
            <li key={l.href}>
              <a href={l.href} target="_blank" rel="noopener" className="font-bold text-beni underline underline-offset-4 hover:text-beni-deep">
                {l.label} ↗
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-8">
          <LinkCards
            items={[
              { title: 'Faise Inc. reviews and reputation', body: 'What you can check about us before working together.', href: '/en/launch-ninja/reviews' },
              { title: 'About LAUNCH NINJA by Faise', body: 'The team, our five promises and company facts.', href: '/en/launch-ninja/about' },
            ]}
          />
        </div>
      </Block>
      <section className="bg-white pb-20">
        <GuidesList limit={4} />
      </section>
    </SubPage>
  )
}
