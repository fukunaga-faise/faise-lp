import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import * as agency from '@/app/(en)/en/agency-partners/page'
import * as home from '@/app/(en)/en/faise-japan/page'
import * as about from '@/app/(en)/en/faise-japan/about/page'
import * as caseList from '@/app/(en)/en/faise-japan/case-studies/page'
import * as caseDetail from '@/app/(en)/en/faise-japan/case-studies/[slug]/page'
import * as faq from '@/app/(en)/en/faise-japan/faq/page'
import * as founder from '@/app/(en)/en/faise-japan/founder/page'
import * as grow from '@/app/(en)/en/faise-japan/grow-sales-in-japan/page'
import * as guideList from '@/app/(en)/en/faise-japan/guide/page'
import * as guideDetail from '@/app/(en)/en/faise-japan/guide/[slug]/page'
import * as beauty from '@/app/(en)/en/faise-japan/industries/k-beauty-cosmetics-marketing/page'
import * as influencer from '@/app/(en)/en/faise-japan/influencer-marketing/page'
import * as overview from '@/app/(en)/en/faise-japan/overview/page'
import * as privacy from '@/app/(en)/en/faise-japan/privacy/page'
import * as reviews from '@/app/(en)/en/faise-japan/reviews/page'
import * as services from '@/app/(en)/en/faise-japan/services/page'
import * as serviceDetail from '@/app/(en)/en/faise-japan/services/[slug]/page'
import * as entry from '@/app/(en)/en/faise-japan/services/japan-market-entry-strategy/page'
import * as social from '@/app/(en)/en/faise-japan/services/social-media-marketing-japan/page'
import type { ZhLocale } from '@/lib/zh-paths'
import { zhGuides, zhLocalSlugs } from './guides'

// 英語ページの一覧。英語ページを増やしたら、ここにも足す（sitemap.ts と zh-paths.ts は自動で追随する）
type Props = { params: { slug: string; l?: ZhLocale } }
type Mod = { default: (p: never) => ReactNode; metadata?: Metadata; generateMetadata?: (p: Props) => Metadata; generateStaticParams?: () => { slug: string }[] }
const fixed: Record<string, Mod> = {
  'agency-partners': agency, 'faise-japan': home, 'faise-japan/about': about, 'faise-japan/case-studies': caseList, 'faise-japan/faq': faq, 'faise-japan/founder': founder,
  'faise-japan/grow-sales-in-japan': grow, 'faise-japan/guide': guideList, 'faise-japan/industries/k-beauty-cosmetics-marketing': beauty, 'faise-japan/influencer-marketing': influencer,
  'faise-japan/overview': overview, 'faise-japan/privacy': privacy, 'faise-japan/reviews': reviews, 'faise-japan/services': services,
  'faise-japan/services/japan-market-entry-strategy': entry, 'faise-japan/services/social-media-marketing-japan': social,
}
const dynamic: [string, Mod][] = [['faise-japan/case-studies', caseDetail], ['faise-japan/services', serviceDetail], ['faise-japan/guide', guideDetail]]

const GUIDES = 'faise-japan/guide'
export function resolve(path: string, l: ZhLocale): { mod: Mod; props: Props } | undefined {
  if (fixed[path]) return { mod: fixed[path], props: { params: { slug: '', l } } }
  const i = path.lastIndexOf('/')
  const slug = path.slice(i + 1)
  if (path === `${GUIDES}/${slug}` && zhLocalSlugs[l].includes(slug)) return { mod: guideDetail, props: { params: { slug, l } } }
  const mod = dynamic.find(([base]) => base === path.slice(0, i))?.[1]
  if (!mod?.generateStaticParams!().some((p) => p.slug === slug) || (mod === guideDetail && !zhGuides.includes(slug))) return undefined
  return { mod, props: { params: { slug } } }
}
export const zhPagePaths = (l: ZhLocale) => [
  ...Object.keys(fixed),
  ...zhLocalSlugs[l].map((s) => `${GUIDES}/${s}`),
  ...dynamic.flatMap(([base, m]) => m.generateStaticParams!().map((p) => `${base}/${p.slug}`).filter((p) => m !== guideDetail || zhGuides.includes(p.slice(p.lastIndexOf('/') + 1)))),
]
