/**
 * Pins the inside report a run leaves when it dies before it claims the turn (#791).
 *
 * Every other writer of an ending is gated on the claim, so a run that died in setup
 * reached none of them: the job went red in the Actions tab, the thread said nothing,
 * and the `atomaton/in-progress` its predecessor's hand-off had left kept saying a
 * successor was working — for seven hours, until a person happened to look.
 *
 * Two steps close that, and both halves are needed: the comment is the record the
 * thread reads, and the label step takes the stale `in-progress` off and puts
 * `waiting-for-person` on. A gate that drifted back to `claimed == 'true'` would
 * restore the hole exactly, because a run that never claims is the one it must catch.
 *
 * The notice's own composition — its tags, the mention fallback, the recovery lines —
 * is held where it is written, in
 * `src/entrypoints/machinery/report_pre_claim_failure.test.ts`. Only the wiring is here.
 */
import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";

type Step = { name?: string; if?: string; run?: string };
type WorkflowDocument = { jobs?: Record<string, { steps?: Step[] }> };

describe("a run that failed before it claimed the turn", () => {
  const workflow = Bun.YAML.parse(
    readFileSync("dist/.github/workflows/atomaton-runner.yml", "utf8"),
  ) as WorkflowDocument;
  const steps = Object.values(workflow.jobs ?? {}).flatMap((job) => job.steps ?? []);

  const REPORT = "Report a run that failed before it claimed the turn";
  const LABELS = "Move the turn labels: a run that failed before claiming hands back";

  test("the comment step exists, and catches exactly the run that never claimed", () => {
    const step = steps.find((s) => s.name === REPORT);
    expect(step, "the step must exist").toBeDefined();
    expect(step?.if ?? "", "runs after the failure it reports").toContain("always()");
    expect(step?.if ?? "", "a failed job is what it reports").toContain("failure()");
    // `claimed == 'true'` is the gate on every other report, and it is the hole here:
    // a run that died before the claim has no claim to be true.
    expect(step?.if ?? "", "the claim must be absent, not required").toContain(
      "steps.claim.outcome != 'success'",
    );
    expect(step?.if ?? "").not.toContain("claimed");
  });

  test("it posts the ending through the script that owns its words", () => {
    const step = steps.find((s) => s.name === REPORT);
    expect(step?.run ?? "").toContain("report_pre_claim_failure.ts");
    // The run's identity and the log the notice has to link: a comment that names
    // neither says "something failed" about a node and a run nobody can find.
    for (const flag of ["--number", "--agent", "--run-id", "--run-url"]) {
      expect(step?.run ?? "", `carries ${flag}`).toContain(flag);
    }
  });

  test("the labels go back to the person under the same gate", () => {
    const step = steps.find((s) => s.name === LABELS);
    expect(step, "the label step must exist").toBeDefined();
    expect(step?.if ?? "").toContain("failure()");
    expect(step?.if ?? "").toContain("steps.claim.outcome != 'success'");
    expect(step?.run ?? "").toContain('--phase "with-person"');
  });

  /**
   * And nothing runs the pair on a run that DID take the turn.
   *
   * A run that claimed and then reported has its own ending and its own release step;
   * a second comment under it would say the run failed when it had not. `failure()`
   * alone does not separate them — a failure anywhere in the job sets it — so the
   * claim's outcome is the half that does.
   */
  test("a run that claimed is not reported as one that failed to", () => {
    const gate = steps.find((s) => s.name === REPORT)?.if ?? "";
    const claimed = gate.includes("steps.claim.outcome != 'success'") && !gate.includes("claimed");
    expect(claimed, "the gate reads the claim's outcome, never its output").toBe(true);
  });
});
