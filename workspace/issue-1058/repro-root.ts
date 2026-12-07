/**
 * Repro for #1065 item 1: create_root_issue's duplicate path when the link comment
 * fails. Spawns one github MCP server, sends one tools/call, prints the result.
 *
 *   bun run repro-root.ts <absolute path to github.ts server>
 *
 * The fixture answers BOTH spellings of the comment (the old `gh api POST`, the new
 * `gh issue comment`), so the same fixture drives the shipped runtime and the patched
 * source and the two answers can be compared.
 */
import { spawn } from "node:child_process";
import { mkdtempSync, writeFileSync, mkdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const server = process.argv[2];
if (!server) throw new Error("usage: repro-root.ts <server path>");

const dir = mkdtempSync(join(tmpdir(), "repro-root-"));
const log = join(dir, "gh.log");
const machinery = join(dir, "machinery");
mkdirSync(join(machinery, ".github/atomaton"), { recursive: true });
writeFileSync(
  join(machinery, ".github/atomaton/config.yaml"),
  ["agents:", "  on_agent_issue: \"off\"", ""].join("\n"),
);

const rules = [
  { match: ["issue", "list"], stdout: JSON.stringify([{ number: 644, title: "search   server reports nothing" }]) },
  { match: ["api", "issues/644/comments", "POST"], code: 1, stdout: "gh: Resource not accessible by integration (HTTP 403)" },
  { match: ["issue", "comment", "--body"], code: 1, stdout: "gh: Resource not accessible by integration (HTTP 403)" },
];

const env: Record<string, string> = {
  ...process.env as Record<string, string>,
  GITHUB_REPOSITORY: "owner/repo",
  NUMBER: "21",
  ATOMATON_MACHINERY_ROOT: machinery,
  ATOMATON_FAKE_GH: join(process.cwd(), "src/entrypoints/machinery/testing/bin/gh"),
  FAKE_GH_LOG: log,
  FAKE_GH_RESPONSES: JSON.stringify(rules),
  GH_TOKEN: "fake-gh-must-be-used",
  GITHUB_TOKEN: "fake-gh-must-be-used",
};

const child = spawn("bun", ["run", server], { env, cwd: process.cwd() });
let out = "";
child.stdout.on("data", (d) => (out += d.toString()));
child.stderr.on("data", () => {});
const send = (request: unknown) => child.stdin.write(JSON.stringify(request) + "\n");

send({ jsonrpc: "2.0", id: 1, method: "initialize", params: { protocolVersion: "2024-11-05", capabilities: {}, clientInfo: { name: "repro", version: "0" } } });
setTimeout(() => {
  send({
    jsonrpc: "2.0", id: 2, method: "tools/call",
    params: {
      name: "create_root_issue",
      arguments: { title: "Search server reports nothing", body: "Seen again on main." },
    },
  });
}, 400);

setTimeout(() => {
  child.kill();
  const line = out.split("\n").map((l) => l.trim()).filter(Boolean).map((l) => {
    try { return JSON.parse(l); } catch { return null; }
  }).filter((m) => m && m.id === 2)[0];
  console.log(JSON.stringify(line?.result?.content?.[0]?.text ?? line, null, 2));
  process.exit(0);
}, 2500);
