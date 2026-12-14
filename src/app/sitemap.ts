import { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/site'
import { guides } from '@/lib/clinic-guides'
import { MARKETING_GUIDE_BASE, marketingGuides } from '@/lib/marketing-guides'
import { services } from '@/lib/services'
import { cases } from '@/lib/cases'
import { GUIDE_BASE, japanGuides } from '@/lib/japan-guides'
import { ninjaPages } from '@/lib/japan-ninja'

type Entry = MetadataRoute.Sitemap[number]

// 日本語のページ（英語サイトは Japan Launch LP だけなので、英語版の対応ページはない）
function page(path: string, priority: number, lastModified: Date): Entry[] {
  return [{ url: `${SITE_URL}${path === '/' ? '' : path}`, lastModified, changeFrequency: 'monthly', priority }]
}

// Japan Launch は英語版がメイン（x-default も英語）
function japanLaunch(lastModified: Date): Entry[] {
  const ja = `${SITE_URL}/japan-launch`
  const en = `${SITE_URL}/en/launch-ninja`
  const alternates = { languages: { en, ja, 'x-default': en } }
  return [
    { url: en, lastModified, changeFrequency: 'weekly', priority: 0.9, alternates },
    { url: ja, lastModified, changeFrequency: 'monthly', priority: 0.6, alternates },
  ]
}

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  // 旧 /en/japan-launch は 301 の転送元なのでサイトマップに入れない。英語ガイドは GUIDE_BASE（/en/launch-ninja/guide）だけ。
  const entries: MetadataRoute.Sitemap = [
    ...page('/', 1, now),
    ...page('/clinic', 0.8, now),
    ...page('/group-casting', 0.8, now),
    ...page('/company', 0.5, now),
    ...page('/privacy', 0.3, now),
    ...page('/en/launch-ninja/privacy', 0.3, now),
    ...japanLaunch(now),
    ...services.flatMap((s) => page(`/services/${s.slug}`, 0.7, now)),
    ...cases.filter((c) => c.slug !== 'beauty-clinic').flatMap((c) => page(`/works/${c.slug}`, 0.7, now)),
    // LAUNCH NINJA の下層ページ（About・インフルエンサー・事例・FAQ）
    ...ninjaPages.map((p) => ({ url: `${SITE_URL}${p.path}`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.7 })),
    // 英語のガイド記事（Japan Launch LP の配下）
    { url: `${SITE_URL}${GUIDE_BASE}`, lastModified: now, changeFrequency: 'weekly', priority: 0.6 },
    ...japanGuides.map((g) => ({
      url: `${SITE_URL}${GUIDE_BASE}/${g.slug}`,
      lastModified: new Date(g.updated),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
    { url: `${SITE_URL}${MARKETING_GUIDE_BASE}`, lastModified: now, changeFrequency: 'weekly', priority: 0.7 },
    ...marketingGuides.map((g) => ({
      url: `${SITE_URL}${MARKETING_GUIDE_BASE}/${g.slug}`,
      lastModified: new Date(g.updated),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
    { url: `${SITE_URL}/clinic/guide`, lastModified: now, changeFrequency: 'weekly', priority: 0.6 },
    ...guides.map((g) => ({
      url: `${SITE_URL}/clinic/guide/${g.slug}`,
      lastModified: new Date(g.updated),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
  ]
  return entries.filter((entry) => !entry.url.includes('/en/japan-launch'))
}
