import { BOOK_HREF, CASES_PATH, GUIDES_PATH, LP_PATH, SERVICES_PATH } from '@/lib/faise-tokyo'
import Header from './Header'
import { LinkRows } from './SubPage'
import { Button, Footer, wrap } from './ui'

// 英語サイトの 404（HTTP 404 のまま）。行き止まりにせず、主なページへ案内する
export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main" className="bg-white pb-20 pt-[120px] text-ink md:pb-32 md:pt-[180px]">
        <div className={`${wrap} grid gap-12 lg:grid-cols-12`}>
          <div className="lg:col-span-6">
            <h1 className="t-h2">We couldn’t find that page.</h1>
            <p className="t-lead mt-6 max-w-[28em] text-mute">It may have moved or no longer exist. Try one of these instead.</p>
            <Button href={BOOK_HREF} id="404_book" placement="404" className="mt-8">
              Book a 15-minute call
            </Button>
          </div>
          <div className="lg:col-span-6">
            <LinkRows
              items={[
                { title: 'Home', href: LP_PATH },
                { title: 'Work', href: CASES_PATH },
                { title: 'Services and pricing', href: SERVICES_PATH },
                { title: 'Insights', href: GUIDES_PATH },
              ]}
            />
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
