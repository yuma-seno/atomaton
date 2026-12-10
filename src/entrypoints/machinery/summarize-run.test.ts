/**
 * summarize-run.test.ts — the step outputs the post steps consume, from the run's own
 * artifacts and nothing else (#1122).
 *
 * What these pin is that this script publishes the run's OWN record — its report,
 * whether the closing message broke the one-call rule, and whether it changed
 * anything — and no judgement about the node. The four that used to be here
 * (`directive`, `readiness_blockers`, `readiness_unread`, `merged`) were read out of
 * the run's artifacts and acted on several steps later, which is how one thread came to
 * carry a tag and a label that named different endings (#1105). The acceptance
 * criterion is a grep as much as a test: the ops log is not an input to the ending any
 * more, and the two tests below are what say so in a way that cannot rot.
 */
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, test } from "bun:test";
import { hermeticEnv, parseGithubOutput, removeTemp, scriptPath } from "./testing/harness.ts";

const BREAKING = "Done.\n\n/engineer\n\n@alice, your call.";

interface RunResult {
  status: number;
  outputs: Record<string, string>;
  /** The raw `$GITHUB_OUTPUT` file, heredoc blocks included. */
  raw: string;
}

function run(opts: { ops?: string; output?: string; endingInvalid?: string }): RunResult {
  const dir = mkdtempSync(join(tmpdir(), "atomaton-summarize-"));
  try {
    const runDir = join(dir, "run");
    mkdirSync(runDir, { recursive: true });
    if (opts.ops !== undefined) writeFileSync(join(runDir, "atomaton_ops.log"), opts.ops);
    writeFileSync(join(runDir, "atomaton_output.txt"), opts.output ?? BREAKING);
    const githubOutput = join(dir, "github-output.txt");
    writeFileSync(githubOutput, "");

    const r = spawnSync(
      "bun",
      [
        "run", scriptPath("summarize-run.ts"),
        "--run-dir", runDir,
        "--ending-invalid", opts.endingInvalid ?? "false",
      ],
      { encoding: "utf8", env: { ...hermeticEnv(), ATOMATON_MACHINERY_ROOT: dir, GITHUB_OUTPUT: githubOutput } },
    );
    expect(r.status, r.stderr).toBe(0);
    return { status: r.status ?? -1, outputs: parseGithubOutput(readFileSync(githubOutput, "utf8")), raw: readFileSync(githubOutput, "utf8") };
  } finally {
    removeTemp(dir);
  }
}

describe("summarize-run.ts", () => {
  test("the report is the step output, whole and under a delimiter the report cannot close", () => {
    const report = "Done.\n\nresult<<EOF-looking\nmore";
    const r = run({ output: report });
    // The report is multiline, so it travels in the heredoc form — and the
    // delimiter is drawn fresh, so a report containing a delimiter-looking line
    // cannot close it early.
    expect(r.raw).toMatch(/result<<[0-9a-f]{30}\n/);
    expect(r.raw).toContain(`${report}`);
  });

  test("the one-call refusal is published, so the comment can say the message was not a call", () => {
    expect(run({ output: BREAKING, endingInvalid: "true" }).outputs.ending_invalid).toBe("true");
    expect(run({ output: BREAKING }).outputs.ending_invalid).toBe("false");
  });

  /**
   * The acceptance criterion of #1144/#1145, as a test rather than a grep: the ending's
   * inputs are not this script's outputs any more.
   *
   * Each of the four names below was published here and consumed by two steps later in
   * the run. `directive` is the text the result comment posts; the other three are facts
   * about the node, read by `domain/work/turn-standing.ts` in the process that decides.
   */
  test("publishes the run's own record, and nothing the thread owns", () => {
    const r = run({ ops: '{"op":"merge_pr","number":7}\n{"op":"commit_and_push","sha":"abc"}\n' });
    const published = Object.keys(r.outputs).sort();
    // `changed` is this run's own doing, and the thread records it as `atomaton:changed`
    // — the ops log is where the doing is, and it is not a judgement about the node.
    expect(published).toEqual(["changed", "ending_invalid"]);
    // The report travels in the heredoc form, which is not a key `parseGithubOutput` reads.
    expect(r.raw).toContain("result<<");
  });

  /**
   * #1105, #937, #947: the ops log's own account of a merge or a merge-readiness answer
   * is the run's path, not the node's state. A run that asked, was refused, and then
   * merged wrote both entries; a run that asked twice wrote two answers. Neither is an
   * output, so neither can decide an ending.
   */
  test("no merge, and no merge-readiness answer, is read into an output", () => {
    const r = run({
      ops:
        '{"op":"merge-readiness","number":7,"blockers":["checks-pending"],"dispatched":false}\n' +
        '{"op":"merge-readiness","number":7,"read":"failed","blockers":[],"dispatched":false}\n' +
        '{"op":"merge_pr","number":7}\n',
    });
    for (const gone of ["readiness_blockers", "readiness_unread", "merged", "directive"]) {
      expect(r.outputs[gone], `${gone} is not this script's answer any more`).toBeUndefined();
    }
  });

  /**
   * `changed` is read from the log, not from the exit status, and the step that calls
   * this runs for a run that died as well — so a crashed run that pushed a commit is not
   * recorded as one that changed nothing, which is also the input the no-progress limit
   * counts from the thread.
   */
  test("changed reads the ops log, whatever ended the run", () => {
    expect(run({ ops: '{"op":"commit_and_push","sha":"abc"}\n' }).outputs.changed).toBe("true");
    expect(run({ ops: '{"op":"something-else"}\n' }).outputs.changed).toBe("false");
    expect(run({}).outputs.changed, "no ops log is no progress").toBe("false");
  });
});
