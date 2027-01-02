/**
 * checkout-branch.test.ts — the two checkouts a run does before the branch is its own,
 * run against a real remote.
 *
 * ## Why both scripts here
 *
 * They are one decision seen from two entrances: `resolve-issue-branch.ts` and
 * `resolve-pr-branch.ts` answer WHICH branch, and these two check it out. They share the
 * fixture — a bare remote, a clone, and a detached commit — so they are measured against
 * the same repository rather than two approximations of one.
 *
 * ## Why a real git repository, and not a stub
 *
 * The question is what `git fetch`, `git checkout -B` and `git rev-parse` then say, and a
 * stub would only assert this test's idea of that. The defect behind #301 in particular is
 * a question about WHICH COMMIT a checkout ends up on: `actions/checkout` snapshots
 * `refs/pull/N/head` at job start, and the fix was to re-label the tip fetched by the step
 * rather than that snapshot. The fixture reproduces exactly that: a clone detached one
 * commit behind its remote, which the script must land one commit ahead of.
 *
 * `hermeticEnv()` is what the harness gives every test that spawns a child: no `GIT_DIR`
 * or `ATOMATON_MACHINERY_ROOT` from the run that is testing, so a `git` here cannot write
 * to the checkout.
 */
import { describe, expect, test } from "bun:test";
import { execFileSync, spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { makeOriginFlaky } from "./testing/flaky-remote.ts";
import { hermeticEnv, parseGithubOutput, scriptPath, repositoryAt, serveAsRepository } from "./testing/harness.ts";

function git(cwd: string, ...args: string[]): string {
  return execFileSync("git", args, { cwd, encoding: "utf8", env: hermeticEnv() }).trim();
}

interface Fixture {
  /** The directory to remove when the test is done. */
  readonly root: string;
  /** The clone the script runs in. */
  readonly work: string;
  /** `main` as it was, and as it is now: the second is what a fetch must find. */
  readonly stale: string;
  readonly tip: string;
}

/**
 * A remote with `branches`, and a clone of it detached at `main`'s FIRST commit.
 *
 * `seed` is where the commits are made and pushed from; `work` is a clone of the bare
 * remote, so its `origin` is a real one and its `refs/remotes/origin/…` start where a
 * real checkout's would.
 */
function makeFixture(branches: readonly string[]): Fixture {
  const root = mkdtempSync(join(tmpdir(), "atomaton-checkout-"));
  const remote = join(root, "remote.git");
  const seed = join(root, "seed");
  git(root, "init", "--bare", "--initial-branch=main", remote);
  serveAsRepository(root, remote);
  git(root, "init", "--initial-branch=main", seed);
  git(seed, "config", "user.name", "Atomaton Test");
  git(seed, "config", "user.email", "atomaton@example.com");
  git(seed, "remote", "add", "origin", remote);

  writeFileSync(join(seed, "value.txt"), "one\n");
  git(seed, "add", "value.txt");
  git(seed, "commit", "-m", "the commit a job-start snapshot would hold");
  const stale = git(seed, "rev-parse", "HEAD");
  git(seed, "push", "-u", "origin", "main");

  writeFileSync(join(seed, "value.txt"), "two\n");
  git(seed, "commit", "-am", "the commit that landed while the job was starting");
  const tip = git(seed, "rev-parse", "HEAD");
  git(seed, "push", "origin", "main");

  for (const branch of branches) {
    if (branch === "main") continue;
    git(seed, "branch", branch);
    git(seed, "push", "origin", branch);
  }

  const work = join(root, "work");
  git(root, "clone", remote, work);
  // The state `actions/checkout` leaves a pull request run in: detached at the pull head
  // as it was when the job started, one commit behind what `origin` holds now.
  git(work, "checkout", "--detach", stale);
  return { root, work, stale, tip };
}

interface Run {
  readonly status: number | null;
  readonly stdout: string;
  readonly stderr: string;
  /** What the script wrote to `$GITHUB_ENV`, which is how `BRANCH` reaches later steps. */
  readonly env: Record<string, string>;
}

/** Run one script the way its step does: from the checkout, with these variables. */
function run(script: string, fixture: Fixture, env: Record<string, string>): Run {
  const dir = mkdtempSync(join(tmpdir(), "atomaton-checkout-env-"));
  const githubEnv = join(dir, "github_env");
  writeFileSync(githubEnv, "");
  try {
    const result = spawnSync("bun", ["run", scriptPath(script)], {
      encoding: "utf8",
      cwd: fixture.work,
      // Empty for the variables a caller does not set, so a value left in this run's own
      // environment cannot answer for the script.
      env: { ...hermeticEnv(), ATOMATON_PAUSE_CAP_MS: "0", BRANCH_NAME: "", STACK_BRANCH: "", BASE_BRANCH: "", GITHUB_ENV: githubEnv, ...repositoryAt(fixture.root), ...env },
    });
    return {
      status: result.status,
      stdout: result.stdout ?? "",
      stderr: result.stderr ?? "",
      env: parseGithubOutput(readFileSync(githubEnv, "utf8")),
    };
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

/** The commit the checkout is on, and the branch name git gives it. */
function head(fixture: Fixture): { commit: string; branch: string } {
  return {
    commit: git(fixture.work, "rev-parse", "HEAD"),
    branch: git(fixture.work, "rev-parse", "--abbrev-ref", "HEAD"),
  };
}

describe("the branch a `pr` run pushes to", () => {
  test("re-labels the tip this step fetched, not the commit the job started on (#301)", () => {
    const fixture = makeFixture(["main"]);
    try {
      const result = run("checkout-pr-branch.ts", fixture, { BRANCH_NAME: "main" });

      expect(result.status, "a run that cannot push is worse than one that says so").toBe(0);
      expect(head(fixture).branch, "git is on a branch, not detached").toBe("main");
      expect(head(fixture).commit, "the fetched tip, not the job-start snapshot").toBe(fixture.tip);
      expect(result.env.BRANCH, "and later steps read the branch to push to").toBe("main");
      expect(result.stdout).toContain("on the pull request's head branch: main");
    } finally {
      rmSync(fixture.root, { recursive: true, force: true });
    }
  });

  test("with no branch resolved it stays detached and says so", () => {
    const fixture = makeFixture(["main"]);
    try {
      const result = run("checkout-pr-branch.ts", fixture, {});

      expect(result.status).toBe(0);
      expect(result.env.BRANCH, "nothing is published for a run with no branch").toBeUndefined();
      expect(result.stdout).toContain("this run stays on the detached checkout");
      expect(head(fixture).commit, "the checkout is left where it was").toBe(fixture.stale);
    } finally {
      rmSync(fixture.root, { recursive: true, force: true });
    }
  });

  /** Detached, the agent would work to the end and only then find `commit_and_push` refused. */
  test("a branch that cannot be fetched fails the step and records why", () => {
    const fixture = makeFixture(["main"]);
    try {
      const result = run("checkout-pr-branch.ts", fixture, { BRANCH_NAME: "atomaton/issue-9" });

      expect(result.status).toBe(1);
      expect(result.stderr).toContain("::error::could not fetch atomaton/issue-9");
      expect(result.env.ATOMATON_SETUP_FAILURE).toContain("could not fetch atomaton/issue-9");
      expect(result.env.BRANCH).toBeUndefined();
    } finally {
      rmSync(fixture.root, { recursive: true, force: true });
    }
  });

  test("a branch that cannot be checked out fails the step", () => {
    const fixture = makeFixture(["main"]);
    try {
      writeFileSync(join(fixture.work, "value.txt"), "a local change the checkout would overwrite\n");
      const result = run("checkout-pr-branch.ts", fixture, { BRANCH_NAME: "main" });

      expect(result.status).toBe(1);
      expect(result.stderr).toContain("::error::could not check out main");
    } finally {
      rmSync(fixture.root, { recursive: true, force: true });
    }
  });

  test("a fetch that fails transiently twice is retried", () => {
    const fixture = makeFixture(["main"]);
    try {
      const flaky = makeOriginFlaky(fixture.root, join(fixture.root, "remote.git"), 2);
      const result = run("checkout-pr-branch.ts", fixture, { BRANCH_NAME: "main", ...flaky });

      expect(result.env.BRANCH).toBe("main");
      expect(head(fixture).commit).toBe(fixture.tip);
    } finally {
      rmSync(fixture.root, { recursive: true, force: true });
    }
  });
});

describe("the branch an `issue` run starts from", () => {
  test("a resumed branch is checked out and published", () => {
    const fixture = makeFixture(["atomaton/issue-9"]);
    try {
      const result = run("checkout-issue-branch.ts", fixture, { BRANCH_NAME: "atomaton/issue-9" });

      expect(result.status).toBe(0);
      expect(head(fixture).branch).toBe("atomaton/issue-9");
      expect(result.env.BRANCH).toBe("atomaton/issue-9");
    } finally {
      rmSync(fixture.root, { recursive: true, force: true });
    }
  });

  /**
   * The base is where a run starts, not a branch it works on: publishing it would make
   * `create_pr` open a pull request from the base onto itself.
   */
  test("the base branch is checked out without being published as BRANCH", () => {
    const fixture = makeFixture(["main"]);
    try {
      const result = run("checkout-issue-branch.ts", fixture, { BASE_BRANCH: "main" });

      expect(result.status).toBe(0);
      expect(head(fixture).branch, "on the base").toBe("main");
      expect(result.env.BRANCH, "but nothing for `create_pr` to read").toBeUndefined();
    } finally {
      rmSync(fixture.root, { recursive: true, force: true });
    }
  });

  /**
   * The #1483 shape: the parent's branch is behind `main`, and the child must work on the
   * parent's tree. Detached, so `branchForCommit` cuts `atomaton/issue-N` from it instead of
   * pushing the child's commits onto the parent.
   */
  test("a stacked start is detached on the parent's tip and publishes no BRANCH", () => {
    const fixture = makeFixture(["atomaton/issue-9"]);
    try {
      const result = run("checkout-issue-branch.ts", fixture, { STACK_BRANCH: "atomaton/issue-9", BASE_BRANCH: "main" });

      expect(result.status).toBe(0);
      expect(head(fixture).branch).toBe("HEAD");
      expect(head(fixture).commit).toBe(git(fixture.work, "rev-parse", "refs/remotes/origin/atomaton/issue-9"));
      expect(result.env.BRANCH).toBeUndefined();
    } finally {
      rmSync(fixture.root, { recursive: true, force: true });
    }
  });

  test("a sub-issue starts on a parent branch that conflicts with main, and origin is left alone", () => {
    const fixture = makeFixture(["atomaton/issue-9"]);
    try {
      const seed = join(fixture.root, "seed");
      for (const branch of ["atomaton/issue-9", "main"]) {
        git(seed, "checkout", branch);
        writeFileSync(join(seed, "value.txt"), `${branch}\n`);
        git(seed, "commit", "-am", `diverge ${branch}`);
        git(seed, "push", "origin", branch);
      }
      const before = git(fixture.work, "ls-remote", "origin");

      const result = run("checkout-issue-branch.ts", fixture, { STACK_BRANCH: "atomaton/issue-9", BASE_BRANCH: "main" });

      expect(result.status).toBe(0);
      expect(head(fixture).commit).toBe(git(seed, "rev-parse", "atomaton/issue-9"));
      expect(git(fixture.work, "ls-remote", "origin")).toBe(before);
    } finally {
      rmSync(fixture.root, { recursive: true, force: true });
    }
  });

  test("a resume wins over the base, so a run never re-starts on the base", () => {
    const fixture = makeFixture(["atomaton/issue-9"]);
    try {
      const result = run("checkout-issue-branch.ts", fixture, {
        BRANCH_NAME: "atomaton/issue-9",
        BASE_BRANCH: "main",
      });

      expect(head(fixture).branch).toBe("atomaton/issue-9");
      expect(result.env.BRANCH).toBe("atomaton/issue-9");
    } finally {
      rmSync(fixture.root, { recursive: true, force: true });
    }
  });

  test("with neither, the run stays where it is and nothing is published", () => {
    const fixture = makeFixture(["main"]);
    try {
      const result = run("checkout-issue-branch.ts", fixture, {});

      expect(result.status).toBe(0);
      expect(result.env.BRANCH).toBeUndefined();
      expect(head(fixture).commit, "the checkout is left where it was").toBe(fixture.stale);
    } finally {
      rmSync(fixture.root, { recursive: true, force: true });
    }
  });

  /**
   * The issue path is not best effort: a branch that was resolved and cannot be fetched
   * means the run's own branch is not there, and starting the agent on a tree that is not
   * it would put its commits somewhere nobody asked for.
   */
  test("a resolved branch that origin does not have fails the step", () => {
    const fixture = makeFixture(["main"]);
    try {
      const result = run("checkout-issue-branch.ts", fixture, { BRANCH_NAME: "atomaton/issue-9" });

      expect(result.status).toBe(1);
      expect(result.stderr).toContain("::error::could not fetch atomaton/issue-9");
      expect(result.env.BRANCH, "published before the fetch, as the step always did").toBe("atomaton/issue-9");
    } finally {
      rmSync(fixture.root, { recursive: true, force: true });
    }
  });

  test("a fetch that fails transiently is retried", () => {
    const fixture = makeFixture(["atomaton/issue-9"]);
    try {
      const flaky = makeOriginFlaky(fixture.root, join(fixture.root, "remote.git"), 1);
      const result = run("checkout-issue-branch.ts", fixture, { BRANCH_NAME: "atomaton/issue-9", ...flaky });

      expect(result.status).toBe(0);
      expect(head(fixture).branch).toBe("atomaton/issue-9");
    } finally {
      rmSync(fixture.root, { recursive: true, force: true });
    }
  });
});
