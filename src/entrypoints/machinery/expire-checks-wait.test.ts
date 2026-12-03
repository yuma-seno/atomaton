/**
 * expire-checks-wait.test.ts — the hand-back a wait that never concluded owes (#937).
 *
 * Two outcomes can leave an `awaiting-checks` turn held with nothing running: the wait
 * could not be armed at all, and the validation that carried it came back without a
 * conclusion from CI. Either way the node must become a person's — the guard released,
 * `waiting-for-person` written, somebody named — and the hand-off check must NOT run:
 * the verdict that gets here already wrote the head's required check as failing, so the
 * check would dispatch a validation of the same wait and hand back again.
 */
import { describe, expect, test } from "bun:test";
import { checksWaitExpiredNotice } from "./expire-checks-wait.ts";
import { runWithFakeGh, scriptPath } from "./testing/harness.ts";

/**
 * A pull request that is open and wearing the running label, so the label phase takes
 * its state from the read and both halves of the move have something to do.
 */
const OPEN_PR = {
  match: ["api", "/issues/7"],
  stdout: '{"state":"open","pull_request":{},"labels":[{"name":"atomaton/in-progress"}]}',
};

describe("checksWaitExpiredNotice", () => {
  test("names the person, says why the wait ended, and that nothing is coming", () => {
    const notArmed = checksWaitExpiredNotice("octocat", "not-armed", 7);
    // The tags come first: the mention is the first thing a reader sees in the prose.
    expect(notArmed).toContain("<!-- atomaton:ended=done");
    expect(notArmed).toContain("\n@octocat — a turn on #7");
    expect(notArmed).toContain("could not be started");
    expect(notArmed).toContain("Nothing is running now and nothing is queued to start");

    const noConclusion = checksWaitExpiredNotice("octocat", "no-conclusion", 7);
    expect(noConclusion).toContain("came back without a conclusion from CI");
    expect(noConclusion).toContain("#7");
  });

  /**
   * The thread's own vocabulary. `ended=done` and no `atomaton:agent` tag is the shape
   * `reconcile-run-ending.ts` settles a dead run with: the turn closes as a returned
   * one — which is the label this script writes — and it is not filed as an agent's
   * result comment, because no agent reported.
   */
  test("closes the turn as returned, and is not an agent's result", () => {
    const body = checksWaitExpiredNotice("", "no-conclusion", 7);
    expect(body).toContain("<!-- atomaton:ended=done");
    expect(body).not.toContain("atomaton:agent");
    // A person's notice, kept out of a later run's context.
    expect(body).toContain("<!-- atomaton:llm-context=exclude -->");
    // Nobody to address is not an invented login.
    expect(body).not.toContain("@");
  });
});

describe("expire-checks-wait.ts", () => {
  test("hands the node to a person: the two labels move together", () => {
    const r = runWithFakeGh(scriptPath("expire-checks-wait.ts"), ["--repo", "o/r", "--number", "7", "--why", "no-conclusion"], {
      rules: [OPEN_PR],
    });
    expect(r.status, r.stderr).toBe(0);
    const edits = r.ghCalls.filter((call) => call.includes("issue") && call.includes("edit")).map((call) => call.join(" "));
    expect(edits.some((call) => call.includes("--remove-label") && call.includes("atomaton/in-progress"))).toBe(true);
    expect(edits.some((call) => call.includes("--add-label") && call.includes("atomaton/waiting-for-person"))).toBe(true);
  });

  test("posts the notice, in words a person can act on", () => {
    const r = runWithFakeGh(scriptPath("expire-checks-wait.ts"), ["--repo", "o/r", "--number", "7", "--why", "not-armed"], {
      rules: [OPEN_PR],
    });
    expect(r.status, r.stderr).toBe(0);
    const call = r.ghCalls.find((c) => c.includes("comment")) ?? [];
    const text = call[call.indexOf("--body") + 1] ?? "";
    expect(text).toContain("could not be started");
    expect(text).toContain("the turn is yours");
  });

  /**
   * The check that must not run, and the contrast that keeps this from being vacuous:
   * `ensureMergeableAtHandoff` opens with a read of the pull request, so its absence
   * from the calls is the proof it never started — and the next case shows that the
   * same read DOES happen for a hand-back that keeps the check.
   */
  test("does not run the hand-off check over the check its own verdict wrote as failing", () => {
    const expiring = runWithFakeGh(scriptPath("expire-checks-wait.ts"), ["--repo", "o/r", "--number", "7", "--why", "no-conclusion"], {
      rules: [OPEN_PR],
    });
    expect(expiring.ghCalls.some((call) => call.includes("pr") && call.includes("view"))).toBe(false);

    const ordinary = runWithFakeGh(scriptPath("manage-turn-labels.ts"), ["--phase", "with-person", "--number", "7", "--repo", "o/r"], {
      rules: [OPEN_PR],
    });
    expect(ordinary.ghCalls.some((call) => call.includes("pr") && call.includes("view"))).toBe(true);
  });

  test("refuses an unknown reason rather than guessing one", () => {
    const r = runWithFakeGh(scriptPath("expire-checks-wait.ts"), ["--repo", "o/r", "--number", "7", "--why", "later"], { rules: [OPEN_PR] });
    expect(r.status).toBe(2);
    expect(r.ghCalls).toEqual([]);
  });
});
