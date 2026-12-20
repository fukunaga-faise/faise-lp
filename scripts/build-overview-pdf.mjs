// 3分でわかる資料（PDF）を、サイトの /en/faise-japan/overview を印刷して作る。ページの文言を変えたら作り直す。
// 先に `npx next build && npx next start -p 3311` で起動してから: node scripts/build-overview-pdf.mjs http://localhost:3311
// 以前のファイル名（faise-tokyo- / launch-ninja-overview.pdf）は next.config.js で転送している。
import { spawn } from 'node:child_process'
import { mkdtempSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const base = process.argv[2] ?? 'http://localhost:3311'
const chrome = process.env.CHROME_PATH ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe'
const out = join(dirname(fileURLToPath(import.meta.url)), '../public/downloads')
const port = 9800 + Math.floor(Math.random() * 100)
const proc = spawn(chrome, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${mkdtempSync(join(tmpdir(), 'pdf-'))}`, '--no-first-run', 'about:blank'], { stdio: 'ignore' })
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
let page
for (let i = 0; i < 40 && !page; i++) {
  page = await fetch(`http://127.0.0.1:${port}/json`).then((r) => r.json()).then((l) => l.find((x) => x.type === 'page')).catch(() => undefined)
  if (!page) await sleep(250)
}
const ws = new WebSocket(page.webSocketDebuggerUrl)
await new Promise((r) => (ws.onopen = r))
let id = 0
const waiting = new Map()
ws.onmessage = (e) => {
  const m = JSON.parse(e.data)
  waiting.get(m.id)?.(m.result)
}
const send = (method, params = {}) => new Promise((r) => { waiting.set(++id, r); ws.send(JSON.stringify({ id, method, params })) })
await send('Page.enable')
await send('Page.navigate', { url: `${base}/en/faise-japan/overview` })
await sleep(3000)
// 社名とURLを最後に入れる（画面のフッターは印刷しないため）
await send('Runtime.evaluate', { expression: `document.querySelector('main').insertAdjacentHTML('beforeend', '<p style="padding:24px 40px;font-size:16px;color:#666">Faise Inc. (株式会社Faise), 4-18-25 Oi, Shinagawa-ku, Tokyo 140-0014, Japan<br>www.faise-inc.com/en/faise-japan</p>')` })
const { data } = await send('Page.printToPDF', { printBackground: true, paperWidth: 8.27, paperHeight: 11.69, marginTop: 0.35, marginBottom: 0.35, marginLeft: 0, marginRight: 0, scale: 0.6 })
for (const f of ['faise-japan-overview.pdf']) writeFileSync(join(out, f), Buffer.from(data, 'base64'))
ws.close()
proc.kill()
process.exit(0)
