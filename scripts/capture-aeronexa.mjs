// Captures the AeroNexa cover and gallery images from a running AeroNexa site (AERONEXA_BASE, default the local
// dev server) into public/images/portfolio. Same approach as capture-gallery.mjs.
//
// Usage: node scripts/capture-aeronexa.mjs [name ...]   (default: all shots below)
import { spawn } from "node:child_process";
import { existsSync, mkdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import sharp from "sharp";

// `run` is JavaScript evaluated in the page before the capture (fill in a form, advance a step, scroll to a section).
const BASE = process.env.AERONEXA_BASE || "http://localhost:5173";
const wait = "const w = (ms) => new Promise((r) => setTimeout(r, ms));";
// scroll to an element below the sticky header, optionally clicking something first
const at = (selector, before = "") => `(async () => { ${wait} await w(1500); ${before}; const el = document.querySelector('${selector}'); el.scrollIntoView({ block: 'start', behavior: 'instant' }); window.scrollBy(0, -70); await w(2500); })()`;
const press = (text) => `[...document.querySelectorAll('button')].find((b) => b.textContent.trim().includes('${text}'))?.click(); await w(2000)`;
// bring a section heading to the top, then give its pictures time to load
const heading = (text, ms = 2500) => `(async () => { ${wait} await w(1500); const el = [...document.querySelectorAll('h3')].find((h) => h.textContent.includes('${text}')); el.scrollIntoView({ block: 'start', behavior: 'instant' }); window.scrollBy(0, -90); await w(${ms}); })()`;
const HOME = { url: BASE + "/", run: `(async () => { ${wait} await w(2500); })()` };
const SHOTS = {
  "aeronexa-desktop": { ...HOME, widths: [800, 1200, 1600] },
  "aeronexa-mobile": { ...HOME, widths: [390, 780], mobile: true },
  "aeronexa-takeoff": { file: "flight-dusk", url: BASE + "/", run: at(".flight-scene") },
  "aeronexa-terminal-cutaway": { url: BASE + "/airport", run: at(".tm-main") },
  "aeronexa-airport-3d": { url: BASE + "/runways", run: at(".ap-stage") },
  "aeronexa-airport-energy": { url: BASE + "/runways", run: at(".ap-stage", press("Energy")) },
  "aeronexa-control-centre": { url: BASE + "/operations", run: `(async () => { ${wait} await w(2000); })()` },
  "aeronexa-energy-flow": { url: BASE + "/operations", run: `(async () => { ${wait} await w(1500); ${press("Energy flow")}; })()` },
  "aeronexa-robot-fleet": { url: BASE + "/operations", run: `(async () => { ${wait} await w(1500); ${press("Robot fleet")}; })()` },
  "aeronexa-cabin": { url: BASE + "/cabin", run: at(".explorer", "document.querySelectorAll('.fit-pager .dot')[1]?.click(); await w(800)") },
  "aeronexa-walkin": { url: BASE + "/airport#walkin", run: at("canvas") },
  "aeronexa-terminal-map": { url: BASE + "/airport#terminal-map", run: `(async () => { ${wait} await w(2500); })()` },
  "aeronexa-journey": { url: BASE + "/airport#journey", run: `(async () => { ${wait} await w(2500); })()` },
  "aeronexa-kinetic": { url: BASE + "/airport#kinetic", run: `(async () => { ${wait} await w(3500); })()` },
  "aeronexa-drone-route": { url: BASE + "/drones", run: heading("London to Scotland") },
  "aeronexa-drone-cargo": { url: BASE + "/drones", run: heading("Drone cargo", 4500) },
  "aeronexa-drone-cabin": { url: BASE + "/drones", run: heading("Inside the cabin") },
  "aeronexa-seat": { url: BASE + "/seats", run: at(".seat-layout", "document.querySelectorAll('.fit-pager .dot')[1]?.click(); await w(800); " + press("Open 3D seat viewer") + "; await w(2500)") },
};

const CHROME = [process.env.CHROME_PATH, "C:/Program Files/Google/Chrome/Application/chrome.exe", "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "/usr/bin/google-chrome"].find((p) => p && existsSync(p));
if (!CHROME) throw new Error("Chrome not found; set CHROME_PATH");
const OUT = "public/images/portfolio";
mkdirSync(OUT, { recursive: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function startChrome() {
  const port = 9300 + Math.floor(Math.random() * 500);
  const profile = join(tmpdir(), `aeronexa-capture-${port}`);
  const proc = spawn(CHROME, ["--headless=new", `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, "--hide-scrollbars", "--no-first-run", "--use-angle=d3d11", "--enable-unsafe-swiftshader"], { stdio: "ignore" });
  for (let i = 0; i < 50; i++) {
    try {
      await fetch(`http://127.0.0.1:${port}/json/version`);
      return { port, proc, profile };
    } catch {
      await sleep(200);
    }
  }
  throw new Error("Chrome did not start");
}

function connect(wsUrl) {
  const ws = new WebSocket(wsUrl);
  let id = 0;
  const pending = new Map();
  const listeners = new Map();
  ws.onmessage = (e) => {
    const msg = JSON.parse(e.data);
    if (msg.id && pending.has(msg.id)) {
      const { resolve, reject } = pending.get(msg.id);
      pending.delete(msg.id);
      if (msg.error) reject(new Error(msg.error.message));
      else resolve(msg.result);
    } else if (msg.method && listeners.has(msg.method)) listeners.get(msg.method)(msg.params);
  };
  const send = (method, params = {}) => new Promise((resolve, reject) => { pending.set(++id, { resolve, reject }); ws.send(JSON.stringify({ id, method, params })); });
  const once = (method) => new Promise((r) => listeners.set(method, r));
  return new Promise((r) => (ws.onopen = () => r({ send, once, close: () => ws.close() })));
}

async function capture(port, shot) {
  const target = await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: "PUT" })).json();
  const page = await connect(target.webSocketDebuggerUrl);
  await page.send("Page.enable");
  await page.send("Emulation.setDeviceMetricsOverride", shot.mobile ? { width: 390, height: 844, deviceScaleFactor: 2, mobile: true } : { width: 1440, height: 900, deviceScaleFactor: 2, mobile: false });
  const loaded = page.once("Page.loadEventFired");
  await page.send("Page.navigate", { url: shot.url });
  await Promise.race([loaded, sleep(30000)]);
  await sleep(3500);
  await page.send("Runtime.evaluate", { awaitPromise: true, expression: `document.fonts.ready.then(() => 0)` });
  await page.send("Runtime.evaluate", { awaitPromise: true, expression: shot.run });
  await sleep(1500);
  await page.send("Runtime.evaluate", { awaitPromise: true, expression: `(async () => { await document.fonts.ready; await Promise.all([...document.images].filter((i) => { const r = i.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; }).map((i) => (i.decode ? i.decode().catch(() => 0) : 0))); })()` });
  await sleep(600);
  const { data } = await page.send("Page.captureScreenshot", { format: "png" });
  page.close();
  await fetch(`http://127.0.0.1:${port}/json/close/${target.id}`);
  return Buffer.from(data, "base64");
}

const names = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(SHOTS);
const { port, proc, profile } = await startChrome();
try {
  for (const name of names) {
    if (!SHOTS[name]) throw new Error(`Unknown shot ${name}`);
    const png = await capture(port, SHOTS[name]);
    for (const w of SHOTS[name].widths ?? [1440]) {
      const info = await sharp(png).resize({ width: w }).webp({ quality: 80, effort: 5 }).toFile(`${OUT}/${name}-${w}.webp`);
      console.log(`${name.padEnd(28)} ${w}w ${Math.round(info.size / 1024)}KB`);
    }
  }
} finally {
  proc.kill();
  await sleep(500);
  try {
    rmSync(profile, { recursive: true, force: true });
  } catch {}
}
