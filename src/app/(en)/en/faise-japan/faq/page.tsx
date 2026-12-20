import SubPage, { faqLd, subPageMetadata } from '@/components/tokyo/SubPage'
import { FaqRows, wrap } from '@/components/tokyo/ui'
import { faq } from '@/lib/faise-tokyo'
import { allFaq, marketFaq, pages } from '@/lib/tokyo-pages'
import { SITE_URL } from '@/lib/site'

export const metadata = subPageMetadata(pages.faq)

export default function Page() {
  return (
    <SubPage page={pages.faq} ld={[faqLd(`${SITE_URL}${pages.faq.path}`, allFaq)]} lead="Straight answers on working with us, budgets, creators, marketplaces and the rules that affect your launch.">
      {[
        { h: 'Working with Faise', l: faq },
        { h: 'Marketing in Japan', l: marketFaq },
      ].map((g) => (
        <section key={g.h} className="bg-white py-14 md:py-20">
          <div className={`${wrap} grid gap-8 lg:grid-cols-12`}>
            <h2 className="t-h3 lg:col-span-4">{g.h}</h2>
            <div className="lg:col-span-8">
              <FaqRows items={g.l} />
            </div>
          </div>
        </section>
      ))}
    </SubPage>
  )
}
