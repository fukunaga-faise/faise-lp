import SubPage, { Block, Facts, LinkRows, Lines, Stats, caseLinks, faqLd, subPageMetadata } from '@/components/tokyo/SubPage'
import { FaqRows, TextLink } from '@/components/tokyo/ui'
import { LP_PATH, company, results } from '@/lib/faise-tokyo'
import { pages } from '@/lib/tokyo-pages'
import { COMPANY_LINKEDIN_URL, FOUNDER_LINKEDIN_URL, PRTIMES_COMPANY_URL, SITE_URL } from '@/lib/site'

// 評判ページ。「Faise reviews」で調べた人の受け皿。お客様の声・星評価は作らず、自分で確かめられる事実だけを書く
export const metadata = subPageMetadata(pages.reviews)
const faq = [
  { q: 'Is Faise Inc. a real, registered company?', a: 'Yes. Faise Inc. (株式会社Faise) is registered in Japan and based at 4-18-25 Oi, Shinagawa-ku, Tokyo. You can look it up in the National Tax Agency’s corporate number registry.' },
  { q: 'Is Faise Japan the same company as LAUNCH NINJA?', a: 'Yes. LAUNCH NINJA was the earlier name of this service. Faise Japan is run by the same company, Faise Inc.' },
  { q: 'Why don’t you show testimonials?', a: 'We only publish what we can back up and have permission to share. Many clients ask us to keep their names confidential, so we describe the product and the result instead of writing anonymous reviews.' },
  { q: 'Faise was founded in 2025. Is the team experienced?', a: 'The company is new, the people are not. Our founder worked at Sony and at Katana, a Japanese marketing firm. The team includes ad specialists who used to work at Meta and Google and an in-house shooting crew led by a former film director. We have supported more than 40 product launches in Japan.' },
  { q: 'How do we protect ourselves before signing?', a: 'We sign an NDA on request before you share anything. The proposal lists our fee and every separately quoted cost before you sign.' },
]
const rows = [
  { t: 'Company registration', b: 'Look up Faise Inc. in the National Tax Agency’s corporate number registry.', l: 'Search the registry', h: 'https://www.houjin-bangou.nta.go.jp/en/' },
  { t: 'Our founder', b: 'Haruto Fukunaga’s career at Sony and Katana is public.', l: 'LinkedIn profile', h: FOUNDER_LINKEDIN_URL },
  { t: 'A live store', b: 'Cyspera, our skincare launch case, is on sale in the Luxora online store.', l: 'Product page', h: 'https://www.luxora.shop/products/cyspera-dark-spot-treatment' },
  { t: 'Company page', b: 'Follow our updates on LinkedIn.', l: 'Faise on LinkedIn', h: COMPANY_LINKEDIN_URL },
  { t: 'Press releases', b: 'Our announcements on PR TIMES, in Japanese.', l: 'PR TIMES', h: PRTIMES_COMPANY_URL },
]

export default function Page() {
  return (
    <SubPage page={pages.reviews} ld={[faqLd(`${SITE_URL}${pages.reviews.path}`, faq)]} lead="Faise Inc. is a company registered in Japan, founded in December 2025 and based in Shinagawa, Tokyo. This page lists what you can check yourself, instead of star ratings we can’t back up.">
      <Block title="Check it yourself">
        <ul className="border-t border-ink">
          {rows.map((r) => (
            <li key={r.t} className="grid gap-1 border-b border-line py-4 sm:grid-cols-[1fr_1.5fr_200px] sm:items-center sm:gap-8">
              <span className="text-[18px] font-semibold text-ink">{r.t}</span>
              <span className="text-[16px] text-mute">{r.b}</span>
              <TextLink href={r.h} id="verify" placement="reviews">
                {r.l}
              </TextLink>
            </li>
          ))}
        </ul>
      </Block>
      <Block title="Results we can share" tint>
        <Stats items={results.map((r) => ({ value: r.value, label: `${r.title}. ${r.detail}` }))} />
        <div className="mt-10">
          <LinkRows items={caseLinks()} />
        </div>
      </Block>
      <Block title="What we don’t publish">
        <Lines items={['Client names without the client’s agreement', 'Testimonials or star ratings we can’t back up', 'The names of creators in confidential campaigns']} />
      </Block>
      <Block title="Company" tint>
        <Facts items={company} />
        <TextLink href={`${LP_PATH}/founder`} id="reviews_founder" placement="reviews" className="mt-6">
          Founder profile
        </TextLink>
      </Block>
      <Block title="Common questions">
        <FaqRows items={faq} />
      </Block>
    </SubPage>
  )
}
