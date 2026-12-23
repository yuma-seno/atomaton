#!/usr/bin/env bun
// Fake claude-agent-acp: each turn reads through the real MCP bridge, then reports a context size.
// USAGE = comma list of `used` per working turn; "done" = answer instead.
import { appendFileSync, readFileSync, writeFileSync } from "node:fs";
const DIR = "/tmp/atomaton-workspace/repro";
const nextUsed = () => { const p = readFileSync(`${DIR}/plan`, "utf8").trim().split(",").filter(Boolean); const u = p.shift() ?? "done"; writeFileSync(`${DIR}/plan`, p.join(",")); return u; };
const note = (s: string) => appendFileSync(`${DIR}/fake.log`, s + "\n");
const send = (m: object) => process.stdout.write(JSON.stringify({ jsonrpc: "2.0", ...m }) + "\n");
let servers: any[] = [], cancelled: (() => void) | undefined, n = 0;
const sessions = new Map<string, any[]>();
const update = (sessionId: string, u: object) => send({ method: "session/update", params: { sessionId, update: u } });
async function rpc(s: any, method: string, params: object) {
  const headers: Record<string, string> = { "content-type": "application/json", accept: "application/json, text/event-stream" };
  for (const h of s.headers) headers[h.name] = h.value;
  const r = await fetch(s.url, { method: "POST", headers, body: JSON.stringify({ jsonrpc: "2.0", id: ++n, method, params }) });
  return await r.text();
}
async function handle(m: any) {
  const { id, method, params } = m;
  if (method === "initialize") return send({ id, result: { protocolVersion: 1, agentCapabilities: { mcpCapabilities: { http: true } } } });
  if (method === "session/new") {
    const sid = `s${sessions.size + 1}`; sessions.set(sid, params.mcpServers);
    return send({ id, result: { sessionId: sid } });
  }
  if (method === "session/cancel") return cancelled?.();
  if (method === "session/prompt") {
    const { sessionId } = params;
    const mcp = sessions.get(sessionId)!.find((s) => s.name.includes("files"));
    const say = (text: string) => update(sessionId, { sessionUpdate: "agent_message_chunk", content: { type: "text", text } });
    if (!mcp) { note("summary request"); say("Summary: reading the file, more to go."); return send({ id, result: { stopReason: "end_turn" } }); }
    const used = nextUsed();
    note(`working turn: ${used}`);
    if (used === "done") { say("FINAL ANSWER: read complete."); return send({ id, result: { stopReason: "end_turn" } }); }
    const stop = new Promise<void>((res) => (cancelled = res));
    for (let i = 0; i < 6; i++) {
      const out = await rpc(mcp, "tools/call", { name: "read", arguments: { path: `src/entrypoints/tools/mcp/mcp.test.ts:${i * 300 + 1}-${i * 300 + 300}` } });
      note(`  read ${i} -> ${out.length} bytes`);
    }
    for (const u of used.split("|")) update(sessionId, { sessionUpdate: "usage_update", used: Number(u), size: 200000 });
    await Promise.race([stop, Bun.sleep(2000)]);
    say("working");
    return send({ id, result: { stopReason: "cancelled" } });
  }
  if (id !== undefined) send({ id, result: {} });
}
let buf = "";
for await (const c of Bun.stdin.stream()) {
  buf += new TextDecoder().decode(c);
  let i; while ((i = buf.indexOf("\n")) >= 0) { const l = buf.slice(0, i); buf = buf.slice(i + 1); if (l.trim()) handle(JSON.parse(l)); }
}
