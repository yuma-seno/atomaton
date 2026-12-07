/**
 * #1065 repro, item 1: create_root_issue on a duplicate title whose link comment
 * cannot be posted. Prints the tool's answer.
 *
 *   bun run repro-root.ts <absolute path to a github.ts server>
 */
import { spawn } from "node:child_process";
import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const server = process.argv[2];
if (!server) throw new Error("usage: repro-root.ts <server path>");

const dir = mkdtempSync(join(tmpdir(), "repro-root-"));
const log = join(dir, "gh.log");
const machinery = join(dir, "machinery");
mkdirSync(join(machinery, ".github/atomaton"), { recursive: true });
writeFileSync(join(machinery, ".github/atomaton/config.yaml"), 'agents:\n  on_agent_issue: "off"\n');

const env: Record<string, string> = {
  ...(process.env as Record<string, string>),
  GITHUB_REPOSITORY: "owner/repo",
  NUMBER: "21",
  ATOMATON_MACHINERY_ROOT: machinery,
  ATOMATON_FAKE_GH: "/home/runner/work/atomaton/atomaton/src/entrypoints/machinery/testing/bin/gh",
  FAKE_GH_LOG: log,
  FAKE_GH_RESPONSES: JSON.stringify([
    { match: ["issue", "list"], stdout: JSON.stringify([{ number: 644, title: "search   server reports nothing" }]) },
    { match: ["api", "issues/644/comments", "POST"], code: 1, stdout: "gh: Resource not accessible by integration (HTTP 403)" },
    { match: ["issue", "comment", "--body"], code: 1, stdout: "gh: Resource not accessible by integration (HTTP 403)" },
  ]),
  GH_TOKEN: "fake-gh-must-be-used",
  GITHUB_TOKEN: "fake-gh-must-be-used",
};

const child = spawn("bun", ["run", server], { env, cwd: "/home/runner/work/atomaton/atomaton" });
let out = "";
child.stdout.on("data", (d) => (out += d.toString()));
child.stderr.on("data", () => {});
child.stdin.write(JSON.stringify({ jsonrpc: "2.0", id: 1, method: "initialize", params: { protocolVersion: "2024-11-05", capabilities: {}, clientInfo: { name: "repro", version: "0" } } }) + "\n");
setTimeout(() => {
  child.stdin.write(JSON.stringify({
    jsonrpc: "2.0", id: 2, method: "tools/call",
    params: { name: "create_root_issue", arguments: { title: "Search server reports nothing", body: "Seen again on main." } },
  }) + "\n");
}, 400);
setTimeout(() => {
  child.kill();
  const answers = out.split("\n").map((l) => l.trim()).filter(Boolean).map((l) => { try { return JSON.parse(l); } catch { return null; } });
  const answer = answers.find((m) => m && m.id === 2);
  console.log(answer?.result?.content?.[0]?.text ?? "(no answer)");
  process.exit(0);
}, 3000);
