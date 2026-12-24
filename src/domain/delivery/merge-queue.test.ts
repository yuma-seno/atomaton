import { describe, expect, test } from "bun:test";
import type { Blocker, BlockerKind } from "./merge-readiness.ts";
import {
  afterBaseMerge,
  approvalOn,
  headAction,
  mergeQueue,
  mergeRoute,
  type Approval,
  type MergeRequest,
  type QueueCandidate,
  type QueueRecord,
} from "./merge-queue.ts";

const HEAD = "a".repeat(40);
const approval: Approval = { head: HEAD, base: "main", approvedAt: 1000 };

const entered = (over: Partial<Approval> = {}): QueueRecord => ({ kind: "entered", ...approval, ...over });
const left: QueueRecord = { kind: "left" };
const standing = { base: "main", head: HEAD, turnTakenAt: undefined };
const blocked = (...kinds: BlockerKind[]): Blocker[] => kinds.map((kind) => ({ kind, detail: kind }));

describe("the approval on a head", () => {
  test("is read back as it was recorded", () => {
    expect(approvalOn([entered()], standing)).toEqual(approval);
  });

  test("is read back however long the base name is", () => {
    const base = "b".repeat(200);
    expect(approvalOn([entered({ base })], { ...standing, base })).toEqual({ ...approval, base });
  });

  test("no longer counts once it left, until it enters again", () => {
    expect(approvalOn([entered(), left], standing)).toBeUndefined();
    expect(approvalOn([entered(), left, entered({ approvedAt: 2000 })], standing)).toEqual({
      ...approval,
      approvedAt: 2000,
    });
  });

  test("is only the newest record", () => {
    expect(approvalOn([], standing)).toBeUndefined();
    expect(approvalOn([entered(), entered({ head: "b".repeat(40) })], standing)).toBeUndefined();
  });

  test("does not count for another head", () => {
    expect(approvalOn([entered()], { ...standing, head: "b".repeat(40) })).toBeUndefined();
  });

  test("does not count for another base", () => {
    expect(approvalOn([entered()], { ...standing, base: "atomaton/issue-1" })).toBeUndefined();
  });

  test("does not count once somebody took the turn after it", () => {
    expect(approvalOn([entered()], { ...standing, turnTakenAt: 1001 })).toBeUndefined();
    expect(approvalOn([entered()], { ...standing, turnTakenAt: 999 })).toEqual(approval);
  });
});

describe("the queue for a base", () => {
  const candidate = (number: number, approvedAt: number, over: Partial<QueueCandidate> = {}): QueueCandidate => ({
    number,
    ...standing,
    records: [entered({ approvedAt })],
    ...over,
  });
  const numbers = (candidates: QueueCandidate[]) => mergeQueue("main", candidates)?.map((e) => e.number);

  test("holds every approved pull request of that base, oldest approval first", () => {
    expect(numbers([candidate(1, 30), candidate(2, 10), candidate(3, 20)])).toEqual([2, 3, 1]);
  });

  test("leaves out unapproved ones and other bases", () => {
    expect(numbers([candidate(1, 10, { records: [] }), candidate(2, 20, { base: "dev", records: undefined })])).toEqual(
      [],
    );
  });

  test("is unknown when one of them could not be read", () => {
    expect(mergeQueue("main", [candidate(1, 10), candidate(2, 20, { records: undefined })])).toBeUndefined();
  });
});

describe("what merge_pr does", () => {
  const route = (over: Partial<MergeRequest> = {}) =>
    mergeRoute({ blockers: [], validationInFlight: false, queue: [], ...over });
  const waiting = [{ number: 9, approval }];

  test("merges a ready pull request when no queue is waiting or can be read", () => {
    expect(route()).toBe("merge");
    expect(route({ queue: undefined })).toBe("merge");
  });

  test("lines a ready pull request up behind a waiting queue", () => {
    expect(route({ queue: waiting })).toBe("enqueue");
  });

  test("queues one that is only behind, even with the queue unread", () => {
    expect(route({ blockers: blocked("behind") })).toBe("enqueue");
    expect(route({ blockers: blocked("behind"), queue: undefined })).toBe("enqueue");
  });

  test("queues one whose checks are pending", () => {
    expect(route({ blockers: blocked("checks-pending") })).toBe("enqueue");
  });

  test("queues one with missing checks only when a validation is on its way", () => {
    expect(route({ blockers: blocked("checks-missing"), validationInFlight: true })).toBe("enqueue");
    expect(route({ blockers: blocked("checks-missing") })).toBe("refuse");
  });

  test("refuses a conflict, a red check or any other blocker", () => {
    expect(route({ blockers: blocked("conflicting") })).toBe("refuse");
    expect(route({ blockers: blocked("checks-failing") })).toBe("refuse");
    expect(route({ blockers: blocked("merge-policy") })).toBe("refuse");
    expect(route({ blockers: blocked("behind", "merge-gate") })).toBe("refuse");
  });
});

describe("what the queue does with a head pull request it could not merge", () => {
  test("merges the base in when only being behind and unfinished CI block", () => {
    expect(headAction(blocked("behind"), false)).toBe("update");
    expect(headAction(blocked("behind", "checks-pending", "mergeability-unknown"), false)).toBe("update");
    expect(headAction(blocked("behind", "validation-not-started"), false)).toBe("update");
  });

  test("waits while CI runs", () => {
    expect(headAction(blocked("checks-pending"), false)).toBe("wait");
  });

  test("waits for a dispatched validation whose CI has not registered yet", () => {
    expect(headAction(blocked("checks-missing"), true)).toBe("wait");
    expect(headAction(blocked("checks-missing", "checks-pending", "mergeability-unknown"), true)).toBe("wait");
  });

  test("returns a conflict or a red check to the author", () => {
    expect(headAction(blocked("conflicting"), false)).toBe("return-to-author");
    expect(headAction(blocked("behind", "checks-failing"), false)).toBe("return-to-author");
  });

  test("hands a person CI that nothing is bringing, and everything else", () => {
    expect(headAction(blocked("checks-missing"), false)).toBe("hand-to-person");
    expect(headAction(blocked("behind", "merge-policy"), false)).toBe("hand-to-person");
    expect(headAction([], false)).toBe("hand-to-person");
  });
});

describe("after merging the base into an approved head", () => {
  const merged = { kind: "merged" as const, sha: "c".repeat(40), parents: [HEAD, "d".repeat(40)] };

  test("the approval moves to the new head, keeping its place in the queue", () => {
    expect(afterBaseMerge(approval, HEAD, merged)).toEqual({ kind: "carry", approval: { ...approval, head: merged.sha } });
  });

  test("the approval is dropped when the branch had moved", () => {
    expect(afterBaseMerge(approval, "e".repeat(40), merged)).toEqual({ kind: "drop" });
  });

  test("a conflict goes back to the author, and nothing to merge goes to a person", () => {
    expect(afterBaseMerge(approval, HEAD, { kind: "refused" })).toEqual({ kind: "return-to-author" });
    expect(afterBaseMerge(approval, HEAD, { kind: "unchanged" })).toEqual({ kind: "hand-to-person" });
  });
});
