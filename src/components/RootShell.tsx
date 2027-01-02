import { Inter } from 'next/font/google'
import type { ReactNode } from 'react'
import AttributionCapture from '@/components/AttributionCapture'
import { LanguageProvider, type Lang } from '@/lib/language'
import { SITE_URL, ORG_ID, FOUNDER_ID, PRTIMES_COMPANY_URL, COMPANY_LINKEDIN_URL, FOUNDER_LINKEDIN_URL, CONTACT_EMAIL, CORPORATE_NUMBER, NTA_CORPORATE_NUMBER_URL } from '@/lib/site'
import '@/app/globals.css'

// 日本語（/）と英語（/en）の2つのルートレイアウトで共通の <html> 骨組み。
// GA4・会社の構造化データ・フォントはここで1回だけ読み込む。

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

// 日本語の本文フォント（Noto Sans JP）は日本語レイアウトから fontClassName で渡す（src/lib/fonts-ja.ts）。
// 英語レイアウトでは読み込まず、font-en クラスで --font-noto を Inter に向ける（globals.css）。

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['Organization', 'ProfessionalService'],
      '@id': ORG_ID,
      name: '株式会社Faise',
      alternateName: ['Faise Inc.', 'Faise Japan'],
      url: SITE_URL,
      logo: `${SITE_URL}/logo-mark.png`,
      email: CONTACT_EMAIL,
      foundingDate: '2025-12',
      founder: { '@id': FOUNDER_ID },
      identifier: { '@type': 'PropertyValue', propertyID: 'Japan Corporate Number', value: CORPORATE_NUMBER },
      sameAs: [PRTIMES_COMPANY_URL, COMPANY_LINKEDIN_URL, NTA_CORPORATE_NUMBER_URL],
      address: {
        '@type': 'PostalAddress',
        postalCode: '140-0014',
        addressLocality: '品川区',
        streetAddress: '大井4-18-25',
        addressRegion: '東京都',
        addressCountry: 'JP',
      },
      slogan: '人が集まる理由を、設計する。',
      image: `${SITE_URL}/og/home.jpg`,
      areaServed: { '@type': 'Country', name: '日本' },
      knowsAbout: [
        'マーケティング',
        'マーケティング戦略',
        '集客戦略',
        '事業プロデュース',
        'ブランディング',
        '体験設計',
        'インフルエンサーマーケティング',
        'インフルエンサーキャスティング',
        'コンテンツマーケティング',
        'SNSマーケティング',
        'SNS運用',
        '広告制作',
        'ショート動画・UGC制作',
        'デジタル広告運用',
        'SNS広告運用',
        'EC・D2Cのマーケティング',
        '美容クリニックの集客支援',
        '海外ブランドの日本進出支援',
      ],
      makesOffer: [
        { '@type': 'Offer', itemOffered: { '@id': `${SITE_URL}/clinic#service` } },
        { '@type': 'Offer', itemOffered: { '@id': `${SITE_URL}/services/strategy#service` } },
        { '@type': 'Offer', itemOffered: { '@id': `${SITE_URL}/services/ad-creative#service` } },
        { '@type': 'Offer', itemOffered: { '@id': `${SITE_URL}/services/influencer-marketing#service` } },
        { '@type': 'Offer', itemOffered: { '@id': `${SITE_URL}/group-casting#service` } },
        { '@type': 'Offer', itemOffered: { '@id': `${SITE_URL}/services/sns#service` } },
        { '@type': 'Offer', itemOffered: { '@id': `${SITE_URL}/services/digital-ads#service` } },
        { '@type': 'Offer', itemOffered: { '@id': `${SITE_URL}/en/faise-japan#service` } },
      ],
      description:
        '株式会社Faiseは東京・品川のマーケティング会社です。戦略・コンセプト設計、広告制作、インフルエンサーマーケティング、SNS運用、広告運用の5つのサービスで、事業が選ばれる仕組みを戦略から実行まで一貫して設計・支援します。',
    },
    {
      '@type': 'Person',
      '@id': FOUNDER_ID,
      name: '福永 遥斗',
      alternateName: 'Haruto Fukunaga',
      jobTitle: '代表取締役',
      worksFor: { '@id': ORG_ID },
      sameAs: [FOUNDER_LINKEDIN_URL],
      description: 'ソニー株式会社（2021–2023）、株式会社刀（2023–2025）を経て、2025年に株式会社Faiseを設立。テーマパークや集客施設のマーケティングに携わる。',
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: '株式会社Faise',
      inLanguage: 'ja',
      publisher: { '@id': ORG_ID },
    },
  ],
}


export default function RootShell({ lang, htmlLang = lang, fontClassName = '', children }: { lang: Lang; htmlLang?: string; fontClassName?: string; children: ReactNode }) {
  return (
    <html lang={htmlLang} className={`${inter.variable} ${fontClassName}`}>
      <head>
        {/* 手元の確認やプレビューの操作が GA4 に混ざらないよう、本番のドメイン以外では送らない */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-8N1V5BVY4K" />
        <script
          dangerouslySetInnerHTML={{
            __html: `if(!/(^|\\.)faise-inc\\.com$/.test(location.hostname))window['ga-disable-G-8N1V5BVY4K']=true;window.dataLayer = window.dataLayer || [];function gtag(){dataLayer.push(arguments);}gtag('js', new Date());gtag('config', 'G-8N1V5BVY4K');`,
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body className="font-sans bg-white text-[#111]">
        <LanguageProvider lang={lang}>
          <AttributionCapture />
          {children}
        </LanguageProvider>
      </body>
    </html>
  )
}
