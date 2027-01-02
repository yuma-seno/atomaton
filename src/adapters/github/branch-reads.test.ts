import { describe, expect, test } from "bun:test";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { hermeticEnv, importable, linkHistoryRule, runWithFakeGh, type FakeGhRule, repositoryAt, serveAsRepository } from "../../entrypoints/machinery/testing/harness.ts";

/**
 * `branch-reads.ts` — the three branch questions, and the difference between "no"
 * and "I could not look".
 *
 * The cost this file exists for (#346): `branch-placement.ts` read a failed
 * `git ls-remote` as "the parent has no branch yet" and CREATED the parent's branch
 * at whatever commit the run had checked out, so one transient network failure could
 * stack every sibling of an issue on a base nobody chose. The same failure in
 * `mcp/attachments.ts` was a refusal. Two meanings for one failed read, and only the
 * creation path could not absorb the difference.
 *
 * A real remote and a real repository, because the question is what git and `origin`
 * say — a faked `git` would only assert this file's own idea of it. A child process,
 * because `gitRun` answers about its own working directory and because the `gh` seam
 * is an environment variable (see `fake-gh-env.ts`).
 */
const HERE = import.meta.dir;

type Rules = FakeGhRule[];

/** Runs `body` with `reads`, `placement` and `remaining` imported, and returns what it printed. */
function run<T>(
  body: string,
  cwd: string,
  opts: { env?: Record<string, string>; rules?: Rules } = {},
): { value: T; stderr: string; ghCalls: string[][] } {
  const dir = mkdtempSync(join(tmpdir(), "atomaton-branch-reads-"));
  const file = join(dir, "shim.ts");
  writeFileSync(
    file,
    [
      `const reads = await import(${JSON.stringify(importable(join(HERE, "branch-reads.ts")))});`,
      `const placement = await import(${JSON.stringify(importable(join(HERE, "branch-placement.ts")))});`,
      `const remaining = await import(${JSON.stringify(importable(join(HERE, "remaining-branches.ts")))});`,
      "try {",
      body,
      "} catch (e) {",
      "  process.stdout.write(JSON.stringify({ threw: (e as Error).message }));",
      "}",
    ].join("\n"),
  );
  try {
    const r = runWithFakeGh(file, [], { cwd, env: { ...repositoryAt(dirname(cwd)), ...opts.env }, rules: opts.rules });
    if (r.status !== 0) throw new Error(`shim failed: ${r.stderr || r.stdout}`);
    return { value: JSON.parse(r.stdout) as T, stderr: r.stderr, ghCalls: r.ghCalls };
  } finally {
    rmSync(dir, { recursive: true, force: true, maxRetries: 5 });
  }
}

function git(cwd: string, ...args: string[]): string {
  return execFileSync("git", args, { cwd, encoding: "utf8", env: hermeticEnv() }).trim();
}

/** A real remote with `main` and the named branches, and a clone of it to ask from. */
function makeRemote(branches: string[] = []): { root: string; seed: string; work: string } {
  const root = mkdtempSync(join(tmpdir(), "atomaton-branch-reads-git-"));
  const remote = join(root, "remote.git");
  const seed = join(root, "seed");
  git(root, "init", "--bare", "--initial-branch=main", remote);
  serveAsRepository(root, remote);
  git(root, "init", "--initial-branch=main", seed);
  git(seed, "config", "user.name", "Atomaton Test");
  git(seed, "config", "user.email", "atomaton@example.com");
  writeFileSync(join(seed, "value.txt"), "one\n");
  git(seed, "add", "value.txt");
  git(seed, "commit", "-m", "initial");
  git(seed, "remote", "add", "origin", remote);
  git(seed, "push", "-u", "origin", "main");
  for (const branch of branches) {
    if (branch === "main") continue;
    git(seed, "branch", branch);
    git(seed, "push", "origin", branch);
  }
  const work = join(root, "work");
  git(root, "clone", remote, work);
  return { root, seed, work };
}

/**
 * A repository whose `origin` is a path that is not a repository: `ls-remote` fails,
 * which is the read this file is about. Nothing else here can make git fail on demand.
 */
function makeRepoWithUnreachableOrigin(): { root: string; repo: string } {
  const root = mkdtempSync(join(tmpdir(), "atomaton-branch-reads-broken-"));
  const repo = join(root, "repo");
  git(root, "init", "--initial-branch=main", repo);
  git(repo, "config", "user.name", "Atomaton Test");
  git(repo, "config", "user.email", "atomaton@example.com");
  writeFileSync(join(repo, "value.txt"), "one\n");
  git(repo, "add", "value.txt");
  git(repo, "commit", "-m", "initial");
  git(repo, "remote", "add", "origin", join(root, "there-is-no-remote-here.git"));
  return { root, repo };
}

type OriginBranchRead =
  | { known: true; present: true; sha: string }
  | { known: true; present: false }
  | { known: false; why: string };

/** `readOriginBranch` as the shim printed it, or the error it threw. */
function originBranch(cwd: string, branch: string): OriginBranchRead {
  const body = `process.stdout.write(JSON.stringify(reads.readOriginBranch(${JSON.stringify(branch)})));`;
  return run<OriginBranchRead>(body, cwd).value;
}

describe("readOriginBranch", () => {
  test("a branch origin has is present, with the tip to compare against", () => {
    const { root, seed, work } = makeRemote(["atomaton/issue-12"]);
    try {
      const read = originBranch(work, "atomaton/issue-12");
      expect(read).toEqual({ known: true, present: true, sha: git(seed, "rev-parse", "atomaton/issue-12") });
    } finally {
      rmSync(root, { recursive: true, force: true, maxRetries: 5 });
    }
  });

  test("a branch origin does not have is absent, not a failed read", () => {
    const { root, work } = makeRemote();
    try {
      expect(originBranch(work, "atomaton/issue-12")).toEqual({ known: true, present: false });
    } finally {
      rmSync(root, { recursive: true, force: true, maxRetries: 5 });
    }
  });

  /**
   * The whole point: a read that did not happen is not an answer of "no". It carries
   * the reason, so a caller can say why it refused instead of reporting a missing
   * branch that nobody observed missing.
   */
  test("an origin that cannot be reached is unknown, never 'not there'", () => {
    const { root, repo } = makeRepoWithUnreachableOrigin();
    try {
      const read = originBranch(repo, "atomaton/issue-12");
      expect(read).toMatchObject({ known: false });
      expect((read as { why: string }).why).toContain("could not read 'atomaton/issue-12' from origin");
    } finally {
      rmSync(root, { recursive: true, force: true, maxRetries: 5 });
    }
  });
});

describe("checkedOutBranch", () => {
  test("on a branch, it is the branch", () => {
    const { root, work } = makeRemote();
    try {
      expect(run<{ branch: string | null }>("process.stdout.write(JSON.stringify({ branch: reads.checkedOutBranch() ?? null }));", work).value)
        .toEqual({ branch: "main" });
    } finally {
      rmSync(root, { recursive: true, force: true, maxRetries: 5 });
    }
  });

  /** A `pr` run's checkout: `git rev-parse --abbrev-ref HEAD` answers `HEAD`, a ref that is not a branch. */
  test("a detached checkout has no branch, not one named HEAD", () => {
    const { root, work } = makeRemote();
    try {
      git(work, "checkout", "--detach", "HEAD");
      expect(run<{ branch: string | null }>("process.stdout.write(JSON.stringify({ branch: reads.checkedOutBranch() ?? null }));", work).value)
        .toEqual({ branch: null });
    } finally {
      rmSync(root, { recursive: true, force: true, maxRetries: 5 });
    }
  });
});

describe("readRemoteDefaultBranch", () => {
  test("asks origin for the branch its HEAD points at", () => {
    const { root, work } = makeRemote();
    try {
      const body = `process.stdout.write(JSON.stringify(reads.readRemoteDefaultBranch()));`;
      expect(run<unknown>(body, work).value).toEqual({ known: true, branch: "main" });
    } finally {
      rmSync(root, { recursive: true, force: true, maxRetries: 5 });
    }
  });

  /** Publishing refuses to write to this branch, so "unknown" must not read as "not it". */
  test("an unreachable origin is unknown, so a caller refuses rather than publishing", () => {
    const { root, repo } = makeRepoWithUnreachableOrigin();
    try {
      const body = `process.stdout.write(JSON.stringify(reads.readRemoteDefaultBranch()));`;
      const read = run<{ known: boolean; why?: string }>(body, repo).value;
      expect(read.known).toBe(false);
      expect(read.why).toContain("default branch is unknown");
    } finally {
      rmSync(root, { recursive: true, force: true, maxRetries: 5 });
    }
  });
});

/** What `parentIssueOf` answers for `issue`; `parent` null is a root. `num=1` would also match #12, hence the exclusions. */
const parentOf = linkHistoryRule;

/** #1 is a sub-issue of #12, which is a root. */
const SUB_ISSUE: FakeGhRule[] = [parentOf(1, 12), parentOf(12, null)];

/**
 * The pull requests GitHub answers for `branch`, as the two fields the walk reads.
 *
 * The path is the one `pullRequestsFrom` asks: a head filter on the branch, so a rule
 * for one branch cannot answer for another.
 */
function pullRequestsFrom(
  branch: string,
  prs: { base: string; head: string; mergeCommit?: string }[],
): FakeGhRule {
  return {
    match: ["pulls", `head=o:${branch}`],
    stdout: JSON.stringify(
      prs.map((pr) => ({
        merged_at: "2026-01-01T00:00:00Z",
        head: { sha: pr.head },
        merge_commit_sha: pr.mergeCommit ?? "",
        base: { ref: pr.base },
      })),
    ),
  };
}

/** No merged pull request from `branch`: the parent never committed, or never delivered. */
function noPullRequestsFrom(branch: string): FakeGhRule {
  return pullRequestsFrom(branch, []);
}

/**
 * The branch list GitHub answers for `issue` — what `workBranchOf` reads to find which
 * of the issue's branches its work is on now.
 *
 * `names` is what origin holds, in the order the rule was given them: an empty list is
 * an issue whose branches have all been deleted, which is the ordinary pure-landed case.
 */
function ownsBranches(issue: number, names: string[] = []): FakeGhRule {
  return branchList(issue, names.map((name) => ({ name, tip: "" })));
}

/**
 * The same list with the tips it reports, which `tipDelivered` compares a pull request's
 * head against — needed by anything that asks whether a branch has landed.
 *
 * `notMatch` is for the issue numbers that are a prefix of another: a rule for #1 answers
 * a request for #12 as well, since the fake matches substrings.
 */
function branchList(
  issue: number,
  branches: { name: string; tip: string }[],
  notMatch: string[] = [],
): FakeGhRule {
  return {
    match: ["matching-refs", `heads/atomaton/issue-${issue}`],
    notMatch,
    stdout: JSON.stringify(branches.map(({ name, tip }) => ({ ref: `refs/heads/${name}`, object: { sha: tip } }))),
  };
}

/** The branches the walk asked GitHub for pull requests from, in the order it asked. */
function pulledFrom(ghCalls: string[][]): string[] {
  return ghCalls
    .flatMap((argv) => argv.filter((arg) => arg.includes("head=o:")))
    .map((arg) => arg.slice(arg.lastIndexOf("head=o:") + "head=o:".length));
}

/** The `git/refs` POST that creates a branch, and nothing else about it. */
function createsBranch(ghCalls: string[][]): boolean {
  return ghCalls.some((argv) => argv.some((arg) => arg.includes("git/refs")) && argv.includes("POST"));
}

/**
 * The commit the branch creation asked GitHub for — the `sha=` field of the
 * `git/refs` POST — or `undefined` when no creation was attempted.
 */
function createdBranchSha(ghCalls: string[][]): string | undefined {
  const post = ghCalls.find((argv) => argv.some((arg) => arg.includes("git/refs")) && argv.includes("POST"));
  return post?.find((arg) => arg.startsWith("sha="))?.slice("sha=".length);
}

describe("branch-placement.ts creation path", () => {
  /**
   * The defect, reproduced. #12's branch is absent FROM ORIGIN'S ANSWER, so creating
   * it is right; the next test is the same shape with the read failing, and the two
   * must not take the same path.
   */
  test("origin answering 'no such branch' creates the parent branch", () => {
    const { root, work } = makeRemote();
    try {
      const body = `process.stdout.write(JSON.stringify({ base: placement.stackedBaseFor("o/r", 1) }));`;
      const { value, ghCalls } = run<{ base: string }>(body, work, {
        rules: [...SUB_ISSUE, ownsBranches(12), noPullRequestsFrom("atomaton/issue-12"), { match: ["api", "git/refs"], stdout: "" }],
      });
      // The fetch after the creation fails, because the fake `gh` created nothing on
      // the remote -- so the base falls back. What is asserted is that the creation
      // was ATTEMPTED, which is what an absent branch licenses.
      expect(value.base).toBe("");
      expect(createsBranch(ghCalls)).toBe(true);
    } finally {
      rmSync(root, { recursive: true, force: true, maxRetries: 5 });
    }
  });

  /**
   * #1247. The parent branch was cut at `rev-parse HEAD`, which is the commit the
   * dispatching run was checked out at — the base as it stood when that run planned.
   * Anything landing on the base in between left every child stacked on the older
   * commit, and the child's push then carried the missed change as a rewind of it.
   *
   * The work clone is left behind while the seed pushes a second commit, so HEAD and
   * origin/main disagree: exactly the state a run is in when the base moves between the
   * parent's plan and this dispatch.
   */
  test("the parent branch is created at origin's base tip, not at this run's HEAD", () => {
    const { root, seed, work } = makeRemote();
    try {
      writeFileSync(join(seed, "value.txt"), "two\n");
      git(seed, "commit", "-am", "a change that landed after this run was dispatched");
      git(seed, "push", "origin", "main");
      const current = git(seed, "rev-parse", "main");
      const stale = git(work, "rev-parse", "HEAD");
      expect(current).not.toBe(stale);

      const body = `process.stdout.write(JSON.stringify({ base: placement.stackedBaseFor("o/r", 1) }));`;
      const { ghCalls } = run<{ base: string }>(body, work, {
        rules: [...SUB_ISSUE, ownsBranches(12), noPullRequestsFrom("atomaton/issue-12"), { match: ["api", "git/refs"], stdout: "" }],
      });
      // The fake `gh` creates nothing on the remote, so the fetch after the creation
      // still falls back — as in the test above. What is asserted is the commit the
      // creation POSTED, which is the whole of this fix.
      const posted = createdBranchSha(ghCalls);
      expect(posted).toBe(current);
      expect(posted).not.toBe(stale);
    } finally {
      rmSync(root, { recursive: true, force: true, maxRetries: 5 });
    }
  });

  test("an unreadable origin does not create the parent branch", () => {
    const { root, repo } = makeRepoWithUnreachableOrigin();
    try {
      const body = `process.stdout.write(JSON.stringify({ base: placement.stackedBaseFor("o/r", 1) }));`;
      const { value, ghCalls } = run<{ base: string }>(body, repo, {
        rules: [...SUB_ISSUE, ownsBranches(12), noPullRequestsFrom("atomaton/issue-12"), { match: ["api", "git/refs"], stdout: "" }],
      });
      // Cut from the base instead — the pre-stacking behaviour — and, crucially, the
      // parent's branch is not created at a commit this run happens to be on.
      expect(value.base).toBe("");
      expect(createsBranch(ghCalls)).toBe(false);
    } finally {
      rmSync(root, { recursive: true, force: true, maxRetries: 5 });
    }
  });

  /**
   * hisho #305/#306, the defect this suite exists for now. A merge deletes the head
   * branch, so `atomaton/issue-12` is gone the moment #12's work is delivered into
   * `atomaton/issue-290`. Asking only whether that branch exists answers "the parent
   * has no branch yet", and the child is cut from the base tip — a tree without a line
   * of the parent's work, whose next merge collides with changes the child could not
   * see.
   *
   * The merged pull request from the branch is where the answer is: its base ref is the
   * branch the parent's work went into, and that is the tree the child has to be cut
   * from.
   */
  test("a parent branch delivered into its own parent's branch is followed there", () => {
    const { root, work } = makeRemote(["atomaton/issue-290"]);
    try {
      const body = `process.stdout.write(JSON.stringify({ base: placement.stackedBaseFor("o/r", 1) }));`;
      const { value, ghCalls } = run<{ base: string }>(body, work, {
        rules: [
          ...SUB_ISSUE,
          // Deleted at its merge, so the issue owns no branch and the walk starts at its
          // first name.
          ownsBranches(12),
          pullRequestsFrom("atomaton/issue-12", [{ base: "atomaton/issue-290", head: "a1b2c3" }]),
          // The branch it was delivered into carries the work now, and has not been
          // delivered onward itself.
          noPullRequestsFrom("atomaton/issue-290"),
          { match: ["api", "git/refs"], stdout: "" },
        ],
      });
      expect(value.base).toBe("atomaton/issue-290");
      // Nothing was created: the branch the child stacks on already exists, and making
      // a parent branch here is the defect itself.
      expect(createsBranch(ghCalls)).toBe(false);
    } finally {
      rmSync(root, { recursive: true, force: true, maxRetries: 5 });
    }
  });

  /**
   * The same branch that was NOT deleted on merge. Stacking on merged history is what
   * the tree's rule forbids, and a child's pull request aimed at it would deliver
   * nowhere — nothing merges that branch upward again. So a branch whose tip is one a
   * landing produced is followed too, exactly as an absent one is.
   */
  test("a parent branch still on origin after its merge is followed as well", () => {
    const { root, seed, work } = makeRemote(["atomaton/issue-12", "atomaton/issue-290"]);
    try {
      const tip = git(seed, "rev-parse", "atomaton/issue-12");
      const body = `process.stdout.write(JSON.stringify({ base: placement.stackedBaseFor("o/r", 1) }));`;
      const { value, ghCalls } = run<{ base: string }>(body, work, {
        rules: [
          ...SUB_ISSUE,
          ownsBranches(12, ["atomaton/issue-12"]),
          pullRequestsFrom("atomaton/issue-12", [{ base: "atomaton/issue-290", head: tip }]),
          noPullRequestsFrom("atomaton/issue-290"),
          { match: ["api", "git/refs"], stdout: "" },
        ],
      });
      expect(value.base).toBe("atomaton/issue-290");
      expect(createsBranch(ghCalls)).toBe(false);
    } finally {
      rmSync(root, { recursive: true, force: true, maxRetries: 5 });
    }
  });

  /**
   * A branch that has taken no work since its last merge is the ordinary stacked case,
   * and the one thing the walk must not break: the parent's own branch is the cut
   * point while it still carries undelivered work.
   */
  test("a parent branch with no landing is the cut point itself", () => {
    const { root, work } = makeRemote(["atomaton/issue-12"]);
    try {
      const body = `process.stdout.write(JSON.stringify({ base: placement.stackedBaseFor("o/r", 1) }));`;
      const { value, ghCalls } = run<{ base: string }>(body, work, {
        rules: [...SUB_ISSUE, ownsBranches(12, ["atomaton/issue-12"]), noPullRequestsFrom("atomaton/issue-12"), { match: ["api", "git/refs"], stdout: "" }],
      });
      expect(value.base).toBe("atomaton/issue-12");
      expect(createsBranch(ghCalls)).toBe(false);
    } finally {
      rmSync(root, { recursive: true, force: true, maxRetries: 5 });
    }
  });

  /**
   * The parent's work was delivered all the way to the base branch: the tree the child
   * needs IS the base branch, and creating a parent branch at its tip would leave a
   * branch with no route upward.
   */
  test("a parent whose work reached the base branch cuts from the base branch", () => {
    const { root, work } = makeRemote();
    try {
      const body = `process.stdout.write(JSON.stringify({ base: placement.stackedBaseFor("o/r", 1) }));`;
      const { value, ghCalls } = run<{ base: string }>(body, work, {
        rules: [
          ...SUB_ISSUE,
          ownsBranches(12),
          pullRequestsFrom("atomaton/issue-12", [{ base: "main", head: "a1b2c3" }]),
        ],
      });
      expect(value.base).toBe("");
      expect(createsBranch(ghCalls)).toBe(false);
    } finally {
      rmSync(root, { recursive: true, force: true, maxRetries: 5 });
    }
  });

  /**
   * A pull-request read that failed is not "nothing has landed from this branch". The
   * two are the same answer only if the defect above is acceptable, and it is not: the
   * walk cannot tell whether the branch it found is the tree the child belongs on, so
   * it cuts from the base rather than creating a parent branch over the real one.
   */
  test("a pull-request list that cannot be read does not create the parent branch", () => {
    const { root, work } = makeRemote();
    try {
      const body = `process.stdout.write(JSON.stringify({ base: placement.stackedBaseFor("o/r", 1) }));`;
      const { value, ghCalls } = run<{ base: string }>(body, work, {
        rules: [...SUB_ISSUE, ownsBranches(12), { match: ["api", "git/refs"], stdout: "" }],
      });
      expect(value.base).toBe("");
      expect(createsBranch(ghCalls)).toBe(false);
    } finally {
      rmSync(root, { recursive: true, force: true, maxRetries: 5 });
    }
  });

  /**
   * A branch the walk reached is not always the parent's own, and it is not always
   * there. `atomaton/issue-11` is where #12's work went, and it was deleted at a merge
   * that left no landing of its own (#11's pull request was closed, not merged) — so the
   * walk cannot say where the work is now. Creating a branch would mint `atomaton/
   * issue-11` for a commit that never held that issue's work, under another issue's name,
   * and aim the child's pull request at it.
   */
  test("a branch belonging to another issue is never recreated", () => {
    const { root, work } = makeRemote();
    try {
      const body = `process.stdout.write(JSON.stringify({ base: placement.stackedBaseFor("o/r", 1) }));`;
      const { value, ghCalls } = run<{ base: string }>(body, work, {
        rules: [
          ...SUB_ISSUE,
          ownsBranches(12),
          pullRequestsFrom("atomaton/issue-12", [{ base: "atomaton/issue-11", head: "a1b2c3" }]),
          // `atomaton/issue-11` is gone, and nothing has landed from it: the work's place
          // above the parent is unknown.
          noPullRequestsFrom("atomaton/issue-11"),
          { match: ["api", "git/refs"], stdout: "" },
        ],
      });
      expect(value.base).toBe("");
      expect(createsBranch(ghCalls)).toBe(false);
    } finally {
      rmSync(root, { recursive: true, force: true, maxRetries: 5 });
    }
  });

  /**
   * #1513. #12 never committed and is itself a sub-issue of #13, so its branch is
   * created where its own first commit would be cut from: #13's branch. Created at the
   * base's tip, the child would be cut without the work #13 already holds.
   */
  test("a parent that never committed is created from its own parent's branch", () => {
    const { root, seed, work } = makeRemote(["atomaton/issue-13"]);
    try {
      writeFileSync(join(seed, "value.txt"), "two\n");
      git(seed, "commit", "-am", "the grandparent's work");
      git(seed, "push", "origin", "HEAD:atomaton/issue-13");
      const grandparentTip = git(seed, "rev-parse", "HEAD");
      const body = `process.stdout.write(JSON.stringify({ base: placement.stackedBaseFor("o/r", 1) }));`;
      const { ghCalls } = run<{ base: string }>(body, work, {
        rules: [
          parentOf(1, 12),
          parentOf(12, 13),
          parentOf(13, null),
          ownsBranches(12),
          noPullRequestsFrom("atomaton/issue-12"),
          ownsBranches(13, ["atomaton/issue-13"]),
          noPullRequestsFrom("atomaton/issue-13"),
          { match: ["api", "git/refs"], stdout: "" },
        ],
      });
      expect(createdBranchSha(ghCalls)).toBe(grandparentTip);
      expect(ghCalls.some((argv) => argv.includes("ref=refs/heads/atomaton/issue-12"))).toBe(true);
    } finally {
      rmSync(root, { recursive: true, force: true, maxRetries: 5 });
    }
  });

  /**
   * Neither #12 nor #13 has a branch, and #13 is the root. The climb ends there: #13's
   * branch is created from the base's tip. (The fake `gh` creates nothing on the remote,
   * so the fetch that follows fails and #12's own creation is not reached here.)
   */
  test("with no branch above either, the topmost missing branch is created from the base's tip", () => {
    const { root, seed, work } = makeRemote();
    try {
      const body = `process.stdout.write(JSON.stringify({ base: placement.stackedBaseFor("o/r", 1) }));`;
      const { value, ghCalls } = run<{ base: string }>(body, work, {
        rules: [
          parentOf(1, 12),
          parentOf(12, 13),
          parentOf(13, null),
          ownsBranches(12),
          noPullRequestsFrom("atomaton/issue-12"),
          ownsBranches(13),
          noPullRequestsFrom("atomaton/issue-13"),
          { match: ["api", "git/refs"], stdout: "" },
        ],
      });
      expect(createdBranchSha(ghCalls)).toBe(git(seed, "rev-parse", "main"));
      expect(ghCalls.some((argv) => argv.includes("ref=refs/heads/atomaton/issue-13"))).toBe(true);
      expect(value.base).toBe("");
    } finally {
      rmSync(root, { recursive: true, force: true, maxRetries: 5 });
    }
  });

  /**
   * #12's parent cannot be read, so where #12's own commit would be cut from is
   * unknown. Creating #12's branch at the base's tip would leave that guess as a branch
   * every later sibling stacks on.
   */
  test("a grandparent that cannot be read does not create the parent branch", () => {
    const { root, work } = makeRemote();
    try {
      const body = `process.stdout.write(JSON.stringify({ base: placement.stackedBaseFor("o/r", 1) }));`;
      const { value, ghCalls } = run<{ base: string }>(body, work, {
        rules: [
          parentOf(1, 12),
          { match: ["graphql", "n12: issueOrPullRequest(number: 12)"], code: 1, stdout: "" },
          ownsBranches(12),
          noPullRequestsFrom("atomaton/issue-12"),
          { match: ["api", "git/refs"], stdout: "" },
        ],
      });
      expect(value.base).toBe("");
      expect(createsBranch(ghCalls)).toBe(false);
    } finally {
      rmSync(root, { recursive: true, force: true, maxRetries: 5 });
    }
  });

  /**
   * `stackedPrBase` decides where a pull request merges to, so it cannot fall back the
   * way `stackedBaseFor` does: guessing the base lands one child's half of a feature
   * on the release branch.
   */
  test("stackedPrBase refuses rather than guessing when origin cannot be read", () => {
    const { root, repo } = makeRepoWithUnreachableOrigin();
    try {
      const body = `process.stdout.write(JSON.stringify({ base: placement.stackedPrBase("o/r") ?? null }));`;
      const { value } = run<{ base: string | null; threw?: string }>(body, repo, { rules: [...SUB_ISSUE, ownsBranches(12)], env: { TYPE: "issue", NUMBER: "1" } });
      const threw = (value as { threw?: string }).threw ?? "";
      expect(threw).toContain("cannot tell where #12's work lives".replace("cannot", "Cannot"));
      expect(threw).toContain("could not read 'atomaton/issue-12' from origin");
      expect(threw).toContain("Retry the call");
    } finally {
      rmSync(root, { recursive: true, force: true, maxRetries: 5 });
    }
  });

  /**
   * The pull request has to aim where the work was cut from, or a child cut from one
   * branch opens a pull request against another. Same walk, same answer.
   */
  test("stackedPrBase aims at the branch the parent's work was delivered into", () => {
    const { root, work } = makeRemote(["atomaton/issue-290"]);
    try {
      const body = `process.stdout.write(JSON.stringify({ base: placement.stackedPrBase("o/r") ?? null }));`;
      const { value } = run<{ base: string | null }>(body, work, {
        rules: [
          ...SUB_ISSUE,
          ownsBranches(12),
          pullRequestsFrom("atomaton/issue-12", [{ base: "atomaton/issue-290", head: "a1b2c3" }]),
          noPullRequestsFrom("atomaton/issue-290"),
        ],
        env: { TYPE: "issue", NUMBER: "1" },
      });
      expect(value.base).toBe("atomaton/issue-290");
    } finally {
      rmSync(root, { recursive: true, force: true, maxRetries: 5 });
    }
  });

  /**
   * #2094. The child committed while a read was failing, so it was cut from the base and no
   * parent branch was made. Its pull request must not follow it there.
   */
  describe("a parent branch that is missing when the pull request is opened", () => {
    const prBase = `process.stdout.write(JSON.stringify({ base: placement.createPrBase("o/r") ?? null }));`;
    const env = { TYPE: "issue", NUMBER: "1" };
    const neverCommitted = [...SUB_ISSUE, ownsBranches(12), noPullRequestsFrom("atomaton/issue-12")];

    test("is created at the base's tip, not at the child's commit, and aimed at", () => {
      // Another branch so that `refs/heads/atomaton/` exists in the bare remote.
      const { root, seed, work } = makeRemote(["atomaton/issue-99"]);
      try {
        const tip = join(root, "tip");
        writeFileSync(tip, `${git(seed, "rev-parse", "main")}\n`);
        git(work, "config", "user.name", "Atomaton Test");
        git(work, "config", "user.email", "atomaton@example.com");
        writeFileSync(join(work, "value.txt"), "child\n");
        git(work, "commit", "-am", "the child's work");
        // The creating call writes the ref into the bare remote, as GitHub would: the
        // walk has to find it missing, and the fetch that follows has to find it there.
        const { value, ghCalls } = run<{ base: string }>(prBase, work, {
          env,
          rules: [...neverCommitted, { match: ["api", "git/refs"], stdout: "", writes: [{ name: "../remote.git/refs/heads/atomaton/issue-12", from: tip }] }],
        });
        expect(value.base).toBe("atomaton/issue-12");
        expect(createdBranchSha(ghCalls)).toBe(git(seed, "rev-parse", "main"));
      } finally {
        rmSync(root, { recursive: true, force: true, maxRetries: 5 });
      }
    });

    test("refuses the pull request when it cannot be created", () => {
      const { root, work } = makeRemote();
      try {
        const { value } = run<{ threw?: string }>(prBase, work, {
          env,
          rules: [...neverCommitted, { match: ["api", "git/refs"], code: 1, stdout: "", stderr: "HTTP 403" }],
        });
        expect(value.threw).toContain("could not be created");
        expect(value.threw).toContain("HTTP 403");
      } finally {
        rmSync(root, { recursive: true, force: true, maxRetries: 5 });
      }
    });

    test("is not created by the read that taking the base in uses", () => {
      const { root, work } = makeRemote();
      try {
        const body = `process.stdout.write(JSON.stringify({ base: placement.stackedPrBase("o/r") ?? null }));`;
        const { value, ghCalls } = run<{ base: string | null }>(body, work, {
          env,
          rules: [...neverCommitted, { match: ["api", "git/refs"], stdout: "" }],
        });
        expect(value.base).toBeNull();
        expect(createsBranch(ghCalls)).toBe(false);
      } finally {
        rmSync(root, { recursive: true, force: true, maxRetries: 5 });
      }
    });
  });
});

/**
 * #1388. A merge whose head deletion did not happen leaves `atomaton/issue-12` present
 * and its work delivered; the work that came after it is on `atomaton/issue-12-2`. The
 * walk used to start at the first name and never learn that a newer branch exists, so a
 * child was cut from whatever the FIRST branch delivered into — a tree with none of the
 * work the parent has done since.
 */
describe("a parent that owns a second branch", () => {
  /**
   * #12 owns both branches, at different commits — the second cut after the first was
   * delivered — and the first was delivered into the base branch without being deleted.
   */
  function twoBranches() {
    const remote = makeRemote();
    const { seed } = remote;
    git(seed, "branch", "atomaton/issue-12");
    git(seed, "push", "origin", "atomaton/issue-12");
    writeFileSync(join(seed, "second.txt"), "the parent's second piece of work\n");
    git(seed, "add", "second.txt");
    git(seed, "commit", "-m", "the parent's second piece of work");
    git(seed, "branch", "atomaton/issue-12-2");
    git(seed, "push", "origin", "atomaton/issue-12-2");
    return {
      ...remote,
      rules: [
        ...SUB_ISSUE,
        ownsBranches(12, ["atomaton/issue-12", "atomaton/issue-12-2"]),
        noPullRequestsFrom("atomaton/issue-12-2"),
        {
          // The first branch's work went to the base branch on its merge, and the branch
          // outlived it. `notMatch` because "issue-12" is a prefix of "issue-12-2", and a
          // rule for the first name would otherwise answer for the second.
          ...pullRequestsFrom("atomaton/issue-12", [{ base: "main", head: git(seed, "rev-parse", "atomaton/issue-12") }]),
          notMatch: ["issue-12-2"],
        },
        { match: ["api", "git/refs"], stdout: "" },
      ] as Rules,
    };
  }

  test("the child is cut from the newest branch, not from where the first one was delivered", () => {
    const { root, work, rules } = twoBranches();
    try {
      const body = `process.stdout.write(JSON.stringify({ base: placement.stackedBaseFor("o/r", 1) }));`;
      const { value, ghCalls } = run<{ base: string }>(body, work, { rules });
      expect(value.base).toBe("atomaton/issue-12-2");
      // Nothing was created: the newest branch is there, and that is the tree.
      expect(createsBranch(ghCalls)).toBe(false);
      // The answer comes from the newest branch; the first round is asked only where its
      // work went, so the stops it left stay on the chain.
      expect(pulledFrom(ghCalls)).toEqual(["atomaton/issue-12-2", "atomaton/issue-12"]);
    } finally {
      rmSync(root, { recursive: true, force: true, maxRetries: 5 });
    }
  });

  test("stackedPrBase aims the child's pull request at the newest branch too", () => {
    const { root, work, rules } = twoBranches();
    try {
      const body = `process.stdout.write(JSON.stringify({ base: placement.stackedPrBase("o/r") ?? null }));`;
      const { value } = run<{ base: string | null }>(body, work, {
        rules,
        env: { TYPE: "issue", NUMBER: "1" },
      });
      expect(value.base).toBe("atomaton/issue-12-2");
    } finally {
      rmSync(root, { recursive: true, force: true, maxRetries: 5 });
    }
  });

  /**
   * The newest branch's own delivery is followed like any other. The first branch is
   * gone; a second was minted after it landed, took the parent's next piece of work, and
   * was merged into `atomaton/issue-290` — so the tree above it is where a child of the
   * parent belongs, not the second branch nor the base.
   */
  test("the newest branch's delivery is followed up the tree", () => {
    const { root, seed, work } = makeRemote(["atomaton/issue-290"]);
    try {
      writeFileSync(join(seed, "second.txt"), "the parent's second piece of work\n");
      git(seed, "add", "second.txt");
      git(seed, "commit", "-m", "the parent's second piece of work");
      git(seed, "branch", "atomaton/issue-12-2");
      git(seed, "push", "origin", "atomaton/issue-12-2");
      const tip = git(seed, "rev-parse", "atomaton/issue-12-2");
      const body = `process.stdout.write(JSON.stringify({ base: placement.stackedBaseFor("o/r", 1) }));`;
      const { value, ghCalls } = run<{ base: string }>(body, work, {
        rules: [
          ...SUB_ISSUE,
          ownsBranches(12, ["atomaton/issue-12-2"]),
          // Merged, and the branch outlived the merge.
          pullRequestsFrom("atomaton/issue-12-2", [{ base: "atomaton/issue-290", head: tip }]),
          noPullRequestsFrom("atomaton/issue-290"),
          // The first round's branch was deleted, and its work went to the base branch.
          { ...pullRequestsFrom("atomaton/issue-12", [{ base: "main", head: "a1b2c3" }]), notMatch: ["issue-12-2"] },
          { match: ["api", "git/refs"], stdout: "" },
        ],
      });
      expect(value.base).toBe("atomaton/issue-290");
      expect(createsBranch(ghCalls)).toBe(false);
    } finally {
      rmSync(root, { recursive: true, force: true, maxRetries: 5 });
    }
  });
});

describe("branch-placement.ts startOf", () => {
  const startOfIssue1 = `process.stdout.write(JSON.stringify(placement.startOf(placement.cutPlanOf("o/r", 1))));`;
  const NO_CREATE: FakeGhRule = { match: ["api", "git/refs"], stdout: "" };

  test("a parent with a branch is the start", () => {
    const { root, work } = makeRemote(["atomaton/issue-12"]);
    try {
      const { value, ghCalls } = run<unknown>(startOfIssue1, work, {
        rules: [...SUB_ISSUE, ownsBranches(12, ["atomaton/issue-12"]), noPullRequestsFrom("atomaton/issue-12"), NO_CREATE],
      });
      expect(value).toEqual({ kind: "branch", name: "atomaton/issue-12" });
      expect(createsBranch(ghCalls)).toBe(false);
    } finally {
      rmSync(root, { recursive: true, force: true, maxRetries: 5 });
    }
  });

  test("a parent that never committed starts at its own parent's branch", () => {
    const { root, work } = makeRemote(["atomaton/issue-13"]);
    try {
      const { value, ghCalls } = run<unknown>(startOfIssue1, work, {
        rules: [
          parentOf(1, 12),
          parentOf(12, 13),
          parentOf(13, null),
          ownsBranches(12),
          noPullRequestsFrom("atomaton/issue-12"),
          ownsBranches(13, ["atomaton/issue-13"]),
          noPullRequestsFrom("atomaton/issue-13"),
          NO_CREATE,
        ],
      });
      expect(value).toEqual({ kind: "branch", name: "atomaton/issue-13" });
      expect(createsBranch(ghCalls)).toBe(false);
    } finally {
      rmSync(root, { recursive: true, force: true, maxRetries: 5 });
    }
  });

  test("a root starts at the base", () => {
    const { root, work } = makeRemote();
    try {
      const { value, ghCalls } = run<unknown>(startOfIssue1, work, { rules: [parentOf(1, null), NO_CREATE] });
      expect(value).toEqual({ kind: "base" });
      expect(createsBranch(ghCalls)).toBe(false);
    } finally {
      rmSync(root, { recursive: true, force: true, maxRetries: 5 });
    }
  });

  test("a parent whose work reached the base starts at the base", () => {
    const { root, work } = makeRemote();
    try {
      const { value, ghCalls } = run<unknown>(startOfIssue1, work, {
        rules: [...SUB_ISSUE, ownsBranches(12), pullRequestsFrom("atomaton/issue-12", [{ base: "main", head: "a1b2c3" }]), NO_CREATE],
      });
      expect(value).toEqual({ kind: "base" });
      expect(createsBranch(ghCalls)).toBe(false);
    } finally {
      rmSync(root, { recursive: true, force: true, maxRetries: 5 });
    }
  });

  test("an unreadable parent is unknown", () => {
    const { root, work } = makeRemote();
    try {
      const { value, ghCalls } = run<{ kind: string }>(startOfIssue1, work, {
        rules: [{ match: ["graphql", "n1: issueOrPullRequest(number: 1)"], code: 1, stdout: "" }, NO_CREATE],
      });
      expect(value.kind).toBe("unknown");
      expect(createsBranch(ghCalls)).toBe(false);
    } finally {
      rmSync(root, { recursive: true, force: true, maxRetries: 5 });
    }
  });
});

/**
 * #1483. A run that starts detached on its parent's tip works on the parent's tree, so the
 * branch cut at commit time carries its edits over without a conflict — even though `main`
 * has since changed the same file.
 */
describe("branchForCommit after a detached start on the parent's tip", () => {
  test("cuts atomaton/issue-N on the parent, keeping an edit to a file main and the parent differ on", () => {
    const { root, seed, work } = makeRemote(["atomaton/issue-12"]);
    try {
      git(seed, "checkout", "atomaton/issue-12");
      writeFileSync(join(seed, "value.txt"), "parent\n");
      git(seed, "commit", "-am", "the parent's change");
      git(seed, "push", "origin", "atomaton/issue-12");
      const parentTip = git(seed, "rev-parse", "HEAD");
      git(seed, "checkout", "main");
      writeFileSync(join(seed, "value.txt"), "main\n");
      git(seed, "commit", "-am", "main moved on");
      git(seed, "push", "origin", "main");

      git(work, "config", "user.name", "Atomaton Test");
      git(work, "config", "user.email", "atomaton@example.com");
      git(work, "fetch", "origin");
      git(work, "checkout", "--detach", "refs/remotes/origin/atomaton/issue-12");
      writeFileSync(join(work, "value.txt"), "child\n");

      const body = `process.stdout.write(JSON.stringify({ branch: placement.branchForCommit("o/r") }));`;
      const { value } = run<{ branch: string; threw?: string }>(body, work, {
        rules: [...SUB_ISSUE, ownsBranches(12, ["atomaton/issue-12"]), noPullRequestsFrom("atomaton/issue-12"), branchList(1, [], ["issue-12"])],
        env: { TYPE: "issue", NUMBER: "1" },
      });

      expect(value.threw).toBeUndefined();
      expect(value.branch).toBe("atomaton/issue-1");
      expect(git(work, "rev-parse", "--abbrev-ref", "HEAD")).toBe("atomaton/issue-1");
      expect(git(work, "rev-parse", "HEAD")).toBe(parentTip);
      expect(git(work, "status", "--porcelain")).toBe("M value.txt");
      expect(readFileSync(join(work, "value.txt"), "utf8")).toBe("child\n");
    } finally {
      rmSync(root, { recursive: true, force: true, maxRetries: 5 });
    }
  });
});

/**
 * The close gate's one question (#1760): is any of the issue's own branches still on the
 * remote. Pull requests are not asked, and a read that fails counts as "still there".
 */
describe("remaining-branches.ts remainingIssueBranches", () => {
  type Remaining = { branches: string[]; remains: boolean; unreadable?: string };
  const ask = (rules: Rules): Remaining => {
    const { root, work } = makeRemote();
    try {
      const body = `process.stdout.write(JSON.stringify(remaining.remainingIssueBranches("o/r", 12)));`;
      return run<Remaining>(body, work, { rules }).value;
    } finally {
      rmSync(root, { recursive: true, force: true, maxRetries: 5 });
    }
  };

  test("a branch still on the remote holds the close, and every ordinal is listed", () => {
    const read = ask([ownsBranches(12, ["atomaton/issue-12", "atomaton/issue-12-2"])]);
    expect(read.remains).toBe(true);
    expect(read.branches).toEqual(["atomaton/issue-12", "atomaton/issue-12-2"]);
  });

  test("no branch left lets the close through", () => {
    expect(ask([ownsBranches(12)])).toEqual({ branches: [], remains: false });
  });

  test("another issue's branch does not hold the close", () => {
    const read = ask([ownsBranches(12, ["atomaton/issue-123"])]);
    expect(read.remains).toBe(false);
  });

  test("a list that cannot be read holds the close", () => {
    // A refusal no retry clears, so the read gives up at once.
    const read = ask([{ match: ["matching-refs"], code: 1, stdout: "", stderr: "HTTP 403" }]);
    expect(read.remains).toBe(true);
    expect(read.branches).toEqual([]);
    expect(read.unreadable).toContain("HTTP 403");
  });

  test("one transient failure of the list is read again", () => {
    const read = ask([
      { match: ["matching-refs"], attempt: 1, code: 1, stdout: "", stderr: "HTTP 502" },
      ownsBranches(12, ["atomaton/issue-12"]),
    ]);
    expect(read).toEqual({ branches: ["atomaton/issue-12"], remains: true });
  });
});
