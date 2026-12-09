import { test } from "bun:test";
import { COMMENT_READBACK_RULES, runWithFakeGh, scriptPath, makeConfigDir } from "/tmp/atomaton-workspace/drytree/src/entrypoints/machinery/testing/harness.ts";
import { rmSync } from "node:fs";
test("probe", () => {
  const IDLE_THREAD = "[]";
  const subIssues = (children: any[] = []) => ({
    match: ["api", "graphql"],
    stdout: JSON.stringify({ data: { repository: { issueOrPullRequest: { __typename: "Issue", parent: null,
      subIssues: { nodes: children.map((child) => ({ number: child.number, title: `#${child.number}`, state: "OPEN", labels: { nodes: [] } })) },
      closedByPullRequestsReferences: { nodes: [] }, timelineItems: { nodes: [] } } } } }),
  });
  const configDir = makeConfigDir({});
  try {
    const r = runWithFakeGh(scriptPath("stop-on-close.ts"), ["--number", "803", "--closer", "octocat", "--closer-type", "User"], {
      cwd: configDir,
      env: { GITHUB_REPOSITORY: "owner/repo" },
      rules: [
        ...COMMENT_READBACK_RULES,
        { match: ["api", "issues/803/comments"], stdout: IDLE_THREAD },
        { match: ["api", "issues/807/comments"], stdout: IDLE_THREAD },
        { match: ["api", "issues/803"], stdout: JSON.stringify({ state: "closed", labels: [] }) },
        { match: ["pr", "list", "parent-issue="], stdout: "[]" },
        subIssues([{ number: 807 }]),
        { match: ["issue", "comment"] },
        { match: ["issue", "close"] },
      ],
    });
    console.log("STATUS", r.status);
    console.log("STDERR", r.stderr);
    console.log("STDOUT", r.stdout);
    console.log("CALLS", JSON.stringify(r.ghCalls.map(c=>c.slice(0,4)) ));
  } finally { rmSync(configDir, { recursive: true, force: true }); }
});
