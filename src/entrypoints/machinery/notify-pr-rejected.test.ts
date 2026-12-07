import { describe, expect, test } from "bun:test";
import { runWithFakeGh, scriptPath, type FakeGhRule, type RunWithFakeGhResult } from "./testing/harness.ts";

/**
 * `notify-pr-rejected.ts` — a rejected pull request's notice, and the one sentence in it
 * that is about the branch (#1053).
 *
 * The notice said "the branch the pull request came from still exists" without ever
 * reading it, so a close that deleted the branch told a person to resume work that had
 * nothing left to resume from. What these tests pin is the order — read the head branch,
 * then choose the sentence, then post — and the three sentences that read can produce.
 * The claim is asserted by what the words do ("still exists" and "comment /agent … to
 * carry on" are the resume being offered), never by matching the whole body: a notice
 * that is reworded should fail these only if it starts claiming the wrong thing.
 */
describe("notify-pr-rejected.ts", () => {
  const env = {
    PR_BODY: "<!-- atomaton:origin-agent=engineer -->",
    PR_NUMBER: "7",
    ISSUE_NUMBER: "7",
    OWNER: "owner",
    REPO: "repo",
    CLOSER: "octocat",
  };

  /** The pull request whose head branch the notice is about. */
  const headRead: FakeGhRule = {
    match: ["pr", "view", "7"],
    stdout: JSON.stringify({ headRefName: "atomaton/issue-7" }),
  };
  /** The issue the close is about, still open, so the notice is posted. */
  const openIssue: FakeGhRule = { match: ["api", "repos/owner/repo/issues/7"], stdout: '{"state":"open"}' };
  /** `refs/heads/<head>` on this repository: present, absent, or not readable. */
  const refRead = (answer: { stdout?: string; code?: number }): FakeGhRule => ({
    match: ["api", "repos/owner/repo/git/matching-refs/heads/atomaton/issue-7"],
    ...answer,
  });
  const stillThere = refRead({ stdout: JSON.stringify([{ ref: "refs/heads/atomaton/issue-7", object: { sha: "abc123" } }]) });
  const gone = refRead({ stdout: "[]" });
  // 403 rather than a 5xx: a transient failure is retried inside `ghRead`, and what is
  // under test here is the sentence for a read that came back without an answer.
  const unreadable = refRead({ stdout: "gh: Resource not accessible by integration (HTTP 403)", code: 1 });
  // Last, because `issue comment` also matches the reads' argv otherwise.
  const post: FakeGhRule = { match: ["issue", "comment"] };

  function bodyOf(r: RunWithFakeGhResult): string {
    const call = r.ghCalls.find((argv) => argv.includes("comment")) ?? [];
    return call[call.indexOf("--body") + 1] ?? "";
  }

  /**
   * The order is the fix. A sentence about the branch that was written before the branch
   * was read is what #1053 was, so the four calls are pinned as a sequence: the issue's
   * state (does a notice go out at all), the pull request's head, that ref's existence,
   * and only then the post.
   */
  test("reads the head branch before choosing the sentence, and posts after", () => {
    const r = runWithFakeGh(scriptPath("notify-pr-rejected.ts"), [], {
      env,
      rules: [openIssue, headRead, stillThere, post],
    });
    expect(r.status).toBe(0);
    expect(r.ghCalls.map((argv) => argv.slice(0, 2).join(" "))).toEqual([
      "api repos/owner/repo/issues/7",
      "pr view",
      "api repos/owner/repo/git/matching-refs/heads/atomaton/issue-7",
      "issue comment",
    ]);
  });

  test("a branch that is there is announced, with the resume it makes possible", () => {
    const r = runWithFakeGh(scriptPath("notify-pr-rejected.ts"), [], {
      env,
      rules: [openIssue, headRead, stillThere, post],
    });
    expect(r.status).toBe(0);
    const body = bodyOf(r);
    expect(body).toContain("`atomaton/issue-7`");
    expect(body).toContain("still exists");
    expect(body).toContain("`engineer` can resume from it");
    expect(body).toContain("comment /engineer on this issue to carry on");
  });

  test("a branch that is gone is never announced as still there", () => {
    const r = runWithFakeGh(scriptPath("notify-pr-rejected.ts"), [], {
      env,
      rules: [openIssue, headRead, gone, post],
    });
    expect(r.status).toBe(0);
    const body = bodyOf(r);
    expect(body).toContain("is gone");
    expect(body).not.toContain("still exists");
    // The resume is the offer this sentence must not make: no advice to carry on from
    // something that is not there.
    expect(body).not.toContain("can resume from it");
    expect(body).not.toContain("to carry on");
  });

  /**
   * "Could not look" is not "not there", and it is not "there" either. The notice says
   * the one thing it knows — that it does not know — and still gives the person the two
   * things they can do.
   */
  test("a branch read that failed is said to have failed, not assumed either way", () => {
    const r = runWithFakeGh(scriptPath("notify-pr-rejected.ts"), [], {
      env,
      rules: [openIssue, headRead, unreadable, post],
    });
    expect(r.status).toBe(0);
    const body = bodyOf(r);
    expect(body).toContain("could not be read");
    expect(body).not.toContain("still exists");
    expect(body).not.toContain("to carry on");
    expect(body).toContain("close this issue if the close settled it");
    // The reason is the log's, not the thread's.
    expect(r.stderr).toContain("could not confirm whether its head branch still exists");
  });

  /** The other way the head branch is unknown: the pull request itself could not be read. */
  test("a pull request that names no head branch is not announced either", () => {
    const noHead: FakeGhRule = { match: ["pr", "view", "7"], stdout: "gh: Not Found (HTTP 404)", code: 1 };
    const r = runWithFakeGh(scriptPath("notify-pr-rejected.ts"), [], {
      env,
      rules: [openIssue, noHead, post],
    });
    expect(r.status).toBe(0);
    const body = bodyOf(r);
    expect(body).toContain("could not be read");
    expect(body).not.toContain("still exists");
    expect(body).not.toContain("to carry on");
  });
});
