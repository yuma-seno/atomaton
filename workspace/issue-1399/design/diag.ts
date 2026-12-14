import { readFileSync, writeFileSync, copyFileSync } from "node:fs";
const dir = "/tmp/atomaton-workspace/design";
copyFileSync(`${dir}/dashboard-v5.html`, `${dir}/diag.html`);
writeFileSync(`${dir}/marker.txt`, "x");
const server = Bun.serve({ port: 8789, fetch(req) {
  const p = new URL(req.url).pathname;
  try { return new Response(readFileSync(dir + p)); } catch { return new Response("404", { status: 404 }); }
}});
const targets = (await (await fetch(`http://127.0.0.1:${process.env.CDP_PORT}/json`)).json()) as any[];
const page = targets.find((t) => t.type === "page")!;
const ws = new WebSocket(page.webSocketDebuggerUrl);
let id = 0; const pending = new Map<number, (v: any) => void>();
ws.onmessage = (e) => { const m = JSON.parse(String((e as MessageEvent).data)); if (m.id && pending.has(m.id)) { pending.get(m.id)!(m.result); pending.delete(m.id); } };
await new Promise<void>((r) => (ws.onopen = () => r()));
const send = (m: string, p: Record<string, unknown> = {}) => new Promise<any>((res) => { const i = ++id; pending.set(i, res); ws.send(JSON.stringify({ id: i, method: m, params: p })); });
const ev = async (e: string) => (await send("Runtime.evaluate", { expression: e, returnByValue: true, awaitPromise: true })).result;
await send("Page.enable"); await send("Log.enable"); await send("Runtime.enable");
console.log("nav:", JSON.stringify(await send("Page.navigate", { url: "http://127.0.0.1:8789/diag.html" })));
await new Promise((r) => setTimeout(r, 2000));
console.log("url:", JSON.stringify((await ev("location.href")).value)); console.log("hidden:", JSON.stringify((await ev("document.hidden")).value));
console.log("applyState:", JSON.stringify((await ev("typeof applyState")).value));
console.log("body stamp:", JSON.stringify((await ev("document.body.dataset.build")).value));
console.log("manual fetch:", JSON.stringify((await ev(`fetch(location.href,{cache:"no-cache"}).then(r=>r.text()).then(t=>t.length+":").catch(e=>"ERR "+e)`)).value));
server.stop(true); ws.close(); process.exit(0);
