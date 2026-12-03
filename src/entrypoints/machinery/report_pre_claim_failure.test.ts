import { describe, expect, test } from "bun:test";
import { runWithFakeGh, scriptPath } from "./testing/harness.ts";
import { AGENT_TAG, ENDED_TAG, HANDOVER_TAG, LLM_CONTEXT_TAG } from "../../adapters/github/tags.ts";
import { recoveryLines } from "../../domain/work/comment-command.ts";

/**
 * The settlement a run leaves when it stops before it claims the turn (#791, #847).
 *
 * Four facts are the whole of it, and any one missing puts the node back where it was:
 * the record has to land (a dead run whose thread says nothing is what the issue is
 * about); it has to name the ask and the run, because both are compared and neither can
 * be read out of prose; it must NOT be written in the turn's vocabulary, because no turn
 * was taken; and it must not be written at all where the thread says a run took or kept
 * the ask — a claimed handover is a completed one.
 */
describe("report_pre_claim_failure.ts", () => {
  const args = ["--number", "9", "--agent", "engineer", "--run-id", "4359"];
  const url = "https://example.test/actions/runs/4359";
  const env = { GITHUB_REPOSITORY: "acme/widgets" };

  /** The rule that answers the thread read — before every other, because a listing's path carries "comment" too. */
  const thread = (bodies: string[], code = 0) => ({
    match: ["comments"],
    stdout: JSON.stringify(bodies.map((body, index) => ({ id: 100 + index, body, user: { type: "Bot" } }))),
    code,
  });
  const post = (code = 0) => ({ match: ["issue", "comment"], code });

  /** The body of the comment this script posted, or "" when it posted none. */
  function postedBody(r: ReturnType<typeof runWithFakeGh>): string {
    const call = r.ghCalls.find((c) => c[0] === "issue" && c[1] === "comment");
    return call === undefined ? "" : (call[call.indexOf("--body") + 1] ?? "");
  }

  test("settles the handover with a record of its own, naming the ask and the run", () => {
    const r = runWithFakeGh(
      scriptPath("report_pre_claim_failure.ts"),
      [...args, "--ask", "55", "--run-url", url, "--notify", "yuma-seno"],
      { rules: [thread([]), post()], env },
    );
    expect(r.status).toBe(0);
    const body = postedBody(r);
    expect(HANDOVER_TAG.readProse(body)).toEqual({ state: "wrapped-up", ask: 55, run: 4359 });
    // Not the turn's ending: no run took the turn this would have ended.
    expect(ENDED_TAG.readProse(body)).toBeUndefined();
    // Not a result comment either — tagging it as one would file it with the runs that
    // reported.
    expect(AGENT_TAG.readProse(body)).toBeUndefined();
    // Addressed to a person, so the next run carries it rather than acting on it.
    expect(LLM_CONTEXT_TAG.read(body)).toBe("exclude");
    expect(body).toContain("@yuma-seno");
    expect(body).toContain("no further run is coming for it");
    // The log is where the failing step is named — the notice cannot name it.
    expect(body).toContain(url);
    for (const line of recoveryLines("engineer")) {
      expect(body).toContain(line);
    }
  });

  /**
   * The thread is read BEFORE the record is written, and that order is the whole of the
   * race protection: what the record says ("no run took this ask") is a claim about the
   * thread, and it may not be posted over a thread that says otherwise.
   */
  test("the thread is read before anything is posted", () => {
    const r = runWithFakeGh(scriptPath("report_pre_claim_failure.ts"), [...args, "--ask", "55", "--run-url", url], {
      rules: [thread([]), post()],
      env,
    });
    expect(r.status).toBe(0);
    const read = r.ghCalls.findIndex((c) => c[0] === "api");
    const posted = r.ghCalls.findIndex((c) => c[0] === "issue" && c[1] === "comment");
    expect(read).toBeGreaterThanOrEqual(0);
    expect(posted).toBeGreaterThan(read);
  });

  /**
   * A run started by the node's own body has no ask until it claims one (#636) — the
   * step that never ran here. `ask=0` names no comment; inventing an id would name
   * somebody else's.
   */
  test("a run with no ask records that it had none", () => {
    const r = runWithFakeGh(scriptPath("report_pre_claim_failure.ts"), [...args, "--run-url", url], {
      rules: [thread([]), post()],
      env,
    });
    expect(r.status).toBe(0);
    expect(HANDOVER_TAG.readProse(postedBody(r))).toEqual({ state: "wrapped-up", ask: 0, run: 4359 });
  });

  /**
   * The race the claim path backs off in, seen from this writer: another run took the
   * ask. The ball is that run's, and a settlement here would close a handover that
   * completed — the duplicate dispose the record must never make.
   */
  test("an ask another run already claimed is not settled", () => {
    const r = runWithFakeGh(scriptPath("report_pre_claim_failure.ts"), [...args, "--ask", "55", "--run-url", url], {
      rules: [thread(["/engineer", "<!-- atomaton:took=55 run=4000 -->"]), post()],
      env,
    });
    expect(r.status).toBe(0);
    expect(postedBody(r)).toBe("");
    expect(r.stderr).toContain("taken");
  });

  /**
   * A re-run of a failed job keeps its `github.run_id`, so the second attempt finds the
   * first one's record and says nothing. One death, one settlement.
   */
  test("a run that already settled its handover does not settle it again", () => {
    const r = runWithFakeGh(scriptPath("report_pre_claim_failure.ts"), [...args, "--ask", "55", "--run-url", url], {
      rules: [thread(["<!-- atomaton:handover=wrapped-up ask=55 run=4359 -->"]), post()],
      env,
    });
    expect(r.status).toBe(0);
    expect(postedBody(r)).toBe("");
    expect(r.stderr).toContain("already-recorded");
  });

  /**
   * An unreadable thread is not an answer, and the record is a claim about the thread.
   * Red rather than silent-green: the run's log is the only place that says the
   * settlement was not made.
   */
  test("a thread that cannot be read writes nothing, and says so in the log", () => {
    const r = runWithFakeGh(scriptPath("report_pre_claim_failure.ts"), [...args, "--ask", "55", "--run-url", url], {
      rules: [thread([], 1), post()],
      env,
    });
    expect(r.status).toBe(1);
    expect(postedBody(r)).toBe("");
    expect(r.stderr).toContain("::error::");
    expect(r.stderr).toContain("could not read #9's thread");
  });

  /**
   * The run died before the step that resolves who to tell, so the login arrives
   * empty. Resolving it from the thread is what makes this a notification rather than
   * a comment somebody has to go looking for.
   */
  test("resolves the person to mention when none was passed at all", () => {
    const r = runWithFakeGh(scriptPath("report_pre_claim_failure.ts"), [...args, "--ask", "55", "--run-url", url], {
      rules: [
        thread([]),
        { match: ["api"], stdout: JSON.stringify({ body: "", login: "asked-for-it", type: "User" }) },
        post(),
      ],
      env,
    });
    expect(r.status).toBe(0);
    expect(postedBody(r)).toContain("@asked-for-it");
  });

  test("turns red when the comment does not land — the log is the only record left", () => {
    const r = runWithFakeGh(
      scriptPath("report_pre_claim_failure.ts"),
      [...args, "--ask", "55", "--run-url", url, "--notify", "yuma-seno"],
      { rules: [thread([]), post(1)], env },
    );
    expect(r.status).toBe(1);
    expect(r.stderr).toContain("::error::");
    expect(r.stderr).toContain("could not post the failed run's handover record");
  });
});
