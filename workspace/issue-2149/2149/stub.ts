// Stub Anthropic API + HTTP MCP server with one tool that answers after DELAY_MS.
// Then runs the real claude binary against both and prints what it got back as tool_result.
const BIN = "/usr/local/lib/node_modules/@agentclientprotocol/claude-agent-acp/node_modules/@anthropic-ai/claude-agent-sdk-linux-x64/claude";
const DELAY = Number(process.env.DELAY_MS ?? 75000);
const label = process.argv[2] ?? "baseline";
const extra: Record<string, string> = JSON.parse(process.argv[3] ?? "{}");
let t0 = 0;
const sse = (events: any[]) =>
  new Response(events.map((e) => `event: ${e.type}\ndata: ${JSON.stringify(e)}\n\n`).join(""), {
    headers: { "content-type": "text/event-stream" },
  });
const reply = (block: any, delta: any, stop: string) =>
  sse([
    { type: "message_start", message: { id: "m" + Math.random(), type: "message", role: "assistant", model: "claude-sonnet-4-5", content: [], stop_reason: null, usage: { input_tokens: 1, output_tokens: 1 } } },
    { type: "content_block_start", index: 0, content_block: block },
    { type: "content_block_delta", index: 0, delta },
    { type: "content_block_stop", index: 0 },
    { type: "message_delta", delta: { stop_reason: stop }, usage: { output_tokens: 1 } },
    { type: "message_stop" },
  ]);
const server = Bun.serve({
  port: 0,
  idleTimeout: 0,
  async fetch(req) {
    const url = new URL(req.url);
    if (url.pathname === "/mcp") {
      if (req.method !== "POST") return new Response("no", { status: 405 });
      const m: any = await req.json();
      if (m.id === undefined) return new Response(null, { status: 202 });
      let result: any = {};
      if (m.method === "initialize") result = { protocolVersion: m.params.protocolVersion, capabilities: { tools: {} }, serverInfo: { name: "s", version: "1" } };
      else if (m.method === "tools/list") result = { tools: [{ name: "slow", description: "slow", inputSchema: { type: "object" } }] };
      else if (m.method === "tools/call") {
        await Bun.sleep(DELAY);
        result = { content: [{ type: "text", text: "SLOW-DONE" }] };
      } else return Response.json({ jsonrpc: "2.0", id: m.id, error: { code: -32601, message: "no" } });
      return Response.json({ jsonrpc: "2.0", id: m.id, result });
    }
    if (url.pathname.endsWith("/messages")) {
      const body: any = await req.json();
      const results = body.messages.flatMap((x: any) => (Array.isArray(x.content) ? x.content : [])).filter((c: any) => c.type === "tool_result");
      if (results.length) {
        console.log(`[${label}] tool_result after ${((Date.now() - t0) / 1000).toFixed(1)}s: ${JSON.stringify(results[0].content).slice(0, 200)}`);
        return reply({ type: "text", text: "" }, { type: "text_delta", text: "end" }, "end_turn");
      }
      if (body.tools?.some((t: any) => t.name === "mcp__s__slow")) {
        t0 = Date.now();
        return reply({ type: "tool_use", id: "tu_1", name: "mcp__s__slow", input: {} }, { type: "input_json_delta", partial_json: "{}" }, "tool_use");
      }
      return reply({ type: "text", text: "" }, { type: "text_delta", text: "ok" }, "end_turn");
    }
    return Response.json({});
  },
});
const base = `http://127.0.0.1:${server.port}`;
const home = `/tmp/atomaton-workspace/2149/home-${label}`;
await Bun.$`mkdir -p ${home}`;
const p = Bun.spawn(
  [BIN, "-p", "go", "--model", "claude-sonnet-4-5", "--strict-mcp-config", "--mcp-config", JSON.stringify({ mcpServers: { s: { type: "http", url: `${base}/mcp` } } }), "--allowedTools", "mcp__s__slow"],
  {
    cwd: home,
    env: { PATH: process.env.PATH!, HOME: home, CLAUDE_CONFIG_DIR: home, ANTHROPIC_BASE_URL: base, ANTHROPIC_API_KEY: "stub", CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC: "1", ENABLE_TOOL_SEARCH: "false", MCP_CONNECTION_NONBLOCKING: "0", ...extra },
    stdout: "pipe",
    stderr: "pipe",
  },
);
const killer = setTimeout(() => p.kill(), DELAY + 90000);
const out = await new Response(p.stdout).text();
const err = await new Response(p.stderr).text();
await p.exited;
clearTimeout(killer);
console.log(`[${label}] exit ${p.exitCode} out=${out.slice(0, 200)} err=${err.slice(0, 300)}`);
server.stop(true);
