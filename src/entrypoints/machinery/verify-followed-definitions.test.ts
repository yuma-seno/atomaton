/**
 * verify-followed-definitions.test.ts — the second stage's runner, and the one rule it
 * must not break: nothing that is not a verdict about the definitions may read as one.
 *
 * The first stage proves a tree's machinery is a release's, and the deliverable check is
 * waived on that proof. The waiver is what makes the definitions a pull request writes
 * afterwards invisible, and this runner is what looks at them. So the three answers it can
 * get — consistent, problems, could not judge — must stay three answers here, and every
 * way of running the program that ends in neither must end in a failure somebody can act
 * on: a crash, an exit that is not the interface's, a report that never appeared, an entry
 * the release named and the tree does not carry.
 *
 * The interface is the point of the last group. If the program were run differently from
 * how the default branch's own deliverable check is run, the two could disagree about the
 * same tree with nothing to say which was right.
 */
import { afterEach, beforeEach, describe, expect, test } from "bun:test";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { hermeticEnv } from "./testing/harness.ts";
import { followedDefinitions, type EntryRun } from "./verify-followed-definitions.ts";

const SCRIPT = join(import.meta.dir, "verify-followed-definitions.ts");
const ENTRY = ".github/atomaton-runtime/scripts/verify-definitions.ts";

let root = "";

beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), "atomaton-followed-"));
  mkdirSync(join(root, dirname(ENTRY)), { recursive: true });
  writeFileSync(join(root, ENTRY), "// a program the release ships\n");
});

afterEach(() => {
  rmSync(root, { recursive: true, force: true });
});

/** A run that said what the test wants it to have said. */
function said(over: Partial<EntryRun>): EntryRun {
  return { status: 0, stdout: "", stderr: "", reported: "", cannotCheck: "", ...over };
}

describe("what the release's own verifier said about a tree", () => {
  test("an empty report from an exit 0 is a tree that holds together", () => {
    expect(followedDefinitions(root, ENTRY, () => said({})).problems).toEqual([]);
  });

  test("its problems are the problems, one per line", () => {
    const answered = followedDefinitions(root, ENTRY, () =>
      said({ status: 1, reported: "engineer.md names a tool no server offers\nreviewer.md has no frontmatter\n" }),
    );
    expect(answered.problems).toEqual([
      "engineer.md names a tool no server offers",
      "reviewer.md has no frontmatter",
    ]);
  });

  /**
   * Exit 2 is the answer that has to survive the trip. The program could not judge the tree
   * — its own release's rules did not reach it — and a stage that treated that as "no
   * problems found" would report a pull request green on the strength of a check that never
   * ran (#1185 made the same distinction for the deliverable check).
   */
  test("a check that could not be performed is a failure, and says why", () => {
    const answered = followedDefinitions(root, ENTRY, () =>
      said({ status: 2, cannotCheck: "the tools file could not be written\n" }),
    );
    expect(answered.problems).toHaveLength(1);
    expect(answered.problems[0]).toContain("could not judge this tree");
    expect(answered.problems[0]).toContain("the tools file could not be written");
  });

  test("an exit that is not the interface's is reported as what it is", () => {
    const answered = followedDefinitions(root, ENTRY, () => said({ status: 7, stderr: "boom", reported: null }));
    expect(answered.problems[0]).toContain("exited 7 without a verdict");
    expect(answered.problems[0]).toContain("boom");
  });

  test("an exit 0 that wrote nothing is not a pass", () => {
    const answered = followedDefinitions(root, ENTRY, () => said({ status: 0, reported: null }));
    expect(answered.problems).toHaveLength(1);
    expect(answered.problems[0]).toContain("without writing its answer");
  });

  test("an exit 1 that said nothing is not a pass either", () => {
    const answered = followedDefinitions(root, ENTRY, () => said({ status: 1, reported: "", stderr: "" }));
    expect(answered.problems[0]).toContain("without saying what it found");
  });

  test("a release that names no entry is a failure, not a tree with nothing to judge", () => {
    const answered = followedDefinitions(root, "", () => said({}));
    expect(answered.problems[0]).toContain("no verification entry was named");
  });

  test("an entry the release names and the tree lacks is a failure that names it", () => {
    const answered = followedDefinitions(root, ".github/atomaton-runtime/scripts/gone.ts", () => said({}));
    expect(answered.problems[0]).toContain("is not in this tree");
  });
});

describe("the runner, started the way the workflow starts it", () => {
  /** A program written to look like the release's: it answers what its own name says. */
  function stub(answer: "consistent" | "problems" | "cannot" | "crash" | "silent"): void {
    writeFileSync(
      join(root, ENTRY),
      `#!/usr/bin/env bun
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
`,
    );
  }

  /** The runner as the workflow runs it, with the report file it writes. */
  function run(report: string): { code: number | null; report: string } {
    const proc = Bun.spawnSync({
      cmd: ["bun", "run", SCRIPT, "--root", root, "--entry", ENTRY, "--report", report],
      env: hermeticEnv(),
      stdout: "pipe",
      stderr: "pipe",
    });
    return { code: proc.exitCode, report: readFileSync(report, "utf8") };
  }

  test("a consistent tree is exit 0 and an empty report", () => {
    stub("consistent");
    const answered = run(join(root, "problems.txt"));
    expect(answered.code).toBe(0);
    expect(answered.report).toBe("");
  });

  test("a problem is exit 1 and the lines the program wrote", () => {
    stub("problems");
    const answered = run(join(root, "problems.txt"));
    expect(answered.code).toBe(1);
    expect(answered.report).toContain("no tools line");
  });

  test("a check that could not be performed is exit 1 with the reason in the report", () => {
    stub("cannot");
    const answered = run(join(root, "problems.txt"));
    expect(answered.code).toBe(1);
    expect(answered.report).toContain("no config declaration for this release");
  });

  test("a program that crashed is exit 1, never exit 0", () => {
    stub("crash");
    const answered = run(join(root, "problems.txt"));
    expect(answered.code).toBe(1);
    expect(answered.report).not.toBe("");
  });

  test("a program that exited 0 and wrote nothing is exit 1", () => {
    stub("silent");
    const answered = run(join(root, "problems.txt"));
    expect(answered.code).toBe(1);
    expect(answered.report).toContain("without writing its answer");
  });
});
