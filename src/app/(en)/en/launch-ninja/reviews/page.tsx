import Link from 'next/link'
import SubPage, { subPageMetadata } from '@/components/ninja/SubPage'
import FaqList from '@/components/FaqList'
import { Answer, Block, CaseIndex, CheckList, Stats } from '@/components/ninja/detail'
import { companyFacts, trackRecord } from '@/lib/japan-ninja'
import { SITE_URL, FOUNDER_LINKEDIN_URL, COMPANY_LINKEDIN_URL, PRTIMES_COMPANY_URL } from '@/lib/site'

// 評判ページ。「Faise reviews」「LAUNCH NINJA legit」で調べた人の受け皿。
// お客様の声・星評価は作らない。自分で確かめられる事実と、公開しないものとその理由を書く。
export const metadata = subPageMetadata('reviews')

const ANSWER =
  'Faise Inc. is a company registered in Japan, founded in December 2025 and based in Shinagawa, Tokyo. It runs LAUNCH NINJA, a marketing agency for overseas brands, and has supported more than 40 product launches in Japan. Most client names are confidential, so instead of anonymous star ratings, this page lists what you can verify yourself.'

const faq = [
  {
    q: 'Is Faise Inc. a real, registered company?',
    a: 'Yes. Faise Inc. (株式会社Faise) is registered in Japan and based at 4-18-25 Oi, Shinagawa-ku, Tokyo. You can look it up in the National Tax Agency’s corporate number registry.',
  },
  {
    q: 'Why don’t you show client logos or testimonials?',
    a: 'Most of the brands we work with ask us to keep their names confidential, so we only name a brand when it has agreed. Cyspera, a skincare brand from the Swiss company scientis, has agreed to be named. Other results are shown without brand names.',
  },
  {
    q: 'Faise was founded in 2025. Is the team experienced?',
    a: 'The company is new; the people are not. Our CEO worked in marketing at Sony and at Katana, a Japanese marketing firm, and the team includes ad specialists who used to work at Meta and Google, an in-house shooting crew led by a former film director, and active influencers. Together we have supported more than 40 product launches in Japan.',
  },
  {
    q: 'How do we protect ourselves before signing?',
    a: 'Start with the free Japan Scan, which costs nothing. We sign an NDA on request before you share anything, and our proposal lists every cost line before you sign. For exclusive distribution, the term, territory and channels are written into a distribution agreement before anything ships.',
  },
]

export default function Page() {
  const url = `${SITE_URL}/en/launch-ninja/reviews`
  const ld = [
    {
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ]
  return (
    <SubPage page="reviews" ld={ld} lead="Checking us out before you get in touch? Good — you should. Here is what you can verify about Faise Inc. and LAUNCH NINJA, what we keep confidential, and why.">
      <Answer>{ANSWER}</Answer>
      <Block title="What you can verify yourself">
        <ul className="space-y-3 text-[15.5px] leading-[1.7]">
          <li className="rounded-xl border border-sumi/15 p-4">
            <span className="font-bold">Company registration. </span>
            {companyFacts.verifyNote}{' '}
            <a href="https://www.houjin-bangou.nta.go.jp/en/" target="_blank" rel="noopener" className="font-bold text-beni underline underline-offset-4">
              Search the registry ↗
            </a>
          </li>
          <li className="rounded-xl border border-sumi/15 p-4">
            <span className="font-bold">Our founder. </span>
            Haruto Fukunaga’s career (Sony, Katana) is public on{' '}
            <a href={FOUNDER_LINKEDIN_URL} target="_blank" rel="noopener" className="font-bold text-beni underline underline-offset-4">
              LinkedIn ↗
            </a>
            .{' '}
            <Link href="/en/launch-ninja/founder" className="font-bold text-beni underline underline-offset-4">
              Founder profile
            </Link>
          </li>
          <li className="rounded-xl border border-sumi/15 p-4">
            <span className="font-bold">A named result. </span>
            Cyspera, a skincare brand from the Swiss company scientis, sold more than 10,000 units in Japan within three months of launch with us. The Japanese online store we built is live.{' '}
            <Link href="/en/launch-ninja/case-studies/cyspera" className="font-bold text-beni underline underline-offset-4">
              Read the case study
            </Link>
          </li>
          <li className="rounded-xl border border-sumi/15 p-4">
            <span className="font-bold">Public company pages. </span>
            <a href={COMPANY_LINKEDIN_URL} target="_blank" rel="noopener" className="font-bold text-beni underline underline-offset-4">
              Faise Inc. on LinkedIn ↗
            </a>{' '}
            and our{' '}
            <a href={PRTIMES_COMPANY_URL} target="_blank" rel="noopener" className="font-bold text-beni underline underline-offset-4">
              press releases on PR TIMES (Japanese) ↗
            </a>
          </li>
        </ul>
        <dl className="mt-6 grid gap-2 rounded-xl bg-washi p-5 text-[14.5px] sm:grid-cols-2">
          {companyFacts.rows.map((r) => (
            <div key={r.k} className="flex gap-3">
              <dt className="w-[86px] shrink-0 font-semibold text-[#555]">{r.k}</dt>
              <dd className="text-[#333]">{r.v}</dd>
            </div>
          ))}
        </dl>
      </Block>
      <Block title="Results we can share" tint>
        <Stats items={trackRecord.stats} />
        <div className="mt-8">
          <CaseIndex />
        </div>
      </Block>
      <Block title="What we don’t publish, and why">
        <CheckList
          items={[
            'Client names and logos — only shown when the brand has agreed',
            'Star ratings or testimonials we can’t back up',
            'Fixed prices — every project is quoted after the free Japan Scan',
            'Influencer handles from client campaigns',
          ]}
        />
      </Block>
      <Block title="How we protect you before you sign" tint>
        <CheckList
          items={[
            'Free Japan Scan first, with an honest view on whether Japan is right for you',
            'NDA on request, before you share anything',
            'Every cost line listed in the proposal before you sign',
            'Distribution terms written into an agreement before anything ships',
          ]}
        />
      </Block>
      <Block title="Questions people ask before working with us">
        <FaqList items={faq} divider="divide-[#e6e1da] border-[#e6e1da]" qClass="text-shu" />
      </Block>
    </SubPage>
  )
}
