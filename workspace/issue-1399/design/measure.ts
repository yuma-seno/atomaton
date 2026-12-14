// Print the box of every column in the first row, so layout is measured rather than eyeballed.
const [file, widthArg] = Bun.argv.slice(2);
const width = Number(widthArg ?? 1440);
const targets = (await (await fetch(`http://127.0.0.1:${process.env.CDP_PORT ?? "9222"}/json`)).json()) as any[];
const page = targets.find((t) => t.type === "page")!;
const ws = new WebSocket(page.webSocketDebuggerUrl);
let id = 0;
const pending = new Map<number, (v: any) => void>();
ws.onmessage = (e) => {
  const m = JSON.parse(String((e as MessageEvent).data));
  if (m.id && pending.has(m.id)) { pending.get(m.id)!(m.result); pending.delete(m.id); }
};
await new Promise<void>((r) => (ws.onopen = () => r()));
const send = (method: string, params: Record<string, unknown> = {}) =>
  new Promise<any>((res) => { const i = ++id; pending.set(i, res); ws.send(JSON.stringify({ id: i, method, params })); });
await send("Page.enable");
await send("Emulation.setDeviceMetricsOverride", { width, height: 1000, deviceScaleFactor: 1, mobile: false });
await send("Page.navigate", { url: `file://${file}` });
await new Promise((r) => setTimeout(r, 900));
const expr = `JSON.stringify([...document.querySelectorAll('.tree')[0].querySelector('.row').children].map(e=>({c:e.className.split(' ').pop(),x:Math.round(e.getBoundingClientRect().x),w:Math.round(e.getBoundingClientRect().width)})).concat([{c:'wrap',x:Math.round(document.querySelector('main.wrap').getBoundingClientRect().x),w:Math.round(document.querySelector('main.wrap').getBoundingClientRect().width)},{c:'docH',x:0,w:document.documentElement.scrollHeight}]))`;
const r = await send("Runtime.evaluate", { expression: expr, returnByValue: true });
console.log(JSON.stringify(JSON.parse(r.result.value), null, 1));
ws.close();
