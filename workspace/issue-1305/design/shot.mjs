// shot.mjs — full-page screenshot through CDP, plus a few layout facts.
// usage: node shot.mjs <file-url> <out.png> <viewport-width> [height]
import { spawn } from "node:child_process";
import { writeFileSync, mkdtempSync } from "node:fs";

const [, , url, out, w = "1440", h = "1200"] = process.argv;
const port = 9222 + Math.floor(Math.random() * 500);
const profile = mkdtempSync("/tmp/cdp-");
const chrome = spawn("chromium", [
  "--headless=new", "--no-sandbox", "--disable-gpu", "--hide-scrollbars",
  `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`,
  `--window-size=${w},${h}`, "about:blank",
], { stdio: "ignore" });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let ws, id = 0;
const pending = new Map();
const send = (method, params = {}, sessionId) =>
  new Promise((resolve) => {
    const msgId = ++id;
    pending.set(msgId, resolve);
    ws.send(JSON.stringify({ id: msgId, method, params, ...(sessionId ? { sessionId } : {}) }));
  });

for (let i = 0; i < 60; i++) {
  try {
    const targets = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
    const page = targets.find((t) => t.type === "page");
    if (page) { ws = new WebSocket(page.webSocketDebuggerUrl); break; }
  } catch {}
  await sleep(250);
}
await new Promise((r) => (ws.onopen = r));
ws.onmessage = (e) => {
  const m = JSON.parse(e.data);
  if (m.id && pending.has(m.id)) pending.get(m.id)(m.result ?? m.error);
};

await send("Page.enable");
await send("Emulation.setDeviceMetricsOverride", {
  width: +w, height: +h, deviceScaleFactor: 1, mobile: false,
});
await send("Page.navigate", { url });
await sleep(900);

const facts = await send("Runtime.evaluate", {
  expression: `(() => {
    const r = (s) => { const el = document.querySelector(s); if (!el) return null;
      const b = el.getBoundingClientRect(); return {top: Math.round(b.top), h: Math.round(b.height)}; };
    return JSON.stringify({
      scrollY: window.scrollY,
      docH: document.documentElement.scrollHeight,
      bodyTop: Math.round(document.body.getBoundingClientRect().top),
      header: r("header.bar"), h1: r("h1"), main: r("main"),
      headerBg: getComputedStyle(document.querySelector("header.bar")).backgroundColor,
    });
  })()`,
  returnByValue: true,
});
console.log("facts", facts?.result?.value);

const metrics = await send("Page.getLayoutMetrics");
const cw = Math.ceil(metrics.cssContentSize.width);
const ch = Math.ceil(metrics.cssContentSize.height);
const shot = await send("Page.captureScreenshot", {
  format: "png",
  captureBeyondViewport: true,
  clip: { x: 0, y: 0, width: cw, height: ch, scale: 1 },
});
writeFileSync(out, Buffer.from(shot.data, "base64"));
console.log(`wrote ${out} ${cw}x${ch}`);
ws.close();
chrome.kill();
