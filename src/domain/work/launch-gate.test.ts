import { describe, expect, test } from "bun:test";
import {
  decideLaunchGate,
  gateStanding,
  redsCarriedInto,
  stoppedLaunchDone,
  type GateEntry,
  type LaunchGateRecordFields,
} from "./launch-gate.ts";

const record = (overrides: Partial<LaunchGateRecordFields> = {}): LaunchGateRecordFields => ({
  id: "r1",
  sha: "abc1234",
  by: "atomaton",
  reds: 0,
  tasks: [{ issue: 11, agent: "engineer" }],
  ...overrides,
});
const entry = (commentId: number, rest: Partial<GateEntry>): GateEntry => ({ commentId, isHuman: false, ...rest });

describe("gateStanding", () => {
  test("a record a person wrote is never read", () => {
    expect(gateStanding([entry(1, { isHuman: true, record: record() })])).toBeUndefined();
  });

  test("a newer record replaces an older one, and only the newer is standing", () => {
    const standing = gateStanding([entry(1, { record: record({ id: "old" }) }), entry(2, { record: record({ id: "new" }) })]);
    expect(standing?.record.id).toBe("new");
  });

  test("a settled mark written by a person does not settle it", () => {
    const standing = gateStanding([
      entry(1, { record: record() }),
      entry(2, { isHuman: true, done: { id: "r1", outcome: "launched", reds: 0 } }),
    ]);
    expect(standing?.done).toBeUndefined();
  });

  test("the machinery's settled mark for that record settles it", () => {
    const standing = gateStanding([entry(1, { record: record() }), entry(2, { done: { id: "r1", outcome: "launched", reds: 0 } })]);
    expect(standing?.done?.outcome).toBe("launched");
  });
});

describe("decideLaunchGate", () => {
  const standing = (r = record()) => gateStanding([entry(1, { record: r })]);
  const input = { runSha: "abc1234", conclusion: "success", branchHead: "abc1234" };

  test("green on the recorded head launches", () => {
    expect(decideLaunchGate({ standing: standing(), ...input })).toEqual({ kind: "launch" });
  });

  // A command the guard let through while the launch waited starts its own agent; the
  // children are still launched when CI goes green.
  test("a person's command after the record does not cancel the launch", () => {
    const after = gateStanding([entry(1, { record: record() }), entry(2, { isHuman: true })]);
    expect(decideLaunchGate({ standing: after, ...input })).toEqual({ kind: "launch" });
  });

  test("red counts one more red, and the third hands the launch to a person", () => {
    expect(decideLaunchGate({ standing: standing(record({ reds: 1 })), ...input, conclusion: "failure" })).toEqual({
      kind: "red",
      reds: 2,
      escalate: false,
    });
    expect(decideLaunchGate({ standing: standing(record({ reds: 2 })), ...input, conclusion: "failure" })).toEqual({
      kind: "red",
      reds: 3,
      escalate: true,
    });
  });

  test("a cancelled or missing verdict is neither green nor red", () => {
    expect(decideLaunchGate({ standing: standing(), ...input, conclusion: "" })).toEqual({ kind: "no-conclusion" });
  });

  test("a record for another commit, or a head that moved since, is left alone", () => {
    expect(decideLaunchGate({ standing: standing(), ...input, runSha: "ffff999" }).kind).toBe("ignore");
    expect(decideLaunchGate({ standing: standing(), ...input, branchHead: "ffff999" }).kind).toBe("ignore");
    expect(decideLaunchGate({ standing: standing(), ...input, branchHead: undefined }).kind).toBe("ignore");
  });

  test("a settled record is left alone", () => {
    const done = gateStanding([entry(1, { record: record() }), entry(2, { done: { id: "r1", outcome: "launched", reds: 0 } })]);
    expect(decideLaunchGate({ standing: done, ...input }).kind).toBe("ignore");
  });

  test("nothing waiting is left alone", () => {
    expect(decideLaunchGate({ standing: undefined, ...input }).kind).toBe("ignore");
  });
});

describe("redsCarriedInto", () => {
  const redEnd = gateStanding([entry(1, { record: record() }), entry(2, { done: { id: "r1", outcome: "red", reds: 2 } })]);

  test("the same plan after a red carries the count", () => {
    expect(redsCarriedInto(redEnd, [{ issue: 11, agent: "engineer" }])).toBe(2);
  });

  test("a different plan starts again", () => {
    expect(redsCarriedInto(redEnd, [{ issue: 12, agent: "engineer" }])).toBe(0);
  });

  test("a launch that ended any other way starts again", () => {
    const launched = gateStanding([entry(1, { record: record() }), entry(2, { done: { id: "r1", outcome: "launched", reds: 0 } })]);
    expect(redsCarriedInto(launched, [{ issue: 11, agent: "engineer" }])).toBe(0);
  });
});

describe("stoppedLaunchDone", () => {
  const rec = { id: "a1", sha: "abc1234", by: "atomaton", reds: 1, tasks: [{ issue: 5, agent: "engineer" }] };
  const entries = (done?: boolean) => [
    { commentId: 1, isHuman: false, record: rec },
    ...(done ? [{ commentId: 2, isHuman: false, done: { id: "a1", outcome: "launched" as const, reds: 1 } }] : []),
  ];
  test("settles a waiting launch so CI results are ignored", () => {
    const done = stoppedLaunchDone(gateStanding(entries()));
    expect(done).toEqual({ id: "a1", outcome: "stopped", reds: 1 });
    const standing = gateStanding([...entries(), { commentId: 3, isHuman: false, done: done! }]);
    expect(decideLaunchGate({ standing, runSha: "abc1234", conclusion: "success", branchHead: "abc1234" }).kind).toBe("ignore");
    expect(decideLaunchGate({ standing, runSha: "abc1234", conclusion: "failure", branchHead: "abc1234" }).kind).toBe("ignore");
  });
  test("has nothing to settle when none waits or it already ended", () => {
    expect(stoppedLaunchDone(undefined)).toBeUndefined();
    expect(stoppedLaunchDone(gateStanding(entries(true)))).toBeUndefined();
  });
});
