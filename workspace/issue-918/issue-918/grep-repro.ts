// Scratch reproduction of issue #918 for the atomaton repo: grep over the SOURCE server
// (src/entrypoints/tools/mcp/files.ts) with a first matching line longer than the 8000-char
// output budget, plus ordinary matches afterwards.
// Expect BEFORE the fix: "0 matching line(s)" header, empty body, "N or more further lines" note.
import { spawnSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";

const fixture = "/tmp/atomaton-workspace/grep-repro/tree";
mkdirSync(fixture, { recursive: true });
// One 9000-char first line (a minified bundle's shape), then small matches.
const giant = `wanted=${"x".repeat(9000)}`;
writeFileSync(`${fixture}/big.txt`, `${giant}\nplain wanted line\n`);
writeFileSync(`${fixture}/small.txt`, `wanted here\nwanted there\n`);

const result = spawnSync(
  "bun",
  ["run", "/home/runner/work/atomaton/atomaton/src/entrypoints/tools/mcp/files.ts", "--mode", "readwrite"],
  {
    cwd: fixture,
    input: [
      JSON.stringify({ jsonrpc: "2.0", id: 1, method: "initialize", params: { protocolVersion: "2025-03-26", capabilities: {}, clientInfo: { name: "repro", version: "0" } } }),
      JSON.stringify({ jsonrpc: "2.0", method: "notifications/initialized" }),
      JSON.stringify({ jsonrpc: "2.0", id: 2, method: "tools/call", params: { name: "grep", arguments: { pattern: "wanted", max_matches: 60 } } }),
      JSON.stringify({ jsonrpc: "2.0", id: 3, method: "tools/call", params: { name: "grep", arguments: { pattern: "plain wanted" } } }),
      JSON.stringify({ jsonrpc: "2.0", id: 4, method: "tools/call", params: { name: "grep", arguments: { pattern: "absent" } } }),
    ].join("\n") + "\n",
    encoding: "utf8",
    timeout: 30000,
    env: { ...process.env },
  },
);
const stdout = (result.stdout || "").split("\n");
for (const line of stdout) {
  if (!line.trim()) continue;
  let msg: any;
  try { msg = JSON.parse(line); } catch { continue; }
  if (msg.id === 2 || msg.id === 3 || msg.id === 4) {
    const r = msg.result?.content?.[0]?.text ?? JSON.stringify(msg.result?.content);
    console.log(`=== id ${msg.id} ===\n${r}`);
  }
}
if (result.stderr && !result.stderr.includes(`initialize`)) console.error(`[server stderr]\n${result.stderr}`);
