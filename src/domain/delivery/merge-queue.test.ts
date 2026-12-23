import { describe, expect, test } from "bun:test";
import { PROVENANCE_CREATOR } from "./auto-merge.ts";
import type { Blocker, BlockerKind } from "./merge-readiness.ts";
import {
  afterBaseMerge,
  APPROVAL_CONTEXT,
  approvalOn,
  describeApproval,
  describeWithdrawal,
  headAction,
  mergeQueue,
  mergeRoute,
  type Approval,
  type CommitStatus,
  type MergeRequest,
  type QueueCandidate,
} from "./merge-queue.ts";

const HEAD = "a".repeat(40);
const approval: Approval = { reviewedSha: HEAD, base: "main", approvedAt: 1000 };

const status = (over: Partial<CommitStatus> = {}): CommitStatus => ({
  context: APPROVAL_CONTEXT,
  state: "success",
  creator: PROVENANCE_CREATOR,
  description: describeApproval(approval)!,
  ...over,
});
const standing = { base: "main", turnTakenAt: undefined };
const blocked = (...kinds: BlockerKind[]): Blocker[] => kinds.map((kind) => ({ kind, detail: kind }));

describe("the approval on a head", () => {
  test("is read back as it was recorded", () => {
    expect(approvalOn([status()], standing)).toEqual(approval);
  });

  test("is not recorded when the base name would not fit", () => {
    expect(describeApproval({ ...approval, base: "b".repeat(100) })).toBeUndefined();
  });

  test("no longer counts once withdrawn, while the status stays successful", () => {
    const withdrawn = status({ description: describeWithdrawal("CI failed ".repeat(30)) });
    expect(withdrawn.description.length).toBeLessThanOrEqual(140);
    expect(approvalOn([withdrawn, status()], standing)).toBeUndefined();
  });

  test("is only the workflow token's successful status", () => {
    expect(approvalOn([status({ creator: "someone" })], standing)).toBeUndefined();
    expect(approvalOn([status({ creator: undefined })], standing)).toBeUndefined();
    expect(approvalOn([status({ state: "failure" })], standing)).toBeUndefined();
    expect(approvalOn([status({ context: "other" })], standing)).toBeUndefined();
  });

  test("does not count for another base", () => {
    expect(approvalOn([status()], { ...standing, base: "atomaton/issue-1" })).toBeUndefined();
  });

  test("does not count once somebody took the turn after it", () => {
    expect(approvalOn([status()], { ...standing, turnTakenAt: 1001 })).toBeUndefined();
    expect(approvalOn([status()], { ...standing, turnTakenAt: 999 })).toEqual(approval);
  });
});

describe("the queue for a base", () => {
  const candidate = (number: number, approvedAt: number, over: Partial<QueueCandidate> = {}): QueueCandidate => ({
    number,
    ...standing,
    statuses: [status({ description: describeApproval({ ...approval, approvedAt })! })],
    ...over,
  });
  const numbers = (candidates: QueueCandidate[]) => mergeQueue("main", candidates)?.map((e) => e.number);

  test("holds every approved pull request of that base, oldest approval first", () => {
    expect(numbers([candidate(1, 30), candidate(2, 10), candidate(3, 20)])).toEqual([2, 3, 1]);
  });

  test("leaves out unapproved ones and other bases", () => {
    expect(numbers([candidate(1, 10, { statuses: [] }), candidate(2, 20, { base: "dev", statuses: undefined })])).toEqual(
      [],
    );
  });

  test("is unknown when one of them could not be read", () => {
    expect(mergeQueue("main", [candidate(1, 10), candidate(2, 20, { statuses: undefined })])).toBeUndefined();
  });
});

describe("what merge_pr does", () => {
  const route = (over: Partial<MergeRequest> = {}) =>
    mergeRoute({ callerIsReviewer: true, blockers: [], claimedHead: HEAD, head: HEAD, queue: [], ...over });
  const behind = blocked("behind");
  const waiting = [{ number: 9, approval }];

  test("queues a reviewed pull request that is only behind, even with the queue unread", () => {
    expect(route({ blockers: behind })).toBe("enqueue");
    expect(route({ blockers: behind, queue: undefined })).toBe("enqueue");
  });

  test("records no approval for an agent other than the reviewer", () => {
    expect(route({ blockers: behind, callerIsReviewer: false })).toBe("refuse");
    expect(route({ queue: waiting, callerIsReviewer: false })).toBe("merge");
  });

  test("records no approval for a head the run did not start on", () => {
    expect(route({ blockers: behind, claimedHead: "b".repeat(40) })).toBe("refuse");
    expect(route({ blockers: behind, claimedHead: undefined })).toBe("refuse");
  });

  test("refuses when anything besides being behind blocks", () => {
    expect(route({ blockers: blocked("behind", "merge-gate") })).toBe("refuse");
  });

  test("lines up behind a waiting queue, and merges when there is none to be seen", () => {
    expect(route({ queue: waiting })).toBe("enqueue");
    expect(route()).toBe("merge");
    expect(route({ queue: undefined })).toBe("merge");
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
    expect(afterBaseMerge(approval, HEAD, merged)).toEqual({ kind: "carry", head: merged.sha, approval });
  });

  test("the approval is dropped when the branch had moved", () => {
    expect(afterBaseMerge(approval, "e".repeat(40), merged)).toEqual({ kind: "drop" });
  });

  test("a conflict goes back to the author, and nothing to merge goes to a person", () => {
    expect(afterBaseMerge(approval, HEAD, { kind: "refused" })).toEqual({ kind: "return-to-author" });
    expect(afterBaseMerge(approval, HEAD, { kind: "unchanged" })).toEqual({ kind: "hand-to-person" });
  });
});
