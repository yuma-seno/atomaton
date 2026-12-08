/**
 * Pins the park's wiring in the generated runner (#208, #1118).
 *
 * What holds a node is work still open UNDER it, and that is a fact about the
 * thread. One step reads it (`read-open-under`), and the two steps that decide what
 * it means both consume that same value: "Post result comment" writes the ending onto
 * the thread, and "Decide how this turn ended" takes the label from it. If either
 * half of that wiring disappears from the generated workflow, a parked run's label is
 * removed at job end and the node looks free while its subtree is still working — the
 * exact state 判断1-A exists to make visible.
 *
 * The other half of the same wiring is what this replaces: the park used to be read
 * from the run's own ops log (`--parked`, a `dispatch-elsewhere` entry), so a run
 * that dispatched elsewhere mid-work and then handed off was filed as parked and lost
 * its dispatch (#1105). No step may name that argument again.
 */
import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";

type Step = { name?: string; run?: string };
type WorkflowDocument = { jobs?: Record<string, { steps?: Step[] }> };

describe("the park's wiring (#208, #1118)", () => {
  const workflow = Bun.YAML.parse(
    readFileSync("dist/.github/workflows/atomaton-runner.yml", "utf8"),
  ) as WorkflowDocument;
  const steps = Object.values(workflow.jobs ?? {}).flatMap((job) => job.steps ?? []);
  const read = steps.find((s) => (s.run ?? "").includes("read-open-under.ts"));

  test("the thread is read by one step of its own", () => {
    expect(read, "the step that reads the links must exist").toBeDefined();
    expect(read?.name).toBe("Read the work open under this node");
  });

  test("the ending decision consumes that read", () => {
    const decide = steps.find((s) => s.name === "Decide how this turn ended");
    expect(decide, "the ending decision must exist").toBeDefined();
    expect(decide?.run ?? "").toContain("--open-under ");
    expect(decide?.run ?? "").toContain("--open-under-unread ");
  });

  test("the ending the comment writes consumes the same one", () => {
    const comment = steps.find((s) => s.name === "Post result comment");
    expect(comment, "the result comment must exist").toBeDefined();
    expect(comment?.run ?? "").toContain("--open-under ");
    expect(comment?.run ?? "").toContain("--open-under-unread ");
  });

  test("and nothing derives the park from the run's own ops log any more", () => {
    for (const step of steps) {
      expect(step.run ?? "", `${step.name} still asks the ops log for a park`).not.toContain("--parked");
    }
  });
});
