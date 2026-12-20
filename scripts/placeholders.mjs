// 仮素材（placeholders/）を、プレビュー用のビルドにだけ public/placeholders へ入れる。公開用ビルドには入れない。
// 公開用の判定は src/lib/preview.ts と同じ：CONTENT_MODE、なければ VERCEL_ENV が production。
import { cpSync, existsSync, rmSync } from 'node:fs'
const out = 'public/placeholders'
if (existsSync(out)) rmSync(out, { recursive: true })
const production = (process.env.CONTENT_MODE ?? process.env.VERCEL_ENV) === 'production'
if (!production) cpSync('placeholders', out, { recursive: true, filter: (p) => !p.endsWith('.md') })
console.log(`placeholders: ${production ? 'excluded (production)' : 'included (preview)'}`)
