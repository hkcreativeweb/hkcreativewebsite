// Draws public/og-image.png (the social sharing card) using the site's own fonts and screenshots.
// Start the site first (npm run build && npm start -- -p 3123), then: node scripts/capture-og.mjs
import { spawn } from 'node:child_process'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { writeFileSync } from 'node:fs'
import sharp from 'sharp'

const BASE = process.env.BASE_URL ?? 'http://localhost:3123'
const CHROME = process.env.CHROME_PATH ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe'
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

const card = `<div style="width:1200px;height:630px;display:flex;overflow:hidden;background:#13142b;color:#fff;font-family:var(--font-body)">
<div style="width:640px;padding:64px 0 56px 72px;display:flex;flex-direction:column;box-sizing:border-box">
<div style="font:700 34px var(--font-heading)">HK<span style="color:#c99be8">Creative</span></div>
<div style="font:700 70px/1.08 var(--font-heading);margin-top:64px">Websites.<br>Social media.<br>Branding.</div>
<div style="font-size:25px;line-height:1.5;margin-top:28px;color:#d9d9e3">For small businesses. Based in Surrey,<br>working across the UK.</div>
<div style="font-size:23px;font-weight:600;margin-top:auto">hkcreativeweb.com</div></div>
<div style="position:relative;flex:1;background:#7b22c3">
<img src="/images/portfolio/ramadan-2027-desktop-1200.webp" style="position:absolute;left:48px;top:70px;width:620px;border-radius:12px;box-shadow:0 24px 50px #0007">
<img src="/images/portfolio/rizqshop-desktop-1200.webp" style="position:absolute;left:100px;top:360px;width:620px;border-radius:12px;box-shadow:0 24px 50px #0007"></div></div>`

const port = 9800
const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${join(tmpdir(), `og-${Date.now()}`)}`, 'about:blank'], { stdio: 'ignore' })
try {
  let page
  for (let i = 0; i < 50 && !page; i++) {
    await sleep(200)
    page = await fetch(`http://127.0.0.1:${port}/json/list`).then((r) => r.json()).then((l) => l.find((t) => t.type === 'page')).catch(() => null)
  }
  const ws = new WebSocket(page.webSocketDebuggerUrl)
  await new Promise((r) => (ws.onopen = r))
  let id = 0
  const pending = new Map()
  ws.onmessage = (e) => { const m = JSON.parse(e.data); pending.get(m.id)?.(m.result) }
  const send = (method, params = {}) => new Promise((r) => { pending.set(++id, r); ws.send(JSON.stringify({ id, method, params })) })
  await send('Emulation.setDeviceMetricsOverride', { width: 1200, height: 630, deviceScaleFactor: 1, mobile: false })
  await send('Page.navigate', { url: `${BASE}/privacy` })
  await sleep(3000)
  await send('Runtime.evaluate', { awaitPromise: true, expression: `(async()=>{document.body.innerHTML=${JSON.stringify(card)};document.body.style.margin=0;document.documentElement.style.overflow='hidden';await document.fonts.ready;await Promise.all([...document.images].map(i=>i.decode()))})()` })
  await sleep(1000)
  const { data } = await send('Page.captureScreenshot', { format: 'png' })
  writeFileSync('public/og-image.png', await sharp(Buffer.from(data, 'base64')).png({ palette: true, quality: 90 }).toBuffer())
  ws.close()
} finally {
  chrome.kill()
}
