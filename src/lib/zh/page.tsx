import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import type { ReactNode } from 'react'
import { SITE_URL } from '@/lib/site'
import { zhAlternates, type ZhLocale } from '@/lib/zh-paths'
import { ZhProvider } from './context'
import { node, setPage, tr } from './localize'
import { resolve } from './pages'

// /zh-tw/…・/zh-hk/… の共通ページ
const join = (path: string[]) => path.map(decodeURIComponent).join('/')
export function zhMetadata(l: ZhLocale, segs: string[]): Metadata {
  const path = join(segs)
  const r = resolve(path, l)
  setPage(path)
  if (!r) return {}
  const m = r.mod.metadata ?? r.mod.generateMetadata!(r.props)
  const raw = m.title && typeof m.title === 'object' && 'absolute' in m.title ? m.title.absolute : m.title
  const title = tr(String(raw), l)
  const description = tr(m.description ?? '', l)
  const url = `/zh-${l}/${path}`
  const images = (m.openGraph?.images ?? undefined) as undefined
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url, languages: zhAlternates(url) },
    openGraph: { title, description, type: 'website', locale: l === 'tw' ? 'zh_TW' : 'zh_HK', url: `${SITE_URL}${url}`, siteName: 'Faise Japan', images },
    twitter: { card: 'summary_large_image', title, description, images },
  }
}
export default function ZhPage({ l, segs }: { l: ZhLocale; segs: string[] }) {
  const r = resolve(join(segs), l)
  if (!r) notFound()
  setPage(join(segs))
  const Page = r.mod.default as (p: unknown) => ReactNode
  return <ZhProvider l={l}>{node(Page(r.props), l)}</ZhProvider>
}
