// Drives the generated page in Chromium over the DevTools protocol and reports what
// each control actually did. Nothing here is asserted on the page's word: every line
// is read back out of the live DOM.
import { readFileSync, writeFileSync } from "node:fs";

const DIR = "/tmp/atomaton-workspace/verify";
const PORT = 8788;
const server = Bun.serve({
  port: PORT,
  async fetch(req) {
    const path = new URL(req.url).pathname;
    try {
      return new Response(readFileSync(DIR + path), {
        headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-cache" },
      });
    } catch {
      return new Response("404", { status: 404 });
    }
  },
});

const targets = await (await fetch(`http://127.0.0.1:${process.env.CDP_PORT ?? "9222"}/json`)).json() as any[];
const page = targets.find((t) => t.type === "page");
const ws = new WebSocket(page.webSocketDebuggerUrl);
let id = 0;
const pending = new Map<number, (v: any) => void>();
ws.onmessage = (e) => {
  const m = JSON.parse(String((e as MessageEvent).data));
  if (m.id && pending.has(m.id)) {
    pending.get(m.id)!(m.result);
    pending.delete(m.id);
  }
};
await new Promise<void>((r) => (ws.onopen = () => r()));
const send = (method: string, params: Record<string, unknown> = {}) =>
  new Promise<any>((res) => {
    const i = ++id;
    pending.set(i, res);
    ws.send(JSON.stringify({ id: i, method, params }));
  });
const ev = async (expression: string) =>
  (await send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true })).result?.value;
const open = async (url: string, width: number) => {
  await send("Emulation.setDeviceMetricsOverride", { width, height: 900, deviceScaleFactor: 1, mobile: false });
  await send("Page.navigate", { url });
  await new Promise((r) => setTimeout(r, 1400));
};
const shot = async (out: string, width: number) => {
  const h = await ev("Math.ceil(document.documentElement.scrollHeight)");
  await send("Emulation.setDeviceMetricsOverride", { width, height: Number(h), deviceScaleFactor: 1, mobile: false });
  await new Promise((r) => setTimeout(r, 400));
  const png = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: true });
  writeFileSync(`${DIR}/${out}`, Buffer.from(png.data as string, "base64"));
  console.log(`shot ${out} ${width}x${h}`);
};

// What is on screen, counted from the DOM: a row is visible when neither it nor any
// ancestor carries [hidden].
const VISIBLE = `(() => {
  const hidden = (el) => { for (let n = el; n; n = n.parentElement) if (n.hidden) return true; return false; };
  const rows = [...document.querySelectorAll(".row[data-num]")].filter((r) => !hidden(r));
  return {
    issues: rows.filter((r) => r.dataset.kind === "issue").map((r) => r.dataset.num),
    prs: rows.filter((r) => r.dataset.kind === "pr").map((r) => r.dataset.num),
    states: [...new Set(rows.map((r) => r.dataset.state))].sort(),
  };
})()`;

await send("Page.enable");
await open(`http://127.0.0.1:${PORT}/a.html`, 1440);
await ev("localStorage.clear()");
await open(`http://127.0.0.1:${PORT}/a.html`, 1440);

console.log("=== load (1440)");
console.log("counts        ", await ev(`document.querySelector('[data-live="counts"]').textContent`));
console.log("visible       ", JSON.stringify(await ev(VISIBLE)));
console.log("show says     ", await ev(`document.querySelector("#show .val").textContent`));
console.log("pr groups     ", await ev(`JSON.stringify([...document.querySelectorAll("details.prfold")].map(d => d.open))`));
console.log("theme         ", await ev(`document.documentElement.dataset.theme + "/" + document.getElementById("theme").dataset.choice`));
console.log("prsum wide    ", await ev(`getComputedStyle(document.querySelector(".prsum")).display`));
await ev(`window.scrollTo(0, document.body.scrollHeight)`);
await new Promise((r) => setTimeout(r, 1500));
console.log("avatars loaded", await ev(`(() => { const imgs = [...document.querySelectorAll(".who img")]; return imgs.filter(i => i.naturalWidth > 0).length + "/" + imgs.length; })()`));
await ev(`window.scrollTo(0, 0)`);
await shot("dash-1440.png", 1440);
await ev(`document.querySelector("#show summary").click()`);
await new Promise((r) => setTimeout(r, 300));
console.log("menu open     ", await ev(`JSON.stringify({show: document.getElementById("show").open, height: Math.round(document.querySelector("#show .menu").getBoundingClientRect().height)})`));
await shot("dash-menu-1440.png", 1440);
await ev(`document.body.click()`);
console.log("menu closed   ", await ev(`document.getElementById("show").open`));

console.log("=== search");
await ev(`(() => { const i = document.querySelector(".search input"); i.value = "pull"; i.dispatchEvent(new Event("input")); })()`);
console.log("visible       ", JSON.stringify(await ev(VISIBLE)));
console.log("counts        ", await ev(`document.querySelector('[data-live="counts"]').textContent`));
console.log("context rows  ", await ev(`document.querySelectorAll(".row.context").length`));

console.log("=== clear + Show: Done");
await ev(`document.getElementById("clearall").click()`);
await ev(`document.querySelector('#show .mitem[data-show="done"]').click()`);
console.log("visible       ", JSON.stringify(await ev(VISIBLE)));
console.log("show says     ", await ev(`document.querySelector("#show .val").textContent`));

console.log("=== Show: All");
await ev(`document.querySelector('#show .mitem[data-show="all"]').click()`);
console.log("visible       ", JSON.stringify(await ev(VISIBLE)));

console.log("=== People: author engineer");
await ev(`document.querySelector('#people .mitem[data-login="engineer"]').click()`);
console.log("visible       ", JSON.stringify(await ev(VISIBLE)));
console.log("people mode   ", await ev(`document.querySelector("#people .pm.on").dataset.mode`));

console.log("=== People: commenter reviewer");
await ev(`document.querySelector('#people .pm[data-mode="commenter"]').click()`);
console.log("lists shown   ", await ev(`JSON.stringify([...document.querySelectorAll("#people .mlist")].map(l => [l.dataset.mode, l.hidden]))`));
await ev(`document.querySelector('#people .mitem[data-login="reviewer"]').click()`);
console.log("visible       ", JSON.stringify(await ev(VISIBLE)));

console.log("=== sort: Title A-Z");
await ev(`document.getElementById("clearall").click()`);
await ev(`document.querySelector('#sort .mitem[data-sort="title"]').click()`);
console.log("first trees   ", await ev(`JSON.stringify([...document.querySelectorAll("section.tree > details > summary .ttl, section.tree > .row > .ttl")].map(a => a.textContent.slice(0, 28)))`));
await ev(`document.querySelector('#sort .mitem[data-sort="newest"]').click()`);
console.log("newest first  ", await ev(`JSON.stringify([...document.querySelectorAll("section.tree > details > summary .age, section.tree > .row .age")].map(a => a.textContent))`));

console.log("=== fold everything / open everything");
await ev(`document.getElementById("collapseall").click()`);
console.log("open after    ", await ev(`JSON.stringify({nodes: [...document.querySelectorAll("details.node")].filter(d=>d.open).length, prfolds: [...document.querySelectorAll("details.prfold")].filter(d=>d.open).length})`));
console.log("stored folds  ", await ev(`localStorage.getItem("atomaton-dash.folded")`));
await ev(`document.getElementById("expandall").click()`);
console.log("open after    ", await ev(`JSON.stringify({nodes: [...document.querySelectorAll("details.node")].filter(d=>d.open).length, prfolds: [...document.querySelectorAll("details.prfold")].filter(d=>d.open).length})`));

console.log("=== theme");
for (let i = 0; i < 3; i++) {
  await ev(`document.getElementById("theme").click()`);
  console.log(`click ${i + 1}     `, await ev(`document.documentElement.dataset.theme + "/" + document.getElementById("theme").dataset.choice + "/" + localStorage.getItem("atomaton-theme")`));
}
await ev(`document.getElementById("theme").click()`);
await ev(`document.getElementById("theme").click()`);
await shot("dash-dark-1440.png", 1440);
await ev(`document.getElementById("theme").click()`);

console.log("=== what a reload remembers (search + a fold)");
await ev(`(() => { const i = document.querySelector(".search input"); i.value = "thread"; i.dispatchEvent(new Event("input")); })()`);
await ev(`document.querySelector("section.tree details.node").open = false; null`);
console.log("stored        ", await ev(`JSON.stringify({search: localStorage.getItem("atomaton-dash.search"), folded: localStorage.getItem("atomaton-dash.folded"), theme: localStorage.getItem("atomaton-theme")})`));
await open(`http://127.0.0.1:${PORT}/a.html`, 1440);
console.log("after reload  ", await ev(`JSON.stringify({typed: document.querySelector(".search input").value, visible: ${VISIBLE}, folded: [...document.querySelectorAll("details.node")].filter(d => !d.open).map(d => d.querySelector("summary .num").textContent)})`));
await ev(`document.getElementById("clearall").click()`);

console.log("=== 390 wide");
await open(`http://127.0.0.1:${PORT}/a.html`, 390);
await ev("localStorage.clear()");
await open(`http://127.0.0.1:${PORT}/a.html`, 390);
console.log("pr groups     ", await ev(`JSON.stringify([...document.querySelectorAll("details.prfold")].map(d => d.open))`));
console.log("pr summary    ", await ev(`JSON.stringify([...document.querySelectorAll(".prsum")].map(s => getComputedStyle(s).display))`));
console.log("titles shown  ", await ev(`getComputedStyle(document.querySelector(".row.prrow .ttl")).whiteSpace`));
await shot("dash-390.png", 390);
await ev(`document.querySelector("details.prfold summary.prsum").click()`);
await new Promise((r) => setTimeout(r, 300));
await shot("dash-390-open.png", 390);

console.log("=== refresh: a newer build lands while the page is open");
writeFileSync(`${DIR}/live.html`, readFileSync(`${DIR}/a.html`));
await open(`http://127.0.0.1:${PORT}/live.html`, 1440);
await ev("localStorage.clear()");
await open(`http://127.0.0.1:${PORT}/live.html`, 1440);
await ev(`(() => { const i = document.querySelector(".search input"); i.value = "filter"; i.dispatchEvent(new Event("input")); document.getElementById("collapseall").click(); })()`);
console.log("before        ", await ev(`JSON.stringify({build: document.body.dataset.build, swaps: window.__atomatonSwaps, visible: ${VISIBLE}})`));
writeFileSync(`${DIR}/live.html`, readFileSync(`${DIR}/b.html`));
await new Promise((r) => setTimeout(r, 12000));
console.log("after         ", await ev(`JSON.stringify({build: document.body.dataset.build, swaps: window.__atomatonSwaps,
  typed: document.querySelector(".search input").value, visible: ${VISIBLE},
  openNodes: [...document.querySelectorAll("details.node")].filter(d => d.open).length,
  fresh: !!document.querySelector('.row[data-num="1410"]')})`));
await ev(`document.getElementById("expandall").click()`);
writeFileSync(`${DIR}/live.html`, readFileSync(`${DIR}/b.html`));

server.stop(true);
ws.close();
process.exit(0);
