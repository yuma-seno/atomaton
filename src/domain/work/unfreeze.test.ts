import { describe, expect, test } from "bun:test";
import { agentAfterUnfreeze, type ThawEntry } from "./unfreeze.ts";

const marker: ThawEntry = { id: 1, dispatches: true };
const claim: ThawEntry = { id: 2, tookAsk: 1 };
const frozen: ThawEntry = { id: 10, freezeStop: { freeze: 9, agent: "engineer" } };
const ended = (verb: string, id = 11): ThawEntry => ({ id, ended: { verb, answers: 1 } });
const handoff: ThawEntry = { id: 11, agent: "engineer", next: "reviewer", ended: { verb: "handoff", answers: 1, to: "agent" } };

const after = (threads: Record<string, ThawEntry[]>) =>
  Object.fromEntries(Object.entries(threads).map(([name, entries]) => [name, agentAfterUnfreeze(entries, 9) ?? "nobody"]));

describe("agentAfterUnfreeze", () => {
  test("starts again only the run this freeze stopped, and only once", () => {
    expect(
      after({
        stoppedByTheFreeze: [marker, claim, frozen, ended("stopped")],
        stoppedBeforeItsRunBegan: [marker, frozen],
        finishedAsItFroze: [marker, claim, frozen, ended("done")],
        stoppedByAnInnerFreeze: [marker, claim, { id: 10, freezeStop: { freeze: 7, agent: "engineer" } }, ended("stopped")],
        alreadyStartedAgain: [marker, claim, frozen, ended("stopped"), { id: 12, dispatches: true }],
        stoppedEarlier: [marker, claim, ended("stopped")],
      }),
    ).toEqual({
      stoppedByTheFreeze: "engineer",
      stoppedBeforeItsRunBegan: "engineer",
      finishedAsItFroze: "nobody",
      stoppedByAnInnerFreeze: "nobody",
      alreadyStartedAgain: "nobody",
      stoppedEarlier: "nobody",
    });
  });

  test("starts the successor of a run that finished just before the freeze", () => {
    expect(
      after({
        handoffNeverStarted: [marker, claim, handoff],
        handedOffWithoutNoticingTheStop: [marker, claim, frozen, handoff],
        handoffAlreadyTaken: [marker, claim, handoff, { id: 12, tookAsk: 11 }],
        waitingForChildren: [marker, claim, { id: 11, ended: { verb: "waiting", answers: 1, to: "subtree" } }],
        backWithAPerson: [marker, claim, { id: 11, ended: { verb: "done", answers: 1, to: "person" } }],
        commandNeverRun: [{ id: 11, command: "engineer" }],
      }),
    ).toEqual({
      handoffNeverStarted: "reviewer",
      handedOffWithoutNoticingTheStop: "reviewer",
      handoffAlreadyTaken: "nobody",
      waitingForChildren: "nobody",
      backWithAPerson: "nobody",
      commandNeverRun: "nobody",
    });
  });

  test("a run the freeze recorded twice is started as one", () => {
    expect(agentAfterUnfreeze([marker, claim, frozen, { ...frozen, id: 11 }, ended("stopped", 12)], 9)).toBe("engineer");
  });
});
