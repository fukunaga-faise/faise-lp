import type { Metadata, Viewport } from 'next'
import RootShell from '@/components/RootShell'
import { fontsZhHK } from '@/lib/fonts-zh-hk'
import { SITE_URL } from '@/lib/site'

export const viewport: Viewport = { width: 'device-width', initialScale: 1 }
export const metadata: Metadata = {
  verification: { google: 'ZJwBSJHA3cQnOMN3sZvgRCI4nJJMGVRw2fnw1ZNoJvU' },
  metadataBase: new URL(SITE_URL),
  icons: { icon: '/icon.png', shortcut: '/icon.png', apple: '/icon.png' },
}

// 繁体字中国語（香港）。見た目は英語サイトと同じ配色（font-en）に、中国語の書体と行間（font-zh）を重ねる
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <RootShell lang="en" htmlLang="zh-Hant-HK" fontClassName={`font-en font-zh ${fontsZhHK}`}>{children}</RootShell>
}
