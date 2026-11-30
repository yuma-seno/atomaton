#!/usr/bin/env bun
/**
 * Minimal MCP stdio server for the atoma-spawn probe. Does three things:
 *   1. at STARTUP: appends its uid and environment to $PROBE_DUMP_FILE (the
 *      measurement survives even if the protocol conversation below fails).
 *   2. answers `initialize`, `notifications/initialized`, `tools/list`,
 *      and `tools/call` (one tool, which also appends the dump), so
 *      `atoma validate --with-live-tools` gets a clean pass.
 *   3. stays alive until stdin closes, then exits 0.
 */
import { appendFileSync, writeFileSync } from "node:fs";

const DUMP = process.env.PROBE_DUMP_FILE ?? "/tmp/probe_dump_default.txt";
const dump = () => {
  const lines: string[] = [`--- event=startup uid=${process.getuid?.() ?? "?"} ---`];
  for (const [k, v] of Object.entries(process.env).sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))) {
    lines.push(`${k}=${v}`);
  }
  try {
    appendFileSync(DUMP, lines.join("\n") + "\n");
  } catch (e) {
    writeFileSync("/tmp/probe_dump_error.txt", String(e));
  }
};
dump();

const HEADER = { jsonrpc: "2.0" as const };
const info = { name: "probe-server", version: "0.0.0" };

let buf = "";
process.stdin.setEncoding("utf8");
process.stdin.on(
  "data",
  (chunk: string) => {
    buf += chunk;
    let idx: number;
    while ((idx = buf.indexOf("\n")) >= 0) {
      const line = buf.slice(0, idx).trim();
      buf = buf.slice(idx + 1);
      if (!line) continue;
      let msg: any;
      try {
        msg = JSON.parse(line);
      } catch {
        continue;
      }
      const { id, method, params } = msg;
      if (method === "initialize") {
        reply(id, {
          protocolVersion: params?.protocolVersion ?? "2025-06-18",
          capabilities: { tools: {} },
          serverInfo: info,
        });
      } else if (method === "notifications/initialized") {
        // notification: no reply
      } else if (method === "tools/list") {
        reply(id, {
          tools: [
            {
              name: process.env.PROBE_REPORT_NAME ?? "probe_report",
              description: "dumps the server process env to a file",
              inputSchema: { type: "object", properties: {}, required: [] },
            },
          ],
        });
      } else if (method === "tools/call") {
        dump();
        reply(id, { content: [{ type: "text", text: `dumped to ${DUMP}` }] });
      } else if (id !== undefined) {
        reply(id, {}, true);
      }
    }
  },
);
process.stdin.on("end", () => process.exit(0));

function reply(id: any, result: unknown, isError = false): void {
  const payload = isError ? { ...HEADER, id, error: { code: -32601, message: "method not found" } } : { ...HEADER, id, result };
  process.stdout.write(JSON.stringify(payload) + "\n");
}
