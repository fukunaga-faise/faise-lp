import { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/site'
import { guides } from '@/lib/clinic-guides'
import { MARKETING_GUIDE_BASE, marketingGuides } from '@/lib/marketing-guides'
import { services } from '@/lib/services'
import { cases } from '@/lib/cases'
import { GUIDE_BASE, japanGuides } from '@/lib/japan-guides'
import { casePath, cases as tokyoCases } from '@/lib/faise-tokyo'
import { pages as tokyoPages, serviceDetails } from '@/lib/tokyo-pages'
import { dedicatedEnPages } from '@/lib/phase1-pages'
import { ZH_LOCALES, zhAlternates } from '@/lib/zh-paths'
import { zhPagePaths } from '@/lib/zh/pages'

type Entry = MetadataRoute.Sitemap[number]

// 日本語のページ（英語サイトは Japan Launch LP だけなので、英語版の対応ページはない）
function page(path: string, priority: number, lastModified: Date): Entry[] {
  return [{ url: `${SITE_URL}${path === '/' ? '' : path}`, lastModified, changeFrequency: 'monthly', priority }]
}

// 中国語版（台湾・香港）があるページの対応表。中国語版が無ければ undefined
function absAlternates(path: string) {
  const a = zhAlternates(path)
  return a && Object.fromEntries(Object.entries(a).map(([k, v]) => [k, `${SITE_URL}${v}`]))
}
function chinese(lastModified: Date): Entry[] {
  return ZH_LOCALES.flatMap((l) =>
    zhPagePaths(l).map((p) => ({ url: `${SITE_URL}/zh-${l}/${p}`, lastModified, changeFrequency: 'monthly' as const, priority: p === 'faise-japan' ? 0.8 : 0.6, alternates: { languages: absAlternates(`/zh-${l}/${p}`) } })),
  )
}

// Japan Launch は英語版がメイン（x-default も英語）
function japanLaunch(lastModified: Date): Entry[] {
  const ja = `${SITE_URL}/japan-launch`
  const en = `${SITE_URL}/en/faise-japan`
  const alternates = { languages: { ...absAlternates('/en/faise-japan'), ja } }
  return [
    { url: en, lastModified, changeFrequency: 'weekly', priority: 0.9, alternates },
    { url: ja, lastModified, changeFrequency: 'monthly', priority: 0.6, alternates },
  ]
}

// ガイドは公開日・更新日がある。一覧はその中の新しい日付。ビルド時刻は使わない。
function guideDate(g: { updated?: string; published?: string }) {
  return new Date(g.updated || g.published || '2026-01-01')
}

function latestGuideDate(items: { updated?: string; published?: string }[]) {
  const stamps = items.map((g) => (g.updated || g.published || '2026-01-01'))
  return new Date(stamps.reduce((a, b) => (a > b ? a : b)))
}

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  // 旧 /en/japan-launch と /en/launch-ninja は 301 の転送元なのでサイトマップに入れない。英語ガイドは GUIDE_BASE（/en/faise-japan/guide）だけ。
  const entries: MetadataRoute.Sitemap = [
    ...page('/', 1, now),
    ...page('/clinic', 0.8, now),
    ...page('/group-casting', 0.8, now),
    ...page('/company', 0.5, now),
    ...page('/why-faise', 0.7, now),
    ...page('/industries/beauty-cosmetics-brand', 0.7, now),
    ...page('/privacy', 0.3, now),
    ...page('/en/faise-japan/privacy', 0.3, now),
    ...japanLaunch(now),
    ...chinese(now),
    ...services.flatMap((s) => page(`/services/${s.slug}`, 0.7, now)),
    ...cases.filter((c) => c.slug !== 'beauty-clinic').flatMap((c) => page(`/works/${c.slug}`, 0.7, now)),
    // Faise Japan（英語サイト）の下層ページと代理店向けページ
    ...Object.values(tokyoPages).map((p) => ({ url: `${SITE_URL}${p.path}`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.7 })),
    // サービス別・事例別のページ（1テーマ1ページ）
    ...[...serviceDetails.map((s) => s.path), ...dedicatedEnPages.map((p) => p.path), ...tokyoCases.map((c) => casePath(c.slug))].map((path) => ({ url: `${SITE_URL}${path}`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.7 })),
    // 英語のガイド記事（Japan Launch LP の配下）
    { url: `${SITE_URL}${GUIDE_BASE}`, lastModified: latestGuideDate(japanGuides), changeFrequency: 'weekly', priority: 0.6 },
    ...japanGuides.map((g) => ({
      url: `${SITE_URL}${GUIDE_BASE}/${g.slug}`,
      lastModified: guideDate(g),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
    { url: `${SITE_URL}${MARKETING_GUIDE_BASE}`, lastModified: latestGuideDate(marketingGuides), changeFrequency: 'weekly', priority: 0.7 },
    ...marketingGuides.map((g) => ({
      url: `${SITE_URL}${MARKETING_GUIDE_BASE}/${g.slug}`,
      lastModified: guideDate(g),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
    { url: `${SITE_URL}/clinic/guide`, lastModified: latestGuideDate(guides), changeFrequency: 'weekly', priority: 0.6 },
    ...guides.map((g) => ({
      url: `${SITE_URL}/clinic/guide/${g.slug}`,
      lastModified: guideDate(g),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
  ]
  return entries
    .filter((entry) => !entry.url.includes('/en/japan-launch') && !entry.url.includes('/en/launch-ninja'))
    .map((entry) => {
      const languages = entry.alternates ? undefined : absAlternates(entry.url.slice(SITE_URL.length))
      return languages ? { ...entry, alternates: { languages } } : entry
    })
}
