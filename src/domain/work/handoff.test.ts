import { describe, expect, test } from "bun:test";
import { decidePostMergeHandoff, decideRejectionHandoff, parkedClaim, rejectionNotice, rejectionResumeSentence } from "./handoff.ts";
import { addressed } from "./testing/addressee.ts";

describe("decidePostMergeHandoff", () => {
  test("no-parent when the PR has no linked parent issue", () => {
    expect(
      decidePostMergeHandoff({ parentIssue: undefined, parentAlreadyClosed: false, originAgent: undefined }),
    ).toEqual({ kind: "no-parent" });
  });

  test("already-closed when the parent is already closed, even if an origin agent is tagged", () => {
    expect(
      decidePostMergeHandoff({ parentIssue: 5, parentAlreadyClosed: true, originAgent: addressed("engineer") }),
    ).toEqual({ kind: "already-closed", parentIssue: 5 });
  });

  test("reinvoke-origin-agent when an origin agent is tagged and the parent is still open", () => {
    expect(
      decidePostMergeHandoff({ parentIssue: 5, parentAlreadyClosed: false, originAgent: addressed("engineer") }),
    ).toEqual({ kind: "reinvoke-origin-agent", parentIssue: 5, agent: addressed("engineer") });
  });

  test("close-directly when there is no origin agent tag", () => {
    expect(
      decidePostMergeHandoff({ parentIssue: 5, parentAlreadyClosed: false, originAgent: undefined }),
    ).toEqual({ kind: "close-directly", parentIssue: 5 });
  });

  test("already-closed takes priority over no origin agent too", () => {
    expect(
      decidePostMergeHandoff({ parentIssue: 5, parentAlreadyClosed: true, originAgent: undefined }),
    ).toEqual({ kind: "already-closed", parentIssue: 5 });
  });
});

describe("decideRejectionHandoff", () => {
  test("nothing (no-parent) when the pull request has no linked issue", () => {
    expect(
      decideRejectionHandoff({ parentIssue: undefined, parentAlreadyClosed: false, originAgent: undefined }),
    ).toEqual({ kind: "nothing", why: "no-parent" });
  });

  test("nothing (already-closed) when the issue is closed -- the person is saying it is finished", () => {
    expect(
      decideRejectionHandoff({ parentIssue: 5, parentAlreadyClosed: true, originAgent: addressed("engineer") }),
    ).toEqual({ kind: "nothing", why: "already-closed" });
  });

  test("tells a person, naming the origin agent, when the issue is still open", () => {
    expect(
      decideRejectionHandoff({ parentIssue: 5, parentAlreadyClosed: false, originAgent: addressed("engineer") }),
    ).toEqual({ kind: "notify-person", parentIssue: 5, agent: addressed("engineer") });
  });

  test("nothing (no-origin-agent) for a pull request no run of ours opened", () => {
    expect(
      decideRejectionHandoff({ parentIssue: 5, parentAlreadyClosed: false, originAgent: undefined }),
    ).toEqual({ kind: "nothing", why: "no-origin-agent" });
  });

  test("already-closed wins over no origin agent too", () => {
    expect(
      decideRejectionHandoff({ parentIssue: 5, parentAlreadyClosed: true, originAgent: undefined }),
    ).toEqual({ kind: "nothing", why: "already-closed" });
  });

  /**
   * The reason this is its own decision and not `decidePostMergeHandoff` with a
   * flag: the same "no origin agent" input sends the merge route to
   * `close-directly` and the rejection route to nothing. Pinning both sides of
   * that fact so a refactor cannot quietly make them agree.
   */
  test("the no-origin-agent default is the merge route's opposite", () => {
    expect(decidePostMergeHandoff({ parentIssue: 5, parentAlreadyClosed: false, originAgent: undefined })).toEqual({
      kind: "close-directly",
      parentIssue: 5,
    });
    expect(decideRejectionHandoff({ parentIssue: 5, parentAlreadyClosed: false, originAgent: undefined })).toEqual({
      kind: "nothing",
      why: "no-origin-agent",
    });
  });
});

describe("rejectionResumeSentence", () => {
  const agent = addressed("engineer");

  /**
   * #1070: the notice used to assert "the branch still exists" from the presence of
   * the origin-agent tag — a fact about the tag, not the branch. The sentence now
   * takes the branch as it was read at the act, and says only what the read supports.
   */
  test("a branch that was read is named as the confirmed resume path", () => {
    const sentence = rejectionResumeSentence(agent, { read: "present", name: "atomaton/issue-5" });
    expect(sentence).toContain("(`atomaton/issue-5`) still exists");
    expect(sentence).toContain("/engineer");
    expect(sentence).toContain("close this issue if the close settled it");
  });

  test("a branch nobody could read does not become an assertion that it exists", () => {
    const sentence = rejectionResumeSentence(agent, { read: "unreadable" });
    expect(sentence).not.toContain("still exists");
    expect(sentence).not.toContain("is gone");
    expect(sentence).toContain("could not be read just now");
    expect(sentence).toContain("resume path is not confirmed");
    expect(sentence).toContain("/engineer");
  });

  /**
   * `not-on-origin` is origin ANSWERING "not there" — a measured absence, not a failed
   * read. Folding it into "unreadable" hides the fact the read was for (#1070 review).
   */
  test("a branch origin says is gone is said outright", () => {
    const sentence = rejectionResumeSentence(agent, { read: "absent" });
    expect(sentence).toContain("is gone now");
    expect(sentence).not.toContain("still exists");
    expect(sentence).not.toContain("could not be read");
    expect(sentence).toContain("/engineer");
    expect(sentence).toContain("close this issue if the close settled it");
  });
});

/**
 * The three sentences share their parts, and sharing is how a doubled condition slipped
 * through fragment matching before (#1070 review): the assembled sentence is pinned
 * whole, so a modifier landing on the wrong clause fails here rather than on the page.
 */
describe("rejectionResumeSentence — the assembled sentences", () => {
  const agent = addressed("engineer");

  test.each([
    ["present", rejectionResumeSentence(agent, { read: "present", name: "b" })],
    ["absent", rejectionResumeSentence(agent, { read: "absent" })],
    ["unreadable", rejectionResumeSentence(agent, { read: "unreadable" })],
  ])("%s ends with the close clause, once", (_kind, sentence) => {
    expect(sentence.endsWith("or close this issue if the close settled it.")).toBe(true);
    expect(sentence.match(/if the close settled it/g)).toHaveLength(1);
  });
});

/**
 * #1275: the notice is addressed to a person, but the parent's turn is only theirs if
 * the notice ANSWERS the claim the park left open. These are the states the decision is
 * taken over — the thread's own, and the run's, which the thread cannot answer for.
 */
describe("parkedClaim", () => {
  const parked = {
    readable: true,
    openClaim: { ask: 800, run: 42 },
    newestTurnEvent: { event: "waiting" },
  } as const;
  const finished = { read: true, finished: true } as const;

  test("answers the claim a park left open, once its run is over", () => {
    expect(parkedClaim(parked, finished)).toBe(800);
  });

  test("a run that took the park over is working, and is not ended by a notice", () => {
    expect(parkedClaim(parked, { read: true, finished: false })).toBeUndefined();
  });

  test("an unreadable run is not a finished one", () => {
    expect(parkedClaim(parked, { read: false, why: "gh exited 1" })).toBeUndefined();
    expect(parkedClaim(parked, undefined)).toBeUndefined();
  });

  test("a thread that is not parked is somebody else's turn", () => {
    expect(parkedClaim({ ...parked, newestTurnEvent: { event: "returned" } }, finished)).toBeUndefined();
    expect(parkedClaim({ readable: true, openClaim: { ask: 800, run: 42 } }, finished)).toBeUndefined();
  });

  test("nothing to answer when there is no claim, or no thread", () => {
    expect(parkedClaim({ readable: true, newestTurnEvent: { event: "waiting" } }, finished)).toBeUndefined();
    expect(parkedClaim({ readable: false }, finished)).toBeUndefined();
  });
});

describe("rejectionNotice", () => {
  const agent = addressed("engineer");
  const branch = { read: "present", name: "atomaton/issue-5" } as const;

  test("names the person, the pull request and the resume, and carries no tag of its own", () => {
    const body = rejectionNotice({ notify: "octocat", prNumber: 12, agent, branch });
    expect(body).toContain("@octocat Atomaton: pull request #12");
    expect(body).toContain("closed without merging");
    expect(body).toContain("(`atomaton/issue-5`) still exists");
    expect(body).toContain("/engineer");
    // The ending is the composer's: this text is the same whether or not one is written.
    expect(body).not.toContain("atomaton:");
  });
});
