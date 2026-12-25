// 英語ガイドの表紙写真（1600x900 の jpg）を AI で作り、public/images/guide/en/thumbs/ に書き出す。
// 実行: OPENAI_API_KEY を設定して node scripts/generate-guide-photos.mjs <名前...>
//   名前は記事の slug か、予備写真の pool-<goal>-<番号>。一覧にない記事は PROMPT="..." を付けて slug を1つ渡す。
// 実在の企業・商品・人物の写真として説明しないこと。実在ブランドの事例記事には使わず、出典つきの写真を使う。
import sharp from 'sharp'
import { mkdir } from 'node:fs/promises'
import path from 'node:path'

const KEY = process.env.OPENAI_API_KEY
if (!KEY) throw new Error('OPENAI_API_KEY is not set')
const STYLE = ' Full natural colour editorial photograph for a business magazine, realistic soft light, contemporary Japan, 35mm look, fine detail, main subject centred so the picture survives a 16:9 crop. Any person is an original adult. Products are plain and unlabelled. No legible text, no letters, no numbers, no logos, no brand names, no watermark.'
const P = {
  'japan-ecommerce-market-entry': 'Close view of an adult in a bright Tokyo apartment entrance opening a plain cardboard delivery box with white tissue paper, a smartphone lying beside it on a pale wooden bench, morning light.',
  'marketing-agency-vs-country-manager-japan': 'Two adult business people, one Japanese woman and one European man, comparing two printed plans side by side at a standing table by a large window over central Tokyo.',
  'customer-support-japan-overseas-brands': 'An adult Japanese customer support specialist with a light headset smiling while typing at a tidy desk in a bright small office, plants and a soft blurred city view behind.',
  'find-influencers-in-japan-for-brands': 'Over-the-shoulder view of an adult marketer at a cafe table in Tokyo sorting printed portrait photos of diverse original Japanese adults into a shortlist next to a notebook and coffee.',
  'find-distributor-in-japan': 'Two adult business people walking and talking along the aisle of a clean Japanese warehouse with neatly stacked plain cardboard boxes, one holding a tablet, daylight from high windows.',
  'japan-market-entry-agency': 'Three adult colleagues, Japanese and European, around a meeting table in a bright Tokyo office with a paper map of Japan and small red markers, seen from a slightly high angle.',
  'pr-in-japan-for-overseas-brands': 'A small product press event in a bright Tokyo gallery: adult journalists with cameras and notebooks seen from behind facing a simple white podium with an unlabelled glass bottle under a spotlight.',
  'influencer-disclosure-rules-japan': 'Close view of adult hands holding a smartphone upright above a desk with a printed checklist with red tick marks and a pen, soft window light, the phone screen showing a plain photo of a cream jar.',
  'amazon-japan-vs-rakuten-for-overseas-brands': 'Two different plain parcels, one brown and one white with a red ribbon, side by side on the doorstep of a Tokyo house, soft morning light, small potted maple.',
  'english-speaking-marketing-agency-japan': 'An adult Japanese marketer on a video call at a desk in Tokyo in the early evening, smiling at a laptop showing two overseas adult colleagues in small windows, warm desk lamp, city lights outside.',
  'japanese-consumer-behavior-overseas-brands': 'An adult Japanese shopper in a drugstore aisle carefully comparing two plain unlabelled skincare bottles, shelves softly blurred behind, thoughtful expression.',
  'influencer-marketing-examples-japan': 'Four adult Japanese creators of different styles in a bright studio, one filming with a phone, one arranging a plain product, one applying cream, one checking a camera, candid behind the scenes.',
  // 写真のない記事に自動で入る予備（目的ごとに2枚）
  'pool-entry-1': 'An adult business traveller with a small suitcase seen from behind on a pedestrian bridge looking at the Tokyo skyline in clear morning light.',
  'pool-entry-2': 'A desk from above with an open notebook, a paper map of Japan without any text, a passport-sized plain red notebook, a pen and green tea.',
  'pool-sell-1': 'A small tidy packing station in Japan: adult hands wrapping a plain product box in white paper beside a laptop and stacked parcels.',
  'pool-sell-2': 'An adult Japanese commuter on a quiet train platform shopping on a smartphone, screen facing away, soft evening light.',
  'pool-promote-1': 'A compact video shoot in a Tokyo cafe: an adult camera operator filming an adult Japanese woman holding a plain cup, soft daylight.',
  'pool-promote-2': 'A busy Tokyo crossing at dusk with large glowing abstract coloured screens without any text, adult pedestrians in motion blur.',
  'pool-customers-1': 'Adult Japanese shoppers browsing a calm lifestyle store with wooden shelves of plain ceramics and bottles.',
  'pool-customers-2': 'Two adult Japanese friends at a kitchen table reading the leaflet of a new plain product and talking.',
  'pool-industry-1': 'A neat flat arrangement of unlabelled consumer products on pale stone: a serum bottle, a cream jar, wireless earbuds, a small power bank and a tea tin.',
  'pool-industry-2': 'An adult Japanese product specialist in a white coat checking a plain cosmetic jar in a bright small laboratory.',
  'pool-partner-1': 'Two adult business people exchanging business cards with both hands in a bright Tokyo office lobby.',
  'pool-partner-2': 'A team of four adults, Japanese and international, laughing in a relaxed planning meeting around a laptop in a Tokyo office.',
  'pool-cases-1': 'A lively shopping street in Tokyo on a sunny afternoon with adult shoppers carrying plain paper bags, shop signs out of focus and without legible text.',
  'pool-cases-2': 'A new shop opening in Tokyo: a short queue of adults outside a bright minimalist storefront with no sign.',
}
const names = process.argv.slice(2)
const out = path.resolve(import.meta.dirname, '..', 'public', 'images', 'guide', 'en', 'thumbs')
await mkdir(out, { recursive: true })
await Promise.all(names.map(async (name) => {
  const prompt = process.env.PROMPT || P[name]
  if (!prompt) return console.log(name, 'no prompt')
  try {
    const res = await fetch('https://api.openai.com/v1/images/generations', { method: 'POST', headers: { Authorization: `Bearer ${KEY}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ model: process.env.IMAGE_MODEL || 'gpt-image-2.6-sunburst', prompt: prompt + STYLE, size: '1536x1024', quality: process.env.QUALITY || 'medium' }) })
    if (!res.ok) throw new Error(`${res.status} ${(await res.json()).error?.message ?? ''}`)
    await sharp(Buffer.from((await res.json()).data[0].b64_json, 'base64')).resize(1600, 900, { fit: 'cover' }).jpeg({ quality: 82, mozjpeg: true }).toFile(path.join(out, `${name}.jpg`))
    console.log(name, 'ok')
  } catch (e) { console.log(name, 'failed', e.message) }
}))
