import { describe, expect, test } from "bun:test";
import { execFileSync } from "node:child_process";
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { hermeticEnv, makeConfigDir, parseGithubOutput, runWithFakeGh, scriptPath, type FakeGhRule } from "./testing/harness.ts";

/**
 * The branch a run checks out, and the one question it answers.
 *
 * This had no test, and the gap cost the delivery of a whole issue tree. A parent
 * issue's branch outlives the pull requests from it: it is created by the first
 * child's commit and carries every child's merge, so a pull request from it can
 * land — part of the tree reaching the base — while the branch goes on receiving
 * work. `collectIssueBranches` asked only whether a pull request from the branch
 * NAME had merged, answered *merged*, and this script then reported no branch to
 * resume. The parent's aggregation run started on the base branch, and `create_pr`
 * had a head equal to its base and could not open the pull request that delivers
 * the branch (#441, #476). A person merged it by hand.
 *
 * So what is asserted here is the outcome the workflow step depends on: the name
 * written to `branch=`, for a branch whose own tip is not the commit that landed.
 */
describe("resolve-issue-branch.ts", () => {
  const STALE = "c".repeat(40);
  const TIP = "d".repeat(40);

  /** One branch of issue 7 at `sha`, as `git/matching-refs/heads` reports it. */
  const refsAt = (sha: string) =>
    JSON.stringify([{ ref: "refs/heads/atomaton/issue-7", object: { sha } }]);

  /** What `repos/.../pulls?head=owner:<branch>` prints for one merged pull request. */
  const mergedPrAt = (sha: string, mergeCommit?: string) =>
    JSON.stringify([
      { merged_at: "2026-01-01T00:00:00Z", head: { sha }, ...(mergeCommit ? { merge_commit_sha: mergeCommit } : {}) },
    ]);

  /** Run the script the way the workflow step does, and report its outputs. */
  function run(
    rules: FakeGhRule[],
    cwd?: string,
  ): { status: number | null; stderr: string; branch: string; stack: string; base: string; ghCalls: string[][] } {
    const dir = mkdtempSync(join(tmpdir(), "atomaton-issue-branch-out-"));
    const output = join(dir, "out");
    writeFileSync(output, "");
    try {
      const r = runWithFakeGh(
        scriptPath("resolve-issue-branch.ts"),
        ["--repo", "owner/repo", "--issue", "7"],
        { rules, cwd, env: { GITHUB_OUTPUT: output } },
      );
      const out = parseGithubOutput(readFileSync(output, "utf8"));
      return { ...r, branch: out.branch ?? "", stack: out.stack ?? "", base: out.base ?? "" };
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  }

  test("an unmerged branch is resumed", () => {
    const r = run([
      { match: ["matching-refs/heads/atomaton/issue-7"], stdout: refsAt(TIP) },
      { match: ["head=owner:atomaton/issue-7"], stdout: "[]" },
    ]);
    expect(r.status).toBe(0);
    expect(r.branch).toBe("atomaton/issue-7");
  });

  test("a branch whose own tip a pull request landed is not resumed", () => {
    const r = run([
      { match: ["matching-refs/heads/atomaton/issue-7"], stdout: refsAt(TIP) },
      { match: ["head=owner:atomaton/issue-7"], stdout: mergedPrAt(TIP) },
    ]);
    expect(r.status).toBe(0);
    expect(r.branch).toBe("");
  });

  /**
   * The reported case. The tip `d…` carries merges nobody has delivered, and the
   * pull request that merged was from `c…` — an earlier state of the same branch.
   * Resuming nothing is what left the parent's aggregation run unable to open a
   * delivery pull request at all.
   */
  test("a branch that moved on after a pull request from it merged is resumed", () => {
    const r = run([
      { match: ["matching-refs/heads/atomaton/issue-7"], stdout: refsAt(TIP) },
      { match: ["head=owner:atomaton/issue-7"], stdout: mergedPrAt(STALE) },
    ]);
    expect(r.status).toBe(0);
    expect(r.branch).toBe("atomaton/issue-7");
  });

  /**
   * A branch left sitting on its own landing's merge commit. The merge commit PR #419
   * created is where `atomaton/issue-418` stood (`7f6ce012`), delivered from
   * `87e54a9`. Resuming here sends a run to a branch with nothing left to deliver,
   * where `create_pr` then has nothing to open — the mirror image of #476.
   */
  test("a branch whose tip is the merge commit a pull request from it created is not resumed", () => {
    const r = run([
      { match: ["matching-refs/heads/atomaton/issue-7"], stdout: refsAt(TIP) },
      { match: ["head=owner:atomaton/issue-7"], stdout: mergedPrAt(STALE, TIP) },
    ]);
    expect(r.status).toBe(0);
    expect(r.branch).toBe("");
  });

  /**
   * A read that failed is not a branch with nothing to resume. This one cannot fail
   * the run — a run that stops before the agent has said anything is worse than one
   * that starts on the base and reports — but the log has to say which answer it is.
   */
  test("an unreadable branch list starts on the base and says so", () => {
    const r = run([{ match: ["matching-refs"], code: 1 }]);
    expect(r.status).toBe(0);
    expect(r.branch).toBe("");
    expect(r.stderr).toContain("staying on the base branch");
  });

  test("an issue with no branch of its own starts on the base", () => {
    const r = run([{ match: ["matching-refs"], stdout: "[]" }]);
    expect(r.status).toBe(0);
    expect(r.branch).toBe("");
  });

  describe("an update's follow-up issue", () => {
    const issueRule = (body: string, state = "open") => ({
      match: ["repos/owner/repo/issues/7"],
      stdout: JSON.stringify({ body, state }),
    });
    const refsRule = (branch: string) => ({
      match: [`matching-refs/heads/${branch}`],
      stdout: JSON.stringify([{ ref: `refs/heads/${branch}`, object: { sha: TIP } }]),
    });
    const marker = (branch: string) => `<!-- atomaton:follow-up:${branch}@v1 -->\n\nbody`;

    test("starts on the update branch the marker names, when origin has it", () => {
      const r = run([issueRule(marker("atomaton/update-v1")), refsRule("atomaton/update-v1")]);
      expect(r.status).toBe(0);
      expect(r.branch).toBe("atomaton/update-v1");
    });

    test("starts on the base when origin has no such branch", () => {
      const r = run([
        issueRule(marker("atomaton/update-v1")),
        { match: ["matching-refs/heads/atomaton/update-v1"], stdout: "[]" },
        { match: ["matching-refs/heads/atomaton/issue-7"], stdout: "[]" },
      ]);
      expect(r.branch).toBe("");
    });

    test("starts on the base without a marker, for a closed issue, and for a branch that is not an update's", () => {
      const own = { match: ["matching-refs/heads/atomaton/issue-7"], stdout: "[]" };
      expect(run([issueRule("plain body"), own]).branch).toBe("");
      expect(run([issueRule(marker("atomaton/update-v1"), "closed"), refsRule("atomaton/update-v1"), own]).branch).toBe("");
      expect(run([issueRule(marker("main")), refsRule("main"), own]).branch).toBe("");
    });
  });

  /**
   * A sub-issue with no branch of its own starts on its parent's work branch, detached, so
   * its tree is the one its first commit is cut from (#1528). Nothing is created here: most
   * runs never commit.
   *
   * Runs in a clone of a real remote: whether a branch is present is read from `origin`
   * with git, and the base branch from a `config.yaml` in the working directory.
   */
  describe("a sub-issue with no branch of its own", () => {
    const own = { match: ["matching-refs/heads/atomaton/issue-7"], stdout: "[]" };
    const parentOf = (issue: number, parent: number | null, notMatch: string[] = []): FakeGhRule => ({
      match: ["graphql", `num=${issue}`],
      notMatch,
      stdout: JSON.stringify({ data: { repository: { issue: { parent: parent === null ? null : { number: parent } } } } }),
    });
    const owns = (issue: number, branches: string[]): FakeGhRule => ({
      match: ["matching-refs", `heads/atomaton/issue-${issue}`],
      notMatch: [`heads/atomaton/issue-${issue}0`],
      stdout: JSON.stringify(branches.map((name) => ({ ref: `refs/heads/${name}`, object: { sha: TIP } }))),
    });
    const noPulls = (branch: string): FakeGhRule => ({ match: ["pulls", `head=owner:${branch}`], stdout: "[]" });
    const noCreate: FakeGhRule = { match: ["git/refs"], notMatch: ["matching-refs"], stdout: "" };
    const posted = (calls: string[][]) => calls.some((a) => a.includes("POST"));

    /** A clone of a remote holding `branches`, with `base_branch: main` configured. */
    function withClone<T>(branches: string[], body: (work: string) => T): T {
      const root = mkdtempSync(join(tmpdir(), "atomaton-issue-branch-git-"));
      const git = (cwd: string, ...args: string[]) =>
        execFileSync("git", args, { cwd, encoding: "utf8", env: hermeticEnv() });
      try {
        const remote = join(root, "remote.git");
        const seed = join(root, "seed");
        git(root, "init", "--bare", "--initial-branch=main", remote);
        git(root, "init", "--initial-branch=main", seed);
        git(seed, "config", "user.name", "Atomaton Test");
        git(seed, "config", "user.email", "atomaton@example.com");
        writeFileSync(join(seed, "value.txt"), "one\n");
        git(seed, "add", "value.txt");
        git(seed, "commit", "-m", "initial");
        git(seed, "remote", "add", "origin", remote);
        git(seed, "push", "-u", "origin", "main");
        for (const branch of branches) {
          git(seed, "branch", branch);
          git(seed, "push", "origin", branch);
        }
        const work = join(root, "work");
        git(root, "clone", remote, work);
        const configured = makeConfigDir({ base_branch: "main" });
        try {
          cpSync(join(configured, ".github"), join(work, ".github"), { recursive: true });
        } finally {
          rmSync(configured, { recursive: true, force: true });
        }
        return body(work);
      } finally {
        rmSync(root, { recursive: true, force: true, maxRetries: 5 });
      }
    }

    test("starts detached on the parent's branch, resuming nothing", () => {
      withClone(["atomaton/issue-12"], (work) => {
        const r = run(
          [own, parentOf(7, 12), owns(12, ["atomaton/issue-12"]), noPulls("atomaton/issue-12"), noCreate],
          work,
        );
        expect(r.status).toBe(0);
        expect(r.stack).toBe("atomaton/issue-12");
        expect(r.branch).toBe("");
        expect(r.base).toBe("");
        expect(posted(r.ghCalls)).toBe(false);
      });
    });

    test("with a parent that never committed, starts on the grandparent's branch and creates nothing", () => {
      withClone(["atomaton/issue-13"], (work) => {
        const r = run(
          [
            own,
            parentOf(7, 12, ["num=12", "num=13"]),
            parentOf(12, 13, ["num=13"]),
            parentOf(13, null),
            owns(12, []),
            noPulls("atomaton/issue-12"),
            owns(13, ["atomaton/issue-13"]),
            noPulls("atomaton/issue-13"),
            noCreate,
          ],
          work,
        );
        expect(r.stack).toBe("atomaton/issue-13");
        expect(r.branch).toBe("");
        expect(posted(r.ghCalls)).toBe(false);
      });
    });

    test("a root issue starts on the base", () => {
      withClone([], (work) => {
        const r = run([own, parentOf(7, null)], work);
        expect(r.stack).toBe("");
        expect(r.base).toBe("main");
      });
    });

    test("an unreadable parent starts on the base and says so", () => {
      withClone([], (work) => {
        const r = run([own, { match: ["graphql"], code: 1, stdout: "" }], work);
        expect(r.stack).toBe("");
        expect(r.base).toBe("main");
        expect(r.stderr).toContain("starting from the base branch");
      });
    });
  });
});
