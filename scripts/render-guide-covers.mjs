// Faise Tokyo の英語ガイド用 OGP（1200×630）。見出しは src/lib/japan-guides.ts の h1 をそのまま読むので、ここに書き写さなくてよい。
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

const TONES = [
  ['#F8F8F6', '#111111', '#2046F5'],
  ['#111111', '#FFFFFF', '#FFFFFF'],
  ['#F8F8F6', '#111111', '#2046F5'],
  ['#2046F5', '#FFFFFF', '#FFFFFF'],
]
function variant(slug) {
  let n = 0
  for (let i = 0; i < slug.length; i++) n = (n + slug.charCodeAt(i) * (i + 1)) % 4
  return n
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
const FONT = "Inter, 'Helvetica Neue', Arial, sans-serif"

function svg(slug, title) {
  const [bg, fg, mark] = TONES[variant(slug)]
  const lines = wrap(title, title.length > 70 ? 32 : 26)
  const size = lines.length > 3 ? 58 : 70
  const gap = Math.round(size * 1.1)
  const y0 = 566 - (lines.length - 1) * gap
  const text = lines.map((l, i) => `<text x="72" y="${y0 + i * gap}" font-family="${FONT}" font-size="${size}" font-weight="600" letter-spacing="${-size * 0.035}" fill="${fg}">${esc(l)}</text>`).join('')
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><rect width="1200" height="630" fill="${bg}"/><rect x="72" y="68" width="18" height="18" fill="${mark}"/><text x="106" y="86" font-family="${FONT}" font-size="24" font-weight="600" fill="${fg}">FAISE TOKYO</text>${text}</svg>`
}

mkdirSync(outDir, { recursive: true })
for (const [slug, title] of GUIDES) {
  const file = join(outDir, `${slug}.png`)
  if (existsSync(file) && !process.argv.includes('--all')) continue
  writeFileSync(file, await sharp(Buffer.from(svg(slug, title))).png({ palette: true }).toBuffer())
  console.log(file)
}
