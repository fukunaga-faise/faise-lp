// 英語ガイドの一覧を「読む人の目的」で分ける。並び順・見出し・予備の写真はここだけを直す。
// 記事側（japan-guides.ts）は goal を1つ書く。書き忘れても slug から推測し、写真が無ければ予備の写真を入れるので、一覧は崩れない。
import type { ZhLocale } from './zh-paths'
import { zhLocalGuides } from './zh/local-guides'
import { japanGuides, type Guide, type GuideGoal, type GuideThumbnail } from './japan-guides'

export const guideGoals: { id: GuideGoal; pick: string; title: string; text: string; start: string }[] = [
  { id: 'entry', pick: 'Enter the Japanese market', title: 'Enter the Japanese market', text: 'Routes, budgets and partner models, before you commit.', start: 'japan-market-entry' },
  { id: 'sell', pick: 'Sell online in Japan', title: 'Sell online in Japan', text: 'Your own store, Amazon, Rakuten, Qoo10 and Makuake.', start: 'japan-ecommerce-market-entry' },
  { id: 'promote', pick: 'Get known and reach customers', title: 'Get known and reach customers', text: 'Channels, social media, influencers, ads and PR.', start: 'marketing-in-japan' },
  { id: 'customers', pick: 'Adapt to Japanese customers', title: 'Adapt to Japanese customers', text: 'How people decide to buy, and what to localize.', start: 'localize-brand-japan' },
  { id: 'industry', pick: 'Launch beauty or gadgets', title: 'Launch beauty or gadgets', text: 'Launch steps and product rules by category.', start: 'launch-beauty-brand-japan' },
  { id: 'partner', pick: 'Choose an agency or partner', title: 'Choose an agency or partner', text: 'What to compare, what to ask and how to start small.', start: 'choose-marketing-agency-japan' },
  { id: 'cases', pick: 'Learn from brands that won', title: 'Learn from brands that won in Japan', text: 'How overseas brands grew here, from public sources.', start: 'anker-japan-success-case' },
]

// goal の書き忘れ用。上から順に見る
const GUESS: [RegExp, GuideGoal][] = [
  [/success-case|case-study/, 'cases'],
  [/agency|partner|country-manager|white-label|outsourc/, 'partner'],
  [/beauty|cosme|skincare|k-beauty|gadget|electronics|food|fashion|pse|giteki/, 'industry'],
  [/amazon|rakuten|qoo10|makuake|crowdfunding|ecommerce|e-commerce|shopify|sell-/, 'sell'],
  [/influencer|instagram|tiktok|line-|youtube|social|ads|advertis|pr-|marketing/, 'promote'],
  [/consumer|locali|customer|trend/, 'customers'],
]
export const goalOf = (g: Guide): GuideGoal => g.goal ?? GUESS.find(([re]) => re.test(g.slug))?.[1] ?? 'entry'

const POOL_ALT: Record<GuideGoal, [string, string]> = {
  entry: ['A business traveller with a suitcase looking out over the Tokyo skyline', 'A notebook, a map of Japan and green tea on a desk'],
  sell: ['Wrapping an online order at a small packing station', 'A commuter shopping on a smartphone on a train platform'],
  promote: ['A camera operator filming a woman in a Tokyo cafe', 'Pedestrians crossing below bright screens in Tokyo at dusk'],
  customers: ['Shoppers looking at ceramics in a Japanese lifestyle store', 'Two friends reading a product leaflet at a kitchen table'],
  industry: ['Unlabelled skincare, earbuds and a power bank on a stone surface', 'A specialist checking a cosmetic jar in a laboratory'],
  partner: ['Two business people exchanging cards in a Tokyo office lobby', 'An international team laughing in a planning meeting'],
  cases: ['Shoppers on a busy street in Tokyo', 'People queuing outside a new store in Tokyo'],
}

// 一覧の一番上のタイルに敷く写真。下の記事の写真と重なりにくいものを選ぶ
const GOAL_PHOTO: Record<GuideGoal, 1 | 2> = { entry: 1, sell: 2, promote: 2, customers: 1, industry: 1, partner: 1, cases: 1 }
export const goalPhoto = (id: GuideGoal) => `/images/guide/en/thumbs/pool-${id}-${GOAL_PHOTO[id]}.jpg`

// 表紙の写真。無い記事には目的ごとの予備を、公開日の順に交互に入れる（あとから記事が増えても入れ替わらない）
export function guidePhoto(g: Guide): GuideThumbnail {
  if (g.thumbnail) return g.thumbnail
  const goal = goalOf(g)
  const missing = japanGuides.filter((o) => !o.thumbnail && goalOf(o) === goal).sort((a, b) => (a.published + a.slug).localeCompare(b.published + b.slug))
  const n = missing.indexOf(g) % 2
  return { src: `/images/guide/en/thumbs/pool-${goal}-${n + 1}.jpg`, alt: POOL_ALT[goal][n] }
}

// 目的ごとの記事。最初に読む1本を先頭に置き、残りは新しい順。l を渡すと、その地域の中国語だけの記事も入れる
export function guidesFor(id: GuideGoal, l?: ZhLocale): Guide[] {
  const start = guideGoals.find((x) => x.id === id)!.start
  return [...(l ? zhLocalGuides[l] : []), ...japanGuides].filter((g) => goalOf(g) === id).sort((a, b) => Number(b.slug === start) - Number(a.slug === start) || b.published.localeCompare(a.published))
}

// 記事の下に出す次の記事。同じ目的を先に、足りなければほかの目的の最初の1本
export function nextGuides(g: Guide, n = 4): Guide[] {
  const starts = guideGoals.map((x) => japanGuides.find((o) => o.slug === x.start)!).filter(Boolean)
  return Array.from(new Set([...guidesFor(goalOf(g)), ...starts])).filter((o) => o.slug !== g.slug).slice(0, n)
}
