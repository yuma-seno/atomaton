// Full-page screenshot over the Chrome DevTools Protocol, so the PNG is the page's
// own height at the width asked for. Chromium's --screenshot only captures the
// viewport, and there is no image library here to crop with.
//
//   bun shotjs.ts <file.html> <width> <out.png> [scale] [js before capture]
const [file, widthArg, out, scaleArg, js] = Bun.argv.slice(2);
const width = Number(widthArg ?? 1440);
const scale = Number(scaleArg ?? 1);

const targets = (await (await fetch(`http://127.0.0.1:${process.env.CDP_PORT ?? "9222"}/json`)).json()) as any[];
const page = targets.find((t) => t.type === "page");
if (!page) throw new Error("no page target");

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

await send("Page.enable");
await send("Emulation.setDeviceMetricsOverride", { width, height: 200, deviceScaleFactor: scale, mobile: false });
await send("Page.navigate", { url: `file://${file}` });
await new Promise((r) => setTimeout(r, 900));
if (js) {
  const r = await send("Runtime.evaluate", { expression: js, returnByValue: true, awaitPromise: true });
  if (r.exceptionDetails) console.error("js:", r.exceptionDetails.text);
  await new Promise((r) => setTimeout(r, 260));
}
const h = await send("Runtime.evaluate", {
  expression: "Math.ceil(document.documentElement.scrollHeight)",
  returnByValue: true,
});
const height = Number(h.result?.value ?? 900);
await send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: scale, mobile: false });
await new Promise((r) => setTimeout(r, 250));
const shot = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: true });
await Bun.write(out, Buffer.from(shot.data as string, "base64"));
console.log(`${out} ${width}x${height}@${scale}x`);
ws.close();
