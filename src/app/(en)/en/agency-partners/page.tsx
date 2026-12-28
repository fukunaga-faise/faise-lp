import LeadForm, { agencyForm } from '@/components/tokyo/LeadForm'
import SubPage, { Block, LinkRows, Lines, Steps, caseLinks, faqLd, subPageMetadata } from '@/components/tokyo/SubPage'
import { Button, FaqRows, wrap } from '@/components/tokyo/ui'
import { CTA, agency } from '@/lib/faise-tokyo'
import { pages } from '@/lib/tokyo-pages'
import { ORG_ID, SITE_URL } from '@/lib/site'

// 海外代理店向け（ホワイトラベル）。ブランド向けの料金表は載せず、個別見積もりだけを案内する
export const metadata = subPageMetadata(pages.agency)

const faq = [
  { q: 'What is a white-label marketing agency in Japan?', a: 'It is a Tokyo team that runs Japan marketing for your clients under your agency’s name. At Faise Japan, that means Japanese creator campaigns, localized creative, paid media and product or landing pages. You stay the client’s agency. We can also be introduced as your Tokyo partner if you prefer.' },
  { q: 'Can you work as a Japan execution partner for our overseas agency?', a: 'Yes. We work behind international influencer, UGC, e-commerce and performance agencies. We execute in Japanese in Tokyo and report to you in English. You keep the client relationship.' },
  { q: 'Will our client know Faise Japan is involved?', a: 'You decide. We can work white-label under your name, or be introduced as your Tokyo partner. We agree in writing how we communicate with your client.' },
  { q: 'Do you sign an NDA?', a: 'Yes. We sign an NDA on request before you share client details or campaign materials.' },
  { q: 'What can you run in Japan for our clients?', a: 'Creator sourcing, casting, briefing and content checks in Japanese; Japanese-first creative, short-form video, UGC, photography and ad creatives; Meta, Google and TikTok campaigns within the agreed channel scope; and Japanese product or landing pages written for conversion.' },
  { q: 'How is agency work priced?', a: 'Each project is quoted in writing, for one campaign or ongoing support. Media spend, creator fees and other external costs are quoted separately. We do not list a public price list on this page.' },
  { q: 'Do you buy inventory or act as a distributor?', a: 'No. Faise Japan is a marketing execution partner. The brand keeps its products, inventory and pricing. We do not buy stock or act as a distributor.' },
]

export default function Page() {
  const url = `${SITE_URL}${pages.agency.path}`
  const ld = [
    { '@type': 'Service', '@id': `${url}#service`, name: 'White-label Japan marketing for agencies', serviceType: 'White-label marketing services in Japan', description: agency.body, url, provider: { '@id': ORG_ID }, areaServed: { '@type': 'Country', name: 'Japan' }, audience: { '@type': 'BusinessAudience', name: 'International marketing, influencer and e-commerce agencies' }, availableLanguage: ['English', 'Japanese'] },
    faqLd(url, faq),
  ]
  return (
    <SubPage
      page={pages.agency}
      ld={ld}
      cta={false}
      lead={agency.body}
      heroExtra={
        <Button href="#partner" id="agency_hero" placement="agency_page" lpEvent="agency_partner_click" className="mt-9">
          {CTA.client}
        </Button>
      }
    >
      <Block title="Who we work with">
        <Lines items={['Influencer marketing agencies', 'UGC and creative agencies', 'E-commerce and marketplace agencies', 'Performance marketing agencies']} two />
      </Block>
      <Block title="What we run for you in Japan" tint>
        <Steps
          items={[
            { title: 'Creator campaigns', body: 'Local creator sourcing, casting, negotiation, briefing and content checks in Japanese.' },
            { title: 'Localized creative', body: 'Japanese-first concepts, short-form video, UGC, photography and ad creatives.' },
            { title: 'Paid media', body: 'Meta, Google and TikTok campaigns in Japan, based on the agreed channel scope.' },
            { title: 'Product and landing pages', body: 'Japanese pages written and improved for conversion.' },
          ]}
        />
      </Block>
      <Block title="How we work with your agency">
        <Steps
          items={[
            { title: 'Your brand, or ours', body: 'We can work white-label under your name, or be introduced as your Tokyo partner. You decide.' },
            { title: 'Your client stays yours', body: 'We agree in writing how we communicate with your client, and sign an NDA on request.' },
            { title: 'English throughout', body: 'Updates and reports come to you in English, ready to share.' },
            { title: 'Quoted per project', body: 'Tell us the scope and we send a custom quote, for one campaign or ongoing support.' },
          ]}
        />
      </Block>
      <Block title="Results from Japan" tint>
        <LinkRows items={caseLinks().slice(0, 4)} />
      </Block>
      <Block title="Common questions">
        <FaqRows items={faq} />
      </Block>
      <section id="partner" className="on-dark bg-accent py-16 text-white md:py-28">
        <div className={`${wrap} grid gap-10 lg:grid-cols-12 lg:gap-14`}>
          <div className="lg:col-span-5">
            <h2 className="t-h2">Tell us about the client project.</h2>
            <p className="t-lead mt-6 text-white/90">A rough outline is enough. Haruto replies in English within 2 business days.</p>
          </div>
          <div className="bg-white p-5 text-ink sm:p-8 md:p-12 lg:col-span-7">
            <LeadForm def={agencyForm} />
          </div>
        </div>
      </section>
    </SubPage>
  )
}
