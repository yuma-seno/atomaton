import { join } from "node:path";
import { nodeThreadRule, runWithFakeGh, scriptPath } from "/home/runner/work/atomaton/atomaton/src/entrypoints/machinery/testing/harness.ts";

const at = (m: number) => new Date(Date.now() - m * 60_000).toISOString();
const bot = (id: number, body: string) => ({ id, body, created_at: at(5), user: { type: "Bot", login: "github-actions[bot]" } });
const person = (id: number, body: string) => ({ id, body, created_at: at(0), user: { type: "User", login: "octocat" } });
const DONE = "<!-- atomaton:ended=done -->\nDone.";
const CLAIM = "<!-- atomaton:took=100 run=7 -->";
const idle = (last: string) => [bot(100, DONE), person(123, last)];
const running = (last: string) => [{ ...person(100, "/engineer"), created_at: at(5) }, bot(101, CLAIM), person(123, last)];

for (const [label, script] of [
  ["before", "/tmp/g-before/src/entrypoints/machinery/guard-comment-during-run.ts"],
  ["after", scriptPath("guard-comment-during-run.ts")],
] as const) {
  for (const [name, thread, commands, body] of [
    ["cmd idle", idle("/engineer"), 1, "/engineer"],
    ["cmd running", running("/reviewer"), 1, "/reviewer"],
    ["plain idle", idle("a note"), 0, "a note"],
    ["plain running", running("a note"), 0, "a note"],
  ] as const) {
    const r = runWithFakeGh(script, ["--number", "9", "--comment-id", "123", "--commenter", "octocat", "--parsed", "true", "--state", "open", "--commands", String(commands)], {
      env: { GITHUB_REPOSITORY: "owner/repo", ATOMATON_GH_CALLS_FILE: "" },
      rules: [
        { match: ["api", "/issues/9/comments"], stdout: JSON.stringify(thread) },
        nodeThreadRule(9, thread),
        { match: ["actions/runs/7"], stdout: '{"status":"in_progress","conclusion":null}' },
        { match: ["collaborators/octocat/permission"], stdout: "write" },
        { match: ["actions/runs?created"], stdout: JSON.stringify({ total_count: 0, workflow_runs: [] }) },
        { match: ["run", "list"], stdout: "[]" },
        { match: ["api", "issues/comments/123", "--jq"], stdout: body },
        { match: ["api", "DELETE"] },
        { match: ["issue", "comment"] },
      ],
    });
    const del = r.ghCalls.some((c) => c.includes("DELETE"));
    console.log(`${label} ${name}: exit=${r.status} calls=${r.ghCalls.length} deleted=${del}`);
    for (const c of r.ghCalls) console.log("     " + c.join(" ").replace(/\s+/g, " ").slice(0, 100));
    if (/no matching rule/.test(r.stderr)) console.log(r.stderr);
  }
}
