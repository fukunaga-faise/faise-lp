// 英語サイト共通の OGP（1200×630）。Hero と同じ構図。hero.webp を差し替えたら作り直す: node scripts/build-og-tokyo.mjs
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'
const pub = join(dirname(fileURLToPath(import.meta.url)), '../public')
const F = `font-family="Inter Tight, Inter, Helvetica Neue, Arial, sans-serif" fill="#FFFFFF"`
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><circle cx="232" cy="300" r="330" fill="#E8000B"/>${['Grow your', 'brand in', 'Japan.'].map((t, i) => `<text x="44" y="${246 + i * 96}" ${F} font-size="94" font-weight="900" letter-spacing="-4.8" word-spacing="12">${t}</text>`).join('')}<text x="48" y="112" ${F} font-size="28" font-weight="900" letter-spacing="-0.5">FAISE TOKYO</text></svg>`
const photo = await sharp(join(pub, 'images/tokyo/photo/hero.webp')).resize(1260, 840).extract({ left: 0, top: 60, width: 1200, height: 630 }).toBuffer()
await sharp(photo).composite([{ input: Buffer.from(svg) }]).jpeg({ quality: 86 }).toFile(join(pub, 'og/faise-tokyo.jpg'))
