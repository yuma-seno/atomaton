import { readFileSync } from "node:fs";
const DIR = "/tmp/atomaton-workspace/verify";
const server = Bun.serve({ port: 8799, async fetch(req) {
  try { return new Response(readFileSync(DIR + new URL(req.url).pathname), { headers: { "content-type": "text/html" } }); }
  catch { return new Response("404", { status: 404 }); } } });
const targets = await (await fetch("http://127.0.0.1:9222/json")).json() as any[];
const page = targets.find((t) => t.type === "page");
const ws = new WebSocket(page.webSocketDebuggerUrl);
let id = 0; const pending = new Map<number, (v: any) => void>();
ws.onmessage = (e) => { const m = JSON.parse(String((e as MessageEvent).data)); if (m.id && pending.has(m.id)) { pending.get(m.id)!(m.result); pending.delete(m.id); } };
await new Promise<void>((r) => (ws.onopen = () => r()));
const send = (m: string, p: Record<string, unknown> = {}) => new Promise<any>((res) => { const i = ++id; pending.set(i, res); ws.send(JSON.stringify({ id: i, method: m, params: p })); });
const ev = async (e: string) => (await send("Runtime.evaluate", { expression: e, returnByValue: true, awaitPromise: true })).result?.value;
await send("Page.enable");
await send("Emulation.setDeviceMetricsOverride", { width: 390, height: 900, deviceScaleFactor: 1, mobile: false });
await send("Page.navigate", { url: "http://127.0.0.1:8799/a.html" });
await new Promise((r) => setTimeout(r, 1500));
console.log(await ev(`JSON.stringify(["1394","1395","1400","1401","1388"].map(n => {
  const row = document.querySelector('.row[data-num="'+n+'"]');
  const on = row.querySelector(".on").getBoundingClientRect();
  const who = row.querySelector(".who").getBoundingClientRect();
  return { n, agent: !!row.querySelector(".agent:not(.none)"), onTop: Math.round(on.top), whoTop: Math.round(who.top), whoRight: Math.round(who.right) };
}))`));
server.stop(true); ws.close(); process.exit(0);
