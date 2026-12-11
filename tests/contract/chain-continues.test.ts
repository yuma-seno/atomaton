/**
 * Pins the dispatch read's wiring in the generated runner (#1105, #1122).
 *
 * `chain_continues` used to be a grep over the run's own ops log — `"op":"dispatch"`
 * present meant a chain continued — and that is a fact about what the run DID, not about
 * whether anything arrives. A run that dispatched somewhere mid-work and then handed off
 * wrote the entry too, and the log won (palm PR #16, konban PR #84). It was then read by a
 * step of its own (`read-chain-continues`) and passed to two steps as `--chain-continues`.
 *
 * Now the question is part of the canonical standing: the thread's unclaimed ask plus the
 * run listing, read inside each script that needs it. What this file holds is that no
 * step-output path for it comes back, and that the one script which publishes a fact
 * about a run's own work still does not publish this one.
 */
import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";

type Step = { name?: string; run?: string; env?: Record<string, string> };
type WorkflowDocument = { jobs?: Record<string, { steps?: Step[] }> };

describe("the dispatch read's wiring (#1105, #1122)", () => {
  const workflow = Bun.YAML.parse(
    readFileSync("dist/.github/workflows/atomaton-runner.yml", "utf8"),
  ) as WorkflowDocument;
  const steps = Object.values(workflow.jobs ?? {}).flatMap((job) => job.steps ?? []);

  test("no step reads it for somebody else any more", () => {
    for (const step of steps) {
      expect(step.run ?? "", `${step.name} still runs the reader`).not.toContain("read-chain-continues.ts");
      expect(step.run ?? "", `${step.name} still takes it from a step output`).not.toContain("--chain-continues");
    }
  });

  /**
   * Both writers of the ending need it, and both are given the same three facts: number,
   * kind and this run's id — the last one because the hand-off is read off the comment
   * THIS run posted, and another run's tag on the same thread is not this turn's.
   */
  test("both writers of the ending are given the run's own identity", () => {
    for (const name of ["Post result comment", "Decide how this turn ended"]) {
      const step = steps.find((s) => s.name === name);
      expect(step, `${name} must exist`).toBeDefined();
      expect(step?.run ?? "", `${name} cannot tell whose hand-off it reads`).toContain("--run-id");
      expect(step?.run ?? "").toContain("--number");
      expect(step?.env?.GH_TOKEN, `${name} reads the thread and the run listing`).toBeDefined();
    }
  });

  /**
   * The order is load-bearing, in the direction the thread's own shape demands: the
   * decision reads this run's own result comment, so the comment is posted first. The
   * old reader ran BEFORE the comment, because it would otherwise have read this run's
   * own hand-off as "a run is coming" — the fold no longer has that problem, since a
   * hand-off and an ask are different words on the thread.
   */
  test("the decision comes after the comment whose ending it reads", () => {
    const comment = steps.findIndex((s) => s.name === "Post result comment");
    const decide = steps.findIndex((s) => s.name === "Decide how this turn ended");
    expect(comment).toBeGreaterThan(-1);
    expect(decide).toBeGreaterThan(comment);
  });

  /**
   * And the signal has one source: `summarize-run.ts` no longer publishes it, so no step
   * can quietly go back to the ops log's dispatch entry.
   */
  test("nothing else publishes a chain_continues", () => {
    const publishers = steps.filter((s) => (s.run ?? "").includes("summarize-run.ts"));
    expect(publishers).toHaveLength(1);
    expect(publishers[0]?.run ?? "").not.toContain("chain_continues");
  });
});
