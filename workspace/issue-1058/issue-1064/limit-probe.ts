/** What `search_issues` does with a limit above its advertised maximum. */
import { spawn } from "node:child_process";
import { hermeticEnv } from "/home/runner/work/atomaton/atomaton/src/entrypoints/machinery/testing/harness.ts";

const child = spawn("bun", ["run", "/home/runner/work/atomaton/atomaton/src/entrypoints/tools/mcp/search.ts"], {
  env: { ...hermeticEnv(), GITHUB_REPOSITORY: "owner/repo" },
});
let out = "";
child.stdout.on("data", (d) => (out += d.toString()));
child.stderr.on("data", () => {});
child.stdin.write(JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/list", params: {} }) + "\n");
child.stdin.write(JSON.stringify({ jsonrpc: "2.0", id: 2, method: "tools/call", params: { name: "search_issues", arguments: { query: "a question", limit: 25 } } }) + "\n");
setTimeout(() => {
  child.kill();
  for (const line of out.split("\n").filter((l) => l.trim().startsWith("{"))) {
    const frame = JSON.parse(line);
    if (frame.id === 1) {
      const limit = frame.result.tools.find((t: { name: string }) => t.name === "search_issues").inputSchema.properties.limit;
      process.stdout.write(`schema: maximum=${limit.maximum}\ndescription: ${limit.description}\n`);
    } else {
      process.stdout.write(`limit 25 -> ${JSON.stringify(frame.result ?? frame.error).slice(0, 400)}\n`);
    }
  }
}, 2500);
