/**
 * Pins why the run watch may skip a run that concluded `success` (#252).
 *
 * `atomaton-run-watch.yml` does not run for a green first attempt. That is safe only
 * while every green run that claimed the turn closed it from inside, and this file holds
 * the wiring that makes it so:
 *
 *   - the watch's own condition: a run that did not end green, or a re-run (whose claim
 *     step backs off from the earlier attempt's claim, which carries the same run id —
 *     "leaves an earlier attempt's claim in place when the same run is re-run" in
 *     `src/entrypoints/machinery/claim-turn.test.ts`);
 *   - every workflow that runs the runner is one the watch is triggered by;
 *   - the runner's "Close the claim of a run that left no ending": runs for every claimed
 *     run, and a failure there turns the job red (no `continue-on-error`);
 *   - "Fail a run whose claim could not be confirmed closed": the one quiet stand-down of
 *     that step — a thread it could not read — still ends red, and nothing after it is a
 *     step its failure could skip.
 *
 * What the scripts write in each case is held in
 * `src/entrypoints/machinery/report-cancelled-run.test.ts` (the close and `unsettled`) and
 * `src/entrypoints/machinery/claim-turn.test.ts` (a back-off whose take-back fails is red,
 * never `claimed=false`).
 */
import { describe, expect, test } from "bun:test";
import { readdirSync, readFileSync } from "node:fs";

type Step = { name?: string; if?: string; "continue-on-error"?: unknown };
type Job = { if?: string; uses?: string; steps?: Step[]; "continue-on-error"?: unknown };
type WorkflowDocument = { name?: string; on?: Record<string, any>; jobs?: Record<string, Job> };

const DIR = "dist/.github/workflows";
const read = (file: string): WorkflowDocument =>
  Bun.YAML.parse(readFileSync(`${DIR}/${file}`, "utf8")) as WorkflowDocument;

describe("a green run's ending is closed from inside, so the run watch skips it", () => {
  const runner = read("atomaton-runner.yml");
  const runnerJobs = Object.values(runner.jobs ?? {});
  const steps = runnerJobs.flatMap((job) => job.steps ?? []);
  // A renamed step must fail here, not read as index -1 and pass every comparison.
  const indexOf = (name: string) => {
    const at = steps.findIndex((s) => s.name === name);
    expect(at, `the runner step "${name}"`).toBeGreaterThanOrEqual(0);
    return at;
  };
  const watch = read("atomaton-run-watch.yml");

  test("the watch runs for every conclusion but success, and for every re-run", () => {
    expect(watch.jobs?.watch, "the watch job").toBeDefined();
    expect(watch.jobs?.watch?.if).toBe(
      "(github.event.workflow_run.conclusion != 'success') || (github.event.workflow_run.run_attempt > 1)",
    );
  });

  test("every workflow that runs the runner is one the watch is triggered by", () => {
    // GitHub records no run for a called workflow: a run started by a caller is watched
    // only through the caller's name.
    const callers = readdirSync(DIR)
      .filter((file) => file.endsWith(".yml"))
      .map(read)
      .filter((doc) => Object.values(doc.jobs ?? {}).some((job) => job.uses === "./.github/workflows/atomaton-runner.yml"))
      .map((doc) => doc.name ?? "(a caller with no name)");
    expect(callers.length, "the entry workflows run the runner").toBeGreaterThan(0);
    const watched: string[] = watch.on?.workflow_run?.workflows ?? [];
    expect(runner.name).toBe("Atomaton Runner");
    for (const name of ["Atomaton Runner", ...callers]) expect(watched, `${name} is watched`).toContain(name);
    // A calling job cannot carry `continue-on-error`, so the caller's colour is the
    // runner job's, and that job must not swallow a failure.
    for (const job of runnerJobs) expect(job["continue-on-error"]).toBeUndefined();
  });

  test("every claimed run passes the step that closes its claim, and its failure is the job's", () => {
    const close = steps[indexOf("Close the claim of a run that left no ending")];
    // Exactly this: any further term would be a claimed run the step can skip, and a
    // green run nobody then looks at.
    expect(close?.if).toBe("always() && steps.claim.outputs.claimed == 'true'");
    expect(close?.["continue-on-error"]).toBeUndefined();
  });

  test("a claim the step could not confirm closed fails the job, after every step a failure would skip", () => {
    const at = indexOf("Fail a run whose claim could not be confirmed closed");
    expect(at).toBeGreaterThan(indexOf("Close the claim of a run that left no ending"));
    const fail = steps[at];
    // Not when the result comment posted: that comment is the run's ending.
    expect(fail?.if).toBe(
      "always() && steps.report-cancelled.outputs.unsettled == 'true' && steps.post-result.outputs.comment_id == ''",
    );
    expect(at).toBeGreaterThan(indexOf("Post result comment"));
    expect(fail?.["continue-on-error"]).toBeUndefined();
    // A step after it without `always()` would be skipped by the red this step makes —
    // the hand-off dispatch is the one that matters, and it must come before.
    const after = steps.slice(at + 1).filter((s) => !(s.if ?? "").includes("always()"));
    expect(after.map((s) => s.name)).toEqual([]);
    expect(at).toBeGreaterThan(indexOf("Dispatch next agent"));
  });
});
