import { describe, expect, test } from "bun:test";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { commentWrites, parseGithubOutput, runWithFakeGh, scriptPath } from "./testing/harness.ts";
import type { FakeGhRule } from "./testing/harness.ts";

const ISSUE = 12;

const branches = (...names: string[]): FakeGhRule => ({
  match: ["matching-refs", `heads/atomaton/issue-${ISSUE}`],
  stdout: JSON.stringify(names.map((name) => ({ ref: `refs/heads/${name}`, object: { sha: "abc" } }))),
});
const issueRead: FakeGhRule = {
  match: [`repos/owner/repo/issues/${ISSUE}`],
  notMatch: ["PATCH", "matching-refs", "comments"],
  stdout: JSON.stringify({ state: "closed", state_reason: "completed", body: "<!-- atomaton:notify=alice -->", user: { login: "github-actions[bot]", type: "Bot" } }),
};

const reopenOk: FakeGhRule = { match: ["PATCH"], stdout: "{}" };

function run(rules: FakeGhRule[]) {
  const dir = mkdtempSync(join(tmpdir(), "atomaton-test-"));
  try {
    const outputFile = join(dir, "out");
    writeFileSync(outputFile, "");
    const result = runWithFakeGh(scriptPath("reopen-if-branch-remains.ts"), [], {
      env: { GITHUB_OUTPUT: outputFile, GITHUB_REPOSITORY: "owner/repo", NUMBER: String(ISSUE) },
      rules,
    });
    const reopens = result.ghCalls.filter((call) => call.includes("PATCH"));
    return { ...result, reopens, out: parseGithubOutput(readFileSync(outputFile, "utf8")) };
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

describe("reopen-if-branch-remains.ts", () => {
  test("a child merged into its parent's branch has no branch left, so nothing is reopened", () => {
    const r = run([branches()]);
    expect(r.status).toBe(0);
    expect(r.out.reopened).toBe("false");
    expect(r.reopens).toEqual([]);
    expect(commentWrites(r.ghCalls)).toEqual([]);
  });

  test("a parent closed before it reached main still has its branch: reopened, with the person mentioned and the way out", () => {
    const r = run([reopenOk, branches(`atomaton/issue-${ISSUE}`), issueRead]);
    expect(r.status).toBe(0);
    expect(r.out.reopened).toBe("true");
    expect(r.reopens).toHaveLength(1);
    expect(r.reopens[0]!.join(" ")).toContain("state=open");
    const body = commentWrites(r.ghCalls).find((write) => write.number === String(ISSUE))?.body ?? "";
    expect(body).toContain("@alice");
    expect(body).toContain(`atomaton/issue-${ISSUE}`);
    expect(body).toContain("!close_with_remove_branch");
    // Atomaton deletes a merged branch itself, so no repository setting is asked for.
    expect(body).not.toContain("Automatically delete head branches");
  });

  test("a branch list that cannot be read reopens rather than letting the close stand", () => {
    const r = run([reopenOk, { match: ["matching-refs"], code: 1, stderr: "HTTP 403" }, issueRead]);
    expect(r.out.reopened).toBe("true");
    expect(r.reopens).toHaveLength(1);
    expect(commentWrites(r.ghCalls).find((write) => write.number === String(ISSUE))?.body).toContain("could not be listed");
  });

  test("an unfinished sub-issue keeps its branch and stays closed", () => {
    const r = run([
      reopenOk,
      branches(`atomaton/issue-${ISSUE}`),
      {
        match: [`issues/${ISSUE}/comments`],
        stdout: JSON.stringify([{ id: 1, body: "<!-- atomaton:unfinished=20 -->", user: { type: "Bot" } }]),
      },
      {
        match: [`repos/owner/repo/issues/${ISSUE}`],
        notMatch: ["PATCH", "matching-refs", "comments"],
        stdout: JSON.stringify({ state: "closed", state_reason: "not_planned" }),
      },
    ]);
    expect(r.status).toBe(0);
    expect(r.out.reopened).toBe("false");
    expect(r.reopens).toEqual([]);
    expect(commentWrites(r.ghCalls)).toEqual([]);
  });

  test("a reopen GitHub refuses fails the job, so the jobs behind it do not run", () => {
    const r = run([branches(`atomaton/issue-${ISSUE}`), { match: ["PATCH"], code: 1, stderr: "HTTP 500" }]);
    expect(r.status).toBe(1);
    expect(r.out.reopened).toBeUndefined();
  });
});
