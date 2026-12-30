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
// Hero（hero-dryer / maiko / kabuki / ninja）は、最初の hero-samurai の街並みに人物と商品だけを載せ替えたもの。hero-samurai は依頼主が選んだ画像の左側と赤い円の裏側だけを描き足したもの。ここでは作らない
const images = [
  ['city', L, 'Shibuya scramble crossing in Tokyo at night just after rain, seen from a slightly elevated viewpoint, dozens of pedestrians, some with umbrellas, crossing the striped crosswalk, wet reflections, tall buildings with large glowing screens softly out of focus. No recognisable faces.' + BW],
  ['tower', L, 'Tokyo skyline at night with Tokyo Tower on the right third, seen from a high floor. Left half very dark and empty. Everything is black and white except Tokyo Tower itself, which glows in saturated pure red.' + BW],
  ['shop', L, 'Everyday Tokyo shoppers of different ages in understated contemporary clothes walking past a minimalist shop window in Omotesando, low sun, long shadows, faces turned away or out of focus.' + BW],
  ['board', '1024x1024', 'Two original adult Japanese colleagues, a man with glasses and wavy hair and a woman with a low bun, both in dark knitwear, seen from behind and the side, leaning in to study a wall of printed skincare advertising layouts pinned up in a bright Tokyo office; the woman points at one print. Prints show close-ups of skin, water drops, leaves and an unlabelled cream jar. Foreground: blurred pencils and books. Everything is black and white except small pieces of RED masking tape holding the prints and one round RED sticker.' + BW],
  // ここから下はカラー
  ['scene-creator', L, 'An adult Japanese woman in her thirties in a sage green shirt recording a skincare review at home, holding a small glass bottle beside her cheek, seen past the smartphone and ring light that film her, plants and warm wood in the room.' + COLOR],
  ['scene-crew', L, 'Behind the scenes of a beauty commercial in a Tokyo studio with a pale pink backdrop: camera operator and cinema camera in the foreground, an adult Japanese model in a cream knit top touching her cheek, large softbox.' + COLOR],
  ['scene-power', L, 'Car camping in the Japanese countryside at dusk: an adult man seen from behind films two friends laughing beside a compact car with its tailgate open, warm string lights, cedar forest and blue mist. No electronic product visible except the phone he films with.' + COLOR],
  ['scene-gadget', L, 'Two adult travellers, one Japanese and one European, talking and laughing at the counter of a small Tokyo coffee shop, the European traveller wearing a tiny wireless earbud that is only just visible, warm evening light, street bokeh behind.' + COLOR],
  // ヒーロー直下の3ステップ。左を斜めに切り落とすので、主役は中央から右に置く
  ['step-strategy', '1024x1536', 'Tokyo at blue hour from a high viewpoint: Tokyo Tower lit in warm orange stands tall slightly right of centre, seen in full from base to tip, dense city buildings with small window lights around it, a clear sky fading from soft blue to pale peach.' + COLOR],
  ['step-brand', '1024x1536', 'Portrait framing, designed to survive a narrow vertical crop of the centre-right half. Behind the scenes of a brand advertising campaign shoot in a bright Tokyo studio. Lower foreground, right of centre: a professional cinema camera on a tripod seen from behind, its monitor showing the framed shot, operated by an adult Japanese camera operator in black seen from behind. Middle distance, right of centre: an adult Japanese model in a simple white shirt standing full of light against a plain warm red paper backdrop, holding a small unlabelled white bottle. Upper right: a large softbox and a boom arm. An adult art director with a tablet stands beside the set. Clean white studio walls, black equipment, red backdrop as the single strong colour.' + COLOR.replace(', no user interface', '')],
  ['step-growth', '1024x1536', 'Portrait framing, close view over a bright desk in Tokyo: the right two thirds shows an open laptop whose screen displays a simple online shop page with one large photo of an unlabelled red cosmetic bottle on a white background and a plain red button, beside it a tablet with a simple rising red line chart without any numbers; the hand of an adult on the trackpad. Clean white and pale grey tones with small red accents.' + COLOR.replace(' No legible text, no letters.', ' No legible text, no letters, no numbers.').replace(', no user interface', '')],
  // Cyspera の事例ページ：商品は写さず背景だけを作り、実物の商品写真を合成する（public/images/tokyo/cyspera-scene.webp）
  ['cyspera-stage', L, 'Empty product photography set, no product and no objects in the centre. A low rounded block of pale honed limestone in the lower centre with a flat top surface at about 80 percent of the image height, against a softly textured warm grey-beige plaster wall in medium tone. Late morning sunlight from the upper left casts soft diagonal window light and blurred maple leaf shadows on the right half of the wall. A folded piece of off-white linen at the far left edge. Calm Japanese minimalism, luxury skincare campaign, straight-on camera at table height, 85mm lens, shallow depth of field, fine grain.' + END],
  // 実績カード用。実際の顧客の商品・クリエイター・院内ではなく、サイトでは必ず Illustrative image と注記する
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
