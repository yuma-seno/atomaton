import { describe, expect, test } from "bun:test";
import { waitingForChecks } from "../../domain/work/request.ts";
import { requestOf } from "../../domain/work/request.ts";
import { requestEntryOf } from "./request-thread.ts";
import { AGENT_TAG, DISPATCHES_TAG, ENDED_TAG, HOLD_TAG, NEXT_TAG, RED_VERDICT_TAG } from "./tags.ts";
import type { Comment } from "./thread.ts";

const SHA = "abc1234";
const bot = (id: number, body: string): Comment => ({ id, body, user: { type: "Bot" } });
const person = (id: number, body: string): Comment => ({ id, body, user: { type: "User" } });

const ask = bot(
  10,
  [
    AGENT_TAG.write("engineer"),
    NEXT_TAG.write("reviewer"),
    ENDED_TAG.write({ verb: "handoff", answers: 1, run: 2, to: "agent", checksSha: SHA }),
  ].join("\n"),
);
const entries = (...comments: Comment[]) => comments.map(requestEntryOf);

describe("a request as the thread's comments say it", () => {
  test("the ending that waits for a commit's checks is advanced by that commit's validation", () => {
    const request = waitingForChecks(requestOf(entries(ask)), SHA);
    expect(request).toMatchObject({ ask: 10, to: "agent", addressee: "reviewer", sender: "engineer" });
  });

  test("a request for an older commit is not advanced", () => {
    expect(waitingForChecks(requestOf(entries(ask)), "def5678")).toBeUndefined();
  });

  test("a dispatch marker for the ask hands the request over, so it is not advanced again", () => {
    const dispatched = bot(11, DISPATCHES_TAG.write({ kind: "comment", id: 10 }));
    expect(waitingForChecks(requestOf(entries(ask, dispatched)), SHA)).toBeUndefined();
  });

  test("a red verdict gives the request back, so it is not advanced again", () => {
    const red = bot(11, RED_VERDICT_TAG.write({ answers: 10 }));
    expect(requestOf(entries(ask, red))?.state).toBe("returned");
    expect(waitingForChecks(requestOf(entries(ask, red)), SHA)).toBeUndefined();
  });

  test("a person's comment carrying the tags is not a request, a hand-over or a verdict", () => {
    const forged = person(11, RED_VERDICT_TAG.write({ answers: 10 }));
    expect(waitingForChecks(requestOf(entries(ask, forged)), SHA)?.ask).toBe(10);
    expect(requestOf(entries(person(12, ask.body!)))).toBeUndefined();
  });

  test("no ending, no request", () => {
    expect(requestOf(entries(person(1, "hello")))).toBeUndefined();
  });

  test("the hold create_pr wrote is the request for the reviewer it named, for that commit's checks", () => {
    const hold = bot(20, HOLD_TAG.write({ head: SHA, ask: 3, run: 4, next: "reviewer", from: "engineer" }));
    expect(waitingForChecks(requestOf(entries(hold)), SHA)).toMatchObject({
      ask: 20,
      to: "agent",
      addressee: "reviewer",
      sender: "engineer",
    });
    expect(waitingForChecks(requestOf(entries(hold)), "def5678")).toBeUndefined();
  });

  test("a hold that names nobody is not a request", () => {
    expect(requestOf(entries(bot(20, HOLD_TAG.write({ head: SHA, ask: 3, run: 4 }))))).toBeUndefined();
  });
});
