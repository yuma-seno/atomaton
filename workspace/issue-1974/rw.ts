import { runWithFakeGh, scriptPath } from "/home/runner/work/atomaton/atomaton/src/entrypoints/machinery/testing/harness.ts";
import { nodeRules, person } from "/home/runner/work/atomaton/atomaton/src/entrypoints/machinery/testing/node-fixture.ts";
const comments = [
  { ...person(900, "/engineer"), created_at: "2026-01-01T00:00:00Z" },
  { id: 901, body: "<!-- atomaton:took=900 run=7 -->", user: { type: "Bot" }, created_at: "2026-01-01T00:00:00Z" },
  { ...person(902, "/reviewer"), created_at: "2026-01-01T00:01:00Z" },
];
const r = runWithFakeGh(
  scriptPath("reconcile-run-ending.ts"),
  ["--display-title", "engineer on #9", "--run-id", "7", "--conclusion", "cancelled", "--started-at", "2026-01-01T00:00:00Z"],
  { env: { GITHUB_REPOSITORY: "owner/repo" }, rules: [...nodeRules(9, comments), { match: ["workflow", "run"] }] },
);
console.log("STATUS:", r.status);
console.log("STDERR:", r.stderr);
console.log("WORKFLOW:", r.ghCalls.filter((c) => c[0] === "workflow"));
