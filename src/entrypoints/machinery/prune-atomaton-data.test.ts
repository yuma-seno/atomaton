import { afterAll, beforeAll, describe, expect, test } from "bun:test";
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { hermeticEnv, nodeThreadRule, repositoryAt, runWithFakeGh, scriptPath, serveAsRepository, type FakeGhRule } from "./testing/harness.ts";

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

/**
 * A store holding `paths`: one directory serving as both the checkout and its own
 * `origin`, which is all the script needs -- it fetches `origin/atomaton-data` and lists it.
 */
function seedStore(paths: readonly string[]): string {
  const dir = mkdtempSync(join(tmpdir(), "atomaton-prune-test-"));
  git(dir, "init", "--quiet", "--initial-branch=atomaton-data");
  git(dir, "config", "user.email", "test@example.com");
  git(dir, "config", "user.name", "Test");
  for (const path of paths) {
    mkdirSync(join(dir, path, ".."), { recursive: true });
    writeFileSync(join(dir, path), "{}");
  }
  git(dir, "add", "--all");
  git(dir, "commit", "--quiet", "-m", "seed");
  git(dir, "remote", "add", "origin", dir);
  serveAsRepository(dir, dir);
  git(dir, "fetch", "--quiet", "origin", "atomaton-data");
  return dir;
}

beforeAll(() => {
  repo = seedStore([
    "sessions/issue-2/engineer.json",
    "workspace/issue-1/notes.md",
    "workspace/issue-2/probe/check.sh",
    "workspace/issue-3/scratch.txt",
    "search/issue-index.json",
  ]);
});

afterAll(() => {
  rmSync(repo, { recursive: true, force: true });
});

/** `first` answers before the idle threads do. */
function run(rules: FakeGhRule[], cwd = repo, first: FakeGhRule[] = []) {
  // A closed issue is left alone only while a run is alive on it, and #3 is that case: its
  // claim's run is still going. The thread reads go before the caller's `rules`, because a
  // broader `["api", ...]` rule would match them too and rules are first-match.
  const bot = { type: "Bot" };
  const working = [
    { id: 1, body: "<!-- atomaton:dispatch=engineer -->", user: bot },
    { id: 2, body: "<!-- atomaton:took=1 run=8 -->", user: bot },
  ];
  const comments: FakeGhRule[] = [
    nodeThreadRule(3, working, { closed: true }),
    nodeThreadRule(2, [], { closed: true }),
    { match: ["api", "issues/3/comments"], stdout: JSON.stringify(working) },
    { match: ["api", "issues/1/comments"], stdout: "[]" },
    { match: ["api", "issues/2/comments"], stdout: "[]" },
    { match: ["actions/runs/8"], stdout: JSON.stringify({ status: "in_progress" }) },
  ];
  return runWithFakeGh(scriptPath("prune-atomaton-data.ts"), ["--repo", "acme/widgets", "--dry-run"], {
    rules: [...first, ...comments, ...rules],
    cwd,
    // git work happens in the temp repository above; `config.yaml` is read from the
    // real checkout, which is what `ATOMATON_MACHINERY_ROOT` exists to separate. Without
    // it the label lookup reads the temp directory and throws on a file that is not
    // there -- the script's own resolution, exercised rather than stubbed.
    env: { ATOMATON_MACHINERY_ROOT: process.cwd(), ...repositoryAt(cwd) },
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
    // The threads of the closed ones are read over GraphQL too; only the state lookup is counted.
    const lookups = calls.filter((argv) => argv.includes("graphql") && !argv.some((part) => part.includes("query NodeThread")));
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

  test("keeps the files of an unfinished sub-issue, which is picked up again", () => {
    const abandoned = JSON.stringify({
      data: {
        repository: {
          n1: { __typename: "Issue", state: "OPEN" },
          n2: { __typename: "Issue", state: "CLOSED", stateReason: "NOT_PLANNED" },
          n3: { __typename: "Issue", state: "CLOSED" },
        },
      },
    });
    const lookup = { match: ["api", "graphql"], stdout: abandoned };
    expect(run([lookup]).stderr).toContain("workspace/issue-2/probe/check.sh");

    const marked = {
      match: ["api", "issues/2/comments"],
      stdout: JSON.stringify([{ id: 1, body: "<!-- atomaton:unfinished=20 -->", user: { type: "Bot" } }]),
    };
    // Ahead of the empty thread `run` answers for #2.
    const printed = runWithFakeGh(scriptPath("prune-atomaton-data.ts"), ["--repo", "acme/widgets", "--dry-run"], {
      rules: [marked, { match: ["api", "comments"], stdout: "[]" }, lookup],
      cwd: repo,
      env: { ATOMATON_MACHINERY_ROOT: process.cwd(), ...repositoryAt(repo) },
    }).stderr;
    expect(printed).not.toContain("workspace/issue-2/probe/check.sh");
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

/**
 * A store holding files for more issues than one lookup asks about. Every number has to
 * be asked about somewhere: a number left out is never read, so its files are kept for
 * good -- the old listing reached every issue, and this must not quietly reach fewer.
 */
describe("prune-atomaton-data.ts, a store past one lookup", () => {
  const STORED = 101;
  let big: string;

  beforeAll(() => {
    big = seedStore([
      ...Array.from({ length: STORED }, (_, i) => `workspace/issue-${i + 1}/notes.md`),
      // Past GraphQL's `Int`: no issue has it, and asking would fail the lookup it is in.
      "workspace/issue-2147483648/notes.md",
    ]);
  });

  afterAll(() => {
    rmSync(big, { recursive: true, force: true });
  });

  test("asks about every stored number, a hundred to a lookup", () => {
    const empty = JSON.stringify({ data: { repository: {} } });
    const lookups = run([{ match: ["api", "graphql"], stdout: empty }], big).ghCalls.filter((argv) => argv.includes("graphql"));
    expect(lookups).toHaveLength(2);
    const asked = lookups.map((argv) => [...argv.join(" ").matchAll(/issueOrPullRequest\(number: (\d+)\)/g)].map((m) => Number(m[1])));
    for (const one of asked) expect(one.length).toBeLessThanOrEqual(100);
    expect(asked.flat().sort((a, b) => a - b)).toEqual(Array.from({ length: STORED }, (_, i) => i + 1));
  });
});

/** A closed issue is kept only while a run is alive on it, whatever its thread still records. */
describe("prune-atomaton-data.ts, a closed issue whose thread records something unfinished", () => {
  const asked = { id: 1, body: "<!-- atomaton:dispatch=engineer -->", user: { type: "Bot" } };
  const claimed = { id: 2, body: "<!-- atomaton:took=1 run=7 -->", user: { type: "Bot" } };

  /** #2's thread on both reads that can ask for it. */
  const threadOfTwo = (comments: (typeof asked)[]): FakeGhRule[] => [
    nodeThreadRule(2, comments, { closed: true }),
    { match: ["api", "issues/2/comments"], stdout: JSON.stringify(comments) },
  ];

  test("takes the files when the request was never taken up", () => {
    expect(run([LOOKUP], repo, threadOfTwo([asked])).stderr).toContain("workspace/issue-2/probe/check.sh");
  });

  test("takes the files once the run that claimed it has finished, and not while it is alive", () => {
    const withRun = (status: string) =>
      run([LOOKUP], repo, [...threadOfTwo([asked, claimed]), { match: ["actions/runs/7"], stdout: JSON.stringify({ status }) }]).stderr;
    expect(withRun("completed")).toContain("workspace/issue-2/probe/check.sh");
    expect(withRun("in_progress")).not.toContain("workspace/issue-2/probe/check.sh");
  });
});

/** The path that pushes: what is left on the branch, and what it cost to decide. */
describe("prune-atomaton-data.ts, deleting", () => {
  let store: string;

  const show = (...args: string[]) => execFileSync("git", args, { cwd: store, encoding: "utf8" });

  beforeAll(() => {
    store = seedStore(["workspace/issue-2/notes.md", "workspace/issue-3/notes.md"]);
    // The store is its own `origin`, and git refuses a push onto a checked-out branch.
    git(store, "checkout", "--quiet", "--detach");
  });

  afterAll(() => {
    rmSync(store, { recursive: true, force: true });
  });

  test("reads the threads once, and names in the commit only what it deleted", () => {
    const bot = { type: "Bot" };
    const working = [
      { id: 1, body: "<!-- atomaton:dispatch=engineer -->", user: bot },
      { id: 2, body: "<!-- atomaton:took=1 run=8 -->", user: bot },
    ];
    const { ghCalls } = runWithFakeGh(scriptPath("prune-atomaton-data.ts"), ["--repo", "acme/widgets"], {
      rules: [
        nodeThreadRule(2, [], { closed: true }),
        nodeThreadRule(3, working, { closed: true }),
        { match: ["actions/runs/8"], stdout: JSON.stringify({ status: "in_progress" }) },
        LOOKUP,
      ],
      cwd: store,
      env: { ATOMATON_MACHINERY_ROOT: process.cwd(), ...repositoryAt(store) },
    });

    expect(show("ls-tree", "-r", "--name-only", "atomaton-data").trim()).toBe("workspace/issue-3/notes.md");
    expect(show("log", "-1", "--format=%s", "atomaton-data").trim()).toBe("atomaton: prune 1 file from closed issues (#2)");
    expect(ghCalls.filter((argv) => argv.some((part) => part.includes("query NodeThread")))).toHaveLength(1);
  });
});
