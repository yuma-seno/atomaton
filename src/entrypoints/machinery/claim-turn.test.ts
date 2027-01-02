import { describe, expect, test } from "bun:test";
import { existsSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { claimCommentBody, claimOnMarkerBody, raceOutcome } from "./claim-turn.ts";
import { patrolRecords } from "./lib/restart-facts.ts";
import { readers } from "../../adapters/github/thread.ts";
import { FREEZE_STOP_TAG, DISPATCH_TAG, ENDED_TAG, LLM_CONTEXT_TAG, PERSON_ASKED_TAG, STOP_TAG, TOOK_TAG } from "../../adapters/github/tags.ts";
import { commentWrites, githubWrites, parentChain, runWithFakeGh, scriptPath, type FakeGhRule } from "./testing/harness.ts";

/**
 * The claim's race check (#285): two runs reaching for one ask are separated by
 * the claim comment ids themselves — the older claim holds the turn, the newer run
 * backs off. Per-node concurrency serialises the two runners, so the check cannot
 * itself race; what is pinned here is the comparison and the wire format the
 * watch's gates read back.
 */

const body = (id: number, ask: number, run: number) => ({ id, body: claimCommentBody({ ask, run }) });

describe("raceOutcome", () => {
  test("a claim with nothing older on the same ask holds the turn", () => {
    expect(raceOutcome([body(10, 55, 7)], { id: 10, ask: 55 })).toBe("held");
    expect(raceOutcome([], { id: 11, ask: 55 })).toBe("held");
  });

  test("an older claim on the same ask wins, and this run backs off", () => {
    // The acceptance condition: two runs processing one ask, one proceeds.
    const comments = [body(10, 55, 7), body(11, 55, 8)];
    expect(raceOutcome(comments, { id: 11, ask: 55 })).toBe("backed-off");
    expect(raceOutcome(comments, { id: 10, ask: 55 })).toBe("held");
  });

  test("a claim on a DIFFERENT ask does not back this one off", () => {
    const comments = [body(10, 55, 7), body(11, 56, 8)];
    expect(raceOutcome(comments, { id: 11, ask: 56 })).toBe("held");
  });

  test("a claim newer than mine is not consulted — only the older one holds", () => {
    expect(raceOutcome([body(10, 55, 7), body(11, 55, 8)], { id: 10, ask: 55 })).toBe("held");
  });

  test("the fix cycle: the re-validated run claims the fresh push comment, not the pushing run's ask", () => {
    // The thread a fix push leaves: the person's command (the engineer's ask, which
    // the engineer claimed and answered by pushing), and the push comment
    // `commit_and_push` posts for the re-validated run to claim. The engineer's
    // claim is OLDER but holds a DIFFERENT ask — the comparison is per-ask, so the
    // reviewer's claim of the push comment holds and the cycle goes. (Quoting the
    // engineer's own ask here was the first cut: the reviewer lost this race every
    // time and the fix cycle was dead.)
    const comments = [
      { id: 10, body: "/engineer fix CI" },
      body(11, 10, 7),
      { id: 12, body: "<!-- atomaton:ended=done answers=10 run=7 -->" },
      body(13, 13, 8), // the push comment, claimed by the run validation dispatches
    ];
    expect(raceOutcome(comments, { id: 13, ask: 13 })).toBe("held");
  });

  test("two runs for one push comment race on it the way they race on a command", () => {
    const comments = [body(13, 13, 8)];
    expect(raceOutcome(comments, { id: 14, ask: 13 })).toBe("backed-off");
    expect(raceOutcome(comments, { id: 13, ask: 13 })).toBe("held");
  });

  test("only took tags count: a remark that mentions an ask is not a claim", () => {
    const comments = [
      { id: 10, body: "about ask 55: the took tag is prose here" },
      body(11, 55, 7),
    ];
    expect(raceOutcome(comments, { id: 11, ask: 55 })).toBe("held");
  });

  // The tag decides a claim, and the fence decides it is a sample (#304): a comment
  // quoting a took tag inside a code block has claimed nothing, so this run holds.
  test("a took tag quoted in a fenced sample does not back this run off", () => {
    const comments = [
      { id: 10, body: ["The claim format:", "```html", "<!-- atomaton:took=55 run=7 -->", "```"].join("\n") },
      body(11, 55, 8),
    ];
    expect(raceOutcome(comments, { id: 11, ask: 55 })).toBe("held");
  });

  // The heal-on-read exception: a claim blocks only while its RUN can still be working.
  // A claim whose run finished and never answered is a dead claim — the state a
  // cancelled or vanished run leaves — and backing off to it would wedge the ask,
  // because nothing was ever coming to answer it.
  test("an older claim whose run has finished does not back this run off", () => {
    const comments = [body(10, 55, 7), body(11, 55, 8)];
    expect(raceOutcome(comments, { id: 11, ask: 55 }, (run) => run === 7)).toBe("held");
  });

  test("an older claim whose run may still be working backs this run off", () => {
    const comments = [body(10, 55, 7), body(11, 55, 8)];
    expect(raceOutcome(comments, { id: 11, ask: 55 }, (run) => run === 999)).toBe("backed-off");
  });

  test("a claim that names no run, or a run nobody could ask about, still blocks", () => {
    // The conservative side is the one that does not release a working run's turn: a
    // claim without a run id is an older format, and an unreadable status is not an
    // answer.
    const noRun = { id: 10, body: claimCommentBody({ ask: 55, run: 0 }) };
    expect(raceOutcome([noRun, body(11, 55, 8)], { id: 11, ask: 55 }, () => false)).toBe("backed-off");
    expect(raceOutcome([body(10, 55, 7), body(11, 55, 8)], { id: 11, ask: 55 }, () => false)).toBe("backed-off");
  });

  test("without the lookup the comparison is the strict older-id one", () => {
    // The callers that have not been healed yet, and every test above: no lookup, no
    // exception.
    const comments = [body(10, 55, 7), body(11, 55, 8)];
    expect(raceOutcome(comments, { id: 11, ask: 55 })).toBe("backed-off");
  });

  // #1194: the duplicate a lost dispatch response leaves behind. The older claim's run
  // is finished, which the heal-on-read above would let this run take over — but that
  // run wrote its ending, so the ask is answered and the turn would repeat the work.
  test("an older claim whose finished run ANSWERED the ask backs this run off", () => {
    const ending = { id: 14, body: ENDED_TAG.write({ verb: "done", answers: 55, run: 7 }) };
    // The ending sits after this run's own claim: an answer's record is an answer
    // wherever it landed, so the scan is not limited to the comments older than the claim.
    const comments = [body(10, 55, 7), body(13, 55, 8), ending];
    expect(raceOutcome(comments, { id: 13, ask: 55 }, (run) => run === 7)).toBe("backed-off");
  });

  test("an ending for another ask, or from another run, leaves the dead claim dead", () => {
    // The answer has to be this ask, from this claim's run: anything else is a different
    // turn's record, and the heal-on-read still releases the claim.
    const withEnding = (answers: number, run: number) => [
      body(10, 55, 7),
      { id: 12, body: ENDED_TAG.write({ verb: "done", answers, run }) },
      body(13, 55, 8),
    ];
    expect(raceOutcome(withEnding(56, 7), { id: 13, ask: 55 }, (run) => run === 7)).toBe("held");
    expect(raceOutcome(withEnding(55, 8), { id: 13, ask: 55 }, (run) => run === 7)).toBe("held");
  });

  test("an ending quoted in a fenced sample has answered nothing", () => {
    const quoted = {
      id: 12,
      body: ["The ending format:", "```html", ENDED_TAG.write({ verb: "done", answers: 55, run: 7 }), "```"].join("\n"),
    };
    const comments = [body(10, 55, 7), quoted, body(13, 55, 8)];
    expect(raceOutcome(comments, { id: 13, ask: 55 }, (run) => run === 7)).toBe("held");
  });
});

/**
 * A dispatch marker and the request it records dispatching are one request (#2478): of the
 * claims on either, the one written first holds it and the others back off.
 *
 * A claim on a marker is an edit of it, so comment ids do not say who claimed first:
 * `updatedAt`, the time the comment carrying the claim was last written, does.
 */
describe("raceOutcome across a request and the marker that dispatched it", () => {
  const REQUEST = 55;
  const at = (second: number) => `2026-12-31T00:00:0${second}Z`;
  /** A run's claim on the request itself, as a separate comment. */
  const onRequest = (id: number) => (run: number, second: number) => ({
    comment: { ...body(id, REQUEST, run), updatedAt: at(second) },
    mine: { id, ask: REQUEST },
  });
  /** A run's claim on a marker that dispatched the request, edited into it. */
  const onMarker = (id: number) => (run: number, second: number) => ({
    comment: {
      id,
      body: claimOnMarkerBody(`${DISPATCH_TAG.write("reviewer")}\n<!-- atomaton:dispatches=${REQUEST} -->`, { ask: id, run }),
      updatedAt: at(second),
    },
    mine: { id, ask: id },
  });
  const inIdOrder = <T extends { id: number }>(...comments: T[]) => comments.sort((a, b) => a.id - b.id);
  const ended = (ask: number, run: number) => ({ id: 90, body: ENDED_TAG.write({ verb: "done", answers: ask, run }) });

  describe.each([
    ["the request, then a marker", onRequest(60), onMarker(70)],
    ["a marker, then the request", onMarker(60), onRequest(70)],
    ["the older marker, then the newer", onMarker(60), onMarker(70)],
    ["the newer marker, then the older", onMarker(70), onMarker(60)],
  ])("claimed: %s", (_, first, second) => {
    test.each([
      [7, 8],
      [8, 7],
    ])("run %i first holds it, run %i second backs off", (firstRun, secondRun) => {
      const a = first(firstRun, 1);
      const b = second(secondRun, 2);
      const comments = inIdOrder(a.comment, b.comment);
      expect(raceOutcome(comments, a.mine)).toBe("held");
      expect(raceOutcome(comments, b.mine)).toBe("backed-off");
    });
  });

  test.each([
    ["the request after a marker", onMarker(60), onRequest(70)],
    ["a marker after the request", onRequest(60), onMarker(70)],
    ["a second marker", onMarker(60), onMarker(70)],
  ])("a first run that finished without answering does not back off %s", (_, first, second) => {
    const b = second(8, 2);
    const comments = inIdOrder(first(7, 1).comment, b.comment);
    expect(raceOutcome(comments, b.mine, (run) => run === 7)).toBe("held");
  });

  test.each([
    ["the request", onRequest(70)],
    ["another marker", onMarker(70)],
  ])("a first run that answered its marker backs off %s", (_, second) => {
    const b = second(8, 2);
    const comments = inIdOrder(onMarker(60)(7, 1).comment, b.comment, ended(60, 7));
    expect(raceOutcome(comments, b.mine, (run) => run === 7)).toBe("backed-off");
  });

});

describe("claim-turn.ts backs off on duplicate body requests (#2565)", () => {
  function runClaimCli(args: string[], rules: FakeGhRule[], extraEnv: Record<string, string> = {}, runId = 8) {
    const dir = mkdtempSync(join(tmpdir(), "atomaton-claim-"));
    const outputFile = join(dir, "github_output");
    try {
      const r = runWithFakeGh(
        scriptPath("claim-turn.ts"),
        ["--number", "5", "--run-id", String(runId), ...args],
        {
          rules,
          env: { GITHUB_REPOSITORY: "owner/repo", GITHUB_OUTPUT: outputFile, ...extraEnv },
        },
      );
      return {
        ...r,
        output: existsSync(outputFile) ? readFileSync(outputFile, "utf8") : "",
      };
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  }

  const bodyMarker = (agent: string, type: "pr" | "issue") =>
    [
      LLM_CONTEXT_TAG.write("exclude"),
      DISPATCH_TAG.write(agent),
      "<!-- atomaton:dispatches=0 -->",
      `Atomaton: \`${agent}\` starting on this ${type === "pr" ? "pull request" : "issue"}.`,
    ].join("\n");

  const claimedMarker = (id: number, agent: string, type: "pr" | "issue", run: number, updatedAt: string) => ({
    id,
    body: claimOnMarkerBody(bodyMarker(agent, type), { ask: id, run }),
    user: { type: "Bot" },
    updated_at: updatedAt,
  });

  const endingFor = (id: number, answers: number, run: number) => ({
    id,
    body: ENDED_TAG.write({ verb: "done", answers, run }),
    user: { type: "Bot" },
  });

  const deletedComment = (ghCalls: string[][], id: number) =>
    ghCalls.some((c) => c.includes("DELETE") && c.join(" ").includes(`issues/comments/${id}`));

  const postedComment = (ghCalls: string[][]) =>
    ghCalls.some((c) => c.includes("POST") && c.join(" ").includes("issues/5/comments"));

  test("a second dispatched PR body marker after an answered one backs off with ask=0 and is deleted", () => {
    const first = claimedMarker(60, "reviewer", "pr", 7, "2026-12-31T00:00:01Z");
    const ending = endingFor(65, 60, 7);
    const secondUnclaimed = { id: 70, body: bodyMarker("reviewer", "pr"), user: { type: "Bot" } };
    const secondClaimed = claimedMarker(70, "reviewer", "pr", 8, "2026-12-31T00:00:02Z");
    const r = runClaimCli(
      ["--ask", "70", "--agent", "reviewer", "--type", "pr"],
      [
        { match: ["api", "issues/5/comments", "--paginate"], after: ["issues/comments/70", "--method", "PATCH"], stdout: JSON.stringify([first, ending, secondClaimed]) },
        { match: ["api", "issues/5/comments", "--paginate"], stdout: JSON.stringify([first, ending, secondUnclaimed]) },
        { match: ["api", "issues/comments/70", "--method", "PATCH"], stdout: "" },
        { match: ["api", "issues/comments/70", "--method", "DELETE"], stdout: "" },
        { match: ["api", "repos/owner/repo/actions/runs/7"], stdout: JSON.stringify({ status: "completed" }) },
      ],
    );
    expect(r.status).toBe(0);
    expect(r.output).toContain("claimed=false");
    expect(r.output).toContain("ask=0");
    expect(deletedComment(r.ghCalls, 70)).toBe(true);
  });

  test.each([
    ["claimed earlier", "2026-12-31T00:00:01Z", "2026-12-31T00:00:02Z"],
    ["claimed in the same second with a smaller id", "2026-12-31T00:00:01Z", "2026-12-31T00:00:01Z"],
  ])("a second dispatched PR body marker backs off when the first is still live (%s)", (_, firstAt, secondAt) => {
    const first = claimedMarker(60, "reviewer", "pr", 7, firstAt);
    const secondUnclaimed = { id: 70, body: bodyMarker("reviewer", "pr"), user: { type: "Bot" } };
    const secondClaimed = claimedMarker(70, "reviewer", "pr", 8, secondAt);
    const r = runClaimCli(
      ["--ask", "70", "--agent", "reviewer", "--type", "pr"],
      [
        { match: ["api", "issues/5/comments", "--paginate"], after: ["issues/comments/70", "--method", "PATCH"], stdout: JSON.stringify([first, secondClaimed]) },
        { match: ["api", "issues/5/comments", "--paginate"], stdout: JSON.stringify([first, secondUnclaimed]) },
        { match: ["api", "issues/comments/70", "--method", "PATCH"], stdout: "" },
        { match: ["api", "issues/comments/70", "--method", "DELETE"], stdout: "" },
        { match: ["api", "repos/owner/repo/actions/runs/7"], stdout: JSON.stringify({ status: "in_progress" }) },
      ],
    );
    expect(r.status).toBe(0);
    expect(r.output).toContain("claimed=false");
    expect(r.output).toContain("ask=0");
    expect(deletedComment(r.ghCalls, 70)).toBe(true);
  });

  test("an atomaton-entry issue run backs off when an earlier body marker for the same agent was already answered", () => {
    const first = claimedMarker(60, "atomaton", "issue", 7, "2026-12-31T00:00:01Z");
    const ending = endingFor(65, 60, 7);
    const mintedUnclaimed = { id: 70, body: bodyMarker("atomaton", "issue"), user: { type: "Bot" } };
    const mintedClaimed = claimedMarker(70, "atomaton", "issue", 8, "2026-12-31T00:00:02Z");
    const r = runClaimCli(
      ["--agent", "atomaton", "--type", "issue"],
      [
        { match: ["api", "issues/5/comments", "--method", "POST"], stdout: "70" },
        { match: ["api", "issues/5/comments", "--paginate"], after: ["issues/comments/70", "--method", "PATCH"], stdout: JSON.stringify([first, ending, mintedClaimed]) },
        { match: ["api", "issues/5/comments", "--paginate"], after: ["issues/5/comments", "--method", "POST"], stdout: JSON.stringify([first, ending, mintedUnclaimed]) },
        { match: ["api", "issues/5/comments", "--paginate"], stdout: JSON.stringify([first, ending]) },
        { match: ["api", "issues/comments/70", "--method", "PATCH"], stdout: "" },
        { match: ["api", "issues/comments/70", "--method", "DELETE"], stdout: "" },
        { match: ["api", "repos/owner/repo/issues/5", "--jq"], stdout: "User 2026-12-31T00:00:00Z" },
        { match: ["api", "repos/owner/repo/actions/runs/7"], stdout: JSON.stringify({ status: "completed" }) },
      ],
      { GITHUB_EVENT_NAME: "issues" },
    );
    expect(r.status).toBe(0);
    expect(r.output).toContain("claimed=false");
    expect(r.output).toContain("ask=0");
    // Whether the implementation avoids minting or mints and deletes, no second marker may remain.
    expect(postedComment(r.ghCalls)).toBe(deletedComment(r.ghCalls, 70));
  });

  test("an atomaton-entry issue run backs off when an earlier body marker for the same agent is still live", () => {
    const first = claimedMarker(60, "atomaton", "issue", 7, "2026-12-31T00:00:01Z");
    const mintedUnclaimed = { id: 70, body: bodyMarker("atomaton", "issue"), user: { type: "Bot" } };
    const mintedClaimed = claimedMarker(70, "atomaton", "issue", 8, "2026-12-31T00:00:02Z");
    const r = runClaimCli(
      ["--agent", "atomaton", "--type", "issue"],
      [
        { match: ["api", "issues/5/comments", "--method", "POST"], stdout: "70" },
        { match: ["api", "issues/5/comments", "--paginate"], after: ["issues/comments/70", "--method", "PATCH"], stdout: JSON.stringify([first, mintedClaimed]) },
        { match: ["api", "issues/5/comments", "--paginate"], after: ["issues/5/comments", "--method", "POST"], stdout: JSON.stringify([first, mintedUnclaimed]) },
        { match: ["api", "issues/5/comments", "--paginate"], stdout: JSON.stringify([first]) },
        { match: ["api", "issues/comments/70", "--method", "PATCH"], stdout: "" },
        { match: ["api", "issues/comments/70", "--method", "DELETE"], stdout: "" },
        { match: ["api", "repos/owner/repo/issues/5", "--jq"], stdout: "User 2026-12-31T00:00:00Z" },
        { match: ["api", "repos/owner/repo/actions/runs/7"], stdout: JSON.stringify({ status: "in_progress" }) },
      ],
      { GITHUB_EVENT_NAME: "issues" },
    );
    expect(r.status).toBe(0);
    expect(r.output).toContain("claimed=false");
    expect(r.output).toContain("ask=0");
    expect(postedComment(r.ghCalls)).toBe(deletedComment(r.ghCalls, 70));
  });

  test("a manual workflow_dispatch run does not back off against a finished body marker", () => {
    const first = claimedMarker(60, "atomaton", "issue", 7, "2026-12-31T00:00:01Z");
    const ending = endingFor(65, 60, 7);
    const mintedUnclaimed = { id: 70, body: bodyMarker("atomaton", "issue"), user: { type: "Bot" } };
    const mintedClaimed = claimedMarker(70, "atomaton", "issue", 8, "2026-12-31T00:00:02Z");
    const r = runClaimCli(
      ["--agent", "atomaton", "--type", "issue"],
      [
        { match: ["api", "issues/5/comments", "--method", "POST"], stdout: "70" },
        { match: ["api", "issues/5/comments", "--paginate"], after: ["issues/comments/70", "--method", "PATCH"], stdout: JSON.stringify([first, ending, mintedClaimed]) },
        { match: ["api", "issues/5/comments", "--paginate"], after: ["issues/5/comments", "--method", "POST"], stdout: JSON.stringify([first, ending, mintedUnclaimed]) },
        { match: ["api", "issues/5/comments", "--paginate"], stdout: JSON.stringify([first, ending]) },
        { match: ["api", "issues/comments/70", "--method", "PATCH"], stdout: "" },
        { match: ["api", "repos/owner/repo/issues/5", "--jq"], stdout: "User 2026-12-31T00:00:00Z" },
      ],
      { GITHUB_EVENT_NAME: "workflow_dispatch" },
    );
    expect(r.status).toBe(0);
    expect(r.output).toContain("claimed=true");
    expect(r.output).toContain("ask=70");
    expect(deletedComment(r.ghCalls, 70)).toBe(false);
  });

  test("a body marker for a different agent does not back off this run", () => {
    const first = claimedMarker(60, "engineer", "pr", 7, "2026-12-31T00:00:01Z");
    const secondUnclaimed = { id: 70, body: bodyMarker("reviewer", "pr"), user: { type: "Bot" } };
    const secondClaimed = claimedMarker(70, "reviewer", "pr", 8, "2026-12-31T00:00:02Z");
    const r = runClaimCli(
      ["--ask", "70", "--agent", "reviewer", "--type", "pr"],
      [
        { match: ["api", "issues/5/comments", "--paginate"], after: ["issues/comments/70", "--method", "PATCH"], stdout: JSON.stringify([first, secondClaimed]) },
        { match: ["api", "issues/5/comments", "--paginate"], stdout: JSON.stringify([first, secondUnclaimed]) },
        { match: ["api", "issues/comments/70", "--method", "PATCH"], stdout: "" },
        { match: ["api", "repos/owner/repo/actions/runs/7"], stdout: JSON.stringify({ status: "in_progress" }) },
      ],
    );
    expect(r.status).toBe(0);
    expect(r.output).toContain("claimed=true");
    expect(r.output).toContain("ask=70");
    expect(deletedComment(r.ghCalls, 70)).toBe(false);
  });

  test("a dead unanswered body marker claim does not block a fresh body marker", () => {
    const first = claimedMarker(60, "reviewer", "pr", 7, "2026-12-31T00:00:01Z");
    const secondUnclaimed = { id: 70, body: bodyMarker("reviewer", "pr"), user: { type: "Bot" } };
    const secondClaimed = claimedMarker(70, "reviewer", "pr", 8, "2026-12-31T00:00:02Z");
    const r = runClaimCli(
      ["--ask", "70", "--agent", "reviewer", "--type", "pr"],
      [
        { match: ["api", "issues/5/comments", "--paginate"], after: ["issues/comments/70", "--method", "PATCH"], stdout: JSON.stringify([first, secondClaimed]) },
        { match: ["api", "issues/5/comments", "--paginate"], stdout: JSON.stringify([first, secondUnclaimed]) },
        { match: ["api", "issues/comments/70", "--method", "PATCH"], stdout: "" },
        { match: ["api", "repos/owner/repo/actions/runs/7"], stdout: JSON.stringify({ status: "completed" }) },
      ],
    );
    expect(r.status).toBe(0);
    expect(r.output).toContain("claimed=true");
    expect(r.output).toContain("ask=70");
    expect(deletedComment(r.ghCalls, 70)).toBe(false);
  });

  test("in a same-second post-claim race on two body markers, the smaller id holds and the larger id deletes itself", () => {
    const firstUnclaimed = { id: 60, body: bodyMarker("reviewer", "pr"), user: { type: "Bot" } };
    const secondUnclaimed = { id: 70, body: bodyMarker("reviewer", "pr"), user: { type: "Bot" } };
    const firstClaimed = claimedMarker(60, "reviewer", "pr", 7, "2026-12-31T00:00:01Z");
    const secondClaimed = claimedMarker(70, "reviewer", "pr", 8, "2026-12-31T00:00:01Z");
    const baseRules = (ownId: number): FakeGhRule[] => [
      { match: ["api", "issues/5/comments", "--paginate"], after: [`issues/comments/${ownId}`, "--method", "PATCH"], stdout: JSON.stringify([firstClaimed, secondClaimed]) },
      { match: ["api", "issues/5/comments", "--paginate"], stdout: JSON.stringify([firstUnclaimed, secondUnclaimed]) },
      { match: ["api", `issues/comments/${ownId}`, "--method", "PATCH"], stdout: "" },
      { match: ["api", `issues/comments/${ownId}`, "--method", "DELETE"], stdout: "" },
      { match: ["api", "repos/owner/repo/actions/runs/7"], stdout: JSON.stringify({ status: "in_progress" }) },
      { match: ["api", "repos/owner/repo/actions/runs/8"], stdout: JSON.stringify({ status: "in_progress" }) },
    ];
    const winner = runClaimCli(["--ask", "60", "--agent", "reviewer", "--type", "pr"], baseRules(60), {}, 7);
    expect(winner.status).toBe(0);
    expect(winner.output).toContain("claimed=true");
    expect(winner.output).toContain("ask=60");
    expect(deletedComment(winner.ghCalls, 60)).toBe(false);

    const loser = runClaimCli(["--ask", "70", "--agent", "reviewer", "--type", "pr"], baseRules(70));
    expect(loser.status).toBe(0);
    expect(loser.output).toContain("claimed=false");
    expect(loser.output).toContain("ask=0");
    expect(deletedComment(loser.ghCalls, 70)).toBe(true);
  });
});

describe("claimCommentBody", () => {
  test("the claim is machinery bookkeeping: excluded from the model's context", () => {
    const body = claimCommentBody({ ask: 55, run: 7 });
    expect(body).toContain("atomaton:llm-context=exclude");
    expect(body).toContain("<!-- atomaton:took=55 run=7 -->");
  });

  test("the claim also carries a line a person can read, under the tags (#349)", () => {
    // GitHub renders neither tag, so tags alone reached the page as a comment with
    // an empty body — the record has to stay and something visible has to join it.
    expect(claimCommentBody({ ask: 55, run: 7 })).toBe(
      [
        "<!-- atomaton:llm-context=exclude -->",
        "<!-- atomaton:took=55 run=7 -->",
        "Atomaton: claimed this turn.",
      ].join("\n"),
    );
  });

  test("the visible line is prose only: it claims the turn and moves nothing else", () => {
    // The trap the line could have set: prose that reads as a request for an agent
    // or as an ending would make the claim itself a turn-changing event.
    const body = claimCommentBody({ ask: 55, run: 7 });
    expect(readers.claim(body)).toEqual({ ask: 55, run: 7 });
    expect(readers.requestedAgent(body)).toBe("");
    expect(readers.ending(body)).toBe("");
    expect(readers.isDispatchMarker(body)).toBe(false);
  });
});

describe("claimOnMarkerBody", () => {
  const marker = (context: string) =>
    [LLM_CONTEXT_TAG.write(context), DISPATCH_TAG.write("engineer"), "Atomaton: `engineer` starting on this issue."].join("\n");

  test("appends the claim under the marker instead of writing a second comment", () => {
    const body = claimOnMarkerBody(marker("exclude"), { ask: 55, run: 7 });
    expect(body).toBe(`${marker("exclude")}\n<!-- atomaton:took=55 run=7 -->`);
    // One comment can carry both roles: the marker a later dispatch is ordered
    // against, and the claim the guard and the run watch read.
    expect(readers.isDispatchMarker(body)).toBe(true);
    expect(readers.claim(body)).toEqual({ ask: 55, run: 7 });
  });

  test("the marker's llm-context stays exactly as its writer set it", () => {
    // The post-merge and rejection directives are written `include`: they are the
    // first user message the re-invoked run reads. The claim used to carry its own
    // `exclude` because it was its own comment, and bringing that line onto the
    // marker would delete the directive from the model's context. Only the took
    // line is added.
    const include = claimOnMarkerBody(marker("include"), { ask: 55, run: 7 });
    expect(LLM_CONTEXT_TAG.readProse(include)).toBe("include");
    expect(include.match(/llm-context/g)).toHaveLength(1);

    const exclude = claimOnMarkerBody(marker("exclude"), { ask: 55, run: 7 });
    expect(LLM_CONTEXT_TAG.readProse(exclude)).toBe("exclude");
    expect(exclude.match(/llm-context/g)).toHaveLength(1);
  });

  test("a claim on one marker does not read as a claim on another ask", () => {
    const body = claimOnMarkerBody(marker("exclude"), { ask: 55, run: 7 });
    expect(readers.claim(body)?.ask).toBe(55);
  });
});

/**
 * The script itself, against a fake `gh`: the branch that edits the ask's dispatch
 * marker is the one that changed what the thread receives, so its wire traffic is
 * pinned here rather than only through the pure body helper.
 */
describe("claimOnMarkerBody on a patrol restart's marker", () => {
  const restart =
    "<!-- atomaton:llm-context=exclude -->\n/engineer\n<!-- atomaton:dispatch=engineer -->\n" +
    "<!-- atomaton:patrol=redispatched -->\nAtomaton: the patrol started it (attempt 1 of 3).";

  test("keeps the request line and the patrol's record, so one claim leaves one counted attempt", () => {
    const claimed = claimOnMarkerBody(restart, { ask: 55, run: 7 });
    expect(claimed).toContain("/engineer");
    expect(claimed).toContain("atomaton:patrol=redispatched");
    expect(claimed).toContain("atomaton:took=55 run=7");
    expect(patrolRecords([{ id: 55, body: claimed, isHuman: false }]).attempts).toBe(1);
  });
});

describe("claim-turn.ts on a dispatch marker", () => {
  const MARKER = [
    LLM_CONTEXT_TAG.write("exclude"),
    DISPATCH_TAG.write("engineer"),
    "Atomaton: `engineer` starting on this issue.",
  ].join("\n");

  function run(rules: FakeGhRule[]) {
    const dir = mkdtempSync(join(tmpdir(), "atomaton-claim-"));
    const outputFile = join(dir, "github_output");
    try {
      const result = runWithFakeGh(scriptPath("claim-turn.ts"), ["--number", "5", "--ask", "55", "--run-id", "7"], {
        rules,
        env: { GITHUB_REPOSITORY: "owner/repo", GITHUB_OUTPUT: outputFile },
      });
      const output = readFileSync(outputFile, "utf8");
      return { ...result, output };
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  }

  const listing = (body: string) =>
    JSON.stringify([{ id: 55, body, user: { type: "Bot" } }]);

  // The order of two claims on two markers comes from GitHub's `updated_at`, so both
  // directions are run: with the field dropped on the way in, a run backs off in either.
  test.each([
    ["first: this run backs off", "2026-12-31T00:00:01Z", "claimed=false"],
    ["later: this run holds", "2026-12-31T00:00:03Z", "claimed=true"],
  ])("a newer marker for the same request, claimed %s", (_, otherAt, expected) => {
    const mine = `${MARKER}\n<!-- atomaton:dispatches=40 -->`;
    const comment = (id: number, body: string, updated_at: string) => ({ id, body, updated_at, user: { type: "Bot" } });
    const other = comment(60, claimOnMarkerBody(mine, { ask: 60, run: 9 }), otherAt);
    const thread = (own: string, at: string) => JSON.stringify([comment(55, own, at), other]);
    const r = run([
      { match: ["api", "actions/runs/9"], stdout: '{"status":"in_progress"}' },
      { match: ["api", "issues/5/comments", "--paginate"], attempt: 1, stdout: thread(mine, "2026-12-31T00:00:00Z") },
      { match: ["api", "issues/comments/55", "--method", "PATCH"], stdout: "" },
      {
        match: ["api", "issues/5/comments", "--paginate"],
        stdout: thread(claimOnMarkerBody(mine, { ask: 55, run: 7 }), "2026-12-31T00:00:02Z"),
      },
    ]);
    expect(r.status).toBe(0);
    expect(r.output).toContain(expected);
  });

  test("appends the claim to the marker and posts no second comment", () => {
    const claimed = claimOnMarkerBody(MARKER, { ask: 55, run: 7 });
    const r = run([
      // 1. the thread before the claim, 2. the read-back of the edit, which the race is judged on.
      { match: ["api", "issues/5/comments", "--paginate"], attempt: 1, stdout: listing(MARKER) },
      { match: ["api", "issues/comments/55", "--method", "PATCH"], stdout: "" },
      { match: ["api", "issues/5/comments", "--paginate"], attempt: 2, stdout: listing(claimed) },
    ]);
    expect(r.status).toBe(0);
    expect(r.output).toContain("claimed=true");

    // The dispatch marker's own line stays, and the claim is the only new comment
    // content: nothing was POSTed, because the marker became the claim's carrier.
    expect(r.ghCalls.some((c) => c.includes("--method") && c.includes("POST"))).toBe(false);
    const patch = r.ghCalls.find((c) => c.includes("PATCH")) ?? [];
    const body = patch[patch.indexOf("-f") + 1] ?? "";
    expect(body).toContain("starting on this issue");
    expect(body).toContain("atomaton:took=55 run=7");
    expect(body.match(/llm-context/g)).toHaveLength(1);
  });

  describe("on a pull request the claim records the head it started on", () => {
    const HEAD = "8b67a0908b67a0908b67a0908b67a0908b67a090";
    const prRun = (view: FakeGhRule) => {
      const claimed = claimOnMarkerBody(MARKER, { ask: 55, run: 7, head: HEAD });
      const dir = mkdtempSync(join(tmpdir(), "atomaton-claim-"));
      try {
        const result = runWithFakeGh(
          scriptPath("claim-turn.ts"),
          ["--number", "5", "--ask", "55", "--run-id", "7", "--type", "pr"],
          {
            rules: [
              view,
              { match: ["api", "issues/5/comments", "--paginate"], attempt: 1, stdout: listing(MARKER) },
              { match: ["api", "issues/comments/55", "--method", "PATCH"], stdout: "" },
              { match: ["api", "issues/5/comments", "--paginate"], attempt: 2, stdout: listing(claimed) },
            ],
            env: { GITHUB_REPOSITORY: "owner/repo", GITHUB_OUTPUT: join(dir, "github_output") },
          },
        );
        return result;
      } finally {
        rmSync(dir, { recursive: true, force: true });
      }
    };
    const patched = (r: ReturnType<typeof prRun>) => {
      const patch = r.ghCalls.find((c) => c.includes("PATCH")) ?? [];
      return patch[patch.indexOf("-f") + 1] ?? "";
    };

    test("a head that could be read is written on the claim", () => {
      const r = prRun({ match: ["pr", "view", "5"], stdout: JSON.stringify({ headRefOid: HEAD }) });
      expect(r.status).toBe(0);
      expect(patched(r)).toContain(`atomaton:took=55 run=7 head=${HEAD}`);
    });

    test("a head that could not be read still leaves the claim, without a head", () => {
      const r = prRun({ match: ["pr", "view", "5"], stdout: "", stderr: "boom", code: 1 });
      expect(r.status).toBe(0);
      expect(patched(r)).toContain("atomaton:took=55 run=7");
      expect(patched(r)).not.toContain("head=");
    });
  });

  test("a pull request merged before the claim: the claim is released, no agent turn, nothing is posted", () => {
    const claimed = claimOnMarkerBody(MARKER, { ask: 55, run: 7 });
    const r = run([
      // The freeze check reads the thread once, ahead of the claim.
      { match: ["api", "issues/5/comments", "--paginate"], attempt: 1, stdout: listing(MARKER) },
      { match: ["api", "issues/5/comments", "--paginate"], attempt: 2, stdout: listing(MARKER) },
      { match: ["api", "issues/comments/55", "--method", "PATCH"], stdout: "" },
      { match: ["api", "issues/5/comments", "--paginate"], attempt: 3, stdout: listing(claimed) },
      { match: ["api", "issues/5/comments", "--paginate"], attempt: 4, stdout: listing(claimed) },
      {
        match: ["api", "repos/owner/repo/issues/5"],
        notMatch: ["comments", "PATCH"],
        stdout: JSON.stringify({ state: "closed", pull_request: { merged_at: "2026-12-18T10:06:44Z" }, labels: [] }),
      },
    ]);
    expect(r.status).toBe(0);
    expect(r.output).toContain("claimed=false");
    // The claim comes back off the marker, and no comment of any kind is written.
    const patches = r.ghCalls.filter((c) => c.includes("PATCH"));
    expect(patches).toHaveLength(2);
    const lastBody = patches[1]?.[(patches[1]?.indexOf("-f") ?? 0) + 1] ?? "";
    expect(lastBody).not.toContain("atomaton:took");
    expect(r.ghCalls.some((c) => c.includes("POST"))).toBe(false);
    expect(r.ghCalls.some((c) => c[0] === "issue" && c[1] === "comment")).toBe(false);
  });

  /**
   * The chain #5 → #4 → #3, with one event landing between the dispatch and the claim.
   * `ask` is written at 10:00; a stop at 10:05 is newer than it, one at 09:00 is not.
   */
  describe("an event on the node or an ancestor between the dispatch and the claim", () => {
    const STOP = (at: string) => ({
      id: 70,
      body: `${STOP_TAG.write("requested")}\nAtomaton: stop requested.`,
      user: { type: "Bot" },
      created_at: at,
    });

    function chainRun(event: { closed?: number; stop?: { node: number; at: string } }, marker = MARKER) {
      const claimed = claimOnMarkerBody(marker, { ask: 55, run: 7 });
      const stateOf = (n: number) =>
        JSON.stringify({ state: event.closed === n ? "closed" : "open", labels: [] });
      const threadOf = (n: number) =>
        JSON.stringify([
          ...(n === 5 ? [{ id: 55, body: claimed, user: { type: "Bot" } }] : []),
          ...(event.stop?.node === n ? [STOP(event.stop.at)] : []),
        ]);
      return run([
        // The freeze check reads the thread once, ahead of the claim.
        { match: ["api", "issues/5/comments", "--paginate"], attempt: 1, stdout: listing(marker) },
        { match: ["api", "issues/5/comments", "--paginate"], attempt: 2, stdout: listing(marker) },
        { match: ["api", "issues/comments/55", "--method", "PATCH"], stdout: "" },
        { match: ["api", "issues/comments/55", "--jq"], stdout: "2026-12-18T10:00:00Z" },
        { match: ["api", "issues/5/comments", "--paginate"], attempt: 3, stdout: listing(claimed) },
        { match: ["api", "issues/5/comments", "--paginate"], stdout: threadOf(5) },
        { match: ["api", "issues/4/comments", "--paginate"], stdout: threadOf(4) },
        { match: ["api", "issues/3/comments", "--paginate"], stdout: threadOf(3) },
        ...parentChain(5, 4, 3),
        ...[5, 4, 3].map((n) => ({ match: ["api", `repos/owner/repo/issues/${n}`], notMatch: ["comments", "PATCH", "--jq"], stdout: stateOf(n) })),
      ]);
    }

    const noAgentNoComment = (r: ReturnType<typeof chainRun>) => {
      expect(r.status).toBe(0);
      expect(r.output).toContain("claimed=false");
      expect(r.ghCalls.some((c) => c.includes("POST"))).toBe(false);
      expect(r.ghCalls.some((c) => c[0] === "issue" && c[1] === "comment")).toBe(false);
      // The claim comes back off the marker: the patrol would otherwise see it held.
      const last = r.ghCalls.filter((c) => c.includes("PATCH")).at(-1) ?? [];
      expect(last[last.indexOf("-f") + 1] ?? "").not.toContain("atomaton:took");
    };

    for (const [name, node] of [["itself", 5], ["its parent", 4], ["its grandparent", 3]] as const) {
      test(`${name} closed: the claim is released and nothing is posted`, () => {
        noAgentNoComment(chainRun({ closed: node }));
      });
      test(`${name} stopped after the ask: the claim is released and nothing is posted`, () => {
        noAgentNoComment(chainRun({ stop: { node, at: "2026-12-18T10:05:00Z" } }));
      });
      test(`${name} stopped before a person's ask: the run goes on`, () => {
        const asked = `${MARKER}\n${PERSON_ASKED_TAG.write(Date.parse("2026-12-18T10:00:00Z"))}`;
        const r = chainRun({ stop: { node, at: "2026-12-18T09:00:00Z" } }, asked);
        expect(r.output).toContain("claimed=true");
      });
      test(`${name} stopped before the machinery's own ask: the claim is released and nothing is posted`, () => {
        noAgentNoComment(chainRun({ stop: { node, at: "2026-12-18T09:00:00Z" } }));
      });
    }
  });

  test("backs off without touching a marker another run already claimed", () => {
    const r = run([
      { match: ["api", "issues/5/comments", "--paginate"], attempt: 1, stdout: listing(claimOnMarkerBody(MARKER, { ask: 55, run: 9 })) },
    ]);
    expect(r.status).toBe(0);
    expect(r.output).toContain("claimed=false");
    expect(r.ghCalls.some((c) => c.includes("PATCH"))).toBe(false);
  });

  test("leaves an earlier attempt's claim in place when the same run is re-run", () => {
    // A re-run keeps `github.run_id` (a re-execution is a new attempt of the SAME run),
    // so the took line already on the marker names this run and is an earlier attempt's.
    // It is the only record that a run took this ask and never reported, which is the
    // state the run watch heals; taking it back here would delete it on the way in.
    // The separate-claim path never did this — it deleted the comment IT had posted and
    // left every older claim standing.
    const r = run([
      { match: ["api", "issues/5/comments", "--paginate"], attempt: 1, stdout: listing(claimOnMarkerBody(MARKER, { ask: 55, run: 7 })) },
    ]);
    expect(r.status).toBe(0);
    expect(r.output).toContain("claimed=false");
    expect(r.ghCalls.some((c) => c.includes("PATCH"))).toBe(false);
  });

  /**
   * A whole thread as the claim's first read sees it: the marker's took line plus
   * whatever else the listing carries.
   */
  const threadOf = (comments: unknown[]) => JSON.stringify(comments);

  // #1194, the end condition: a dispatch whose response was lost leaves two runs for one
  // ask, and the second one's claim reaches the marker only after the first has finished
  // and answered. Its run id being completed is exactly what the heal-on-read reads as a
  // dead claim — so without the answer check it takes the line over and repeats the work.
  test("does not take over a marker whose finished holder answered the ask", () => {
    const r = run([
      { match: ["api", "actions/runs/9"], stdout: '{"status":"completed"}' },
      {
        match: ["api", "issues/5/comments", "--paginate"],
        attempt: 1,
        stdout: threadOf([
          { id: 55, body: claimOnMarkerBody(MARKER, { ask: 55, run: 9 }), user: { type: "Bot" } },
          { id: 60, body: ENDED_TAG.write({ verb: "done", answers: 55, run: 9 }) },
        ]),
      },
    ]);
    expect(r.status).toBe(0);
    expect(r.output).toContain("claimed=false");
    expect(r.ghCalls.some((c) => c.includes("PATCH"))).toBe(false);
  });

  test("a re-run whose earlier attempt answered the ask backs off instead of repeating it", () => {
    // The same run id re-executed: the earlier attempt reported, so the attempt starting
    // now would be the second turn on an answered ask.
    const r = run([
      { match: ["api", "actions/runs/7"], stdout: '{"status":"completed"}' },
      {
        match: ["api", "issues/5/comments", "--paginate"],
        attempt: 1,
        stdout: threadOf([
          { id: 55, body: claimOnMarkerBody(MARKER, { ask: 55, run: 7 }), user: { type: "Bot" } },
          { id: 60, body: ENDED_TAG.write({ verb: "done", answers: 55, run: 7 }) },
        ]),
      },
    ]);
    expect(r.status).toBe(0);
    expect(r.output).toContain("claimed=false");
    expect(r.ghCalls.some((c) => c.includes("PATCH"))).toBe(false);
  });

  test("takes the line over when the holder finished without answering", () => {
    // The heal-on-read this must not regress: a finished run that left no ending is a dead
    // claim, and the marker would wedge the ask if nobody took it over.
    const r = run([
      { match: ["api", "actions/runs/9"], stdout: '{"status":"completed"}' },
      {
        match: ["api", "issues/5/comments", "--paginate"],
        attempt: 1,
        stdout: threadOf([{ id: 55, body: claimOnMarkerBody(MARKER, { ask: 55, run: 9 }), user: { type: "Bot" } }]),
      },
      { match: ["api", "issues/comments/55", "--method", "PATCH"], stdout: "" },
      {
        match: ["api", "issues/5/comments", "--paginate"],
        attempt: 2,
        stdout: threadOf([{ id: 55, body: claimOnMarkerBody(MARKER, { ask: 55, run: 7 }), user: { type: "Bot" } }]),
      },
    ]);
    expect(r.status).toBe(0);
    expect(r.output).toContain("claimed=true");
  });

  test("backs off when another run's claim overwrote this one between the edit and the read", () => {
    const r = run([
      { match: ["api", "issues/5/comments", "--paginate"], attempt: 1, stdout: listing(MARKER) },
      { match: ["api", "issues/comments/55", "--method", "PATCH"], stdout: "" },
      { match: ["api", "issues/5/comments", "--paginate"], attempt: 2, stdout: listing(claimOnMarkerBody(MARKER, { ask: 55, run: 9 })) },
    ]);
    expect(r.status).toBe(0);
    expect(r.output).toContain("claimed=false");
    // The other run's claim is the one that landed: it is not restored away.
    const patches = r.ghCalls.filter((c) => c.includes("PATCH"));
    expect(patches).toHaveLength(1);
  });

  test("a person's comment is never edited: the claim is still posted as its own comment", () => {
    const withClaim = JSON.stringify([
      { id: 55, body: "/engineer please fix this", user: { type: "User" } },
      { id: 77, body: claimCommentBody({ ask: 55, run: 7 }) },
    ]);
    const r = run([
      { match: ["api", "issues/5/comments", "--paginate"], attempt: 1, stdout: listing("/engineer please fix this") },
      { match: ["api", "issues/5/comments", "--method", "POST"], stdout: "77" },
      { match: ["api", "issues/5/comments", "--paginate"], attempt: 2, stdout: withClaim },
      { match: ["api", "issues/5/comments", "--paginate"], attempt: 3, stdout: withClaim },
    ]);
    expect(r.status).toBe(0);
    expect(r.output).toContain("claimed=true");
    expect(r.ghCalls.some((c) => c.includes("PATCH"))).toBe(false);
  });

  // That record is what lifts a stop for this run and the hand-offs after it.
  test("a claim on a person's ask records when they made it", () => {
    const ask = { id: 55, body: "/engineer", user: { type: "User" }, created_at: "2026-12-18T10:00:00Z" };
    const withClaim = JSON.stringify([ask, { id: 77, body: claimCommentBody({ ask: 55, run: 7 }) }]);
    const r = run([
      { match: ["api", "issues/5/comments", "--method", "POST"], stdout: "77" },
      { match: ["api", "issues/5/comments", "--paginate"], attempt: 1, stdout: JSON.stringify([ask]) },
      { match: ["api", "issues/5/comments", "--paginate"], stdout: withClaim },
    ]);
    const posted = r.ghCalls.find((c) => c.includes("POST")) ?? [];
    expect(posted.join(" ")).toContain(PERSON_ASKED_TAG.write(Date.parse(ask.created_at)));
  });

  /**
   * The back-offs that would leave this run's own claim up if a take-back were swallowed.
   * `claimed=false` skips the runner's "Close the claim of a run that left no ending", and
   * the run watch skips a green first attempt (`atomaton-run-watch.wac.ts`), so a claim left
   * up under `claimed=false` on a green run would be answered by nobody (#252). A failed
   * take-back fails the step instead: red, so the watch takes the run. The one claim that
   * does stay up is an earlier attempt's on a re-run ("leaves an earlier attempt's claim in
   * place when the same run is re-run"), and the watch takes every re-run for that reason
   * (`tests/contract/green-run-ending.test.ts`).
   */
  describe("a take-back of this run's own claim that fails ends the step red, never claimed=false", () => {
    // The script can fail before it writes any output, so the file may never be created.
    const runTolerant = (rules: FakeGhRule[]) => {
      const dir = mkdtempSync(join(tmpdir(), "atomaton-claim-"));
      const outputFile = join(dir, "github_output");
      try {
        const result = runWithFakeGh(scriptPath("claim-turn.ts"), ["--number", "5", "--ask", "55", "--run-id", "7"], {
          rules,
          env: { GITHUB_REPOSITORY: "owner/repo", GITHUB_OUTPUT: outputFile },
        });
        return { ...result, output: readFileSync(outputFile, { encoding: "utf8", flag: "a+" }) };
      } finally {
        rmSync(dir, { recursive: true, force: true });
      }
    };
    const failsRed = (r: { status: number | null; output: string }) => {
      expect(r.status).not.toBe(0);
      expect(r.output).not.toContain("claimed=");
    };
    const failed = { code: 1, stderr: "HTTP 502: Bad Gateway" };
    const claimed = claimOnMarkerBody(MARKER, { ask: 55, run: 7 });

    // The same fixture with the release landing is "a pull request merged before the claim".
    test("a claim released because the node closed, whose release fails", () => {
      failsRed(runTolerant([
        // The freeze check reads the thread once, ahead of the claim.
        { match: ["api", "issues/5/comments", "--paginate"], attempt: 1, stdout: listing(MARKER) },
        { match: ["api", "issues/5/comments", "--paginate"], attempt: 2, stdout: listing(MARKER) },
        { match: ["api", "issues/comments/55", "--method", "PATCH"], attempt: 1, stdout: "" },
        { match: ["api", "issues/comments/55", "--method", "PATCH"], attempt: 2, ...failed },
        { match: ["api", "issues/5/comments", "--paginate"], attempt: 3, stdout: listing(claimed) },
        { match: ["api", "issues/5/comments", "--paginate"], attempt: 4, stdout: listing(claimed) },
        {
          match: ["api", "repos/owner/repo/issues/5"],
          notMatch: ["comments", "PATCH"],
          stdout: JSON.stringify({ state: "closed", pull_request: { merged_at: "2026-12-18T10:06:44Z" }, labels: [] }),
        },
      ]));
    });

    // An older claim on the same ask, from a run nobody could say had finished, holds the
    // turn: this run's line comes back off the marker.
    const lostOnMarker = (restore: Partial<FakeGhRule>) => [
      { match: ["api", "issues/5/comments", "--paginate"], attempt: 1, stdout: listing(MARKER) },
      { match: ["api", "issues/comments/55", "--method", "PATCH"], attempt: 1, stdout: "" },
      { match: ["api", "issues/comments/55", "--method", "PATCH"], attempt: 2, stdout: "", ...restore },
      {
        match: ["api", "issues/5/comments", "--paginate"],
        stdout: JSON.stringify([
          { id: 50, body: claimCommentBody({ ask: 55, run: 9 }), user: { type: "Bot" } },
          { id: 55, body: claimed, user: { type: "Bot" } },
        ]),
      },
    ];
    test("a lost race on the marker backs off quietly when its line comes back off", () => {
      const r = runTolerant(lostOnMarker({}));
      expect(r.status).toBe(0);
      expect(r.output).toContain("claimed=false");
    });
    test("a lost race on the marker whose line cannot be taken back", () => {
      failsRed(runTolerant(lostOnMarker(failed)));
    });

    // A person's ask carries a separate claim; an older one from another run holds.
    const lostSeparate = (remove: Partial<FakeGhRule>) => {
      const mine = { id: 77, body: claimCommentBody({ ask: 55, run: 7 }) };
      return [
        { match: ["api", "issues/5/comments", "--paginate"], attempt: 1, stdout: listing("/engineer please fix this") },
        { match: ["api", "issues/5/comments", "--method", "POST"], stdout: "77" },
        {
          match: ["api", "issues/5/comments", "--paginate"],
          stdout: JSON.stringify([
            { id: 55, body: "/engineer please fix this", user: { type: "User" } },
            { id: 66, body: claimCommentBody({ ask: 55, run: 9 }) },
            mine,
          ]),
        },
        { match: ["api", "issues/comments/77", "--method", "DELETE"], stdout: "", ...remove },
      ];
    };
    test("a lost race on a separate claim backs off quietly when the claim is deleted", () => {
      const r = runTolerant(lostSeparate({}));
      expect(r.status).toBe(0);
      expect(r.output).toContain("claimed=false");
    });
    test("a lost race on a separate claim that cannot be deleted", () => {
      failsRed(runTolerant(lostSeparate(failed)));
    });
  });
});

/**
 * The minted ask (#636): a run started by a new issue's body has no comment to
 * claim, so it mints a dispatch marker of its own and claims that. What is pinned
 * here is the shape the thread receives — byte-compatible with
 * `postDispatchMarker`'s marker, because every reader treats the two as the same
 * kind of comment — and the `ask=` output the runner carries to its ending writers,
 * so the ending answers the minted ask and the claim does not stand unclosed.
 */
describe("claim-turn.ts with no ask comment (a body-started run mints its ask)", () => {
  function runMint(rules: FakeGhRule[], extraArgs: string[] = []) {
    const dir = mkdtempSync(join(tmpdir(), "atomaton-claim-"));
    const outputFile = join(dir, "github_output");
    try {
      const result = runWithFakeGh(
        scriptPath("claim-turn.ts"),
        ["--number", "5", "--run-id", "7", ...extraArgs],
        { rules, env: { GITHUB_REPOSITORY: "owner/repo", GITHUB_OUTPUT: outputFile } },
      );
      return {
        ...result,
        // A run that failed before its first `record` wrote nothing: absent is
        // the shape, not an error.
        output: existsSync(outputFile) ? readFileSync(outputFile, "utf8") : "",
      };
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  }

  // The body `mintMarker` writes, verbatim: a marker for a run that had no ask comment,
  // which is why it records the node's BODY as the request it dispatched (#1299).
  const MINTED = [
    LLM_CONTEXT_TAG.write("exclude"),
    DISPATCH_TAG.write("atomaton"),
    "<!-- atomaton:dispatches=0 -->",
    "Atomaton: `atomaton` starting on this issue.",
  ].join("\n");
  const MINTED_CLAIMED = claimOnMarkerBody(MINTED, { ask: 90, run: 7 });

  test("mints a dispatch marker and claims it in place; the ask output names the minted id", () => {
    const mint = claimOnMarkerBody(MINTED, { ask: 90, run: 7 });
    const listed = (body: string) => JSON.stringify([{ id: 90, body, user: { type: "Bot" } }]);
    const r = runMint([
      // 1. the mint POST, then the reads in wire order: 2./3. the marker-visibility
      // poll (empty, then the marker, 1s apart), 4. the pre-claim listing, 5. the
      // read-back of the PATCH, 6. the race read.
      { match: ["api", "issues/5/comments", "--method", "POST"], stdout: "90" },
      { match: ["api", "issues/5/comments", "--paginate"], attempt: 1, stdout: "[]" },
      { match: ["api", "issues/5/comments", "--paginate"], attempt: 2, stdout: listed(MINTED) },
      { match: ["api", "issues/5/comments", "--paginate"], attempt: 3, stdout: listed(MINTED) },
      { match: ["api", "issues/comments/90", "--method", "PATCH"], stdout: "" },
      { match: ["api", "issues/5/comments", "--paginate"], attempt: 4, stdout: listed(mint) },
      { match: ["api", "issues/5/comments", "--paginate"], attempt: 5, stdout: listed(mint) },
    ], ["--agent", "atomaton", "--type", "issue"]);
    expect(r.status).toBe(0);
    expect(r.output).toContain("claimed=true");
    expect(r.output).toContain("ask=90");

    // The marker's own shape: the same three lines a machinery dispatch writes, and
    // the claim appended to it rather than posted beside it.
    const post = r.ghCalls.find((c) => c.includes("--method") && c.includes("POST")) ?? [];
    // `-f body=<the body>`: the value element carries the flag's name.
    const postedBody = (post[post.indexOf("-f") + 1] ?? "").slice("body=".length);
    expect(postedBody).toBe(MINTED);
    const patch = r.ghCalls.find((c) => c.includes("PATCH")) ?? [];
    const patchedBody = patch[patch.indexOf("-f") + 1] ?? "";
    expect(patchedBody).toContain("atomaton:took=90 run=7");
    expect(readers.claim(patchedBody)).toEqual({ ask: 90, run: 7 });
    expect(patchedBody).toContain("atomaton:dispatch=atomaton");
  });

  test("a pull request run mints a marker that says pull request", () => {
    const r = runMint([
      { match: ["api", "issues/5/comments", "--method", "POST"], stdout: "90" },
      { match: ["api", "issues/5/comments", "--paginate"], attempt: 1, stdout: JSON.stringify([{ id: 90, body: MINTED, user: { type: "Bot" } }]) },
      { match: ["api", "issues/comments/90", "--method", "PATCH"], stdout: "" },
      { match: ["api", "issues/5/comments", "--paginate"], attempt: 2, stdout: JSON.stringify([{ id: 90, body: MINTED_CLAIMED, user: { type: "Bot" } }]) },
      { match: ["api", "issues/5/comments", "--paginate"], attempt: 3, stdout: JSON.stringify([{ id: 90, body: MINTED_CLAIMED, user: { type: "Bot" } }]) },
    ], ["--agent", "reviewer", "--type", "pr"]);
    expect(r.status).toBe(0);
    const post = r.ghCalls.find((c) => c.includes("--method") && c.includes("POST")) ?? [];
    const postedBody = post[post.indexOf("-f") + 1] ?? "";
    expect(postedBody).toContain("starting on this pull request");
    expect(postedBody).toContain("atomaton:dispatch=reviewer");
  });

  test("refuses to mint without an agent: an ask no reader could route is not minted", () => {
    const r = runMint([
      { match: ["api", "issues/5/comments", "--method", "POST"], stdout: "90" },
    ]);
    expect(r.status).not.toBe(0);
    expect(r.ghCalls.some((c) => c.includes("PATCH"))).toBe(false);
  });

  test("a marker that never becomes visible fails the step rather than claiming blind", () => {
    const r = runMint([
      { match: ["api", "issues/5/comments", "--method", "POST"], stdout: "90" },
      // Never visible in any listing.
      { match: ["api", "issues/5/comments", "--paginate"], attempt: 1, stdout: "[]" },
      { match: ["api", "issues/5/comments", "--paginate"], attempt: 2, stdout: "[]" },
      { match: ["api", "issues/5/comments", "--paginate"], attempt: 3, stdout: "[]" },
      { match: ["api", "issues/5/comments", "--paginate"], attempt: 4, stdout: "[]" },
    ], ["--agent", "atomaton", "--type", "issue"]);
    expect(r.status).not.toBe(0);
    expect(r.ghCalls.some((c) => c.includes("PATCH"))).toBe(false);
  }, 20_000);
});

/**
 * The sweep a claim performs (#822).
 *
 * A claim is the moment the machinery knows which request the turn went to, and it is
 * the only moment that heals one kind of residue: a command whose validation was
 * cancelled by `cancel-in-progress` (a second command seconds later) writes no verdict
 * and reports nothing, so no other path ever runs for it. What proves it was left
 * behind is the run that DID start.
 */
describe("claim-turn.ts sweeps the commands this claim was not for", () => {
  const MARKER = [
    LLM_CONTEXT_TAG.write("exclude"),
    DISPATCH_TAG.write("engineer"),
    "Atomaton: `engineer` starting on this issue.",
  ].join("\n");

  /** The person's command, older than the ask this run claims. */
  const OLDER = { id: 40, body: "/reviewer please look", user: { type: "User" } };

  const listing = (comments: unknown[]) => JSON.stringify(comments);

  function run(rules: FakeGhRule[]) {
    const dir = mkdtempSync(join(tmpdir(), "atomaton-claim-"));
    const outputFile = join(dir, "github_output");
    try {
      const result = runWithFakeGh(
        scriptPath("claim-turn.ts"),
        // The run's own agent: the sweep compares it with the agent an older command
        // names (#1207), and the runner always passes it.
        ["--number", "5", "--ask", "55", "--run-id", "7", "--agent", "engineer"],
        { rules, env: { GITHUB_REPOSITORY: "owner/repo", GITHUB_OUTPUT: outputFile } },
      );
      return { ...result, output: readFileSync(outputFile, "utf8") };
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  }

  /** The marker claimed, as the read-back and the race check see it. */
  const claimedMarker = { id: 55, body: claimOnMarkerBody(MARKER, { ask: 55, run: 7 }), user: { type: "Bot" } };

  const deletes = (calls: string[][]): string[][] => calls.filter((call) => call.includes("DELETE"));

  const notices = (calls: string[][]): string[] =>
    calls.filter((call) => call[0] === "issue" && call[1] === "comment").map((call) => call[call.indexOf("--body") + 1] ?? "");

  const base = (thread: unknown[]): FakeGhRule[] => [
    // The DELETE first: a rule for the comment's own path answers a DELETE on that
    // path as well, and the fake is first-match-wins.
    { match: ["api", "--method", "DELETE"], stdout: "" },
    { match: ["api", "issues/comments/40"], stdout: JSON.stringify({ body: OLDER.body, login: "mocha", type: "User" }) },
    { match: ["api", "issues/5/comments", "--paginate"], attempt: 1, stdout: listing([OLDER, { id: 55, body: MARKER, user: { type: "Bot" } }]) },
    { match: ["api", "issues/comments/55", "--method", "PATCH"], stdout: "" },
    { match: ["api", "issues/5/comments", "--paginate"], attempt: 2, stdout: listing(thread) },
    { match: ["api", "issues/5/comments", "--paginate"], attempt: 3, stdout: listing(thread) },
    // The take-down's own fresh read of the thread: a claim appearing in THIS one
    // silences the removal, which is the guard the listing it was handed cannot be.
    { match: ["api", "issues/5/comments", "--paginate"], attempt: 4, stdout: listing(thread) },
    { match: ["issue", "comment"], stdout: "" },
  ];

  test("leaves the command its marker was dispatched for, without reading it again (#2478)", () => {
    const served = { id: 40, body: "/engineer go", user: { type: "User", login: "octocat" } };
    const marker = `${DISPATCH_TAG.write("engineer")}\n<!-- atomaton:dispatches=40 -->`;
    const claimed = claimOnMarkerBody(marker, { ask: 55, run: 7 });
    const thread = (body: string) => JSON.stringify([served, { id: 55, body, user: { type: "Bot" } }]);
    const r = run([
      { match: ["api", "issues/5/comments", "--paginate"], attempt: 1, stdout: thread(marker) },
      { match: ["api", "issues/comments/55", "--method", "PATCH"], stdout: "" },
      { match: ["api", "issues/5/comments", "--paginate"], stdout: thread(claimed) },
    ]);
    expect(r.status).toBe(0);
    expect(r.ghCalls.some((call) => call.join(" ").includes("issues/comments/40"))).toBe(false);
  });

  test("an older command this claim proves nobody will take up is left, with a notice", () => {
    const r = run(base([OLDER, claimedMarker]));
    expect(r.status).toBe(0);
    expect(r.output).toContain("claimed=true");
    // The comment is what the person wrote, and a newer command taking the turn no
    // longer takes it with them (#1289).
    expect(deletes(r.ghCalls)).toEqual([]);
    const posted = notices(r.ghCalls);
    expect(posted).toHaveLength(1);
    // #827: the closing is written down — the ask, and the claim that replaced it, so
    // the ask reads back as superseded while its comment is still on the page.
    expect(posted[0]).toContain("atomaton:supersede=40 by=55 run=7");
    expect(posted[0]).toContain("@mocha");
    expect(posted[0]).toContain("A newer command on this issue/PR");
    // Nothing is quoted: the comment is still above the notice.
    expect(posted[0]).not.toContain("atomaton:quotes=");
  });

  /**
   * #1207: the patrol restarts the agent a person's stranded command named, and the run it
   * starts claims the dispatch MARKER — so the command it is executing is older than the
   * ask, and the sweep removed it, telling its author their command would never be run in
   * the run started for it. A command naming this run's own agent is not one the claim
   * proves abandoned: it is the request this run answers.
   */
  test("a command asking for the agent this run is stays — this run is its execution", () => {
    const same = { id: 40, body: "/engineer\nfix the CI", user: { type: "User" } };
    const r = run([
      // The DELETE first, as `base` does: a rule for the comment's own path would answer a
      // DELETE on that path too, and this test's point is a DELETE that never happens.
      { match: ["api", "--method", "DELETE"], stdout: "" },
      { match: ["api", "issues/comments/40"], stdout: JSON.stringify({ body: same.body, login: "mocha", type: "User" }) },
      {
        match: ["api", "issues/5/comments", "--paginate"],
        attempt: 1,
        stdout: listing([same, { id: 55, body: MARKER, user: { type: "Bot" } }]),
      },
      { match: ["api", "issues/comments/55", "--method", "PATCH"], stdout: "" },
      { match: ["api", "issues/5/comments", "--paginate"], attempt: 2, stdout: listing([same, claimedMarker]) },
      // The take-down's own fresh read of the thread, which a sweep that decided to close
      // the command would make before writing anything. Unused by the code this test wants.
      { match: ["api", "issues/5/comments", "--paginate"], attempt: 3, stdout: listing([same, claimedMarker]) },
      { match: ["issue", "comment"], stdout: "" },
    ]);
    expect(r.status).toBe(0);
    expect(r.output).toContain("claimed=true");
    expect(deletes(r.ghCalls)).toEqual([]);
    expect(notices(r.ghCalls)).toEqual([]);
  });

  test("the ask being claimed is never removed, whoever wrote it", () => {
    // The run claims a person's command directly (no marker): its own ask is the
    // newest comment, and the sweep stops at it.
    const ask = { id: 55, body: "/engineer", user: { type: "User" } };
    const withClaim = [ask, { id: 77, body: claimCommentBody({ ask: 55, run: 7 }), user: { type: "Bot" } }];
    const r = run([
      { match: ["api", "issues/5/comments", "--paginate"], attempt: 1, stdout: listing([ask]) },
      { match: ["api", "issues/5/comments", "--method", "POST"], stdout: "77" },
      { match: ["api", "issues/5/comments", "--paginate"], attempt: 2, stdout: listing(withClaim) },
      { match: ["api", "issues/5/comments", "--paginate"], attempt: 3, stdout: listing(withClaim) },
    ]);
    expect(r.status).toBe(0);
    expect(r.output).toContain("claimed=true");
    expect(deletes(r.ghCalls)).toEqual([]);
  });

  test("an older command another run already took up stays — it is the record of that run", () => {
    const thread = [OLDER, { id: 41, body: claimCommentBody({ ask: 40, run: 6 }), user: { type: "Bot" } }, claimedMarker];
    const r = run(base(thread));
    expect(r.status).toBe(0);
    expect(deletes(r.ghCalls)).toEqual([]);
    expect(notices(r.ghCalls)).toEqual([]);
  });

  test("an older remark with no command in it is left alone", () => {
    const remark = { id: 40, body: "thanks, that looks right", user: { type: "User" } };
    const r = run(base([remark, claimedMarker]));
    expect(r.status).toBe(0);
    expect(deletes(r.ghCalls)).toEqual([]);
    // Not even read: the listing the race check already has settles it.
    expect(r.ghCalls.some((call) => call.some((arg) => arg.includes("issues/comments/40")))).toBe(false);
  });
});

describe("claim-turn.ts on a frozen tree", () => {
  const MARKER = [
    LLM_CONTEXT_TAG.write("exclude"),
    DISPATCH_TAG.write("engineer"),
    "Atomaton: `engineer` starting on this issue.",
  ].join("\n");

  test("a claim under a frozen ancestor posts no claim, only the record `!unfreeze` starts it from", () => {
    const dir = mkdtempSync(join(tmpdir(), "atomaton-claim-frozen-"));
    const outputFile = join(dir, "github_output");
    const threadOf = (n: number) =>
      JSON.stringify(
        n === 4 ? [{ id: 1, body: "<!-- atomaton:freeze=requested -->", user: { type: "Bot" } }] : n === 5 ? [{ id: 55, body: MARKER, user: { type: "Bot" } }] : [],
      );
    try {
      const r = runWithFakeGh(scriptPath("claim-turn.ts"), ["--number", "5", "--ask", "55", "--run-id", "7", "--agent", "engineer"], {
        rules: [
          { match: ["api", "issues/5/comments", "--paginate"], stdout: threadOf(5) },
          { match: ["api", "issues/4/comments", "--paginate"], stdout: threadOf(4) },
          { match: ["api", "issues/3/comments", "--paginate"], stdout: threadOf(3) },
          ...parentChain(5, 4, 3),
          ...[5, 4, 3].map((n) => ({ match: ["api", `repos/owner/repo/issues/${n}`], notMatch: ["comments", "PATCH", "--jq"], stdout: JSON.stringify({ state: "open", labels: [] }) })),
          // Refused, so that a claim the gate lets through fails at once instead of being waited for.
          { match: ["api", "issues/comments/55", "--method", "PATCH"], code: 1, stdout: "HTTP 403" },
          { match: ["issue", "comment"], notMatch: ["graphql"], stdout: "" },
        ],
        env: { GITHUB_REPOSITORY: "owner/repo", GITHUB_OUTPUT: outputFile },
      });
      expect(commentWrites(r.ghCalls).map((write) => [write.number, FREEZE_STOP_TAG.readProse(write.body)])).toEqual([
        ["5", { freeze: 1, agent: "engineer" }],
      ]);
      expect(githubWrites(r.ghCalls)).toHaveLength(1);
      expect(r.status).toBe(0);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });

  test("a freeze that lands between the claim and its second look still leaves the record", () => {
    const marker = { id: 55, body: MARKER, user: { type: "Bot" } };
    const claimed = { id: 55, body: claimOnMarkerBody(MARKER, { ask: 55, run: 7 }), user: { type: "Bot" } };
    const freeze = [{ id: 60, body: "<!-- atomaton:freeze=requested -->", user: { type: "Bot" } }];
    const dir = mkdtempSync(join(tmpdir(), "atomaton-claim-frozen-"));
    try {
      const r = runWithFakeGh(scriptPath("claim-turn.ts"), ["--number", "5", "--ask", "55", "--run-id", "7", "--agent", "engineer"], {
        rules: [
          { match: ["api", "issues/5/comments", "--paginate"], attempt: 1, stdout: JSON.stringify([marker]) },
          { match: ["api", "issues/5/comments", "--paginate"], attempt: 2, stdout: JSON.stringify([marker]) },
          { match: ["api", "issues/5/comments", "--paginate"], stdout: JSON.stringify([claimed]) },
          { match: ["api", "issues/4/comments", "--paginate"], attempt: 1, stdout: "[]" },
          { match: ["api", "issues/4/comments", "--paginate"], stdout: JSON.stringify(freeze) },
          ...parentChain(5, 4),
          ...[5, 4].map((n) => ({ match: ["api", `repos/owner/repo/issues/${n}`], notMatch: ["comments", "PATCH", "--jq"], stdout: JSON.stringify({ state: "open", labels: [] }) })),
          { match: ["api", "issues/comments/55", "--method", "PATCH"], stdout: "" },
          { match: ["api", "issues/5/comments", "--method", "POST"], stdout: "77" },
          { match: ["issue", "comment"], notMatch: ["graphql"], stdout: "" },
        ],
        env: { GITHUB_REPOSITORY: "owner/repo", GITHUB_OUTPUT: join(dir, "github_output") },
      });
      expect(r.status).toBe(0);
      expect(commentWrites(r.ghCalls).flatMap((write) => FREEZE_STOP_TAG.readProse(write.body) ?? [])).toEqual([
        { freeze: 60, agent: "engineer" },
      ]);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
});
