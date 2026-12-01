import { describe, expect, test } from "bun:test";
import { runWithFakeGh, scriptPath } from "./testing/harness.ts";
import { AGENT_TAG, ENDED_TAG, LLM_CONTEXT_TAG } from "../../adapters/github/tags.ts";
import { recoveryLines } from "../../domain/work/comment-command.ts";

/**
 * The ending a run leaves when it dies before it claims the turn (#791).
 *
 * Two facts are the whole of it, and either one missing puts the node back where it
 * was: the comment has to land — a failed run whose thread says nothing is what the
 * issue is about — and its ending has to name the run while answering NO ask, because
 * a turn that was never claimed answers nothing. A guessed ask would close a turn this
 * run did not take.
 */
describe("report_pre_claim_failure.ts", () => {
  const args = ["--number", "9", "--agent", "engineer", "--run-id", "4359"];
  const url = "https://example.test/actions/runs/4359";
  const env = { GITHUB_REPOSITORY: "acme/widgets" };

  function bodyOf(r: ReturnType<typeof runWithFakeGh>): string {
    const call = r.ghCalls.find((c) => c.includes("comment")) ?? [];
    return call[call.indexOf("--body") + 1] ?? "";
  }

  test("posts a `done` ending, naming the run and answering no ask", () => {
    const r = runWithFakeGh(scriptPath("report_pre_claim_failure.ts"), [...args, "--run-url", url, "--notify", "yuma-seno"], {
      rules: [{ match: ["issue", "comment"] }],
      env,
    });
    expect(r.status).toBe(0);
    const body = bodyOf(r);
    // The identity: this run, and `answers` left at the tag's zero — a turn that
    // claimed nothing answers nothing.
    expect(ENDED_TAG.readProse(body)).toEqual({ verb: "done", answers: 0, run: 4359 });
    expect(AGENT_TAG.readProse(body)).toBe("engineer");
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
   * The run died before the step that resolves who to tell, so the login arrives
   * empty. Resolving it from the thread is what makes this a notification rather than
   * a comment somebody has to go looking for.
   */
  test("resolves the person to mention when none was passed at all", () => {
    const r = runWithFakeGh(scriptPath("report_pre_claim_failure.ts"), [...args, "--run-url", url], {
      rules: [
        { match: ["issue", "comment"] },
        { match: ["api"], stdout: JSON.stringify({ body: "", login: "asked-for-it", type: "User" }) },
      ],
      env,
    });
    expect(r.status).toBe(0);
    expect(bodyOf(r)).toContain("@asked-for-it");
  });

  test("turns red when the comment does not land — the log is the only record left", () => {
    const r = runWithFakeGh(scriptPath("report_pre_claim_failure.ts"), [...args, "--run-url", url, "--notify", "yuma-seno"], {
      rules: [{ match: ["issue", "comment"], code: 1 }],
      env,
    });
    expect(r.status).toBe(1);
    expect(r.stderr).toContain("::error::");
    expect(r.stderr).toContain("could not post the failed run's ending");
  });
});
