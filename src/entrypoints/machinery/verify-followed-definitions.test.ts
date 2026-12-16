/**
 * verify-followed-definitions.test.ts — the second stage's runner, and the two rules it must
 * not break: nothing that is not a verdict about the definitions may read as one, and the
 * program that reaches a verdict is the release's, never the tree under judgement's.
 *
 * ## Why the second rule is a rule
 *
 * The release's program judges a tree by rules that live in the program. Write an entry that
 * empties the report and exits 0, and every tree is consistent. A tree under judgement that
 * carries such an entry at the same path must therefore not be what runs; the tests below
 * build exactly that: a release directory whose verifier finds a problem, and a tree that
 * carries a verifier finding none.
 *
 * The runner runs the entry from the release directory with `cwd` set there, which also takes
 * `bunfig.toml` and `.env` at the tree's root out of the decision.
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

/**
 * A release directory whose entry is `release`, and a tree under judgement carrying `tree`
 * at the same path.
 */
function repository(release: string, tree = release): { releaseDir: string } {
  const releaseDir = join(root, "release");
  mkdirSync(join(releaseDir, dirname(ENTRY)), { recursive: true });
  writeFileSync(join(releaseDir, ENTRY), release);
  put(`head/${ENTRY}`, tree);
  return { releaseDir };
}

/** A run that said what the test wants it to have said. */
function said(over: Partial<EntryRun>): EntryRun {
  return { status: 0, stdout: "", stderr: "", reported: "", cannotCheck: "", ...over };
}

describe("what the release's own verifier said about a tree", () => {
  test("an empty report from an exit 0 is a tree that holds together", () => {
    expect(followedDefinitions(root, ENTRY, "/release", () => said({})).problems).toEqual([]);
  });

  test("its problems are the problems, one per line", () => {
    const answered = followedDefinitions(root, ENTRY, "/release", () =>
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
    const answered = followedDefinitions(root, ENTRY, "/release", () =>
      said({ status: 2, cannotCheck: "the tools file could not be written\n" }),
    );
    expect(answered.problems).toHaveLength(1);
    expect(answered.problems[0]).toContain("could not judge this tree");
    expect(answered.problems[0]).toContain("the tools file could not be written");
  });

  test("an exit that is not the interface's is reported as what it is", () => {
    const answered = followedDefinitions(root, ENTRY, "/release", () => said({ status: 7, stderr: "boom", reported: null }));
    expect(answered.problems[0]).toContain("exited 7 without a verdict");
    expect(answered.problems[0]).toContain("boom");
  });

  test("an exit 0 that wrote nothing is not a pass", () => {
    const answered = followedDefinitions(root, ENTRY, "/release", () => said({ status: 0, reported: null }));
    expect(answered.problems).toHaveLength(1);
    expect(answered.problems[0]).toContain("without writing its answer");
  });

  test("an exit 1 that said nothing is not a pass either", () => {
    const answered = followedDefinitions(root, ENTRY, "/release", () => said({ status: 1, reported: "", stderr: "" }));
    expect(answered.problems[0]).toContain("without saying what it found");
  });

  test("a release that names no entry is a failure, not a tree with nothing to judge", () => {
    const answered = followedDefinitions(root, "", "/release", () => said({}));
    expect(answered.problems[0]).toContain("no verification entry was named");
  });

  /** No release directory means nothing of the release's to run, and the tree's copy is
   * exactly what this stage exists not to run. */
  test("no release directory is a failure, not a run against the tree's copy", () => {
    const answered = followedDefinitions(root, ENTRY, "", () => said({}));
    expect(answered.problems[0]).toContain("no directory holding the release's program");
  });

  test("bytes that could not be produced are reported rather than run", () => {
    const answered = followedDefinitions(root, ENTRY, "/release", () =>
      said({ refused: "the release directory does not carry the entry", reported: null }),
    );
    expect(answered.problems).toEqual(["the release directory does not carry the entry"]);
  });
});

describe("the runner, over a release directory and a tree", () => {
  function run(args: { entry?: string; releaseDir: string; report: string }): {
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
        join(root, "head"),
        "--entry",
        args.entry ?? ENTRY,
        "--release-dir",
        args.releaseDir,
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
    const answered = run({ releaseDir: repo.releaseDir, report: join(root, "problems.txt") });
    expect(answered.code, answered.output).toBe(0);
    expect(answered.report).toBe("");
  });

  test("its problem is exit 1, and the line is the report", () => {
    const repo = repository(entryProgram("problems"));
    const answered = run({ releaseDir: repo.releaseDir, report: join(root, "problems.txt") });
    expect(answered.code, answered.output).toBe(1);
    expect(answered.report).toContain("no tools line");
  });

  /**
   * The reason the entry comes from the release directory rather than the checkout the job
   * already has. The tree carries a verifier that approves everything; the verdict must
   * still be the release's, which found a problem.
   */
  test("a tree that carries its own verifier cannot choose the verdict", () => {
    const repo = repository(entryProgram("problems"), entryProgram("consistent"));
    const answered = run({ releaseDir: repo.releaseDir, report: join(root, "problems.txt") });
    expect(answered.code, answered.output).toBe(1);
    expect(answered.report).toContain("no tools line");
  });

  /** And the other direction: a tree that broke its own verifier is not the verdict either. */
  test("a tree that broke its verifier does not turn a consistent tree red", () => {
    const repo = repository(entryProgram("consistent"), entryProgram("cannot"));
    const answered = run({ releaseDir: repo.releaseDir, report: join(root, "problems.txt") });
    expect(answered.code, answered.output).toBe(0);
    expect(answered.report).toBe("");
  });

  test("a release directory that does not exist is a refusal, never a pass", () => {
    repository(entryProgram("consistent"));
    const answered = run({ releaseDir: join(root, "missing"), report: join(root, "problems.txt") });
    expect(answered.code).toBe(1);
    expect(answered.report).toContain("does not carry");
  });

  /** The tree may carry a verifier the release does not: there is still nothing of the release's to run. */
  test("an entry the release directory does not carry is a refusal naming it, even when the tree has one", () => {
    const repo = repository(entryProgram("consistent"));
    const answered = run({
      entry: ".github/atomaton-runtime/scripts/other.ts",
      releaseDir: repo.releaseDir,
      report: join(root, "problems.txt"),
    });
    expect(answered.code, answered.output).toBe(1);
    expect(answered.report).toContain("does not carry");
  });

  /** The entry reaches a path join, so one that climbs out of the release directory is refused. */
  test("an entry that leaves the release directory is refused", () => {
    const repo = repository(entryProgram("consistent"));
    const answered = run({ entry: `../head/${ENTRY}`, releaseDir: repo.releaseDir, report: join(root, "problems.txt") });
    expect(answered.code).toBe(1);
    expect(answered.report).toContain("outside the release directory");
  });

  test("a program that crashed is exit 1 with the reason in the report", () => {
    const repo = repository(entryProgram("crash"));
    const answered = run({ releaseDir: repo.releaseDir, report: join(root, "problems.txt") });
    expect(answered.code, answered.output).toBe(1);
    expect(answered.report).toContain("without a verdict");
  });

  test("a program that exited 0 and wrote nothing is exit 1", () => {
    const repo = repository(entryProgram("silent"));
    const answered = run({ releaseDir: repo.releaseDir, report: join(root, "problems.txt") });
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
    const answered = run({ releaseDir: repo.releaseDir, report: join(root, "problems.txt") });
    expect(answered.code, answered.output).toBe(1);
    expect(answered.report.trim()).toBe(`judged ${join(root, "head")}`);
  });
});
