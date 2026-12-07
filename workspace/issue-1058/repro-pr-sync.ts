/**
 * Repro for #1065 items 2 and 3, against one github MCP server:
 *
 *   2. create_pr whose waiting comment cannot be posted. Does it dispatch anyway and
 *      report `validation_dispatched: true`?
 *   3. sync_branch for a branch that was never pushed. Does it report ahead/behind 0
 *      it never measured?
 *
 *   bun run repro-pr-sync.ts <absolute path to github.ts server>
 */
import { execFileSync, spawn } from "node:child_process";
import { mkdtempSync, mkdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const server = process.argv[2];
if (!server) throw new Error("usage: repro-pr-sync.ts <server path>");

const git = (cwd: string, ...args: string[]) => execFileSync("git", args, { cwd, encoding: "utf8" }).trim();

function fixture(): { root: string; work: string } {
  const root = mkdtempSync(join(tmpdir(), "repro-pr-"));
  const remote = join(root, "remote.git");
  const seed = join(root, "seed");
  const work = join(root, "work");
  git(root, "init", "--bare", "--initial-branch=atomaton/issue-1", remote);
  git(root, "init", "--initial-branch=atomaton/issue-1", seed);
  git(seed, "config", "user.name", "Repro");
  git(seed, "config", "user.email", "repro@example.com");
  writeFileSync(join(seed, "value.txt"), "one\n");
  git(seed, "add", "value.txt");
  git(seed, "commit", "-m", "initial");
  git(seed, "remote", "add", "origin", remote);
  git(seed, "push", "-u", "origin", "atomaton/issue-1");
  git(seed, "branch", "atomaton/issue-12");
  git(seed, "push", "origin", "atomaton/issue-12");
  git(root, "clone", "--branch", "atomaton/issue-1", remote, work);
  git(work, "fetch", "origin");
  return { root, work };
}

function call(serverPath: string, work: string, env: Record<string, string>, request: unknown): Promise<any> {
  return new Promise((resolve, reject) => {
    const child = spawn("bun", ["run", serverPath], { env: { ...process.env as Record<string, string>, ...env }, cwd: work });
    let out = "";
    child.stdout.on("data", (d) => (out += d.toString()));
    child.stderr.on("data", () => {});
    const timer = setTimeout(() => { child.kill(); reject(new Error("timeout")); }, 15_000);
    child.stdout.on("data", () => {
      const answers = out.split("\n").map((l) => l.trim()).filter(Boolean).map((l) => { try { return JSON.parse(l); } catch { return null; } });
      const answer = answers.find((m) => m && m.id === 2);
      if (answer) { clearTimeout(timer); child.kill(); resolve(JSON.parse(answer.result.content[0].text)); }
    });
    child.stdin.write(JSON.stringify({ jsonrpc: "2.0", id: 1, method: "initialize", params: { protocolVersion: "2024-11-05", capabilities: {}, clientInfo: { name: "repro", version: "0" } } }) + "\n");
    setTimeout(() => child.stdin.write(JSON.stringify(request) + "\n"), 400);
  });
}

const { work } = fixture();
const dir = mkdtempSync(join(tmpdir(), "repro-env-"));
const machinery = join(dir, "machinery");
mkdirSync(join(machinery, ".github/atomaton"), { recursive: true });
writeFileSync(join(machinery, ".github/atomaton/config.yaml"), "agents:\n  on_agent_issue: \"off\"\n");

// --- item 3: a branch local to the work clone and never pushed ---
git(work, "checkout", "-b", "atomaton/issue-2");
const sync = await call(server, work, {
  GITHUB_REPOSITORY: "owner/repo",
  BRANCH: "atomaton/issue-2",
  ATOMATON_MACHINERY_ROOT: machinery,
}, { jsonrpc: "2.0", id: 2, method: "tools/call", params: { name: "sync_branch", arguments: {} } });
console.log("sync_branch remote_missing:", JSON.stringify(sync));

// --- item 2: create_pr whose waiting comment the fake `gh` refuses ---
git(work, "checkout", "atomaton/issue-1");
const log = join(dir, "gh.log");
const rules = [
  { match: ["graphql"], stdout: JSON.stringify({ data: { repository: { issue: { parent: { number: 12 } } } } }) },
  { match: ["pr", "list"], stdout: "[]" },
  { match: ["pr", "create"], stdout: "https://github.com/owner/repo/pull/123" },
  { match: ["api", "issues/1/comments", "POST"], code: 1, stdout: "gh: Validation Failed (HTTP 422)" },
  { match: ["issue", "comment", "--body"], code: 1, stdout: "gh: Validation Failed (HTTP 422)" },
  { match: ["workflow", "run"], stdout: "" },
  { match: ["api", "issues/123"], stdout: JSON.stringify({ body: "", login: "someone", type: "User" }) },
  { match: ["pr", "comment"], stdout: "" },
];
const pr = await call(server, work, {
  GITHUB_REPOSITORY: "owner/repo",
  BRANCH: "atomaton/issue-1",
  TYPE: "issue",
  NUMBER: "1",
  AGENT: "engineer",
  ATOMATON_RUN_DIR: dir,
  ATOMATON_MACHINERY_ROOT: machinery,
  ATOMATON_FAKE_GH: join(process.cwd(), "src/entrypoints/machinery/testing/bin/gh"),
  FAKE_GH_LOG: log,
  FAKE_GH_RESPONSES: JSON.stringify(rules),
  GH_TOKEN: "fake-gh-must-be-used",
  GITHUB_TOKEN: "fake-gh-must-be-used",
}, { jsonrpc: "2.0", id: 2, method: "tools/call", params: { name: "create_pr", arguments: { title: "Test PR", reviewer: "reviewer" } } });

const { readFileSync } = await import("node:fs");
const dispatched = readFileSync(log, "utf8").trim().split("\n").map((l) => JSON.parse(l) as string[])
  .filter((argv) => argv[0] === "workflow" && argv[1] === "run").length;
console.log("create_pr:", JSON.stringify(pr));
console.log("workflow runs dispatched:", dispatched);
process.exit(0);
