/**
 * notify-pr-rejected.test.ts — the close notice that hands a person the parent's turn
 * (#1275).
 *
 * The notice is written on the parent issue, and the guard reads that issue's thread:
 * a parent whose run parked on work under it still holds the claim the park left open
 * (#208), so a notice that told a person "comment /<agent>" over that thread sent them
 * to a comment the guard removed. The notice now answers the parked claim, and these
 * are the two bodies it can be — with an ending, and without one.
 *
 * The judgment that decides WHICH (`parkedClaim`) is `domain/work/handoff.test.ts`'s; only
 * the composition is here, so these tests hand it the answer instead of reconstructing a
 * thread.
 */
import { describe, expect, test } from "bun:test";
import { rejectionCloseNotice } from "./notify-pr-rejected.ts";
import { addressed } from "../../domain/work/testing/addressee.ts";

const agent = addressed("engineer");
const branch = { read: "present", name: "atomaton/issue-5" } as const;

describe("rejectionCloseNotice", () => {
  test("answering a parked claim writes the ending that hands the turn over", () => {
    const body = rejectionCloseNotice({ notify: "octocat", prNumber: 12, agent, branch, answers: 800 });
    // The shape `expire-checks-wait.ts` writes for the same hand-back (#1265): `done`,
    // the parked ask, and no run behind it.
    expect(body).toContain("<!-- atomaton:ended=done answers=800 run=0 -->");
    // The notice stays in the model's context, as it always was, and still addresses
    // the person it is written for.
    expect(body).toContain("<!-- atomaton:llm-context=include -->");
    expect(body).toContain("@octocat Atomaton: pull request #12");
  });

  test("nothing to answer means no ending at all", () => {
    const body = rejectionCloseNotice({ notify: "octocat", prNumber: 12, agent, branch });
    expect(body).not.toContain("atomaton:ended");
    expect(body).toContain("<!-- atomaton:llm-context=include -->");
    expect(body).toContain("@octocat Atomaton: pull request #12");
  });
});
