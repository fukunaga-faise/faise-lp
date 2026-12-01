import type { Metadata, Viewport } from 'next'
import RootShell from '@/components/RootShell'
import { noto } from '@/lib/fonts-ja'
import { SITE_URL } from '@/lib/site'

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
}

export const metadata: Metadata = {
  verification: {
    google: 'ZJwBSJHA3cQnOMN3sZvgRCI4nJJMGVRw2fnw1ZNoJvU',
  },
  title: '株式会社Faise｜東京のマーケティング会社 - 人が集まる理由を、設計する。',
  description:
    '株式会社Faiseは東京・品川のマーケティング会社です。集客戦略・事業プロデュース、インフルエンサー・コンテンツマーケティング、デジタル集客・広告運用を、戦略から実行まで一貫して支援します。美容クリニック、美容・コスメ、EC、エンタメ、観光・集客施設などの集客とブランドづくりに。',
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: '/' },
  icons: {
    icon: '/icon.png',
    shortcut: '/icon.png',
    apple: '/icon.png',
  },
  openGraph: {
    title: '株式会社Faise｜東京のマーケティング会社 - 人が集まる理由を、設計する。',
    description:
      '株式会社Faiseは東京・品川のマーケティング会社です。集客戦略・事業プロデュース、インフルエンサー・コンテンツマーケティング、デジタル集客・広告運用を、戦略から実行まで一貫して支援します。美容クリニック、美容・コスメ、EC、エンタメ、観光・集客施設などの集客とブランドづくりに。',
    type: 'website',
    locale: 'ja_JP',
    url: SITE_URL,
    siteName: '株式会社Faise',
    images: [{ url: '/og/home.jpg', width: 1200, height: 630, alt: '株式会社Faise｜東京のマーケティング会社 - 人が集まる理由を、設計する。' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og/home.jpg'],
    title: '株式会社Faise｜東京のマーケティング会社 - 人が集まる理由を、設計する。',
    description: '株式会社Faiseは東京・品川のマーケティング会社です。集客戦略・事業プロデュース、インフルエンサー・コンテンツマーケティング、デジタル集客・広告運用を、戦略から実行まで一貫して支援します。美容クリニック、美容・コスメ、EC、エンタメ、観光・集客施設などの集客とブランドづくりに。',
  },
}


export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <RootShell lang="ja" fontClassName={noto.variable}>{children}</RootShell>
}
