// Clicks the two new buttons and reports what changed, so the claim "the button
// folds every tree" is measured rather than assumed.
const targets = (await (await fetch(`http://127.0.0.1:${process.env.CDP_PORT}/json`)).json()) as any[];
const page = targets.find((t) => t.type === "page")!;
const ws = new WebSocket(page.webSocketDebuggerUrl);
let id = 0; const pending = new Map<number, (v: any) => void>();
ws.onmessage = (e) => { const m = JSON.parse(String((e as MessageEvent).data)); if (m.id && pending.has(m.id)) { pending.get(m.id)!(m.result); pending.delete(m.id); } };
await new Promise<void>((r) => (ws.onopen = () => r()));
const send = (m: string, p: Record<string, unknown> = {}) => new Promise<any>((res) => { const i = ++id; pending.set(i, res); ws.send(JSON.stringify({ id: i, method: m, params: p })); });
const ev = async (e: string) => (await send("Runtime.evaluate", { expression: e, returnByValue: true, awaitPromise: true })).result?.value;
await send("Page.enable");
await send("Page.navigate", { url: `file://${Bun.argv[2]}` });
await new Promise((r) => setTimeout(r, 900));
const open = () => ev(`JSON.stringify({nodes: [...document.querySelectorAll("details.node")].filter(d=>d.open).length, prfolds: [...document.querySelectorAll("details.prfold")].filter(d=>d.open).length})`);
console.log("on load        ", await open());
await ev(`document.getElementById("collapseall").click()`); console.log("collapse all  ", await open());
await ev(`document.getElementById("expandall").click()`); console.log("expand all    ", await open());
await ev(`document.getElementById("theme").click()`); console.log("theme after 1 ", await ev(`document.documentElement.dataset.theme + " / " + document.getElementById("theme").dataset.choice`));
await ev(`document.getElementById("theme").click()`); console.log("theme after 2 ", await ev(`document.documentElement.dataset.theme + " / " + document.getElementById("theme").dataset.choice`));
await ev(`document.getElementById("theme").click()`); console.log("theme after 3 ", await ev(`document.documentElement.dataset.theme + " / " + document.getElementById("theme").dataset.choice`));
ws.close(); process.exit(0);
