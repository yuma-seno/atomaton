// Serves the design folder, loads the page in Chromium, bumps the build stamp on
// disk, and reads back what the page did about it.
import { readFileSync, writeFileSync, copyFileSync } from "node:fs";

const dir = "/tmp/atomaton-workspace/design";
copyFileSync(`${dir}/dashboard-v6.html`, `${dir}/live-test.html`);
const server = Bun.serve({
  port: 8788,
  async fetch(req) {
    const path = new URL(req.url).pathname;
    try { return new Response(readFileSync(dir + path), { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-cache" } }); } catch { return new Response("404", { status: 404 }); }
  },
});

const targets = (await (await fetch(`http://127.0.0.1:${process.env.CDP_PORT}/json`)).json()) as any[];
const page = targets.find((t) => t.type === "page")!;
const ws = new WebSocket(page.webSocketDebuggerUrl);
let id = 0; const pending = new Map<number, (v: any) => void>();
ws.onmessage = (e) => { const m = JSON.parse(String((e as MessageEvent).data)); if (m.id && pending.has(m.id)) { pending.get(m.id)!(m.result); pending.delete(m.id); } };
await new Promise<void>((r) => (ws.onopen = () => r()));
const send = (method: string, params: Record<string, unknown> = {}) => new Promise<any>((res) => { const i = ++id; pending.set(i, res); ws.send(JSON.stringify({ id: i, method, params })); });
const evalJs = async (expression: string) => (await send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true })).result?.value;

await send("Page.enable");
await send("Page.navigate", { url: "http://127.0.0.1:8788/live-test.html" });
await new Promise((r) => setTimeout(r, 1500));

await evalJs(`document.querySelector(".search input").value = "kept-typing"; document.getElementById("collapseall").click(); null`);
const before = await evalJs(`JSON.stringify({ build: document.body.dataset.build, swaps: window.__atomatonSwaps })`);
console.log("before  ", before);

// a second build lands: stamp moves, and the board gains a marker
const next = readFileSync(`${dir}/live-test.html`, "utf8")
  .replace('data-build="run-325"', 'data-build="run-326"')
  .replace('<span class="issue"><a class="ttl" href="https://github.com/yuma-seno/atomaton/issues/1395">',
           '<span class="issue"><a class="ttl" data-fresh="1" href="https://github.com/yuma-seno/atomaton/issues/1395">');
writeFileSync(`${dir}/live-test.html`, next);

await new Promise((r) => setTimeout(r, 12000));
const after = await evalJs(`JSON.stringify({ build: document.body.dataset.build, swaps: window.__atomatonSwaps,
  marker: !!document.querySelector('[data-fresh="1"]'), typed: document.querySelector(".search input").value,
  rows: document.querySelectorAll(".row").length,
  openTrees: [...document.querySelectorAll("details.node")].filter(d=>d.open).length })`);
console.log("after   ", after);
server.stop(true);
ws.close();
process.exit(0);
