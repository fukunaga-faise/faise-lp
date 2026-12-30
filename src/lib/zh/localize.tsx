import { Fragment, cloneElement, isValidElement, type ReactElement, type ReactNode } from 'react'
import { SITE_URL } from '@/lib/site'
import { zhHreflang, zhHref, type ZhLocale } from '@/lib/zh-paths'
import { dict } from './dict'
import { dictGuides } from './dict-guides'
import { dictHk, dictTw } from './dict-local'
import { asIs, pattern } from './patterns'
import { toHk } from './terms'

// 英語ページをそのまま描き、文章だけを中国語に置き換える。構成・画像・数字は英語版と必ず同じになる。
// ・訳文は dict.ts と dict-guides.ts（英語の文 → 台湾の中国語）、日付などの決まった形は patterns.ts。香港は用語を置き換え、別の文にしたいものだけ dict-local.ts に書く
// ・文の途中にリンクや太字があるときは、その位置を {1}{2} と書いた1つの文として引く
// ・「¦」は改行してよい位置（見出しが単語の途中で折れないように使う）
// ・訳がない文は英語のまま出る。ZH_MISSING=ファイル名 を付けてビルドすると、訳がない文がそのファイルに書き出される
const missing = new Set<string>()
let page = ''
export const setPage = (p: string) => { page = p }
function miss(s: string) {
  const out = process.env.ZH_MISSING
  if (!out || asIs(s) || missing.has(s)) return
  missing.add(s)
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  ;(eval('require')('fs') as typeof import('fs')).appendFileSync(out, `${JSON.stringify([page, s])}\n`)
}
const norm = (s: string) => s.replace(/\s+/g, ' ').trim()
// 中国語だけの記事（local-guides.ts）の文。漢字のほうが多ければ、すでに中国語なのでそのまま出す
const isZh = (s: string) => (s.match(/[\u4e00-\u9fff]/g) ?? []).length >= 2 * (s.match(/[A-Za-z]{2,}/g) ?? []).length
function find(s: string, l: ZhLocale) {
  const k = norm(s)
  const t = dict[k] ?? dictGuides[k] ?? pattern(k)
  if (t === undefined && isZh(k)) return k
  if (l === 'tw') return dictTw[k] ?? t
  return dictHk[k] ?? (t === undefined ? undefined : toHk(t))
}
const hasWords = (s: string) => /[A-Za-z]{2,}|\d[MK]\b/.test(s)
export function tr(s: string, l: ZhLocale) {
  if (!hasWords(s)) return s
  const t = find(s, l)
  if (t === undefined) { miss(norm(s)); return s }
  return t.replace(/¦/g, '')
}
const pieces = (t: string): ReactNode => (t.includes('¦') ? t.split('¦').map((x, i) => <span key={i} className="inline-block">{x}</span>) : t)

type P = Record<string, unknown> & { children?: ReactNode }
const SKIP = new Set(['ctaText', 'className', 'id', 'src', 'srcSet', 'sizes', 'style', 'ctaId', 'placement', 'lpEvent', 'event', 'name', 'type', 'slug', 'plan', 'rel', 'target', 'tone', 'key', 'autoComplete', 'mode', 'width', 'height', 'viewBox', 'd', 'lang', 'role'])

// 部品に渡す値（alt・aria-label・一覧の配列など）
function value(v: unknown, l: ZhLocale, k = ''): unknown {
  if (typeof v === 'string') {
    if (k === 'href' || k === 'path' || k === 'url') return zhHref(v, l)
    return SKIP.has(k) || (k.startsWith('data-') && k !== 'data-label') || v.startsWith('/') || v.startsWith('#') || v.startsWith('http') ? v : tr(v, l)
  }
  if (isValidElement(v)) return node(v, l)
  if (Array.isArray(v)) return v.some(isValidElement) ? kids(v as ReactNode, l) : v.map((x) => value(x, l, k))
  if (v && typeof v === 'object' && Object.getPrototypeOf(v) === Object.prototype && !('$$typeof' in v) && !SKIP.has(k)) return Object.fromEntries(Object.entries(v).map(([n, x]) => [n, value(x, l, n)]))
  return v
}

const isNowrap = (x: ReactNode): x is ReactElement<P> => isValidElement<P>(x) && x.type === 'span' && x.props.className === 'whitespace-nowrap' && typeof x.props.children === 'string'
const flat = (c: ReactNode): ReactNode[] => (Array.isArray(c) ? (c as ReactNode[]).flatMap(flat) : [c])

function kids(c: ReactNode, l: ZhLocale): ReactNode {
  if (typeof c === 'string') return hasWords(c) ? pieces(text(c, l)) : c
  if (!Array.isArray(c)) return node(c, l)
  // 隣り合う文字列と、ハイフン語の改行止め（keepHyphens）を1つの文にまとめる
  const parts: ReactNode[] = []
  for (const x of flat(c)) {
    if (x === null || x === undefined || typeof x === 'boolean') continue
    const s = typeof x === 'string' || typeof x === 'number' ? String(x) : isNowrap(x) ? String(x.props.children) : null
    if (s !== null && typeof parts[parts.length - 1] === 'string') parts[parts.length - 1] += s
    else parts.push(s ?? x)
  }
  if (parts.length === 1) return typeof parts[0] === 'string' ? kids(parts[0], l) : keyed(node(parts[0], l), 0)
  const words = parts.some((x) => typeof x === 'string' && hasWords(x))
  if (words && parts.some((x) => typeof x !== 'string')) {
    let n = 0
    const els: ReactNode[] = []
    const key = parts.map((x) => (typeof x === 'string' ? x : (els.push(x), `{${++n}}`))).join('')
    const t = find(key, l)
    if (t !== undefined) return t.split(/\{(\d+)\}/).map((x, i) => (i % 2 ? <Fragment key={i}>{node(els[Number(x) - 1], l)}</Fragment> : <Fragment key={i}>{pieces(x)}</Fragment>))
    if (key.replace(/\{\d+\}/g, '').trim().split(/\s+/).length > 2) miss(norm(key))
  }
  return parts.map((x, i) => (typeof x === 'string' ? <Fragment key={i}>{hasWords(x) ? pieces(text(x, l)) : x}</Fragment> : keyed(node(x, l), i)))
}
const keyed = (x: ReactNode, i: number) => <Fragment key={isValidElement(x) && x.key !== null ? `k${x.key}` : i}>{x}</Fragment>
// 前後の空白は残す
function text(s: string, l: ZhLocale) {
  if (norm(s) === 'Japan') return s // フッターのブランド名「Faise Japan」が2行に分かれている
  const t = find(s, l)
  if (t === undefined) { miss(norm(s)); return s }
  return `${/^\s/.test(s) ? ' ' : ''}${t}${/\s$/.test(s) ? ' ' : ''}`
}

const isClient = (t: unknown) => (t as { $$typeof?: symbol })?.$$typeof === Symbol.for('react.client.reference')

export function node(x: ReactNode, l: ZhLocale): ReactNode {
  if (typeof x === 'string') return kids(x, l)
  if (Array.isArray(x)) return kids(x, l)
  if (!isValidElement<P>(x)) return x
  const { type, props } = x
  if (typeof type === 'function' && !isClient(type)) return keyed(node((type as (p: P) => ReactNode)(props), l), 0)
  if (type === 'script') {
    const html = (props.dangerouslySetInnerHTML as { __html: string } | undefined)?.__html
    return html && props.type === 'application/ld+json' ? cloneElement(x, { dangerouslySetInnerHTML: { __html: JSON.stringify(ld(JSON.parse(html), l)) } } as P) : x
  }
  if (typeof props.lang === 'string' && props.lang === 'ja') return props['aria-hidden'] ? null : x // 見出しに添えた日本語の飾りは、中国語では意味が重なるので出さない
  const next: P = {}
  for (const [k, v] of Object.entries(props)) if (k !== 'children') next[k] = value(v, l, k)
  const c = props.children
  if (c === undefined || typeof c === 'function') return cloneElement(x, next)
  // render props を文字列として受け取る部品（Button など）のために、文字だけの子はそのまま文字列で渡す
  const done = kids(c, l)
  return Array.isArray(done) ? cloneElement(x, next, ...done) : cloneElement(x, next, done)
}

// 構造化データ：文章と URL を中国語ページのものにする。会社・代表の @id は全言語で共通
function ld(v: unknown, l: ZhLocale, k = ''): unknown {
  if (Array.isArray(v)) return v.map((x) => ld(x, l, k))
  if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([n, x]) => [n, ld(x, l, n)]))
  if (typeof v !== 'string') return v
  if (k === 'inLanguage') return zhHreflang[l]
  if (v.startsWith(SITE_URL)) return `${SITE_URL}${zhHref(v.slice(SITE_URL.length), l)}`
  if (/^(@|sameAs|image|logo|date|email|contentUrl|thumbnail|knowsLanguage|availableLanguage|price)/.test(k) || v.startsWith('http')) return v
  return tr(v, l)
}
