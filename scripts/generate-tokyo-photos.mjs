// Faise Japan（英語サイト）の街・撮影風景のイメージ写真を生成し、public/images/tokyo/photo/ に webp で書き出す。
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
const L = '1536x1024'
// Hero（hero-samurai / hero-samurai-m）は、依頼主が選んだ画像の左側と赤い円の裏側だけを描き足したもの。ここでは作らない
const images = [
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
  // 実績カード用。実際の顧客の商品・クリエイター・院内ではなく、サイトでは必ず Illustrative image と注記する
  ['case-power', L, 'Morning at a Japanese lakeside campsite: a plain dark grey unbranded portable power station with a dark blank screen and Japanese type A outlets, each only two short parallel vertical slits, stands on a wooden table in the foreground, a coffee kettle and a small lamp plugged into it, while an adult Japanese woman seen from the side films it with a smartphone, tent and mountains behind.' + COLOR],
  ['case-reel', L, 'An adult Japanese comedian in his thirties in a bright yellow t-shirt recording a funny video at home, exaggerated surprised expression, a big swirl of white body cream on his forearm, a smartphone on a tripod films him in the foreground, colourful living room, playful mood.' + COLOR],
  ['case-lip', L, 'Close-up of a creative meeting table in Tokyo: two adult women, faces cropped above the lips or out of focus, comparing lipstick colour swatches painted on the back of a hand and on white paper, several plain unlabelled lip tints in rose, coral and red lying open between them, soft daylight.' + COLOR],
  ['case-clinic', L, 'Bright modern beauty clinic lounge with pale stone, curved sofa and flowers, a city view of Seoul with Namsan tower softly out of focus through the window: an adult Japanese woman in casual clothes films a short video of herself with a smartphone while a clinic staff member in a plain beige uniform smiles in the background. No treatment, no needles, no medical claims.' + COLOR.replace('contemporary Tokyo', 'contemporary Seoul')],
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
