/**
 * verify-followed-definitions.test.ts — the second stage's runner, and the two rules it must
 * not break: nothing that is not a verdict about the definitions may read as one, and the
 * program that reaches a verdict is the one the first stage proved.
 *
 * ## Why the second rule is a rule
 *
 * The first stage compares the OVERWRITE COMMIT's machinery with the release asset. The
 * branch's head is not that tree — the follow-up commits sit on top of it — so a stage that
 * ran the head's copy of the verifier would let the pull request choose its own judge. Write
 * an entry that empties the report and exits 0, and every tree is consistent. The tests below
 * build exactly that: an overwrite commit whose verifier finds a problem, and a head that
 * rewrote it into one that finds none.
 *
 * The runner therefore extracts the entry from the overwrite commit and runs it with `cwd`
 * set there, which also takes `bunfig.toml` and `.env` at the head's root out of the
 * decision: nothing in the tree under judgement decides what tooling the verifier is.
 */
import { afterEach, beforeEach, describe, expect, test } from "bun:test";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { hermeticEnv } from "./testing/harness.ts";
import { followedDefinitions, type EntryRun } from "./verify-followed-definitions.ts";

const SCRIPT = join(import.meta.dir, "verify-followed-definitions.ts");
const ENTRY = ".github/atomaton-runtime/scripts/verify-definitions.ts";

/** A verifier a release could have shipped: it answers what it was written to answer. */
function entryProgram(answer: "consistent" | "problems" | "cannot" | "crash" | "silent"): string {
  return `#!/usr/bin/env bun
import { writeFileSync } from "node:fs";
import { parseArgs } from "node:util";
const { values } = parseArgs({
  args: Bun.argv.slice(2),
  options: { root: { type: "string" }, report: { type: "string" }, "cannot-check": { type: "string" } },
});
const answer = ${JSON.stringify(answer)};
if (answer === "consistent") {
  writeFileSync(values.report ?? "", "");
  writeFileSync(values["cannot-check"] ?? "", "");
} else if (answer === "problems") {
  writeFileSync(values.report ?? "", "agent-definitions/engineer.md: no tools line\\n");
  writeFileSync(values["cannot-check"] ?? "", "");
  process.exit(1);
} else if (answer === "cannot") {
  writeFileSync(values.report ?? "", "");
  writeFileSync(values["cannot-check"] ?? "", "no config declaration for this release\\n");
  process.exit(2);
} else if (answer === "crash") {
  process.exit(9);
}
`;
}

let root = "";

beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), "atomaton-followed-"));
});

afterEach(() => {
  rmSync(root, { recursive: true, force: true });
});

/** Write a file under the test's tree, creating what it needs on the way. */
function put(path: string, content: string): void {
  mkdirSync(join(root, dirname(path)), { recursive: true });
  writeFileSync(join(root, path), content);
}

/** One git command, failing the test rather than the reader when it cannot run. */
function git(...args: string[]): string {
  const proc = Bun.spawnSync({ cmd: ["git", ...args], cwd: root, env: hermeticEnv(), stdout: "pipe", stderr: "pipe" });
  if (proc.exitCode !== 0) throw new Error(`git ${args.join(" ")}: ${proc.stderr.toString("utf8")}`);
  return proc.stdout.toString("utf8").trim();
}

function commit(message: string): string {
  git("add", "-A");
  git("-c", "user.name=test", "-c", "user.email=test@example.com", "commit", "-q", "-m", message);
  return git("rev-parse", "HEAD");
}

/** A repository whose overwrite commit carries `entry`, and whose head carries `head`. */
function repository(overwrite: string, head = overwrite): { overwrite: string; head: string } {
  git("init", "-q", "-b", "main");
  put(ENTRY, overwrite);
  put(".github/atomaton-release.json", `${JSON.stringify({ version: "v2.0.0", files: [] })}\n`);
  const at = commit("Atomaton-Overwrite: v2.0.0");
  if (head !== overwrite) {
    put(ENTRY, head);
    return { overwrite: at, head: commit("follow-up") };
  }
  return { overwrite: at, head: at };
}

/** A run that said what the test wants it to have said. */
function said(over: Partial<EntryRun>): EntryRun {
  return { status: 0, stdout: "", stderr: "", reported: "", cannotCheck: "", ...over };
}

describe("what the release's own verifier said about a tree", () => {
  test("an empty report from an exit 0 is a tree that holds together", () => {
    expect(followedDefinitions(root, ENTRY, "abc1234", () => said({})).problems).toEqual([]);
  });

  test("its problems are the problems, one per line", () => {
    const answered = followedDefinitions(root, ENTRY, "abc1234", () =>
      said({ status: 1, reported: "engineer.md names a tool no server offers\nreviewer.md has no frontmatter\n" }),
    );
    expect(answered.problems).toEqual([
      "engineer.md names a tool no server offers",
      "reviewer.md has no frontmatter",
    ]);
  });

  /**
   * Exit 2 is the answer that has to survive the trip. The program could not judge the tree,
   * and a stage that treated that as "no problems found" would report a pull request green on
   * the strength of a check that never ran (#1185 made the same distinction for the
   * deliverable check).
   */
  test("a check that could not be performed is a failure, and says why", () => {
    const answered = followedDefinitions(root, ENTRY, "abc1234", () =>
      said({ status: 2, cannotCheck: "the tools file could not be written\n" }),
    );
    expect(answered.problems).toHaveLength(1);
    expect(answered.problems[0]).toContain("could not judge this tree");
    expect(answered.problems[0]).toContain("the tools file could not be written");
  });

  test("an exit that is not the interface's is reported as what it is", () => {
    const answered = followedDefinitions(root, ENTRY, "abc1234", () => said({ status: 7, stderr: "boom", reported: null }));
    expect(answered.problems[0]).toContain("exited 7 without a verdict");
    expect(answered.problems[0]).toContain("boom");
  });

  test("an exit 0 that wrote nothing is not a pass", () => {
    const answered = followedDefinitions(root, ENTRY, "abc1234", () => said({ status: 0, reported: null }));
    expect(answered.problems).toHaveLength(1);
    expect(answered.problems[0]).toContain("without writing its answer");
  });

  test("an exit 1 that said nothing is not a pass either", () => {
    const answered = followedDefinitions(root, ENTRY, "abc1234", () => said({ status: 1, reported: "", stderr: "" }));
    expect(answered.problems[0]).toContain("without saying what it found");
  });

  test("a release that names no entry is a failure, not a tree with nothing to judge", () => {
    const answered = followedDefinitions(root, "", "abc1234", () => said({}));
    expect(answered.problems[0]).toContain("no verification entry was named");
  });

  /** No proved commit means no proved bytes, and unproved bytes are exactly what this stage
   * exists not to run. */
  test("no overwrite commit is a failure, not a run against the head's copy", () => {
    const answered = followedDefinitions(root, ENTRY, "", () => said({}));
    expect(answered.problems[0]).toContain("no overwrite commit was named");
  });

  test("bytes that could not be produced are reported rather than run", () => {
    const answered = followedDefinitions(root, ENTRY, "abc1234", () =>
      said({ refused: "the overwrite commit abc1234 is not in this clone", reported: null }),
    );
    expect(answered.problems).toEqual(["the overwrite commit abc1234 is not in this clone"]);
  });
});

describe("the runner, over a repository with an overwrite commit", () => {
  function run(args: { entry?: string; overwrite: string; report: string }): {
    code: number | null;
    report: string;
    output: string;
  } {
    const proc = Bun.spawnSync({
      cmd: [
        "bun",
        "run",
        SCRIPT,
        "--root",
        root,
        "--entry",
        args.entry ?? ENTRY,
        "--overwrite",
        args.overwrite,
        "--report",
        args.report,
      ],
      env: hermeticEnv(),
      stdout: "pipe",
      stderr: "pipe",
    });
    return {
      code: proc.exitCode,
      report: readFileSync(args.report, "utf8"),
      output: `${proc.stdout.toString("utf8")}\n${proc.stderr.toString("utf8")}`,
    };
  }

  test("the release's entry runs, and a consistent tree is exit 0 with an empty report", () => {
    const repo = repository(entryProgram("consistent"));
    const answered = run({ overwrite: repo.overwrite, report: join(root, "problems.txt") });
    expect(answered.code, answered.output).toBe(0);
    expect(answered.report).toBe("");
  });

  test("its problem is exit 1, and the line is the report", () => {
    const repo = repository(entryProgram("problems"));
    const answered = run({ overwrite: repo.overwrite, report: join(root, "problems.txt") });
    expect(answered.code, answered.output).toBe(1);
    expect(answered.report).toContain("no tools line");
  });

  /**
   * The reason the entry is extracted rather than taken from the checkout the job already
   * has. The head rewrote the verifier into one that approves everything; the verdict must
   * still be the overwrite commit's, which found a problem.
   */
  test("a head that rewrote the verifier cannot choose the verdict", () => {
    const repo = repository(entryProgram("problems"), entryProgram("consistent"));
    const answered = run({ overwrite: repo.overwrite, report: join(root, "problems.txt") });
    expect(answered.code, answered.output).toBe(1);
    expect(answered.report).toContain("no tools line");
  });

  /** And the other direction: a head that broke its own verifier is not the verdict either. */
  test("a head that broke its verifier does not turn a consistent tree red", () => {
    const repo = repository(entryProgram("consistent"), entryProgram("cannot"));
    const answered = run({ overwrite: repo.overwrite, report: join(root, "problems.txt") });
    expect(answered.code, answered.output).toBe(0);
    expect(answered.report).toBe("");
  });

  test("a commit the clone does not hold is a refusal naming it, never a pass", () => {
    const repo = repository(entryProgram("consistent"));
    const answered = run({ overwrite: "0".repeat(40), report: join(root, "problems.txt") });
    expect(answered.code).toBe(1);
    expect(answered.report).toContain("is not in this clone");
    expect(repo.head).toBeTruthy();
  });

  /**
   * A follow-up commit can also ADD a verifier. The release's own bytes are still the ones
   * that decide, and that release shipped none — so there is nothing proved to run, and the
   * tree's new program is not it.
   */
  test("a tree the proved commit does not carry the entry in is a refusal naming it", () => {
    git("init", "-q", "-b", "main");
    put(".github/atomaton-runtime/scripts/other.ts", "// a program that is not the entry\n");
    put(".github/atomaton-release.json", `${JSON.stringify({ version: "v2.0.0", files: [] })}\n`);
    const empty = commit("Atomaton-Overwrite: v2.0.0");
    put(ENTRY, entryProgram("consistent"));
    const head = commit("follow-up added the verifier");
    expect(head).not.toBe(empty);
    const answered = run({ overwrite: empty, report: join(root, "problems.txt") });
    expect(answered.code, answered.output).toBe(1);
    expect(answered.report).toContain("does not carry");
  });

  /** The SHA reaches a command line, so anything that is not one is refused before it does. */
  test("a revision that is not a commit id is refused before it reaches a command line", () => {
    const repo = repository(entryProgram("consistent"));
    const answered = run({ overwrite: "HEAD~1", report: join(root, "problems.txt") });
    expect(answered.code).toBe(1);
    expect(answered.report).toContain("is not a commit id");
  });

  test("a program that crashed is exit 1 with the reason in the report", () => {
    const repo = repository(entryProgram("crash"));
    const answered = run({ overwrite: repo.overwrite, report: join(root, "problems.txt") });
    expect(answered.code, answered.output).toBe(1);
    expect(answered.report).toContain("without a verdict");
  });

  test("a program that exited 0 and wrote nothing is exit 1", () => {
    const repo = repository(entryProgram("silent"));
    const answered = run({ overwrite: repo.overwrite, report: join(root, "problems.txt") });
    expect(answered.code, answered.output).toBe(1);
    expect(answered.report).toContain("without writing its answer");
  });

  test("the tree under judgement is what the entry is pointed at", () => {
    // The entry writes what it was given, so the report proves `--root` reached it. It is the
    // whole point of the split: the program is the proved commit's, the tree is the head's.
    const repo = repository(
      `#!/usr/bin/env bun
import { writeFileSync } from "node:fs";
import { parseArgs } from "node:util";
const { values } = parseArgs({ args: Bun.argv.slice(2), options: { root: { type: "string" }, report: { type: "string" }, "cannot-check": { type: "string" } } });
writeFileSync(values.report ?? "", \`judged \${values.root}\\n\`);
writeFileSync(values["cannot-check"] ?? "", "");
process.exit(1);
`,
    );
    const answered = run({ overwrite: repo.overwrite, report: join(root, "problems.txt") });
    expect(answered.code, answered.output).toBe(1);
    expect(answered.report.trim()).toBe(`judged ${root}`);
  });
});
