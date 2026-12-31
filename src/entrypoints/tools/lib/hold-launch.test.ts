import { describe, expect, test } from "bun:test";
import type { Fresh, NodeRef } from "../../../adapters/github/fresh.ts";
import type { GateStanding } from "../../../domain/work/launch-gate.ts";
import type { CiRun } from "../../../adapters/actions/ci-run.ts";
import type { LaunchGateRecordFields } from "../../../domain/work/launch-gate.ts";
import { holdLaunchForCi, type HoldDeps } from "./hold-launch.ts";

const SHA = "abc1234";
const WORKFLOW = "atomaton-check.yml";
const TASKS = [{ issue: 11, agent: "engineer" }];

const parentWith = (standing: GateStanding | undefined): Fresh<NodeRef & { standing: GateStanding | undefined }> =>
  ({ repo: "o/r", number: "1", standing, fresh: true });

const ciRun = (overrides: Partial<CiRun> = {}): CiRun => ({
  id: 1,
  status: "completed",
  conclusion: "success",
  head_sha: "main000",
  display_title: `Atomaton Check on ${SHA}`,
  path: `.github/workflows/${WORKFLOW}`,
  created_at: "2026-01-01T00:00:00Z",
  event: "workflow_dispatch",
  ...overrides,
});

function deps(overrides: Partial<HoldDeps> & { runsAfterRecord?: CiRun[]; runs0?: CiRun[] } = {}) {
  const calls: string[] = [];
  const records: LaunchGateRecordFields[] = [];
  let listings = 0;
  const base: HoldDeps = {
    branchHead: () => SHA,
    runs: () => {
      calls.push("runs");
      return listings++ === 0 ? (overrides.runs0 ?? []) : (overrides.runsAfterRecord ?? []);
    },
    workflow: WORKFLOW,
    standing: () => parentWith(undefined),
    writeRecord: (_view, record) => {
      calls.push("record");
      records.push(record);
    },
    startCi: () => {
      calls.push("startCi");
      return { started: true };
    },
    newId: () => "id1",
    ...overrides,
  };
  return { base, calls, records };
}

describe("holdLaunchForCi", () => {
  test("a parent with no branch on origin launches now and writes nothing", () => {
    const d = deps({ branchHead: () => undefined });
    expect(holdLaunchForCi(TASKS, "atomaton", d.base)).toEqual({ held: false });
    expect(d.calls).toEqual([]);
  });

  test("a head that already has a green run launches now and writes nothing", () => {
    const d = deps({ runs0: [ciRun()] });
    expect(holdLaunchForCi(TASKS, "atomaton", d.base)).toEqual({ held: false });
    expect(d.records).toEqual([]);
  });

  test("otherwise the record goes down before CI is looked for again, then CI is started", () => {
    const d = deps();
    const result = holdLaunchForCi(TASKS, "atomaton", d.base);
    expect(result).toEqual({ held: true, sha: SHA });
    expect(d.calls).toEqual(["runs", "record", "runs", "startCi"]);
    expect(d.records[0]).toMatchObject({ id: "id1", sha: SHA, by: "atomaton", reds: 0, tasks: TASKS });
  });

  test("a run that is still going is left to find the record, and CI is not started again", () => {
    const d = deps({ runsAfterRecord: [ciRun({ status: "in_progress", conclusion: null })] });
    expect(holdLaunchForCi(TASKS, "atomaton", d.base)).toEqual({ held: true, sha: SHA });
    expect(d.calls).not.toContain("startCi");
  });

  test("a run that finished while the record was being written may have missed it, so CI is started", () => {
    const d = deps({ runsAfterRecord: [ciRun()] });
    holdLaunchForCi(TASKS, "atomaton", d.base);
    expect(d.calls).toContain("startCi");
  });

  test("a refused CI dispatch leaves the record and says why", () => {
    const d = deps({ startCi: () => ({ started: false, reason: "no workflow" }) });
    expect(holdLaunchForCi(TASKS, "atomaton", d.base)).toEqual({ held: true, sha: SHA, ciRefusal: "no workflow" });
    expect(d.records).toHaveLength(1);
  });

  test("the same plan after a red carries its count", () => {
    const d = deps({
      standing: () => parentWith({
        record: { id: "old", sha: "9999999", by: "atomaton", reds: 1, tasks: TASKS },
        recordedAt: undefined,
        done: { id: "old", outcome: "red", reds: 2 },
      }),
    });
    holdLaunchForCi(TASKS, "atomaton", d.base);
    expect(d.records[0]!.reds).toBe(2);
  });
});
