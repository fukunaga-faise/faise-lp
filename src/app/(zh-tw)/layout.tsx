import type { Metadata, Viewport } from 'next'
import RootShell from '@/components/RootShell'
import { fontsZhTW } from '@/lib/fonts-zh-tw'
import { SITE_URL } from '@/lib/site'

export const viewport: Viewport = { width: 'device-width', initialScale: 1 }
export const metadata: Metadata = {
  verification: { google: 'ZJwBSJHA3cQnOMN3sZvgRCI4nJJMGVRw2fnw1ZNoJvU' },
  metadataBase: new URL(SITE_URL),
  icons: { icon: '/icon.png', shortcut: '/icon.png', apple: '/icon.png' },
}

// 繁体字中国語（台湾）。見た目は英語サイトと同じ配色（font-en）に、中国語の書体と行間（font-zh）を重ねる
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <RootShell lang="en" htmlLang="zh-Hant-TW" fontClassName={`font-en font-zh ${fontsZhTW}`}>{children}</RootShell>
}
