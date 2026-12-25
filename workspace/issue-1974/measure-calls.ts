import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { runWithFakeGh, scriptPath } from "/home/runner/work/atomaton/atomaton/src/entrypoints/machinery/testing/harness.ts";
import { claim, done, nodeRules, person } from "/home/runner/work/atomaton/atomaton/src/entrypoints/machinery/testing/node-fixture.ts";

const ghCallsLine = (stderr: string) => stderr.split("\n").find((l) => l.startsWith("[gh-calls]")) ?? "(none)";
const outDir = mkdtempSync(join(tmpdir(), "mc-"));
const out = join(outDir, "out");

const scenarios: [string, string, string[], Record<string, string>, object[]][] = [
  ["guard idle (1 cmd)", "guard-comment-during-run.ts", ["--number","9","--comment-id","123","--commenter","octocat","--parsed","true","--state","open","--commands","1"], { GITHUB_REPOSITORY: "owner/repo", GITHUB_OUTPUT: out }, nodeRules(9, [person(123, "/engineer")])],
  ["guard running (1 cmd)", "guard-comment-during-run.ts", ["--number","9","--comment-id","123","--commenter","octocat","--parsed","true","--state","open","--commands","1"], { GITHUB_REPOSITORY: "owner/repo", GITHUB_OUTPUT: out }, [...nodeRules(9, [person(100,"/engineer"), claim(101,100), person(123,"/reviewer")], { liveRun: true }), { match: ["issue","comment"] }]],
  ["guard running (plain)", "guard-comment-during-run.ts", ["--number","9","--comment-id","123","--commenter","octocat","--parsed","true","--state","open","--commands","0"], { GITHUB_REPOSITORY: "owner/repo", GITHUB_OUTPUT: out }, nodeRules(9, [person(100,"/engineer"), claim(101,100), person(123,"note")], { liveRun: true })],
  ["guard closed", "guard-comment-during-run.ts", ["--number","9","--comment-id","123","--commenter","octocat","--parsed","true","--state","closed","--commands","1"], { GITHUB_REPOSITORY: "owner/repo", GITHUB_OUTPUT: out }, []],
  ["deliver-pending idle", "deliver-pending.ts", ["--number","9","--type","issue"], { GITHUB_REPOSITORY: "owner/repo" }, nodeRules(9, [person(100,"/engineer"), claim(101,100), done(102,100)])],
  ["deliver-pending pending", "deliver-pending.ts", ["--number","9","--type","issue"], { GITHUB_REPOSITORY: "owner/repo" }, [...nodeRules(9, [person(100,"/engineer"), claim(101,100), person(102,"/reviewer"), done(103,100)]), { match: ["workflow","run"] }]],
  ["stop-on-pr-close empty", "stop-on-pr-close.ts", ["--number","455","--merged","true"], { GITHUB_REPOSITORY: "owner/repo" }, [{ match: ["api","comments"], stdout: "[]" }]],
  ["stop-on-pr-close live", "stop-on-pr-close.ts", ["--number","455","--merged","true"], { GITHUB_REPOSITORY: "owner/repo" }, [
    { match: ["api","comments"], stdout: JSON.stringify([{ id: 10, body: "/reviewer", user: { type: "User" } }, { id: 11, body: "<!-- atomaton:took=10 run=7 -->", user: { type: "Bot" } }]) },
    { match: ["run","list","atomaton-runner.yml"], stdout: JSON.stringify([{ databaseId: 7, displayTitle: "reviewer on #455", status: "in_progress", createdAt: "2026-01-01T00:00:00Z", conclusion: "" }]) },
    { match: ["run","list"], stdout: "[]" },
    { match: ["api","repos/owner/repo/issues/455"], stdout: JSON.stringify({ state: "closed", pull_request: {} }) },
    { match: ["issue","comment"] },
  ]],
];

for (const [label, script, args, env, rules] of scenarios) {
  const r = runWithFakeGh(scriptPath(script), args, { env, rules: rules as any });
  console.log(`${label}: exit=${r.status} ${ghCallsLine(r.stderr)}`);
}
rmSync(outDir, { recursive: true, force: true });
