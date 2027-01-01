// Saves a transparent still of the 3D robot to public/images/robot.webp. It is shown on phones,
// when motion is reduced and while the live scene loads.
// Usage: with the site running, node scripts/capture-robot.mjs [url]
import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import sharp from "sharp";

const url = process.argv[2] ?? "http://localhost:3000/";
const chrome = [process.env.CHROME_PATH, "C:/Program Files/Google/Chrome/Application/chrome.exe", "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", "/usr/bin/google-chrome"].find((p) => p && existsSync(p));
const port = 9800 + Math.floor(Math.random() * 100);
const proc = spawn(chrome, ["--headless=new", `--remote-debugging-port=${port}`, `--user-data-dir=${join(tmpdir(), `robot-${port}`)}`, "--enable-gpu", "--use-angle=d3d11", "--ignore-gpu-blocklist", "--enable-unsafe-swiftshader", "--blink-settings=primaryPointerType=4,availablePointerTypes=4", "about:blank"], { stdio: "ignore" });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
try {
  let page;
  for (let i = 0; i < 50 && !page; i++) {
    await sleep(200);
    page = await fetch(`http://127.0.0.1:${port}/json/list`).then((r) => r.json()).then((l) => l.find((t) => t.type === "page")).catch(() => null);
  }
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((r) => (ws.onopen = r));
  let id = 0;
  const pending = new Map();
  ws.onmessage = (e) => { const m = JSON.parse(e.data); pending.get(m.id)?.(m.result); };
  const send = (method, params = {}) => new Promise((r) => { pending.set(++id, r); ws.send(JSON.stringify({ id, method, params })); });
  const run = async (expression) => (await send("Runtime.evaluate", { expression, returnByValue: true })).result.value;

  await send("Emulation.setDeviceMetricsOverride", { width: 1440, height: 1100, deviceScaleFactor: 2, mobile: false });
  await send("Page.navigate", { url });
  await sleep(3000);
  await run("document.querySelector('[data-robot-stage]')?.dispatchEvent(new PointerEvent('pointerenter'))");
  let ready = false;
  for (let i = 0; i < 90 && !ready; i++) {
    await sleep(1000);
    ready = await run("document.querySelector('canvas')?.className.includes('opacity-100') ?? false");
  }
  if (!ready) throw new Error(`The 3D scene did not load: ${await run("JSON.stringify({c:!!document.querySelector('canvas'),fine:matchMedia('(pointer: fine)').matches,reduce:matchMedia('(prefers-reduced-motion: reduce)').matches,gl:!!document.createElement('canvas').getContext('webgl2')})")}`);
  await sleep(4000);
  await run(`const s = document.createElement('style'); s.textContent = '*{background:transparent!important;border-color:transparent!important;animation:none!important} body *{visibility:hidden!important} canvas{visibility:visible!important}'; document.head.append(s)`);
  const box = await run("(({x,y,width,height}) => ({x, y: y + scrollY, width, height}))(document.querySelector('canvas').getBoundingClientRect())");
  await send("Emulation.setDefaultBackgroundColorOverride", { color: { r: 0, g: 0, b: 0, a: 0 } });
  await sleep(1000);
  const shot = await send("Page.captureScreenshot", { format: "png", clip: { ...box, scale: 1 }, captureBeyondViewport: true });
  const trimmed = await sharp(Buffer.from(shot.data, "base64")).trim().png().toBuffer();
  const info = await sharp(trimmed).resize({ height: 1000, withoutEnlargement: true }).webp({ quality: 86 }).toFile("public/images/robot.webp");
  console.log("robot.webp", info.width, "x", info.height, Math.round(info.size / 1024), "KB");
  ws.close();
} finally {
  proc.kill();
}
