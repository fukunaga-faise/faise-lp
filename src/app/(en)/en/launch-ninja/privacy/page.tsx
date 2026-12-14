import type { Metadata } from 'next'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import TrackedAnchor from '@/components/TrackedAnchor'
import { GuideNav } from '@/components/views/JapanGuideParts'
import { NinjaFooter } from '@/components/ninja/ui'
import { display, serif } from '@/lib/jl-fonts-en'
import { JAPAN_LAUNCH_PATH_EN } from '@/lib/japan-launch'
import { NINJA_NAME } from '@/lib/japan-ninja'
import { CONTACT_EMAIL, SITE_URL } from '@/lib/site'

const PATH = '/en/launch-ninja/privacy'
const title = 'Privacy policy | LAUNCH NINJA by Faise'
const description =
  'How Faise Inc. handles personal information from inquiries, including the LAUNCH NINJA Japan Scan form: purpose of use, no sale of data, email delivery, Google Analytics 4 cookies, and how to request access or deletion.'

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: {
    canonical: PATH,
    languages: { ja: '/privacy', en: PATH },
  },
  openGraph: {
    title,
    description,
    type: 'website',
    locale: 'en_US',
    url: `${SITE_URL}${PATH}`,
    siteName: 'Faise Inc.',
    images: [{ url: '/og/launch-ninja.jpg', width: 1200, height: 630, alt: NINJA_NAME }],
  },
  twitter: { card: 'summary_large_image', title, description, images: ['/og/launch-ninja.jpg'] },
}

const h2 = 'mt-12 border-l-[3px] border-beni pl-4 font-mincho text-[clamp(22px,3vw,28px)] font-bold leading-[1.4]'
const p = 'mt-4 text-[15.5px] leading-[1.9] text-[#444]'

export default function PrivacyPage() {
  return (
    <main className={`${display.variable} ${serif.variable} bg-white text-sumi`}>
      <GuideNav />
      <article className="pt-28 pb-16 md:pt-36 md:pb-24">
        <div className="mx-auto w-full max-w-[760px] px-6 md:px-10">
          <nav aria-label="breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-[12.5px] tracking-[0.04em] text-[#777]">
            <Link href={JAPAN_LAUNCH_PATH_EN} className="hover:text-beni">{NINJA_NAME}</Link>
            <ChevronRight size={13} strokeWidth={1.5} aria-hidden="true" />
            <span aria-current="page" className="text-[#111]">Privacy policy</span>
          </nav>
          <h1 className="font-mincho text-[clamp(32px,5vw,48px)] font-bold leading-[1.25]">Privacy policy</h1>
          <p className={p}>
            Faise Inc. (株式会社Faise) handles personal information from inquiries on this website, including the Japan Scan form on LAUNCH NINJA, as follows.
          </p>

          <h2 className={h2}>Who we are</h2>
          <p className={p}>
            Faise Inc.<br />
            CEO: Haruto Fukunaga<br />
            4-18-25 Oi, Shinagawa-ku, Tokyo 140-0014, Japan<br />
            Contact: <TrackedAnchor href={`mailto:${CONTACT_EMAIL}`} event="contact" ctaText={CONTACT_EMAIL} className="underline underline-offset-4 hover:text-beni">{CONTACT_EMAIL}</TrackedAnchor>
          </p>

          <h2 className={h2}>What we collect</h2>
          <p className={p}>When you send a form, we receive the fields you fill in. That can include:</p>
          <ul className="mt-4 list-disc space-y-2 pl-6 text-[15.5px] leading-[1.85] text-[#333]">
            <li>Name, company or brand, email address, phone number, and your message</li>
            <li>On the Japan Scan form: website, product category, product or store URL, current markets, target launch timing, and message</li>
            <li>The page you sent the form from, and the referring page when the browser provides it</li>
          </ul>

          <h2 className={h2}>Why we use it</h2>
          <ul className="mt-4 list-disc space-y-2 pl-6 text-[15.5px] leading-[1.85] text-[#333]">
            <li>To reply to your inquiry and, for LAUNCH NINJA, to prepare the Japan Scan</li>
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
            <a href="https://policies.google.com/privacy" className="underline underline-offset-4 hover:text-beni" rel="noopener noreferrer">Google Privacy Policy</a>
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
            Email: <TrackedAnchor href={`mailto:${CONTACT_EMAIL}`} event="contact" ctaText={CONTACT_EMAIL} className="underline underline-offset-4 hover:text-beni">{CONTACT_EMAIL}</TrackedAnchor>
          </p>
          <p className={p}>
            Japanese version: <Link href="/privacy" className="underline underline-offset-4 hover:text-beni">個人情報保護方針</Link>.
            Company overview: <Link href="/company" className="underline underline-offset-4 hover:text-beni">株式会社Faise</Link>.
            About this service: <Link href="/en/launch-ninja/about" className="underline underline-offset-4 hover:text-beni">About LAUNCH NINJA</Link>.
          </p>
          <p className="mt-10 text-[13px] tracking-[0.04em] text-[#777]">Effective 6 December 2026</p>
        </div>
      </article>
      <NinjaFooter />
    </main>
  )
}
