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

/**
 * #967: a person's command taken down while the node was parked is gone from the
 * thread, and the hand-back that ends the park is the moment to say so. Without the
 * sentence the author reads "the turn is yours" over a command they believe is queued
 * and waiting — the chain hisho PR #52 ran on, a guard notice saying wait and a later
 * notice saying the turn was theirs with the command between the two already deleted.
 */
describe("the hand-back's acknowledgment of a take-down during the wait (#967)", () => {
  test("says the removed command is not queued: it was taken down, and re-posting is the way", () => {
    const body = checksWaitExpiredNotice("octocat", "not-armed", 7, { author: "octocat" });
    expect(body).toContain("Your comment written during the wait was taken down");
    expect(body).toContain("Comment again now if you still want that run.");
  });

  test("addresses the removed command's author when the hand-back went to somebody else", () => {
    const body = checksWaitExpiredNotice("octocat", "not-armed", 7, { author: "mocha" });
    expect(body).toContain("@mocha — the comment you wrote during the wait was taken down");
  });

  test("nothing taken down, nothing said", () => {
    expect(checksWaitExpiredNotice("octocat", "not-armed", 7)).not.toContain("taken down");
  });

  /**
   * End to end, through the thread read: a guard notice quoting the removed command,
   * written after the `waiting` ending the expiry ends, with nothing from the person
   * after it. The comments rule is listed first because `/issues/7` matches it too.
   */
  test("acknowledges a command the guard took down during the park the expiry ends", () => {
    const comments = [
      { id: 3, body: "<!-- atomaton:ended=waiting answers=2 run=1 -->", user: { type: "Bot" }, created_at: "2026-01-01T00:00:00Z" },
      {
        id: 4,
        body: [
          "<!-- atomaton:llm-context=exclude -->",
          "<!-- atomaton:quotes=2 -->",
          "@mocha Your comment was removed because this node's agent parked the turn on the agents working under it, and the ball comes back when they finish and the parent resumes. Nothing here reaches anyone before then, so please comment again once the parent has picked the work back up.",
        ].join("\n"),
        user: { type: "Bot" },
        created_at: "2026-01-01T00:01:00Z",
      },
    ];
    const r = runWithFakeGh(scriptPath("expire-checks-wait.ts"), ["--repo", "o/r", "--number", "7", "--why", "not-armed"], {
      rules: [{ match: ["api", "repos/o/r/issues/7/comments"], stdout: JSON.stringify(comments) }, OPEN_PR],
    });
    expect(r.status, r.stderr).toBe(0);
    const call = r.ghCalls.find((c) => c.includes("comment")) ?? [];
    const text = call[call.indexOf("--body") + 1] ?? "";
    expect(text).toContain("@mocha — the comment you wrote during the wait was taken down");
    expect(text).toContain("Comment again now if you still want that run.");
  });

  /** A thread that cannot be read is a notice without the sentence, not without the hand-back. */
  test("posts the notice without the acknowledgment when the thread cannot be read", () => {
    const r = runWithFakeGh(scriptPath("expire-checks-wait.ts"), ["--repo", "o/r", "--number", "7", "--why", "not-armed"], {
      rules: [OPEN_PR],
    });
    expect(r.status, r.stderr).toBe(0);
    const call = r.ghCalls.find((c) => c.includes("comment")) ?? [];
    const text = call[call.indexOf("--body") + 1] ?? "";
    expect(text).toContain("the turn is yours");
    expect(text).not.toContain("taken down");
  });
});
