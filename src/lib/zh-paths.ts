// 繁体字中国語（台湾・香港）のページと、対応する英語ページの組。言語の切り替え・hreflang・サイトマップはすべてこの表から作る
// 片方だけ直すと検索エンジンが対応関係を読めなくなるので、ページを増やすときは必ずここに足す
export type ZhLocale = 'tw' | 'hk'
export const ZH_LOCALES: ZhLocale[] = ['tw', 'hk']
export const zhBase = (l: ZhLocale) => `/zh-${l}/faise-japan`
export const zhHreflang: Record<ZhLocale, string> = { tw: 'zh-Hant-TW', hk: 'zh-Hant-HK' }

const EN = '/en/faise-japan'
export const zhPairs = {
  home: { zh: '', en: EN },
  entry: { zh: '/japan-market-entry', en: `${EN}/services/japan-market-entry-strategy` },
  influencer: { zh: '/influencer-marketing', en: `${EN}/influencer-marketing` },
  makuake: { zh: '/makuake', en: `${EN}/services/japan-pr-crowdfunding` },
  cases: { zh: '/case-studies', en: `${EN}/case-studies` },
} as const
export type ZhPage = keyof typeof zhPairs
export const zhPath = (l: ZhLocale, p: ZhPage) => `${zhBase(l)}${zhPairs[p].zh}`

const keyOf = (path: string) => {
  const clean = path.replace(/\/+$/, '')
  return (Object.keys(zhPairs) as ZhPage[]).find((k) => zhPairs[k].en === clean || ZH_LOCALES.some((l) => zhPath(l, k) === clean))
}

// ページごとの hreflang。対応する中国語ページがなければ undefined（英語ページの metadata にそのまま渡せる）
export function zhAlternates(path: string): Record<string, string> | undefined {
  const k = keyOf(path)
  if (!k) return undefined
  return { en: zhPairs[k].en, 'zh-Hant-TW': zhPath('tw', k), 'zh-Hant-HK': zhPath('hk', k), 'zh-Hant': zhPath('tw', k), 'x-default': zhPairs[k].en }
}

// 右上の言語ボタンの行き先。対応するページがなければ、その言語のトップへ
export function languageLinks(path: string) {
  const k = keyOf(path) ?? 'home'
  const clean = path.replace(/\/+$/, '')
  const zh = /^\/zh-(tw|hk)(\/|$)/.exec(clean)?.[1] as ZhLocale | undefined
  return [
    { code: 'en', short: 'EN', label: 'English', href: zh ? zhPairs[k].en : clean || zhPairs.home.en, current: !zh },
    { code: 'zh-Hant-TW', short: '繁中', label: '繁體中文（台灣）', href: zhPath('tw', k), current: zh === 'tw' },
    { code: 'zh-Hant-HK', short: '繁中', label: '繁體中文（香港）', href: zhPath('hk', k), current: zh === 'hk' },
  ]
}
