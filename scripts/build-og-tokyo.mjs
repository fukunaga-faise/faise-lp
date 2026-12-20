// 英語サイト共通の OGP（1200×630）。Hero と同じ構図。hero-samurai.webp を差し替えたら作り直す: node scripts/build-og-tokyo.mjs
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'
const pub = join(dirname(fileURLToPath(import.meta.url)), '../public')
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><circle cx="262" cy="262" r="330" fill="#B50100"/>${['Grow your', 'brand in', 'Japan.'].map((t, i) => `<text x="46" y="${226 + i * 116}" font-family="Impact, Anton, sans-serif" fill="#FFFFFF" font-size="126" letter-spacing="-1">${t}</text>`).join('')}<text x="48" y="72" font-family="Inter, Helvetica Neue, Arial, sans-serif" fill="#FFFFFF" font-size="26" font-weight="900" letter-spacing="-0.5">FAISE TOKYO</text></svg>`
const photo = await sharp(join(pub, 'images/tokyo/photo/hero-samurai.webp')).resize(1200, 800).extract({ left: 0, top: 125, width: 1200, height: 630 }).toBuffer()
await sharp(photo).composite([{ input: Buffer.from(svg) }]).jpeg({ quality: 86 }).toFile(join(pub, 'og/faise-tokyo.jpg'))
