// 英語トップの背景に薄く重ねる和の絵を生成し、白地を透明に変えて public/images/tokyo/backdrop/ に書き出す。
// 実行: OPENAI_API_KEY を設定して node scripts/generate-japan-backdrops.mjs [名前...]
// 生成した原画は RAW_DIR に残す。RAW_DIR に原画があれば API を呼ばず、透過の処理だけをやり直す（REGEN=1 で作り直し）。
import sharp from 'sharp'
import { access, mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'

const STYLE = ' Original artwork in the manner of a fine Japanese woodblock print mixed with sumi ink wash, drawn in black and grey ink only on a completely pure white (#FFFFFF) empty background. Elegant, detailed line work, generous empty white space, edges of the drawing fade out softly into white. No frame, no border, no paper texture, no seal, no signature, no text, no letters, no people, no logos.'
const RED = STYLE.replace('in black and grey ink only', 'in black and grey ink with one single accent of pure vermilion red')
const L = '1536x1024'
const images = [
  ['fuji', L, 'A wide view of Mount Fuji on the right half with layered mist, pine trees on a ridge in front of it, and one plain solid vermilion red sun disc partly behind the mountain shoulder. The left third is empty white.' + RED],
  ['waves', L, 'Rolling ocean waves with curling foam crests filling the lower half from edge to edge, with fine parallel contour lines in the water and a little spray. The upper half is empty white.' + STYLE],
  ['tokyo', L, 'A long panorama along the bottom: old Japan on the left with a five-storied pagoda, tiled temple roofs and a torii gate, changing into modern Tokyo on the right with Tokyo Tower and high-rise buildings, with thin horizontal bands of mist between them. The upper half is empty white.' + STYLE],
  ['pine', L, 'One long twisting Japanese pine branch with needle clusters reaching in from the top right corner towards the centre, and two cranes flying below it in the distance. The left side and the bottom are empty white.' + STYLE],
  ['sakura', L, 'Cherry blossom branches with open flowers and buds reaching in from the top left corner towards the centre, with a few petals drifting down to the right. The right side and bottom are empty white.' + STYLE],
  ['alley', L, 'A narrow old Tokyo evening alley in one-point perspective with rows of round paper lanterns, wooden eaves, hanging noren curtains and wet stone paving. All lanterns and curtains are blank.' + STYLE],
]
const INK = ['fuji', 'tokyo', 'pine', 'sakura', 'alley', 'waves'] // 白い背景用
const LIGHT = ['waves', 'alley'] // 黒い背景用
const root = path.resolve(import.meta.dirname, '..')
const out = path.join(root, 'public', 'images', 'tokyo', 'backdrop')
const raw = process.env.RAW_DIR
if (!raw) throw new Error('RAW_DIR is not set')
await mkdir(out, { recursive: true })
await mkdir(raw, { recursive: true })

// 白をどれだけ含むかで透明度を決め、インクの色だけを残す（白地にも黒地にも重ねられる）
async function toAlpha(file, name) {
  const { data, info } = await sharp(file).resize(1600).flatten({ background: '#fff' }).raw().toBuffer({ resolveWithObject: true })
  const ink = Buffer.alloc(info.width * info.height * 4)
  const light = Buffer.alloc(ink.length)
  for (let i = 0, j = 0; i < data.length; i += 3, j += 4) {
    const a0 = 1 - Math.min(data[i], data[i + 1], data[i + 2]) / 255
    const a = Math.max(0, Math.min(1, (a0 - 0.05) / 0.9)) // 紙のわずかなくすみは完全に透明にする
    for (let k = 0; k < 3; k++) {
      const c = a0 > 0.01 ? Math.max(0, Math.min(255, (data[i + k] - 255 * (1 - a0)) / a0)) : 0
      ink[j + k] = c
      // 黒地用：黒い線は白に、赤は赤のまま
      light[j + k] = data[i] - data[i + 1] > 60 ? c : 255
    }
    ink[j + 3] = light[j + 3] = Math.round(a * 255)
  }
  const o = { raw: { width: info.width, height: info.height, channels: 4 } }
  if (INK.includes(name)) await sharp(ink, o).webp({ quality: 62, alphaQuality: 70, effort: 6 }).toFile(path.join(out, `${name}.webp`))
  if (LIGHT.includes(name)) await sharp(light, o).webp({ quality: 62, alphaQuality: 70, effort: 6 }).toFile(path.join(out, `${name}-light.webp`))
}

const only = process.argv.slice(2)
const t0 = Date.now()
await Promise.all(images.filter(([n]) => !only.length || only.includes(n)).map(async ([name, size, prompt]) => {
  const file = path.join(raw, `${name}.png`)
  try {
    const have = !process.env.REGEN && (await access(file).then(() => true, () => false))
    if (!have) {
      const key = process.env.OPENAI_API_KEY
      if (!key) throw new Error('OPENAI_API_KEY is not set')
      const res = await fetch('https://api.openai.com/v1/images/generations', { method: 'POST', headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ model: process.env.IMAGE_MODEL || 'gpt-image-2.6-sunburst', prompt, size, quality: 'high', n: 1 }) })
      if (!res.ok) throw new Error(`${res.status} ${(await res.json()).error?.message ?? ''}`)
      await writeFile(file, Buffer.from((await res.json()).data[0].b64_json, 'base64'))
    }
    await toAlpha(await readFile(file), name)
    console.log(name, 'ok', `${Math.round((Date.now() - t0) / 1000)}s`)
  } catch (e) { console.log(name, 'failed', e.message, `${Math.round((Date.now() - t0) / 1000)}s`) }
}))
