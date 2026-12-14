import type { Metadata } from 'next'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import Nav from '@/components/Nav'
import TrackedAnchor from '@/components/TrackedAnchor'
import { Footer } from '@/components/CTA'
import { CONTACT_EMAIL, SITE_URL } from '@/lib/site'

const title = '個人情報保護方針 | 株式会社Faise'
const description =
  '株式会社Faiseの個人情報保護方針です。お問い合わせでお預かりする情報の利用目的、第三者提供、メール配信の委託、アクセス解析（Google アナリティクス 4）と開示等のご請求について定めています。'

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: '/privacy',
    languages: { ja: '/privacy', en: '/en/launch-ninja/privacy' },
  },
  openGraph: {
    title,
    description,
    type: 'website',
    locale: 'ja_JP',
    url: `${SITE_URL}/privacy`,
    siteName: '株式会社Faise',
    images: [{ url: '/og/home.jpg', width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image', title, description, images: ['/og/home.jpg'] },
}

const h2 = 'mt-12 border-l-[3px] border-brand pl-4 text-[clamp(19px,2.6vw,24px)] font-medium leading-[1.6]'
const p = 'mt-4 text-[15px] leading-[2.05] tracking-[0.03em] text-[#444]'

export default function PrivacyPage() {
  return (
    <main className="bg-white text-[#111]">
      <Nav base="/" />
      <article className="pt-28 pb-16 md:pt-40 md:pb-24">
        <div className="mx-auto w-full max-w-[760px] px-6 md:px-10">
          <nav aria-label="breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-[12.5px] tracking-[0.04em] text-[#777]">
            <Link href="/" className="hover:text-brand">ホーム</Link>
            <ChevronRight size={13} strokeWidth={1.5} aria-hidden="true" />
            <span aria-current="page" className="text-[#111]">個人情報保護方針</span>
          </nav>
          <p className="flex items-center gap-3 font-inter text-[11px] font-medium uppercase tracking-[0.28em] text-brand md:text-[12px]">
            <span className="block h-px w-7 bg-gradient-to-r from-brand-sky to-brand" />
            Privacy
          </p>
          <h1 className="mt-5 text-[clamp(26px,4.6vw,42px)] font-medium leading-[1.5] tracking-[0.02em]">個人情報保護方針</h1>
          <p className={p}>
            株式会社Faise（以下「当社」）は、お問い合わせやご相談を通じてお預かりする個人情報を、次のとおり取り扱います。
          </p>

          <h2 className={h2}>事業者</h2>
          <p className={p}>
            株式会社Faise<br />
            代表取締役 福永 遥斗<br />
            〒140-0014 東京都品川区大井4-18-25<br />
            連絡先: <TrackedAnchor href={`mailto:${CONTACT_EMAIL}`} event="contact" ctaText={CONTACT_EMAIL} className="underline underline-offset-4 hover:text-brand">{CONTACT_EMAIL}</TrackedAnchor>
          </p>

          <h2 className={h2}>取得する情報</h2>
          <p className={p}>お問い合わせフォームで、次の情報をご入力いただくことがあります。</p>
          <ul className="mt-4 list-disc space-y-2 pl-6 text-[15px] leading-[1.9] text-[#333]">
            <li>お名前、会社名・店舗名またはブランド名、メールアドレス、電話番号、お問い合わせ内容</li>
            <li>海外ブランド向けのフォームでは、Webサイト、商品カテゴリ、商品・ストアのURL、現在の販売国・地域、ローンチ希望時期、ご相談内容</li>
            <li>どのページから送信されたか、および参照元（リファラ）</li>
          </ul>

          <h2 className={h2}>利用目的</h2>
          <ul className="mt-4 list-disc space-y-2 pl-6 text-[15px] leading-[1.9] text-[#333]">
            <li>お問い合わせへの回答、ご相談、ご提案のための連絡</li>
            <li>サービス提供に必要な連絡</li>
            <li>お問い合わせ内容の確認と、対応の改善</li>
          </ul>
          <p className={p}>利用目的の達成に必要な範囲を超えて、個人情報を利用しません。</p>

          <h2 className={h2}>第三者提供</h2>
          <p className={p}>
            法令に基づく場合を除き、ご本人の同意なく、お預かりした個人情報を第三者に提供しません。
          </p>

          <h2 className={h2}>委託</h2>
          <p className={p}>
            利用目的の達成に必要な範囲で、個人情報の取り扱いを外部に委託することがあります。お問い合わせメールの送信には、メール配信サービス（Resend）を利用しています。委託先には、委託した業務の範囲で必要かつ適切な監督を行います。
          </p>

          <h2 className={h2}>Cookie とアクセス解析</h2>
          <p className={p}>
            当サイトでは、閲覧状況を把握するために Google アナリティクス 4（GA4）を使用しています。GA4 は Cookie を使い、閲覧したページなどの情報を収集します。収集された情報は Google のプライバシーポリシーに従って取り扱われます。ブラウザの設定で Cookie を無効にできます。無効にしても、お問い合わせフォームはご利用いただけます。
          </p>
          <p className={p}>
            <a href="https://policies.google.com/privacy" className="underline underline-offset-4 hover:text-brand" rel="noopener noreferrer">Google のプライバシーポリシー</a>
          </p>

          <h2 className={h2}>安全管理</h2>
          <p className={p}>
            個人情報の漏えい、滅失、毀損を防ぐため、合理的な安全管理措置を講じます。
          </p>

          <h2 className={h2}>開示・訂正・削除等のご請求</h2>
          <p className={p}>
            ご本人から、個人情報の開示、訂正、追加、削除、利用停止、または第三者提供の停止を求められた場合は、ご本人であることを確認したうえで、法令に従って対応します。下記の窓口までご連絡ください。
          </p>

          <h2 className={h2}>お問い合わせ窓口</h2>
          <p className={p}>
            株式会社Faise<br />
            メール: <TrackedAnchor href={`mailto:${CONTACT_EMAIL}`} event="contact" ctaText={CONTACT_EMAIL} className="underline underline-offset-4 hover:text-brand">{CONTACT_EMAIL}</TrackedAnchor>
          </p>
          <p className={p}>
            英語版は <Link href="/en/launch-ninja/privacy" className="underline underline-offset-4 hover:text-brand">Privacy policy</Link> です。会社の概要は<Link href="/company" className="underline underline-offset-4 hover:text-brand">会社概要</Link>をご覧ください。
          </p>
          <p className="mt-10 text-[13px] tracking-[0.04em] text-[#777]">制定日: 2026年12月6日</p>
        </div>
      </article>
      <Footer />
    </main>
  )
}
