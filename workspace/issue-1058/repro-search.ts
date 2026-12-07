/**
 * Reproduces search.ts's three failure paths and prints the raw tools/call result.
 *
 * usage: bun run repro-search.ts <label> <tool> <query> <cwd> [ENV=VAL ...]
 * env pairs: `unset:GITHUB_REPOSITORY` removes a key.
 */
import { spawn } from "node:child_process";

const [label, tool, query, cwd, ...envPairs] = process.argv.slice(2);

const env: Record<string, string> = {};
for (const [k, v] of Object.entries(process.env)) {
  if (!v) continue;
  if (["GIT_DIR", "GIT_WORK_TREE", "GIT_INDEX_FILE", "GIT_COMMON_DIR"].includes(k)) continue;
  env[k] = v;
}
for (const pair of envPairs) {
  if (pair.startsWith("unset:")) delete env[pair.slice("unset:".length)];
  else {
    const i = pair.indexOf("=");
    env[pair.slice(0, i)] = pair.slice(i + 1);
  }
}

const child = spawn("bun", ["run", "/home/runner/work/atomaton/atomaton/src/entrypoints/tools/mcp/search.ts"], {
  env,
  cwd,
});

let stdout = "";
let stderr = "";
child.stdout.on("data", (d) => (stdout += d.toString()));
child.stderr.on("data", (d) => (stderr += d.toString()));

const timer = setTimeout(() => {
  child.kill();
  console.log(`${label}: TIMED OUT\nstderr:\n${stderr}`);
  process.exit(2);
}, 60000);

child.stdout.on("data", () => {
  const lines = stdout.split("\n").filter((l) => l.trim());
  const answer = lines.find((l) => {
    try {
      const f = JSON.parse(l) as { id?: number; result?: unknown };
      return f.id === 2 && f.result !== undefined;
    } catch {
      return false;
    }
  });
  if (!answer) return;
  clearTimeout(timer);
  child.kill();
  const frame = JSON.parse(answer) as { result: { isError?: boolean; content: { text: string }[] } };
  console.log(`=== ${label} ===`);
  console.log(`isError: ${String(frame.result.isError)}`);
  console.log(`text: ${JSON.stringify(frame.result.content.map((c) => c.text).join("\n").slice(0, 600))}`);
  console.log(`stderr (search server log):\n${stderr}`);
});

child.stdin.write(
  JSON.stringify({
    jsonrpc: "2.0",
    id: 1,
    method: "initialize",
    params: { protocolVersion: "2024-11-05", capabilities: {}, clientInfo: { name: "repro", version: "1.0.0" } },
  }) + "\n",
);
child.stdin.write(JSON.stringify({ jsonrpc: "2.0", method: "notifications/initialized" }) + "\n");
child.stdin.write(
  JSON.stringify({ jsonrpc: "2.0", id: 2, method: "tools/call", params: { name: tool, arguments: { query } } }) + "\n",
);
