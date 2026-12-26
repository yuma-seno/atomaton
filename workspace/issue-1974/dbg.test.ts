import { test } from "bun:test";
import { runWithFakeGh, scriptPath, withNodeThread } from "/home/runner/work/atomaton/atomaton/src/entrypoints/machinery/testing/harness.ts";
test("d", () => {
  const rules = [
    { match: ["repos/owner/repo/issues/9/comments", "--paginate"], stdout: JSON.stringify([{ id: 55, body: "/engineer", created_at: "2024-01-01T00:00:00Z", user: { type: "User" } }]) },
    { match: ["--method", "POST"], stdout: "886" },
    { match: ["api", "repos/owner/repo/issues/9"], stdout: '{"state":"open"}' },
  ];
  const r = runWithFakeGh(scriptPath("report-cancelled-run.ts"), ["--number","9","--agent","engineer","--ask","55","--run-id","4359","--cancelled","true"], { env: { GITHUB_REPOSITORY: "owner/repo" }, rules: withNodeThread(9, rules) });
  console.log(r.status, r.stdout, r.stderr, r.ghCalls.map(c=>c.join(" ").slice(0,80)));
});
