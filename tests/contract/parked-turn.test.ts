/**
 * Pins the park's wiring in the generated runner (#208, #1118, #1122).
 *
 * What holds a node is work still open UNDER it, and that is a fact about the thread. It
 * used to be read by a step of its own (`read-open-under`), published as two step
 * outputs, and consumed by the two steps that write the ending — a reading taken before
 * the comment existed, and one the label could disagree with when the read failed.
 *
 * Now each writer reads it, in its own process, at the moment it acts: the issue tree is
 * part of the canonical standing (`lib/thread-standing.ts`), so the tag the comment
 * writes and the label the runner takes come off ONE answer. What this file holds is that
 * no step-output path for it comes back — the 判断1-A state it exists for is a node whose
 * label is removed at job end while its subtree is still working.
 */
import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";

type Step = { name?: string; run?: string; if?: string; env?: Record<string, string> };
type WorkflowDocument = { jobs?: Record<string, { steps?: Step[] }> };

describe("the park's wiring (#208, #1118, #1122)", () => {
  const workflow = Bun.YAML.parse(
    readFileSync("dist/.github/workflows/atomaton-runner.yml", "utf8"),
  ) as WorkflowDocument;
  const steps = Object.values(workflow.jobs ?? {}).flatMap((job) => job.steps ?? []);

  test("no step reads the tree for somebody else any more", () => {
    for (const step of steps) {
      expect(step.run ?? "", `${step.name} still runs a reader of its own`).not.toContain("read-open-under.ts");
      expect(step.run ?? "", `${step.name} still runs a reader of its own`).not.toContain("read-chain-continues.ts");
    }
  });

  test("both writers of the ending read the node themselves", () => {
    for (const name of ["Post result comment", "Decide how this turn ended"]) {
      const step = steps.find((s) => s.name === name);
      expect(step, `${name} must exist`).toBeDefined();
      // The node's identity, and GitHub to ask about it: the tree is read inside the
      // script now, so these are the only facts either step is given about the node.
      expect(step?.run ?? "").toContain("--number");
      expect(step?.run ?? "").toContain("--type");
      expect(step?.env?.GH_TOKEN, `${name} needs GitHub to read the tree`).toBeDefined();
    }
  });

  test("and neither is handed a park by the step before it", () => {
    for (const step of steps) {
      expect(step.run ?? "", `${step.name} still takes a park from a step output`).not.toContain("--open-under");
    }
  });

  test("and nothing derives the park from the run's own ops log any more", () => {
    for (const step of steps) {
      expect(step.run ?? "", `${step.name} still asks the ops log for a park`).not.toContain("--parked");
    }
  });

  /**
   * The limit is decided above the park (#1118), so a chain-over with a child running is
   * both a refused hand-off and a held node. The notice still withdraws the promise the
   * result comment made (`ended=refused`), and must not invite a person to start what a
   * running child will collect: "post /X to resume" is the false hand-back a park stops.
   */
  test("the chain limit's notice is told whether the node is held by open work", () => {
    const notice = steps.find((s) => s.name === "Comment on loop limit reached");
    expect(notice, "the limit notice must exist").toBeDefined();
    expect(notice?.env?.HELD).toContain("steps.turn-ending.outputs.held_by_open_work");
    expect(notice?.run ?? "").toContain("--held");
  });

  /**
   * And the park the ending decision published is the truth the comment already wrote:
   * the tag `waiting` and the label both come off the same read — asserted by
   * `post-result-comment.test.ts` and `decide-turn-ending.test.ts`, which run both
   * scripts against the same issue tree.
   */
  test("the label move is the thread's own read, not the park the decision published", () => {
    const label = steps.find((s) => s.name === "Move the turn labels: the labels the thread now says");
    expect(label, "the label move must exist").toBeDefined();
    expect(label?.run ?? "").toContain('--act "reconciling"');
    // Ungated: it reads the standing at the call and stands down itself (#1122 group 3),
    // so neither this run's bookkeeping nor the decision's park can hold a node's labels
    // on a turn that is not the run's to move.
    expect(label?.if ?? "").not.toContain("turn-ending.outputs");
    expect(label?.run ?? "").not.toContain("--open-under");
  });
});
