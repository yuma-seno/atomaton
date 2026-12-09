/**
 * Pins the turn labels' wiring in the generated runner (#223, #1122 group 3).
 *
 * The two labels are complements and move together — the running side when a run claims
 * the turn, the person's side when it hands back. If either step loses its act, a node
 * ends up wearing both labels or neither, and neither state is readable.
 *
 * What the steps are NOT allowed to do any more is decide it from their own outputs:
 * the release fired on `should_release` and `claimed`, and that is how `palm` #4 and
 * `atoma` #25 kept `atomaton/in-progress` on a node whose turn was a person's. The
 * projection (`src/domain/work/turn-labels.ts`) answers from the thread, and the script
 * stands down on its own when the turn is not the caller's to move.
 */
import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";

type Step = { name?: string; run?: string; if?: string };
type WorkflowDocument = { jobs?: Record<string, { steps?: Step[] }> };

describe("the turn labels move together (#223)", () => {
  const workflow = Bun.YAML.parse(
    readFileSync("dist/.github/workflows/atomaton-runner.yml", "utf8"),
  ) as WorkflowDocument;
  const steps = Object.values(workflow.jobs ?? {}).flatMap((job) => job.steps ?? []);
  const moveOf = (name: string): Step | undefined => steps.find((s) => s.name === name);

  test("a claimed run moves the labels to `running`", () => {
    const start = moveOf("Add atomaton/in-progress label (the turn is with a run)");
    expect(start, "the start-of-turn label step must exist").toBeDefined();
    expect(start?.run ?? "").toContain('--act "taking"');
    // The claim is the run's identity, and it is what says the run took a turn to label;
    // a run that claimed nothing moves nothing, and the script is what reads that.
    expect(start?.run ?? "").toContain('--ask "${ASK}"');
  });

  test("a hand-back asks the thread what the labels should be", () => {
    const release = moveOf("Move the turn labels: the labels the thread now says");
    expect(release, "the end-of-turn label step must exist").toBeDefined();
    expect(release?.run ?? "").toContain('--act "reconciling"');
    // No step output and nothing of this run's is in the condition: the step always runs
    // and the standing answers, or the script stands down and says why.
    expect(release?.if ?? "").toBe("always()");
    expect(release?.if ?? "").not.toContain("claimed");
    expect(release?.if ?? "").not.toContain("should_release");
  });
});
