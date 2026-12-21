/**
 * Pins the inside settlement a run leaves when it stops before it claims the turn
 * (#791, #847).
 *
 * Every other writer of an ending is gated on the claim, so a run that died in setup
 * reached none of them: the job went red in the Actions tab, the thread said nothing,
 * and the `atomaton/in-progress` its predecessor's hand-off had left kept saying a
 * successor was working — for seven hours, until a person happened to look.
 *
 * Two steps close that, and both halves are needed: the comment is the settlement the
 * thread reads, and the label step takes the stale `in-progress` off and puts
 * `waiting-for-person` on. A gate that drifted back to `claimed == 'true'` would
 * restore the hole exactly, because a run that never claims is the one it must catch.
 *
 * The death a cancelled job is (#847) is gated in the same expression rather than in a
 * third step: `failure()` is false for a job GitHub cancelled, so the pair never ran on
 * exactly the shape #848's watch cannot see from outside either. One gate, one pair,
 * because what both deaths owe the thread is the same record.
 *
 * The record's own composition — its tags, the mention fallback, the recovery lines —
 * is held where it is written, in
 * `src/entrypoints/machinery/report-pre-claim-failure.test.ts`. Only the wiring is here.
 */
import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";

type Step = { name?: string; if?: string; run?: string };
type WorkflowDocument = { jobs?: Record<string, { steps?: Step[] }> };

describe("a run that stopped before it claimed the turn", () => {
  const workflow = Bun.YAML.parse(
    readFileSync("dist/.github/workflows/atomaton-runner.yml", "utf8"),
  ) as WorkflowDocument;
  const steps = Object.values(workflow.jobs ?? {}).flatMap((job) => job.steps ?? []);

  const REPORT = "Report a run that stopped before it claimed the turn";
  const LABELS = "Move the turn labels: a run that stopped before claiming";

  test("the comment step exists, and catches exactly the run that never claimed", () => {
    const step = steps.find((s) => s.name === REPORT);
    expect(step, "the step must exist").toBeDefined();
    expect(step?.if ?? "", "runs after the failure it reports").toContain("always()");
    expect(step?.if ?? "", "a failed job is what it reports").toContain("failure()");
    // A cancelled job never claimed either, and `failure()` is false for it — the half
    // that was missing (#847's cancel row).
    expect(step?.if ?? "", "a cancelled job is the same death").toContain("cancelled()");
    // `claimed == 'true'` is the gate on every other report, and it is the hole here:
    // a run that died before the claim has no claim to be true.
    expect(step?.if ?? "", "the claim must be absent, not required").toContain(
      "steps.claim.outcome != 'success'",
    );
    expect(step?.if ?? "").not.toContain("claimed");
  });

  test("no step passes a status function through env: GitHub rejects the whole file", () => {
    for (const step of Object.values(workflow.jobs ?? {}).flatMap((job) => job.steps ?? []) as {
      name?: string;
      env?: Record<string, unknown>;
    }[]) {
      for (const [key, value] of Object.entries(step.env ?? {})) {
        expect(String(value), `${step.name}: env ${key}`).not.toMatch(
          /\b(cancelled|failure|success|always)\(\)/,
        );
      }
    }
  });

  test("it posts the ending through the script that owns its words", () => {
    const step = steps.find((s) => s.name === REPORT);
    expect(step?.run ?? "").toContain("report-pre-claim-failure.ts");
    // The run's identity and the log the notice has to link: a comment that names
    // neither says "something failed" about a node and a run nobody can find.
    for (const flag of ["--number", "--agent", "--run-id", "--run-url"]) {
      expect(step?.run ?? "", `carries ${flag}`).toContain(flag);
    }
    // The ask the run was dispatched for reaches the record, because the settlement is
    // compared against the thread by ask id. Empty on a run started by the node's body,
    // which is the honest `ask=0` rather than an id nobody minted.
    expect(step?.run ?? "", "carries the ask it was dispatched for").toContain("--ask");
  });

  test("the labels follow the projection under the same gate, so a restart reads waiting-for-retry", () => {
    const step = steps.find((s) => s.name === LABELS);
    expect(step, "the label step must exist").toBeDefined();
    expect(step?.if ?? "").toContain("failure()");
    expect(step?.if ?? "").toContain("cancelled()");
    expect(step?.if ?? "").toContain("steps.claim.outcome != 'success'");
    // Not a hand-back: the patrol restarts what it can, and the projection says which.
    expect(step?.run ?? "").toContain('--act "reconciling"');
    expect(step?.run ?? "").not.toContain("giving-back");
    // The request the run was started for, and whether GitHub cancelled it: the projection
    // cannot see either from inside the still-running job.
    for (const flag of ["--ask", "--cancelled"]) {
      expect(step?.run ?? "", `carries ${flag}`).toContain(flag);
    }
    expect(steps.find((s) => s.name === REPORT)?.run ?? "").toContain("--cancelled");
  });

  /**
   * The order the patrol's restart depends on (#1861). A run that reports writes its ending
   * BEFORE the session is saved, and the label move reads the thread AFTER both, so a run
   * that dies in between leaves a claim with no ending (which the patrol restarts) and
   * never a label that says a person's turn over an ending nobody wrote. On the pre-claim
   * pair the comment comes before the label, for the same reason: the comment step may
   * write nothing (the patrol restarts), and the label then follows the projection.
   */
  test("the ending is written before the session is saved, and the labels follow both", () => {
    const at = (name: string) => {
      const index = steps.findIndex((s) => s.name === name);
      expect(index, `step "${name}" must exist`).toBeGreaterThanOrEqual(0);
      return index;
    };
    const comment = at("Post result comment");
    const save = at("Save session to atomaton-data branch");
    const labels = at("Move the turn labels: the labels the thread now says");
    expect(comment).toBeLessThan(save);
    expect(save).toBeLessThan(labels);
    expect(at(REPORT)).toBeLessThan(at(LABELS));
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
