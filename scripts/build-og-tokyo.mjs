// 英語サイト共通の OGP（1200×630）。Hero と同じ構図。figure.webp を差し替えたら作り直す: node scripts/build-og-tokyo.mjs
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'
const pub = join(dirname(fileURLToPath(import.meta.url)), '../public')
const F = `font-family="Inter Tight, Inter, Helvetica Neue, Arial, sans-serif" fill="#0A0A0A"`
const W = 730, H = Math.round((W * 691) / 860), X = 1200 - W - 10
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><rect width="1200" height="630" fill="#FBFBFA"/><circle cx="${X + W * 0.4727}" cy="${630 - H + W * 0.4665}" r="${W * 0.4645}" fill="#E8000B"/>${['Grow your', 'brand in', 'Japan.'].map((t, i) => `<text x="52" y="${196 + i * 98}" ${F} font-size="108" font-weight="900" letter-spacing="-5.4">${t}</text>`).join('')}<text x="56" y="74" ${F} font-size="28" font-weight="900" letter-spacing="-0.5">FAISE TOKYO</text><text x="56" y="560" ${F} font-size="25" font-weight="600" letter-spacing="-0.4">Creators, paid media</text><text x="56" y="592" ${F} font-size="25" font-weight="600" letter-spacing="-0.4">and e-commerce</text></svg>`
const fig = await sharp(join(pub, 'images/tokyo/photo/figure.webp')).resize(W, H).toBuffer()
await sharp(Buffer.from(svg)).composite([{ input: fig, left: X, top: 630 - H }]).jpeg({ quality: 88 }).toFile(join(pub, 'og/faise-tokyo.jpg'))
