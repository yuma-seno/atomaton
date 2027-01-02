import { describe, expect, test } from "bun:test";
import { requestOf, waitingForChecks, type RequestEntry } from "./request.ts";

const SHA = "abc1234";
const handoff = (over: Partial<RequestEntry> = {}): RequestEntry => ({
  id: 10,
  agent: "engineer",
  next: "reviewer",
  ended: { verb: "handoff", answers: 1, to: "agent" },
  ...over,
});

describe("requestOf", () => {
  test("a command a freeze did not accept leaves the wait before it standing", () => {
    const held = handoff({ ended: { verb: "handoff", answers: 1, to: "agent", checksSha: SHA } });
    const thread = [held, { id: 11, command: "engineer" }, { id: 12, frozenCommand: 11, ended: { verb: "refused", answers: 11 } }];
    expect(waitingForChecks(requestOf(thread), SHA)).toMatchObject({ ask: 10, addressee: "reviewer" });
  });

  test("a thread with no request has none", () => {
    expect(requestOf([])).toBeUndefined();
    expect(requestOf([{ id: 1 }, { id: 2, ended: { verb: "done", answers: 1 } }])).toBeUndefined();
  });

  test("an unconditional request to an agent is waiting, from its sender", () => {
    expect(requestOf([handoff()])).toEqual({
      to: "agent",
      addressee: "reviewer",
      when: { kind: "none" },
      state: "waiting",
      sender: "engineer",
      ask: 10,
    });
  });

  test("a request can wait for the checks of one commit", () => {
    const r = requestOf([handoff({ ended: { verb: "handoff", answers: 1, to: "agent", checksSha: SHA } })]);
    expect(r?.when).toEqual({ kind: "checks", sha: SHA });
  });

  test("a request can be for a person", () => {
    const person = requestOf([{ id: 4, ended: { verb: "done", answers: 1, to: "person" } }]);
    expect(person).toMatchObject({ to: "person", state: "waiting" });
  });

  test("a dispatch or a claim answering the ask hands it over", () => {
    expect(requestOf([handoff(), { id: 11, dispatchedFor: 10 }])?.state).toBe("handed-over");
    expect(requestOf([handoff(), { id: 11, tookAsk: 10 }])?.state).toBe("handed-over");
  });

  test("a refused ending gives it back", () => {
    expect(requestOf([handoff(), { id: 11, ended: { verb: "refused", answers: 10 } }])?.state).toBe("returned");
  });

  test("a stop withdraws it", () => {
    expect(requestOf([handoff(), { id: 11, ended: { verb: "stopped", answers: 10 } }])?.state).toBe("withdrawn");
  });

  test("a comment answering another ask does not move it", () => {
    expect(requestOf([handoff(), { id: 11, dispatchedFor: 99 }, { id: 12, ended: { verb: "refused", answers: 99 } }])?.state).toBe(
      "waiting",
    );
  });

  test("the newest request is the one read", () => {
    const r = requestOf([handoff(), { id: 20, agent: "reviewer", next: "engineer", ended: { verb: "done", answers: 10, to: "agent" } }]);
    expect(r).toMatchObject({ ask: 20, addressee: "engineer", sender: "reviewer" });
  });

  test("a handoff without to= makes no request", () => {
    expect(requestOf([{ id: 5, agent: "engineer", next: "reviewer", ended: { verb: "handoff", answers: 1 } }])).toBeUndefined();
  });

  test("an old waiting ending is only a run that ended: it asks for nothing and gives back the ask it answered", () => {
    expect(requestOf([{ id: 5, ended: { verb: "waiting", answers: 1 } }])).toBeUndefined();
    expect(requestOf([handoff(), { id: 20, ended: { verb: "waiting", answers: 10 } }])).toMatchObject({ ask: 10, state: "returned" });
  });
});

describe("waitingForChecks", () => {
  const held = (over: Partial<RequestEntry> = {}) => handoff({ ended: { verb: "handoff", answers: 1, to: "agent", checksSha: SHA }, ...over });
  const FULL = `${SHA}0000000000000000000000000000000`;

  test("a request waiting for this commit's checks is the one to advance", () => {
    expect(waitingForChecks(requestOf([held()]), SHA)?.ask).toBe(10);
  });

  test("a full sha matches the abbreviated one the tag carries", () => {
    expect(waitingForChecks(requestOf([held()]), FULL)?.ask).toBe(10);
  });

  test("a request for another commit is not advanced", () => {
    expect(waitingForChecks(requestOf([held()]), "def5678")).toBeUndefined();
  });

  test("no request, and a request with no condition, are not advanced", () => {
    expect(waitingForChecks(undefined, SHA)).toBeUndefined();
    expect(waitingForChecks(requestOf([handoff()]), SHA)).toBeUndefined();
  });

  test("a request already handed over or given back is not advanced again", () => {
    expect(waitingForChecks(requestOf([held(), { id: 11, dispatchedFor: 10 }]), SHA)).toBeUndefined();
    expect(waitingForChecks(requestOf([held(), { id: 11, ended: { verb: "refused", answers: 10 } }]), SHA)).toBeUndefined();
  });
});
