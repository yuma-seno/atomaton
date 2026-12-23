import { afterAll, beforeAll, describe, expect, test } from "bun:test";
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { hermeticEnv, runWithFakeGh, scriptPath, type FakeGhRule } from "./testing/harness.ts";

/**
 * The script end to end: a real `atomaton-data` to read, a fake `gh` to answer about the
 * issues, and `--dry-run` so nothing is pushed.
 *
 * A unit test of `domain/machinery/atomaton-data-pruning.ts` checks the decision and can never see
 * what this does — whether the file asks GitHub the right question at all. It exists
 * because it did not: the first version built a `gh` argv without `api`, and every run
 * died with `unknown command "repos/…"`. Typecheck cannot see a wrong string in a variadic
 * `...string[]`, and the failure only appeared when an issue was closed in production.
 *
 * The repository is built here rather than borrowed from the checkout, because a test
 * that reads the real `atomaton-data` would depend on what that branch happens to hold and
 * on the network being there.
 */
/** The lookup's answer for the issues the store holds files for: #1 open, #2 and #3 closed. */
const ISSUES = JSON.stringify({
  data: {
    repository: {
      n1: { __typename: "Issue", state: "OPEN" },
      n2: { __typename: "Issue", state: "CLOSED" },
      n3: { __typename: "Issue", state: "CLOSED" },
    },
  },
});
const LOOKUP = { match: ["api", "graphql"], stdout: ISSUES };

let repo: string;

function git(cwd: string, ...args: string[]): void {
  execFileSync("git", args, { cwd, stdio: "pipe", env: hermeticEnv() });
}

beforeAll(() => {
  // One directory serving as both the checkout and its own `origin`, which is all the
  // script needs: it fetches `origin/atomaton-data` and lists it.
  repo = mkdtempSync(join(tmpdir(), "atomaton-prune-test-"));
  git(repo, "init", "--quiet", "--initial-branch=atomaton-data");
  git(repo, "config", "user.email", "test@example.com");
  git(repo, "config", "user.name", "Test");
  for (const path of [
    "sessions/issue-2/engineer.json",
    "workspace/issue-1/notes.md",
    "workspace/issue-2/probe/check.sh",
    "workspace/issue-3/scratch.txt",
    "search/issue-index.json",
  ]) {
    mkdirSync(join(repo, path, ".."), { recursive: true });
    writeFileSync(join(repo, path), "{}");
  }
  git(repo, "add", "--all");
  git(repo, "commit", "--quiet", "-m", "seed");
  git(repo, "remote", "add", "origin", repo);
  git(repo, "fetch", "--quiet", "origin", "atomaton-data");
});

afterAll(() => {
  rmSync(repo, { recursive: true, force: true });
});

function run(rules: FakeGhRule[]) {
  // `running` is read from the thread now, not the `atomaton/in-progress` label, so
  // every run needs the comment reads answered. They go FIRST: a broader `["api", ...]`
  // rule a caller passes matches `issues/3/comments` too, and rules are first-match.
  //
  // A closed issue a run is still working on -- a dispatch marker is the last
  // turn-changing event, so `runInFlight` says yes and its files are left alone.
  // The case is #3's.
  const comments: FakeGhRule[] = [
    {
      match: ["api", "issues/3/comments"],
      stdout: JSON.stringify([{ id: 1, body: "<!-- atomaton:dispatch=engineer -->", user: { type: "Bot" } }]),
    },
    { match: ["api", "issues/1/comments"], stdout: "[]" },
    { match: ["api", "issues/2/comments"], stdout: "[]" },
  ];
  return runWithFakeGh(scriptPath("prune-atomaton-data.ts"), ["--repo", "acme/widgets", "--dry-run"], {
    rules: [...comments, ...rules],
    cwd: repo,
    // git work happens in the temp repository above; `config.yaml` is read from the
    // real checkout, which is what `ATOMATON_MACHINERY_ROOT` exists to separate. Without
    // it the label lookup reads the temp directory and throws on a file that is not
    // there -- the script's own resolution, exercised rather than stubbed.
    env: { ATOMATON_MACHINERY_ROOT: process.cwd() },
  });
}

describe("prune-atomaton-data.ts", () => {
  /**
   * One lookup, about the issues the store holds files for and nothing else. The listing of
   * every issue the repository has grew with the repository — forty-odd requests at two
   * thousand issues — to answer for a store of a few dozen.
   */
  test("asks about the issues it stores, in one lookup, the way gh expects to be asked", () => {
    const calls = run([LOOKUP]).ghCalls;
    const lookups = calls.filter((argv) => argv.includes("graphql"));
    expect(lookups).toHaveLength(1);
    // The bug this file exists for: without `api`, gh reads the rest as a subcommand.
    expect(lookups[0]?.[0]).toBe("api");
    const query = lookups[0]?.join(" ") ?? "";
    for (const n of [1, 2, 3]) expect(query).toContain(`n${n}: issueOrPullRequest(number: ${n})`);
    // The search index is not an issue's file, so it is not asked about.
    expect(query.match(/issueOrPullRequest/g)).toHaveLength(3);
    expect(calls.some((argv) => argv.some((part) => part.includes("state=")))).toBe(false);
  });

  // A number that no longer resolves to an issue is not evidence that its work is over.
  test("keeps the files of a number the lookup does not resolve", () => {
    const gone = JSON.stringify({
      data: { repository: { n1: { __typename: "Issue", state: "OPEN" }, n2: null, n3: { __typename: "Issue", state: "CLOSED" } } },
      errors: [{ type: "NOT_FOUND", path: ["repository", "n2"] }],
    });
    const printed = run([{ match: ["api", "graphql"], stdout: gone, code: 1 }]).stderr;
    expect(printed).toContain("#2 could not be read");
    expect(printed).not.toContain("workspace/issue-2/probe/check.sh");
  });

  test("takes the closed issue, leaves the open one and the one still running", () => {
    const printed = run([LOOKUP]).stderr;
    expect(printed).toContain("workspace/issue-2/probe/check.sh");
    expect(printed).not.toContain("workspace/issue-1/notes.md");
    expect(printed).not.toContain("workspace/issue-3/scratch.txt");
  });

  /**
   * End to end, because this is the property that was briefly untrue in production:
   * 102 sessions were deleted before being restored the same day. They are the only
   * measurement substrate this project has, and they compress to 4.7 MB.
   */
  test("never takes a session, whatever its issue says", () => {
    const printed = run([LOOKUP]).stderr;
    expect(printed).not.toContain("sessions/");
  });

  /** Regenerable, owned by nobody, and named `issue-index.json`. */
  test("never reaches the search index", () => {
    expect(run([LOOKUP]).stderr).not.toContain("search/");
  });

  /**
   * A dry run is a dry run. If this ever pushed, it would do so against a branch whose
   * sessions live jobs are writing.
   */
  test("--dry-run pushes nothing", () => {
    const before = execFileSync("git", ["rev-parse", "atomaton-data"], { cwd: repo, encoding: "utf8" });
    run([LOOKUP]);
    const after = execFileSync("git", ["rev-parse", "atomaton-data"], { cwd: repo, encoding: "utf8" });
    expect(after).toBe(before);
  });
});
