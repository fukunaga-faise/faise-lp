// Faise Japan の英語ガイド用 OGP（1200×630）。見出しは src/lib/japan-guides.ts の h1 をそのまま読むので、ここに書き写さなくてよい。
// node scripts/render-guide-covers.mjs        → まだ画像がない記事だけ作る（毎日の記事追加はこれ）
// node scripts/render-guide-covers.mjs --all  → 全記事を作り直す
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const outDir = join(root, 'public/images/guide/en')
const src = readFileSync(join(root, 'src/lib/japan-guides.ts'), 'utf8')
const GUIDES = [...src.matchAll(/^ {4}slug: '([^']+)',[\s\S]*?^ {4}h1:\s*'([^']+)'/gm)].map((m) => [m[1], m[2]])
// OG headline when it should differ from the on-page h1. Also covers a slug the parse misses.
const COVER_HEADLINES = [
  ['korean-cosme-japan-success-case', 'How Korean Cosmetics & VT Cosmetics Won in Japan: Lessons for Overseas Brands'],
]
for (const [slug, title] of COVER_HEADLINES) {
  const row = GUIDES.find((g) => g[0] === slug)
  if (row) row[1] = title
  else GUIDES.push([slug, title])
}

// 中国語だけの記事。見出しは「？」のあとで改行し、長い行は文字数で折る
const local = readFileSync(join(root, 'src/lib/zh/local-guides.ts'), 'utf8')
for (const m of local.matchAll(/^ {2}slug: '([^']+)',[\s\S]*?^ {2}h1:\s*'([^']+)'/gm)) GUIDES.push([m[1], m[2].replace(/¦/g, '')])

const TONES = [
  ['#EBEBE8', '#0A0A0A', '#E8000B'],
  ['#0A0A0A', '#FFFFFF', '#E8000B'],
  ['#EBEBE8', '#0A0A0A', '#E8000B'],
  ['#E8000B', '#FFFFFF', '#FFFFFF'],
]
function variant(slug) {
  let n = 0
  for (let i = 0; i < slug.length; i++) n = (n + slug.charCodeAt(i) * (i + 1)) % 4
  return n
}
const isZh = (t) => /[\u4e00-\u9fff]/.test(t)
function wrapZh(text) {
  const seg = [...new Intl.Segmenter('zh-Hant', { granularity: 'word' }).segment(text)].map((x) => x.segment)
  const width = (t) => [...t].reduce((n, c) => n + (/[\x20-\x7e]/.test(c) ? 0.56 : 1), 0)
  const lines = ['']
  for (const w of seg) {
    const cur = lines[lines.length - 1]
    if ((/？$/.test(cur) || width(cur + w) > 14.5) && !/^[？，、。]/.test(w)) lines.push(w.trimStart())
    else lines[lines.length - 1] += w
  }
  return lines
}
function wrap(text, max) {
  const lines = []
  let cur = ''
  for (const w of text.split(' ')) {
    const next = cur ? `${cur} ${w}` : w
    if (next.length > max && cur) {
      lines.push(cur)
      cur = w
    } else cur = next
  }
  return cur ? [...lines, cur] : lines
}
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const FONT_ZH = "'Microsoft JhengHei', 'Noto Sans TC', 'PingFang TC', sans-serif"
const FONT = "Inter, 'Helvetica Neue', Arial, sans-serif"

function svg(slug, title) {
  const [bg, fg, mark] = TONES[variant(slug)]
  const lines = isZh(title) ? wrapZh(title) : wrap(title, title.length > 70 ? 32 : 26)
  const size = lines.length > 3 ? 58 : 70
  const gap = Math.round(size * 1.1)
  const y0 = 566 - (lines.length - 1) * gap
  const text = lines.map((l, i) => `<text x="72" y="${y0 + i * gap}" font-family="${isZh(title) ? FONT_ZH : FONT}" font-size="${size}" font-weight="800" letter-spacing="${isZh(title) ? 0 : -size * 0.04}" fill="${fg}">${esc(l)}</text>`).join('')
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><rect width="1200" height="630" fill="${bg}"/><circle cx="82" cy="77" r="12" fill="${mark}"/><text x="108" y="86" font-family="${FONT}" font-size="25" font-weight="900" letter-spacing="-0.4" fill="${fg}">FAISE JAPAN</text>${text}</svg>`
}

mkdirSync(outDir, { recursive: true })
for (const [slug, title] of GUIDES) {
  const file = join(outDir, `${slug}.png`)
  if (existsSync(file) && !process.argv.includes('--all')) continue
  writeFileSync(file, await sharp(Buffer.from(svg(slug, title))).png({ palette: true }).toBuffer())
  console.log(file)
}
