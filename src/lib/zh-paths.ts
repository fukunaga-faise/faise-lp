import { zhGuides } from './zh/guides'

// 繁体字中国語（台湾・香港）のページと英語ページの対応。URL は英語版の /en を /zh-tw・/zh-hk に替えたもの。
// 言語の切り替え・hreflang・サイトマップ・ページ内リンクはすべてここを使う。ガイド記事だけは、訳したもの（zh/guides.ts）に限る
export type ZhLocale = 'tw' | 'hk'
export const ZH_LOCALES: ZhLocale[] = ['tw', 'hk']
export const zhHreflang: Record<ZhLocale, string> = { tw: 'zh-Hant-TW', hk: 'zh-Hant-HK' }
const EN_HOME = '/en/faise-japan'

const split = (href: string) => /^([^?#]*?)\/?([?#].*)?$/.exec(href)!
export function hasZh(path: string) {
  if (path !== '/en/agency-partners' && path !== EN_HOME && !path.startsWith(`${EN_HOME}/`)) return false
  const guide = /^\/en\/faise-japan\/guide\/([^/]+)$/.exec(path)
  return guide ? zhGuides.includes(guide[1]) : true
}
// 英語サイト内のリンク → 中国語ページのリンク。中国語版がなければ英語のまま
export function zhHref(href: string, l: ZhLocale) {
  if (!href.startsWith('/en/')) return href
  const [, path, rest = ''] = split(href)
  return hasZh(path) ? `/zh-${l}${path.slice(3)}${rest}` : href
}
const toEn = (path: string) => path.replace(/^\/zh-(tw|hk)(?=\/)/, '/en').replace(/\/+$/, '')

// ページごとの hreflang。中国語版がなければ undefined
export function zhAlternates(path: string): Record<string, string> | undefined {
  const en = toEn(path)
  if (!hasZh(en)) return undefined
  return { en, 'zh-Hant-TW': zhHref(en, 'tw'), 'zh-Hant-HK': zhHref(en, 'hk'), 'zh-Hant': zhHref(en, 'tw'), 'x-default': en }
}

// 右上の言語ボタンの行き先。対応するページがなければ、その言語のトップへ
export function languageLinks(path: string) {
  const zh = /^\/zh-(tw|hk)(\/|$)/.exec(path)?.[1] as ZhLocale | undefined
  const en = toEn(path)
  const target = hasZh(en) ? en : EN_HOME
  return [
    { code: 'en', short: 'EN', label: 'English', href: zh ? target : en || EN_HOME, current: !zh },
    { code: 'zh-Hant-TW', short: '繁中', label: '繁體中文（台灣）', href: zhHref(target, 'tw'), current: zh === 'tw' },
    { code: 'zh-Hant-HK', short: '繁中', label: '繁體中文（香港）', href: zhHref(target, 'hk'), current: zh === 'hk' },
  ]
}
