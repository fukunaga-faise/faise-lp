// Faise Tokyo（英語サイト）の街・撮影風景のイメージ写真を生成し、public/images/tokyo/photo/ に webp で書き出す。
// 実行: OPENAI_API_KEY を設定して node scripts/generate-tokyo-photos.mjs [名前...]
// すべて AI 生成のイメージで、実在の顧客・商品・人物ではない。実績の証拠として使わないこと。
// 実写が用意できたら、同じファイル名で置き換えればサイトに反映される。PHOTO_OUT で書き出し先を変えられる。
import sharp from 'sharp'
import { mkdir } from 'node:fs/promises'
import path from 'node:path'

const KEY = process.env.OPENAI_API_KEY
if (!KEY) throw new Error('OPENAI_API_KEY is not set')
const END = ' No logos, no brand names, no watermark, no user interface, no overlaid text.'
const BW = ' Black and white high-contrast documentary photograph, deep blacks, clean whites, crisp detail, premium editorial campaign look. No legible text, no letters.' + END
// サービス紹介・利用シーン用。クライアントの制作物ではないので、商品の外観が分かる写り方にはしない
const COLOR = ' Full natural colour editorial photograph, true skin tones, soft realistic light, lived-in contemporary Tokyo setting, 35mm look, fine detail. No legible text, no letters. Any product is unlabelled and generic.' + END
const HERO = 'Wide-angle street campaign photograph at Shibuya scramble crossing in Tokyo, daytime with dramatic clouds. Strict selective colour: the entire city, sky, road, trees and crowd are black and white with deep contrast; only the colours named below are saturated pure red (#D80000). An original adult Japanese woman in her late twenties, not resembling any real person, with windswept short black bob hair and a warm natural smile, natural skin tone, looking up and to the right, wears a tailored RED blazer over a black top and large generic unmarked brushed-metal over-ear headphones with a thin red ring. A huge curved LED billboard on the building at upper right shows exactly the same headphones as a product shot on a plain RED background. A smaller RED screen on a distant building shows the same headphones. Two or three distant pedestrians wear red jackets. Striped crosswalk, motion-blurred commuters. The only writing allowed is a few small black-and-white Japanese building signs reading 渋谷, カフェ, 音楽, 映画, correctly written. '
const L = '1536x1024', P = '1024x1536'
// hero はブランドの世界観（モノクロ＋赤）。赤い円と見出しは CSS・HTML で重ねるので、その場所を空けておく
const images = [
  ['hero', L, HERO + 'Composition: the woman stands right of centre, seen from the waist up, her face at about 68 percent of the width and 38 percent of the height, fully visible. The left 40 percent of the frame is calmer: dark buildings, trees and crowd only, no important detail.' + END],
  ['hero-m', P, HERO + 'Vertical composition: the woman is in the lower half, seen from the waist up, slightly right of centre, her face at about 55 percent of the height, fully visible. The red billboard with the headphones is at the right, at about 35 percent of the height, above her shoulder. The top 30 percent of the frame is only dark sky and building tops.' + END],
  ['city', L, 'Shibuya scramble crossing in Tokyo at night just after rain, seen from a slightly elevated viewpoint, dozens of pedestrians, some with umbrellas, crossing the striped crosswalk, wet reflections, tall buildings with large glowing screens softly out of focus. No recognisable faces.' + BW],
  ['tower', L, 'Tokyo skyline at night with Tokyo Tower on the right third, seen from a high floor. Left half very dark and empty. Everything is black and white except Tokyo Tower itself, which glows in saturated pure red.' + BW],
  ['shop', L, 'Everyday Tokyo shoppers of different ages in understated contemporary clothes walking past a minimalist shop window in Omotesando, low sun, long shadows, faces turned away or out of focus.' + BW],
  ['board', '1024x1024', 'Two original adult Japanese colleagues, a man with glasses and wavy hair and a woman with a low bun, both in dark knitwear, seen from behind and the side, leaning in to study a wall of printed skincare advertising layouts pinned up in a bright Tokyo office; the woman points at one print. Prints show close-ups of skin, water drops, leaves and an unlabelled cream jar. Foreground: blurred pencils and books. Everything is black and white except small pieces of RED masking tape holding the prints and one round RED sticker.' + BW],
  // ここから下はカラー
  ['scene-desk', L, 'Two colleagues in a Tokyo office planning a campaign at a large table covered with colour photo prints, fabric swatches and sticky notes, seen slightly from above, afternoon light through a big window.' + COLOR],
  ['scene-creator', L, 'An adult Japanese woman in her thirties in a sage green shirt recording a skincare review at home, holding a small glass bottle beside her cheek, seen past the smartphone and ring light that film her, plants and warm wood in the room.' + COLOR],
  ['scene-crew', L, 'Behind the scenes of a beauty commercial in a Tokyo studio with a pale pink backdrop: camera operator and cinema camera in the foreground, an adult Japanese model in a cream knit top touching her cheek, large softbox.' + COLOR],
  ['scene-social', L, 'Top view of hands holding a smartphone above a cafe table to film a colourful flat lay of fruit, iced matcha, flowers and small cosmetics, planning notebook beside it, bright daylight. The phone screen mirrors the scene.' + COLOR],
  ['scene-power', L, 'Car camping in the Japanese countryside at dusk: an adult man seen from behind films two friends laughing beside a compact car with its tailgate open, warm string lights, cedar forest and blue mist. No electronic product visible except the phone he films with.' + COLOR],
  ['scene-gadget', L, 'Two adult travellers, one Japanese and one European, talking and laughing at the counter of a small Tokyo coffee shop, the European traveller wearing a tiny wireless earbud that is only just visible, warm evening light, street bokeh behind.' + COLOR],
]
const out = process.env.PHOTO_OUT || path.resolve(import.meta.dirname, '..', 'public', 'images', 'tokyo', 'photo')
await mkdir(out, { recursive: true })
const only = process.argv.slice(2)
const t0 = Date.now()
await Promise.all(images.filter(([n]) => !only.length || only.includes(n)).map(async ([name, size, prompt]) => {
  try {
    const res = await fetch('https://api.openai.com/v1/images/generations', { method: 'POST', headers: { Authorization: `Bearer ${KEY}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ model: process.env.IMAGE_MODEL || 'gpt-image-2.6-sunburst', prompt, size, quality: 'high' }) })
    if (!res.ok) throw new Error(`${res.status} ${(await res.json()).error?.message ?? ''}`)
    await sharp(Buffer.from((await res.json()).data[0].b64_json, 'base64')).webp({ quality: 84 }).toFile(path.join(out, `${name}.webp`))
    console.log(name, 'ok', `${Math.round((Date.now() - t0) / 1000)}s`)
  } catch (e) { console.log(name, 'failed', e.message, e.cause?.code ?? '', `${Math.round((Date.now() - t0) / 1000)}s`) }
}))
