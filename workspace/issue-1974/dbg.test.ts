import { test } from "bun:test";
import { runWithFakeGh, scriptPath } from "/home/runner/work/atomaton/atomaton/src/entrypoints/machinery/testing/harness.ts";
import { nodeRules, person } from "/home/runner/work/atomaton/atomaton/src/entrypoints/machinery/testing/node-fixture.ts";
test("d", () => {
  const r = runWithFakeGh(scriptPath("guard-comment-during-run.ts"), ["--number","9","--comment-id","123","--commenter","o","--parsed","true","--state","open","--commands","1"], { env: { GITHUB_REPOSITORY: "owner/repo", GITHUB_OUTPUT: "/dev/stdout" }, rules: [...nodeRules(9,[person(123,"/reviewer")])] });
  console.log(r.status, r.stderr, r.stdout, r.ghCalls);
});
