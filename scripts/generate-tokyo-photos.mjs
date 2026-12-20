// Faise Tokyo（英語サイト）の街・撮影風景のイメージ写真を生成し、public/images/tokyo/photo/ に webp で書き出す。
// 実行: OPENAI_API_KEY を設定して node scripts/generate-tokyo-photos.mjs [名前...]
// すべて AI 生成のイメージで、実在の顧客・商品・人物ではない。実績の証拠として使わないこと。
// 実写が用意できたら、同じファイル名で置き換えればサイトに反映される。
import sharp from 'sharp'
import { mkdir } from 'node:fs/promises'
import path from 'node:path'

const KEY = process.env.OPENAI_API_KEY
if (!KEY) throw new Error('OPENAI_API_KEY is not set')
const BW = ' Black and white high-contrast studio or documentary photograph, deep blacks, clean whites, crisp detail, premium editorial campaign look. No legible text, no letters, no logos, no brand names, no watermark.'
const L = '1536x1024', P = '1024x1536'
// figure は透過 PNG で生成し、赤い円・文字は CSS で重ねる。ほかはモノクロの写真
const images = [
  ['figure', L, 'Black and white high-contrast fashion portrait of one original adult East Asian woman in her late twenties, not resembling any real person, in profile facing right with her chin slightly raised, short black hair blown back to the left by wind, one hand touching a large generic unmarked brushed-metal over-ear headphone, wearing an oversized black wool blazer. Framed from the chest up, shoulders cut off by the bottom edge of the image. Crisp studio light, natural skin texture. Isolated cutout on a fully transparent background, clean hair edges, no shadow, no circle, no text, no logos.', 'transparent'],
  ['city', L, 'Shibuya scramble crossing in Tokyo at night just after rain, seen from a slightly elevated viewpoint, dozens of pedestrians, some with umbrellas, crossing the striped crosswalk, wet reflections, tall buildings with large glowing screens softly out of focus. No recognisable faces.'],
  ['tower', L, 'Tokyo skyline at night with Tokyo Tower on the right third, seen from a high floor. Left half very dark and empty. Everything is black and white except Tokyo Tower itself, which glows in saturated pure red.'],
  ['shop', L, 'Everyday Tokyo shoppers of different ages in understated contemporary clothes walking past a minimalist shop window in Omotesando, low sun, long shadows, faces turned away or out of focus.'],
  ['power', L, 'Car camping in the Japanese countryside: a generic unmarked portable power station on a folding table beside a compact car with its tailgate open, powering a kettle and a lamp, a man seen from behind filming it with a phone on a small tripod, misty cedar forest.'],
  ['gadget', L, 'Product still life of a pair of generic unmarked matte black wireless earbuds on dark brushed metal, one in front and one behind, a narrow diagonal beam of white light, shallow depth of field, macro lens.'],
  ['creator', L, 'An adult Japanese woman in her thirties in a plain shirt recording a skincare review at home, holding an unlabelled bottle beside her cheek, seen past the smartphone and ring light that film her.'],
  ['crew', L, 'Behind the scenes of a beauty commercial in a Tokyo studio: camera operator and cinema camera large in the foreground out of focus, an adult Japanese model in a modest knit top holding an unlabelled serum bottle, large softbox.'],
  ['desk', L, 'Two colleagues in a Tokyo office reviewing printed ad layouts and a laptop at a tall table, seen from the side, large window, calm and focused.'],
  ['set', L, 'A cinema camera on a tripod in the centre of a dark film studio, hard backlight, light stands, haze.'],
]
const out = path.resolve(import.meta.dirname, '..', 'public', 'images', 'tokyo', 'photo')
await mkdir(out, { recursive: true })
const only = process.argv.slice(2)
const t0 = Date.now()
await Promise.all(images.filter(([n]) => !only.length || only.includes(n)).map(async ([name, size, prompt, background]) => {
  try {
    const res = await fetch('https://api.openai.com/v1/images/generations', { method: 'POST', headers: { Authorization: `Bearer ${KEY}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ model: process.env.IMAGE_MODEL || 'gpt-image-2.6-sunburst', prompt: background ? prompt : prompt + BW, size, quality: 'high', ...(background ? { background, output_format: 'png' } : {}) }) })
    if (!res.ok) throw new Error(`${res.status} ${(await res.json()).error?.message ?? ''}`)
    const raw = Buffer.from((await res.json()).data[0].b64_json, 'base64')
    // Hero の人物は、赤い円と同じ 830:700 の枠に下ぞろえで置く（Home.tsx の HeroSection と対）
    const figure = async () => sharp({ create: { width: 1660, height: 1400, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } }).composite([{ input: await sharp(raw).resize(1800, 1200).extract({ left: 120, top: 0, width: 1660, height: 1200 }).png().toBuffer(), left: 0, top: 200 }])
    await (background ? await figure() : sharp(raw)).webp({ quality: 84 }).toFile(path.join(out, `${name}.webp`))
    console.log(name, 'ok', `${Math.round((Date.now() - t0) / 1000)}s`)
  } catch (e) { console.log(name, 'failed', e.message, e.cause?.code ?? '', `${Math.round((Date.now() - t0) / 1000)}s`) }
}))
