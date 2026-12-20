// LAUNCH NINJA の英語ガイド用 OGP（1200×630）。ページ上の表紙と同じ配色で、記事の h1 だけを載せる。
// 文言を変えたら、下の TITLES の h1 を記事データと揃えてから `node scripts/render-guide-covers.mjs` を実行する。
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const outDir = join(root, 'public/images/guide/en')

const TITLES = [
  ['launch-beauty-brand-japan', 'How to launch a beauty or skincare brand in Japan: a step-by-step guide for overseas brands'],
  ['anker-japan-success-case', 'How Anker won in Japan: lessons for overseas brands'],
  ['cocalero-japan-success-case', 'How Cocalero won in Japan: lessons for overseas brands'],
  ['japanese-instagram-marketing-overseas-brands', 'Instagram marketing in Japan for overseas brands: accounts, localization, creators and ads'],
  ['yogibo-japan-success-case', 'How Yogibo won in Japan: lessons for overseas brands'],
  ['kleiner-feigling-japan-success-case', 'How Kleiner Feigling won in Japan: lessons for overseas brands'],
  ['exclusive-license-vs-marketing-only-japan', 'Exclusive license vs marketing only vs distributor: choosing a Japan partner model'],
  ['japan-market-entry-cost', 'How much does it cost to enter the Japanese market?'],
  ['sell-on-rakuten-japan', 'How to sell on Rakuten Ichiba as an overseas brand'],
  ['makuake-japan-launch', 'Launching on Makuake as an overseas brand: using Japanese crowdfunding to test the market'],
  ['japan-market-entry', 'How to enter the Japanese market: a step-by-step guide for overseas consumer brands'],
  ['sell-on-amazon-japan', 'How to sell on Amazon Japan as an overseas brand'],
  ['localize-brand-japan', 'How to localize your brand for Japan: a practical guide for overseas brands'],
  ['pse-giteki-japan', 'PSE and Giteki: certification basics for gadget brands selling in Japan'],
  ['japan-ecommerce-market-entry', 'The best way to enter the Japan ecommerce market'],
  ['marketing-agency-vs-country-manager-japan', 'Marketing agency in Japan vs hiring a country manager'],
  ['customer-support-japan-overseas-brands', 'Customer support in Japan for overseas brands'],
  ['find-influencers-in-japan-for-brands', 'How to find influencers in Japan for your brand'],
  ['find-distributor-in-japan', 'How to find a distributor or importer in Japan'],
  ['japan-market-entry-agency', 'How to choose the best Japan market entry agency'],
  ['blue-bottle-coffee-japan-success-case', 'How Blue Bottle Coffee Won in Japan: Lessons for Overseas Brands'],
  ['pr-in-japan-for-overseas-brands', 'PR in Japan for overseas brands'],
]

function variant(slug) {
  let n = 0
  for (let i = 0; i < slug.length; i++) n = (n + slug.charCodeAt(i) * (i + 1)) % 4
  return n
}

function wrap(text, max) {
  const words = text.split(' ')
  const lines = []
  let cur = ''
  for (const w of words) {
    const next = cur ? `${cur} ${w}` : w
    if (next.length > max && cur) {
      lines.push(cur)
      cur = w
    } else cur = next
  }
  if (cur) lines.push(cur)
  return lines
}

function esc(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

function svg(slug, title) {
  const v = variant(slug)
  const lines = wrap(title, 34)
  const size = lines.length > 4 ? 40 : lines.length > 3 ? 46 : 52
  const gap = size + 12
  const block = lines.length * gap
  const y0 = 330 - block / 2
  const texts = lines
    .map((line, i) => `<text x="88" y="${y0 + i * gap}" font-family="Noto Serif" font-size="${size}" font-weight="700" fill="#1D1B1A">${esc(line)}</text>`)
    .join('')
  const deco =
    v === 0
      ? `<circle cx="1040" cy="130" r="70" fill="none" stroke="#7A302D" stroke-opacity="0.4" stroke-width="2"/>`
      : v === 1
        ? `<rect x="720" y="0" width="480" height="14" fill="#7A302D"/>`
        : v === 2
          ? `<rect x="760" y="390" width="440" height="240" fill="#7A302D" fill-opacity="0.07"/>`
          : `<rect x="0" y="616" width="1200" height="14" fill="#7A302D"/>`
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <rect width="1200" height="630" fill="#EEECE7"/>
  <rect width="14" height="630" fill="#7A302D"/>
  ${deco}
  <text x="88" y="92" font-family="Inter" font-size="18" font-weight="600" letter-spacing="6" fill="#7A302D">LAUNCH NINJA</text>
  ${texts}
  <text x="88" y="560" font-family="Inter" font-size="16" font-weight="500" letter-spacing="3" fill="#1D1B1A" fill-opacity="0.55">JAPAN GUIDE · FAISE</text>
</svg>`
}

mkdirSync(outDir, { recursive: true })
for (const [slug, title] of TITLES) {
  const png = await sharp(Buffer.from(svg(slug, title))).png().toBuffer()
  const file = join(outDir, `${slug}.png`)
  writeFileSync(file, png)
  console.log(file, png.length)
}
