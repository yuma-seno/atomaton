import { describe, expect, test } from "bun:test";
import { APPROVAL_CONTEXT, describeApproval, type BaseMerge, type CommitStatus } from "../../domain/delivery/merge-queue.ts";
import type { BlockerKind } from "../../domain/delivery/merge-readiness.ts";
import { advance, type OpenPull, type QueuePorts } from "./merge-queue.ts";

const sha = (n: number) => String(n).repeat(40);

/** A repository in memory: each pull request is open until `merge` succeeds on it. */
function fake(count: number, blockers: Record<number, BlockerKind[]> = {}, answer: BaseMerge = { kind: "refused" }) {
  const pulls = new Map<number, OpenPull>();
  const statuses = new Map<string, CommitStatus[]>();
  const log: string[] = [];
  const write = (head: string, description: string) =>
    statuses.set(head, [
      { context: APPROVAL_CONTEXT, state: "success", creator: "github-actions[bot]", description },
      ...(statuses.get(head) ?? []),
    ]);
  for (let n = 1; n <= count; n++) {
    pulls.set(n, { number: n, state: "open", head: sha(n), branch: `b${n}`, base: "main", body: "" });
    write(sha(n), describeApproval({ reviewedSha: sha(n), base: "main", approvedAt: n })!);
  }
  const claimed = new Map<number, number>();
  const ports: QueuePorts = {
    openPulls: () => [...pulls.values()].filter((p) => p.state === "open"),
    statuses: (head) => statuses.get(head) ?? [],
    turnTakenAt: (n) => claimed.get(n),
    writeStatus: (head, description) => void write(head, description),
    merge: (n) => {
      const kinds: BlockerKind[] | undefined = pulls.get(n)!.state === "open" ? blockers[n] : ["not-open"];
      if (kinds) {
        return {
          kind: "not-ready",
          blockers: kinds.map((kind) => ({ kind, detail: kind }) as never),
          validationInFlight: log.includes(`validate ${n}`),
        };
      }
      pulls.set(n, { ...pulls.get(n)!, state: "closed" });
      log.push(`merge ${n}`);
      return { kind: "merged" };
    },
    afterMerge: async (n) => void log.push(`after ${n}`),
    mergeBase: () => answer,
    validate: (n, head) => {
      pulls.set(n, { ...pulls.get(n)!, head });
      blockers[n] = ["checks-missing"];
      log.push(`validate ${n}`);
    },
    startAuthor: (p) => {
      log.push(`author ${p.number}`);
      return "dispatched";
    },
    handToPerson: (n) => void log.push(`person ${n}`),
  };
  const approvals = new Map([...statuses]);
  /** Leaves only `numbers` approved; `approve` gives one its approval back. */
  const approveOnly = (...numbers: number[]) => {
    statuses.clear();
    for (const n of numbers) approve(n);
  };
  const approve = (n: number) => void statuses.set(sha(n), approvals.get(sha(n))!);
  return { ports, log, statuses, claimed, approve, approveOnly };
}

describe("merge queue", () => {
  test("three queued are all merged in order, and a duplicate run does nothing", async () => {
    const { ports, log } = fake(3);
    await advance(ports, "main");
    await advance(ports, "main");
    expect(log).toEqual(["merge 1", "after 1", "merge 2", "after 2", "merge 3", "after 3"]);
  });

  test("a run that overlaps one still handling a merge merges nothing twice", async () => {
    const { ports, log } = fake(3);
    let release = () => {};
    const held = new Promise<void>((resolve) => (release = resolve));
    const afterMerge = ports.afterMerge;
    ports.afterMerge = async (n) => {
      if (n === 1) await held;
      await afterMerge(n);
    };
    const first = advance(ports, "main");
    await advance(ports, "main");
    release();
    await first;
    expect(log).toEqual(["merge 1", "merge 2", "after 2", "merge 3", "after 3", "after 1"]);
  });

  test("a run holding a queue read before another run merged it ends quietly", async () => {
    const { ports, log, statuses } = fake(3);
    const before = ports.openPulls("main");
    await advance(ports, "main");
    log.length = 0;
    const read = new Map([...statuses]);
    await advance({ ...ports, openPulls: () => before, statuses: (head) => read.get(head) }, "main");
    expect(log).toEqual([]);
    expect([...statuses]).toEqual([...read]);
  });

  // GitHub keeps one pending run per concurrency group, so of the runs asked for by the
  // second and third approval only the third's happens.
  test("an approval whose own run was cancelled while pending is merged by the run that replaced it", async () => {
    const { ports, log, approve, approveOnly } = fake(3);
    approveOnly(1);
    await advance(ports, "main");
    approve(2);
    approve(3);
    await advance(ports, "main");
    expect(log).toEqual(["merge 1", "after 1", "merge 2", "after 2", "merge 3", "after 3"]);
  });

  test("a pull request whose turn was taken after the approval is not merged", async () => {
    const { ports, log, claimed } = fake(2);
    claimed.set(1, 100);
    await advance(ports, "main");
    expect(log).toEqual(["merge 2", "after 2"]);
  });

  test("an update carries the approval, validates once and stops", async () => {
    const merged: BaseMerge = { kind: "merged", sha: sha(9), parents: [sha(1)] };
    const { ports, log, statuses } = fake(2, { 1: ["behind"] }, merged);
    await advance(ports, "main");
    await advance(ports, "main");
    expect(log).toEqual(["validate 1"]);
    expect(statuses.get(sha(9))![0]!.description).toBe(`approved at=1 reviewed=${sha(1)} base=main`);
  });

  test("a conflict is not carried", async () => {
    const { ports, log, statuses } = fake(2, { 1: ["behind"] });
    await advance(ports, "main");
    expect(log).toEqual(["author 1", "merge 2", "after 2"]);
    expect(statuses.get(sha(1))![0]!.description).toStartWith("withdrawn:");
  });

  test("red CI goes back to the author once and the next one proceeds", async () => {
    const { ports, log } = fake(2, { 1: ["checks-failing"] });
    await advance(ports, "main");
    await advance(ports, "main");
    expect(log).toEqual(["author 1", "merge 2", "after 2"]);
  });

  test("a head that moved after the queue was read is not merged", async () => {
    const { ports, log } = fake(2);
    const asked: string[] = [];
    const merge = ports.merge;
    ports.merge = (n, head) => {
      asked.push(head);
      return n === 1 ? { kind: "moved" } : merge(n, head);
    };
    await advance(ports, "main");
    expect(asked).toEqual([sha(1), sha(2)]);
    expect(log).toEqual(["person 1", "merge 2", "after 2"]);
  });

  test.each(["no-author", "failed", "refused-busy", "refused-unreadable", "refused-outstanding", "refused-closed", "unconfirmed"] as const)(
    "a returned pull request goes to a person when its author is not started: %s",
    async (outcome) => {
      const { ports, log, statuses } = fake(1, { 1: ["checks-failing"] });
      ports.startAuthor = () => outcome;
      await advance(ports, "main");
      expect(log).toEqual(["person 1"]);
      expect(statuses.get(sha(1))![0]!.description).toStartWith("withdrawn:");
    },
  );

  test("a peer's dispatch of the author is enough", async () => {
    const { ports, log } = fake(1, { 1: ["checks-failing"] });
    ports.startAuthor = () => "refused-peer";
    await advance(ports, "main");
    expect(log).toEqual([]);
  });

  test("a failure midway is not swallowed and nothing behind it is touched", async () => {
    const { ports, log } = fake(2);
    ports.afterMerge = async () => {
      throw new Error("handoff failed");
    };
    expect(advance(ports, "main")).rejects.toThrow("handoff failed");
    expect(log).toEqual(["merge 1"]);
  });
});
