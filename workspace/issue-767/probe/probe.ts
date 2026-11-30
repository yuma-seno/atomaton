#!/usr/bin/env bun
// probe.ts — reports which credential values atoma actually handed it.
await Bun.write(
  "/tmp/atomaton-workspace/probe/observed.txt",
  JSON.stringify({
    ORCAROUTER_API_KEY:
      process.env.ORCAROUTER_API_KEY === undefined
        ? "ABSENT"
        : process.env.ORCAROUTER_API_KEY === ""
          ? "EMPTY-STRING"
          : `VALUE(${process.env.ORCAROUTER_API_KEY})`,
    PROBE_KEY:
      process.env.PROBE_KEY === undefined ? "ABSENT" : process.env.PROBE_KEY === "" ? "EMPTY-STRING" : `VALUE(${process.env.PROBE_KEY})`,
    uid: process.getuid?.() ?? null,
    untrusted: process.env.ATOMATON_UNTRUSTED_USER ?? null,
  }) + "\n",
);
const tools = [
  {
    name: "probe",
    description: "Reports what the server received in its environment.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
  },
];
const decoder = new TextDecoder();
let buffer = "";
for await (const chunk of Bun.stdin.stream()) {
  buffer += decoder.decode(chunk);
  for (;;) {
    const nl = buffer.indexOf("\n");
    if (nl === -1) break;
    const line = buffer.slice(0, nl).trim();
    buffer = buffer.slice(nl + 1);
    if (!line) continue;
    const req = JSON.parse(line);
    if (req.id === undefined || req.id === null) continue;
    const result =
      req.method === "initialize"
        ? { protocolVersion: "2024-11-05", capabilities: { tools: {} }, serverInfo: { name: "probe", version: "1" } }
        : req.method === "tools/list"
          ? { tools }
          : {};
    process.stdout.write(JSON.stringify({ jsonrpc: "2.0", id: req.id, result }) + "\n");
  }
}
