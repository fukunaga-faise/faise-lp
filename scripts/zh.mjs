// 中国語ページ（/zh-tw・/zh-hk）の訳し漏れを見つけ、訳を足し、検査する。手順は docs/zh-translation.md
//   node scripts/zh.mjs sync            英語にあって中国語にない記事の slug を guides.ts に足す
//   node scripts/zh.mjs build           ビルドし、訳がない文を一覧にする（.next/zh-missing.json）
//   node scripts/zh.mjs add 訳.json     {"英語": "台湾の中国語"} を検査して dict-guides.ts に足す
//   node scripts/zh.mjs check           ビルド済みのページを英語版と突き合わせる（問題があれば終了コード1）
import { execSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'

const [cmd, arg] = process.argv.slice(2)
const RAW = path.resolve('.next-zh-raw.txt')
const OUT = '.next/zh-missing.json'
const DICT = 'src/lib/zh/dict-guides.ts'
const SLUGS = 'src/lib/zh/guides.ts'
const read = (f) => fs.readFileSync(f, 'utf8')

function dict() {
  const d = new Map()
  for (const f of ['dict', 'dict-guides', 'dict-local']) {
    for (const m of read(`src/lib/zh/${f}.ts`).matchAll(/^\s*("(?:[^"\\]|\\.)*"): ("(?:[^"\\]|\\.)*"),\r?$/gm)) d.set(JSON.parse(m[1]), JSON.parse(m[2]))
  }
  return d
}

// 訳がない文のうち、実際に英語で出てしまうものだけを残す（部品ごとに訳せている文は除く）
function missing() {
  if (!fs.existsSync(RAW)) return []
  const d = dict()
  const rows = read(RAW).split('\n').filter(Boolean).map((l) => JSON.parse(l))
  const miss = new Set(rows.map((r) => r[1]))
  const parts = (s) => s.split(/\{\d+\}/).map((x) => x.trim()).filter(Boolean)
  const keys = rows.filter(([, s]) => !d.has(s) && !(s.includes('{') && parts(s).every((x) => !miss.has(x))))
  const inside = new Set(keys.filter(([, s]) => s.includes('{')).flatMap(([, s]) => parts(s)))
  const seen = new Set()
  return keys.filter(([, s]) => (s.includes('{') || !inside.has(s)) && !seen.has(s) && seen.add(s)).map(([page, en]) => ({ page, en }))
}

// 英語のまま正しい文（正式名称など）
const KEEP = new Set(['Product Safety Electrical Appliance & Material'])

if (cmd === 'sync') {
  const all = [...read('src/lib/japan-guides.ts').matchAll(/^ {2,4}slug: '([a-z0-9-]+)'/gm)].map((m) => m[1])
  const s = read(SLUGS)
  const add = all.filter((x) => !s.includes(`'${x}'`))
  if (all.length < 37) throw new Error(`japan-guides.ts の記事が ${all.length} 本しか読めません`)
  if (add.length) fs.writeFileSync(SLUGS, s.replace(/(\r?\n)\](\s*)$/, (_, n, end) => `${add.map((x) => `${n}  '${x}',`).join('')}${n}]${end}`))
  console.log(`記事 ${all.length} 本 / 追加 ${add.length} 本`, add)
} else if (cmd === 'build') {
  fs.rmSync(RAW, { force: true })
  execSync('npm run build', { stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, ZH_MISSING: RAW, CONTENT_MODE: 'production' } })
  const m = missing().filter((x) => !KEEP.has(x.en))
  fs.rmSync(RAW, { force: true })
  fs.writeFileSync(OUT, JSON.stringify(m, null, 1))
  console.log(`訳がない文 ${m.length} 件 → ${OUT}`)
} else if (cmd === 'add') {
  const d = dict()
  const bad = []
  const lines = []
  const nums = (s) => [...s.matchAll(/\d+(?:\.\d+)?%|\b(?:19|20)\d{2}\b/g)].map((m) => m[0])
  for (const [en, zh] of Object.entries(JSON.parse(read(arg)))) {
    const ph = (s) => [...s.matchAll(/\{\d+\}/g)].map((m) => m[0]).sort().join()
    if (d.has(en)) bad.push(['すでに訳がある', en])
    if (ph(en) !== ph(zh)) bad.push(['{n} が合わない', en])
    if (!/[\u4e00-\u9fff]/.test(zh)) bad.push(['中国語がない', en])
    if (/[\u3040-\u30ff]/.test(zh) && !/[\u3040-\u30ff]/.test(en)) bad.push(['かなが混ざっている', en])
    for (const n of nums(en)) if (!zh.replace(/,/g, '').includes(n)) bad.push([`数字 ${n} がない`, en])
    lines.push(`  ${JSON.stringify(en)}: ${JSON.stringify(zh)},`)
  }
  if (bad.length) {
    for (const [why, en] of bad) console.log(`${why}: ${en.slice(0, 120)}`)
    process.exit(1)
  }
  const s = read(DICT)
  const nl = s.includes('\r\n') ? '\r\n' : '\n'
  fs.writeFileSync(DICT, s.replace(/\}\s*$/, () => `${lines.join(nl)}${nl}}${nl}`))
  console.log(`${lines.length} 件を追加`)
} else if (cmd === 'check') {
  const APP = '.next/server/app'
  const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(`${dir}/${e.name}`) : e.name.endsWith('.html') ? [`${dir}/${e.name}`] : []))
  const errs = []
  const en = walk(`${APP}/en`).map((f) => f.slice(`${APP}/en/`.length))
  const body = (h) => h.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, '')
  const tags = (h) => {
    const c = {}
    for (const m of h.matchAll(/<(h1|h2|h3|section|img|form|a|dl|li|p|button)[ >]/g)) c[m[1]] = (c[m[1]] ?? 0) + 1
    return JSON.stringify(Object.entries(c).sort())
  }
  const texts = (h) => [...h.matchAll(/(?:alt|aria-label|placeholder|title|data-label)="([^"]+)"|>([^<]+)</g)].map((m) => (m[1] ?? m[2]).trim())
  const sentence = (t) => (t.match(/\b[a-z]{2,}\b/g) ?? []).length >= 2 && !/[\u4e00-\u9fff]/.test(t) && !/[@/]|\.com/.test(t)
  let pages = 0
  for (const f of en) {
    const e = body(read(`${APP}/en/${f}`))
    if (/http-equiv="refresh"|NEXT_REDIRECT/.test(e)) continue
    for (const l of ['zh-tw', 'zh-hk']) {
      const file = `${APP}/${l}/${f}`
      if (!fs.existsSync(file)) { errs.push(`${l}/${f}: ページがない`); continue }
      pages++
      const raw = read(file)
      const z = body(raw)
      // 中国語だけの記事のカードは、英語版にないので除いて比べる
      if (tags(e) !== tags(z.replace(/<li data-zh-local="">[\s\S]*?<\/li>/g, ''))) errs.push(`${l}/${f}: 英語版と構成が違う`)
      for (const t of new Set(texts(z))) if (sentence(t) && !KEEP.has(t.replace(/&amp;/g, '&'))) errs.push(`${l}/${f}: 英語のまま: ${t.slice(0, 100)}`)
      if (/\{\d+\}|¦/.test(texts(z).join('\n'))) errs.push(`${l}/${f}: {n} や ¦ が表に出ている`)
      const title = raw.match(/<title>([^<]*)</)?.[1] ?? ''
      if (!/[\u4e00-\u9fff]/.test(title)) errs.push(`${l}/${f}: タイトルが中国語でない: ${title}`)
      if (!raw.includes(`rel="canonical" href="https://www.faise-inc.com/${l}/${f.slice(0, -5)}"`)) errs.push(`${l}/${f}: canonical が違う`)
    }
  }
  // 中国語だけの記事：片方の地域にだけあり、英語が残らず、ほかの言語への hreflang を持たないこと
  const local = [...read(SLUGS).matchAll(/^ {2}(tw|hk): \[([^\]]*)\]/gm)].flatMap((m) => [...m[2].matchAll(/'([^']+)'/g)].map((x) => [m[1], x[1]]))
  for (const [l, slug] of local) {
    const at = (x) => `${APP}/${x}/faise-japan/guide/${slug}.html`
    if (!fs.existsSync(at(`zh-${l}`))) { errs.push(`zh-${l}/${slug}: ページがない`); continue }
    for (const x of ['en', l === 'tw' ? 'zh-hk' : 'zh-tw']) if (fs.existsSync(at(x))) errs.push(`${x}/${slug}: 出てはいけない言語にある`)
    const raw = read(at(`zh-${l}`))
    for (const t of new Set(texts(body(raw)))) if (sentence(t)) errs.push(`zh-${l}/${slug}: 英語のまま: ${t.slice(0, 100)}`)
    if (!raw.includes(`rel="canonical" href="https://www.faise-inc.com/zh-${l}/faise-japan/guide/${slug}"`)) errs.push(`zh-${l}/${slug}: canonical が違う`)
    if (/<link rel="alternate" hrefLang/i.test(raw)) errs.push(`zh-${l}/${slug}: 余計な hreflang がある`)
    if (!read(`${APP}/zh-${l}/faise-japan/guide.html`).includes(`/guide/${slug}"`)) errs.push(`zh-${l}/${slug}: 一覧にない`)
    pages++
  }
  for (const x of errs) console.log(x)
  console.log(`英語 ${en.length} ページ / 中国語 ${pages} ページ / 問題 ${errs.length} 件`)
  if (errs.length || pages < 128) process.exit(1)
} else {
  console.log('sync | build | add <file> | check')
  process.exit(1)
}
