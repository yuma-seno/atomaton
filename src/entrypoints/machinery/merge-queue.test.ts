import { describe, expect, test } from "bun:test";
import type { BaseMerge, QueueRecord } from "../../domain/delivery/merge-queue.ts";
import type { BlockerKind } from "../../domain/delivery/merge-readiness.ts";
import { advance, type OpenPull, type QueuePorts } from "./merge-queue.ts";

const sha = (n: number) => String(n).repeat(40);

/** A repository in memory: each pull request is open until `merge` succeeds on it. */
function fake(
  count: number,
  blockers: Record<number, BlockerKind[]> = {},
  answer: BaseMerge = { kind: "refused" },
  /** The pull requests the machinery merges on its own, and why a new head of one is not vouched for. */
  marked: Record<number, string> = {},
  notCarried?: string,
) {
  const pulls = new Map<number, OpenPull>();
  const records = new Map<number, QueueRecord[]>();
  const notes: string[] = [];
  const log: string[] = [];
  const write = (n: number, record: QueueRecord) => void records.set(n, [...(records.get(n) ?? []), record]);
  /** Records that pull request `n` entered the queue with the head it has now. */
  const approve = (n: number) => write(n, { kind: "entered", head: pulls.get(n)!.head, base: "main", approvedAt: n });
  for (let n = 1; n <= count; n++) {
    pulls.set(n, {
      number: n, state: "open", head: sha(n), branch: `b${n}`, base: "main", body: "",
      authoredByBot: true, intoDefaultBranch: true,
    });
    approve(n);
  }
  const claimed = new Map<number, number>();
  const view = (n: number) => ({ repo: "o/r", number: String(n), fresh: true }) as const;
  const frozen = new Set<number>();
  const ports: QueuePorts = {
    openPulls: () => [...pulls.values()].filter((p) => p.state === "open"),
    thread: (n) => ({ records: records.get(n) ?? [], turnTakenAt: claimed.get(n) }),
    record: ({ number }, record, note) => {
      write(Number(number), record);
      notes.push(note);
    },
    frozen: (n) => frozen.has(n),
    vouched: (p) => marked[p.number],
    carryProvenance: (p, kind, head) => {
      if (notCarried === undefined) log.push(`vouch ${p.number} ${kind} ${head[0]}`);
      return notCarried;
    },
    merge: (n) => {
      const kinds: BlockerKind[] | undefined = pulls.get(n)!.state === "open" ? blockers[n] : ["not-open"];
      if (kinds) {
        return {
          kind: "not-ready",
          view: view(n),
          blockers: kinds.map((kind) => ({ kind, detail: kind }) as never),
          validationInFlight: log.includes(`validate ${n}`),
        };
      }
      pulls.set(n, { ...pulls.get(n)!, state: "closed" });
      log.push(`merge ${n}`);
      return { kind: "merged", view: view(n) };
    },
    afterMerge: async (n) => void log.push(`after ${n}`),
    mergeBase: () => answer,
    validate: ({ number }, head) => {
      const n = Number(number);
      pulls.set(n, { ...pulls.get(n)!, head });
      blockers[n] = ["checks-missing"];
      log.push(`validate ${n}`);
    },
    startAuthor: (p) => {
      log.push(`author ${p.number}`);
      return "dispatched";
    },
    handToPerson: ({ number }) => void log.push(`person ${number}`),
  };
  /** Leaves only `numbers` approved. */
  const approveOnly = (...numbers: number[]) => {
    records.clear();
    for (const n of numbers) approve(n);
  };
  return { ports, pulls, log, records, notes, claimed, frozen, approve, approveOnly };
}

describe("merge queue", () => {
  test("a frozen pull request at the head is left queued and untouched, and the next one is merged", async () => {
    const { ports, log, records, notes, frozen } = fake(2, { 1: ["behind"] });
    frozen.add(1);
    const before = records.get(1);
    await advance(ports, "main");
    expect(log).toEqual(["merge 2", "after 2"]);
    expect(records.get(1)).toEqual(before);
    expect(notes).toEqual([]);
  });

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
    const { ports, log, records } = fake(3);
    const before = ports.openPulls("main");
    await advance(ports, "main");
    log.length = 0;
    const read = new Map([...records]);
    await advance(
      { ...ports, openPulls: () => before, thread: (n) => ({ records: read.get(n)!, turnTakenAt: undefined }) },
      "main",
    );
    expect(log).toEqual([]);
    expect([...records]).toEqual([...read]);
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

  test("a merge GitHub keeps refusing goes to a person, and the next one is merged", async () => {
    const { ports, log, records } = fake(2);
    const merge = ports.merge;
    ports.merge = (n, head) => (n === 1 ? { kind: "refused", view: { repo: "o/r", number: "1", fresh: true }, detail: "not allowed" } : merge(n, head));
    await advance(ports, "main");
    expect(log).toEqual(["person 1", "merge 2", "after 2"]);
    expect(records.get(1)!.at(-1)).toEqual({ kind: "left" });
  });

  test("a merge refused once is judged again and merged", async () => {
    const { ports, log } = fake(1);
    const merge = ports.merge;
    let refusals = 1;
    ports.merge = (n, head) => (refusals-- > 0 ? { kind: "refused", view: { repo: "o/r", number: String(n), fresh: true }, detail: "base branch was modified" } : merge(n, head));
    await advance(ports, "main");
    expect(log).toEqual(["merge 1", "after 1"]);
  });

  test("an update carries the approval, validates once and stops", async () => {
    const merged: BaseMerge = { kind: "merged", sha: sha(9), parents: [sha(1)] };
    const { ports, log, records } = fake(2, { 1: ["behind"] }, merged);
    await advance(ports, "main");
    await advance(ports, "main");
    expect(log).toEqual(["validate 1"]);
    expect(records.get(1)).toEqual([
      { kind: "entered", head: sha(1), base: "main", approvedAt: 1 },
      { kind: "entered", head: sha(9), base: "main", approvedAt: 1 },
    ]);
  });

  test("behind a head that is waiting on CI, the next one is neither updated nor merged", async () => {
    const merged: BaseMerge = { kind: "merged", sha: sha(9), parents: [sha(1)] };
    const { ports, log, records } = fake(2, { 1: ["behind"], 2: ["behind"] }, merged);
    await advance(ports, "main");
    await advance(ports, "main");
    expect(log).toEqual(["validate 1"]);
    expect(records.get(2)).toHaveLength(1);
  });

  test("a base that moves while CI runs is merged in again, and the pull request still merges", async () => {
    const blockers: Record<number, BlockerKind[]> = { 1: ["behind"] };
    const answer: BaseMerge = { kind: "merged", sha: sha(8), parents: [sha(1)] };
    const { ports, log, pulls } = fake(1, blockers, answer);
    await advance(ports, "main");
    blockers[1] = ["behind"];
    await advance({ ...ports, mergeBase: () => ({ kind: "merged", sha: sha(9), parents: [pulls.get(1)!.head] }) }, "main");
    delete blockers[1];
    await advance(ports, "main");
    expect(log).toEqual(["validate 1", "validate 1", "merge 1", "after 1"]);
  });

  test("a parent's branch is queued and merged the same way as the default branch", async () => {
    const base = "atomaton/issue-1";
    const { ports, log, pulls, records } = fake(1);
    pulls.set(1, { ...pulls.get(1)!, base });
    records.set(1, [{ kind: "entered", head: sha(1), base, approvedAt: 1 }]);
    await advance(ports, "main");
    expect(log).toEqual([]);
    await advance(ports, base);
    expect(log).toEqual(["merge 1", "after 1"]);
  });

  test("a conflict is not carried", async () => {
    const { ports, log, records, notes } = fake(2, { 1: ["behind"] });
    await advance(ports, "main");
    expect(log).toEqual(["author 1", "merge 2", "after 2"]);
    expect(records.get(1)!.at(-1)).toEqual({ kind: "left" });
    expect(notes).toEqual([expect.stringContaining("the base branch could not be merged in")]);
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
      return n === 1 ? { kind: "moved", view: { repo: "o/r", number: "1", fresh: true } } : merge(n, head);
    };
    await advance(ports, "main");
    expect(asked).toEqual([sha(1), sha(2)]);
    expect(log).toEqual(["person 1", "merge 2", "after 2"]);
  });

  test.each(["no-author", "failed", "refused-busy", "refused-unreadable", "refused-outstanding", "refused-closed", "unconfirmed"] as const)(
    "a returned pull request goes to a person when its author is not started: %s",
    async (outcome) => {
      const { ports, log, records } = fake(1, { 1: ["checks-failing"] });
      ports.startAuthor = () => outcome;
      await advance(ports, "main");
      expect(log).toEqual(["person 1"]);
      expect(records.get(1)!.at(-1)).toEqual({ kind: "left" });
    },
  );

  test("a peer's dispatch of the author is enough", async () => {
    const { ports, log } = fake(1, { 1: ["checks-failing"] });
    ports.startAuthor = () => "refused-peer";
    await advance(ports, "main");
    expect(log).toEqual([]);
  });

  test("a validation that fails to start leaves the pull request queued under its new head", async () => {
    const merged: BaseMerge = { kind: "merged", sha: sha(9), parents: [sha(1)] };
    const { ports, pulls, log, records } = fake(2, { 1: ["behind"] });
    ports.mergeBase = () => {
      pulls.set(1, { ...pulls.get(1)!, head: merged.sha });
      return merged;
    };
    ports.validate = () => {
      throw new Error("dispatch failed");
    };
    await expect(advance(ports, "main")).rejects.toThrow("dispatch failed");
    expect(records.get(1)!.at(-1)).toEqual({ kind: "entered", head: sha(9), base: "main", approvedAt: 1 });
    expect(log).toEqual([]);
  });

  test("a departure that cannot be recorded leaves the pull request queued", async () => {
    const { ports, log, records } = fake(2, { 1: ["checks-failing"] });
    ports.record = () => {
      throw new Error("comment failed");
    };
    await expect(advance(ports, "main")).rejects.toThrow("comment failed");
    expect(records.get(1)).toEqual([{ kind: "entered", head: sha(1), base: "main", approvedAt: 1 }]);
    expect(log).toEqual(["author 1"]);
  });

  test("a failure midway is not swallowed and nothing behind it is touched", async () => {
    const { ports, log } = fake(2);
    ports.afterMerge = async () => {
      throw new Error("handoff failed");
    };
    await expect(advance(ports, "main")).rejects.toThrow("handoff failed");
    expect(log).toEqual(["merge 1"]);
  });
});

describe("a pull request the machinery merges, in the queue", () => {
  const behind = (parent: string): BaseMerge => ({ kind: "merged", sha: sha(9), parents: [parent] });

  test("release, update and agent pull requests are each taken up from behind and merged", async () => {
    const { ports, log, pulls } = fake(3, {}, { kind: "refused" }, { 1: "release", 2: "update" });
    const stale = new Set([1, 2, 3]);
    const merge = ports.merge;
    ports.merge = (n, head) =>
      stale.has(n)
        ? { kind: "not-ready", view: { repo: "o/r", number: String(n), fresh: true }, blockers: [{ kind: "behind", detail: "behind" }] as never, validationInFlight: false }
        : merge(n, head);
    ports.mergeBase = (_, branch) => {
      const n = Number(branch.slice(1));
      return { kind: "merged", sha: sha(n + 4), parents: [pulls.get(n)!.head] };
    };
    ports.validate = ({ number }, head) => {
      const n = Number(number);
      stale.delete(n);
      pulls.set(n, { ...pulls.get(n)!, head });
      log.push(`validate ${n}`);
    };
    for (let run = 0; run < 4; run++) await advance(ports, "main");
    expect(log).toEqual([
      "vouch 1 release 5", "validate 1", "merge 1", "after 1",
      "vouch 2 update 6", "validate 2", "merge 2", "after 2",
      "validate 3", "merge 3", "after 3",
    ]);
  });

  test("the status follows the queue's own merge of the base, and no head somebody pushed", async () => {
    const own = fake(1, { 1: ["behind"] }, behind(sha(1)), { 1: "release" });
    await advance(own.ports, "main");
    const pushed = fake(1, { 1: ["behind"] }, behind(sha(7)), { 1: "release" });
    await advance(pushed.ports, "main");
    expect([own.log, pushed.log]).toEqual([["vouch 1 release 9", "validate 1"], ["person 1"]]);
  });

  test("a new head that no longer meets the job's conditions is a person's", async () => {
    const { ports, log, records } = fake(1, { 1: ["behind"] }, behind(sha(1)), { 1: "update" }, "the base changed a.ts");
    await advance(ports, "main");
    expect(log).toEqual(["person 1"]);
    expect(records.get(1)!.at(-1)).toEqual({ kind: "left" });
  });

  test.each([
    ["a conflict", ["behind", "conflicting"] as BlockerKind[]],
    ["red CI", ["checks-failing"] as BlockerKind[]],
  ])("%s is a person's, since no author can be started", async (_name, blockers) => {
    const { ports, log } = fake(1, { 1: blockers }, { kind: "refused" }, { 1: "release" });
    await advance(ports, "main");
    expect(log).toEqual(["person 1"]);
  });
});
