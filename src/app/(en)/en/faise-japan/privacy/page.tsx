import type { Metadata } from 'next'
import Link from 'next/link'
import TrackedAnchor from '@/components/TrackedAnchor'
import Header from '@/components/tokyo/Header'
import { OG_IMAGE } from '@/components/tokyo/Home'
import { Breadcrumb } from '@/components/tokyo/SubPage'
import { Footer } from '@/components/tokyo/ui'
import { BRAND, LP_PATH } from '@/lib/faise-tokyo'
import { CONTACT_EMAIL, SITE_URL } from '@/lib/site'
import { zhAlternates } from '@/lib/zh-paths'

const PATH = '/en/faise-japan/privacy'
const title = 'Privacy policy | Faise Japan'
const description =
  'How Faise Inc. handles personal information from inquiries, including the forms on Faise Japan: purpose of use, no sale of data, email delivery, Google Analytics 4 cookies, and how to request access or deletion.'

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: {
    canonical: PATH,
    languages: { ...zhAlternates(PATH), ja: '/privacy' },
  },
  openGraph: {
    title,
    description,
    type: 'website',
    locale: 'en_US',
    url: `${SITE_URL}${PATH}`,
    siteName: BRAND,
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: BRAND }],
  },
  twitter: { card: 'summary_large_image', title, description, images: [OG_IMAGE] },
}

const h2 = 'mt-12 text-[clamp(22px,3vw,28px)] font-head leading-[1.25]'
const p = 'mt-4 text-[17px] leading-[1.65] text-[#333]'

export default function PrivacyPage() {
  return (
    <main id="main" className="bg-white text-ink">
      <Header />
      <article className="pt-28 pb-16 md:pt-36 md:pb-24">
        <div className="mx-auto w-full max-w-[760px] px-6 md:px-10">
          <Breadcrumb items={[{ name: BRAND, path: LP_PATH }, { name: 'Privacy policy', path: PATH }]} />
          <h1 className="mt-7 text-[clamp(36px,5vw,60px)] font-head leading-[1.05]">Privacy policy</h1>
          <p className={p}>
            Faise Inc. (株式会社Faise) handles personal information from inquiries on this website, including the forms on Faise Japan, as follows.
          </p>

          <h2 className={h2}>Who we are</h2>
          <p className={p}>
            Faise Inc.<br />
            CEO: Haruto Fukunaga<br />
            4-18-25 Oi, Shinagawa-ku, Tokyo 140-0014, Japan<br />
            Contact: <TrackedAnchor href={`mailto:${CONTACT_EMAIL}`} event="contact" ctaText={CONTACT_EMAIL} className="underline underline-offset-4 hover:text-accent">{CONTACT_EMAIL}</TrackedAnchor>
          </p>

          <h2 className={h2}>What we collect</h2>
          <p className={p}>When you send a form, we receive the fields you fill in. That can include:</p>
          <ul className="mt-4 list-disc space-y-2 pl-6 text-[17px] leading-[1.6] text-[#333]">
            <li>Name, company or brand, email address, phone number, and your message</li>
            <li>On the Faise Japan forms: your website or product URL, where you are in Japan today, your budget range, your message, and the way of working you asked about</li>
            <li>The page you sent the form from, the referring page when the browser provides it, and the campaign tags in the link you arrived from</li>
          </ul>

          <h2 className={h2}>Why we use it</h2>
          <ul className="mt-4 list-disc space-y-2 pl-6 text-[17px] leading-[1.6] text-[#333]">
            <li>To reply to your inquiry, arrange a call, or send the overview you asked for</li>
            <li>To contact you about a project you asked us to discuss</li>
            <li>To understand inquiries well enough to improve how we respond</li>
          </ul>
          <p className={p}>We do not use inquiry data for a purpose beyond answering and managing that conversation.</p>

          <h2 className={h2}>Sharing with third parties</h2>
          <p className={p}>
            We do not sell personal information, and we do not provide it to third parties except when the law requires it or you have agreed.
          </p>

          <h2 className={h2}>Service providers</h2>
          <p className={p}>
            We use an email delivery service (Resend) to send inquiry notifications to us and, when our sending domain is set up, an acknowledgement to you. The provider processes the message only so it can be delivered. We also use Google Analytics 4, described below.
          </p>

          <h2 className={h2}>Cookies and analytics</h2>
          <p className={p}>
            This site uses Google Analytics 4 (GA4) to understand which pages are visited. GA4 uses cookies. You can block cookies in your browser. The contact form still works if you do. Google handles analytics data under its own privacy policy.
          </p>
          <p className={p}>
            <a href="https://policies.google.com/privacy" className="underline underline-offset-4 hover:text-accent" rel="noopener noreferrer">Google Privacy Policy</a>
          </p>

          <h2 className={h2}>How long we keep it</h2>
          <p className={p}>
            We keep inquiry information for as long as we need it to respond and to continue a conversation you started, and we delete it when that purpose has ended or when we accept a deletion request, unless the law requires us to keep it.
          </p>

          <h2 className={h2}>Access, correction, and deletion</h2>
          <p className={p}>
            You can ask us to disclose, correct, or delete the personal information we hold about you, or to stop using it. Email {CONTACT_EMAIL}. We will confirm that the request comes from you, then respond as the law requires.
          </p>

          <h2 className={h2}>Contact</h2>
          <p className={p}>
            Faise Inc.<br />
            Email: <TrackedAnchor href={`mailto:${CONTACT_EMAIL}`} event="contact" ctaText={CONTACT_EMAIL} className="underline underline-offset-4 hover:text-accent">{CONTACT_EMAIL}</TrackedAnchor>
          </p>
          <p className={p}>
            Japanese version: <Link href="/privacy" className="underline underline-offset-4 hover:text-accent">個人情報保護方針</Link>.
            Company overview: <Link href="/company" className="underline underline-offset-4 hover:text-accent">株式会社Faise</Link>.
            About this service: <Link href="/en/faise-japan/about" className="underline underline-offset-4 hover:text-accent">About Faise Japan</Link>.
          </p>
          <p className="mt-10 text-[13px] tracking-[0.04em] text-[#777]">Effective 19 December 2026</p>
        </div>
      </article>
      <Footer />
    </main>
  )
}
