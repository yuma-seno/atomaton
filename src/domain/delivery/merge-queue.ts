/**
 * merge-queue.ts — the rules for merging a pull request that is only behind its base.
 *
 * `merge_pr` records that it was called, as a mark on the run's report comment, naming the head
 * it was called on. That record is the only record of "waiting to be merged": the queue is not
 * stored, it is read off the threads of the open pull requests each time. So every way a record
 * stops counting is a way of reading it as absent, and nothing here has to clean up.
 *
 * Pure: reading the threads and writing the marks is `adapters/github/merge-queue-thread.ts`'s.
 */

import type { Blocker, BlockerKind } from "./merge-readiness.ts";

export interface Approval {
  /** The head `merge_pr` was called on, or the one the machine merged the base into it to make. */
  readonly head: string;
  readonly base: string;
  /** Epoch seconds. Kept when carried, so the pull request keeps its place in the queue. */
  readonly approvedAt: number;
}

/** One mark on a pull request's thread: it entered the queue, or left it. */
export type QueueRecord = ({ readonly kind: "entered" } & Approval) | { readonly kind: "left" };

/** What a record has to still match to count. */
export interface ApprovalStanding {
  /** The base and head the pull request has now. */
  readonly base: string;
  readonly head: string;
  /** Epoch seconds a person or an agent last took the pull request's turn, if ever. */
  readonly turnTakenAt: number | undefined;
}

/**
 * The approval that counts, from a thread's records oldest first. Only the newest one is read,
 * and a push makes a head it does not name.
 */
export function approvalOn(records: readonly QueueRecord[], standing: ApprovalStanding): Approval | undefined {
  const newest = records.at(-1);
  if (newest?.kind !== "entered") return undefined;
  if (newest.base !== standing.base || newest.head !== standing.head) return undefined;
  if (standing.turnTakenAt !== undefined && standing.turnTakenAt > newest.approvedAt) return undefined;
  return { head: newest.head, base: newest.base, approvedAt: newest.approvedAt };
}

/** An open pull request, as the queue reads it. */
export interface QueueCandidate extends ApprovalStanding {
  readonly number: number;
  /** The thread's records, or undefined when the thread could not be read. */
  readonly records: readonly QueueRecord[] | undefined;
}

export interface QueueEntry {
  readonly number: number;
  readonly approval: Approval;
}

/**
 * The queue for `base`, oldest approval first; undefined when any candidate could not be
 * read, because the unread one may be the head, and nothing behind the head is touched.
 */
export function mergeQueue(base: string, candidates: readonly QueueCandidate[]): QueueEntry[] | undefined {
  const entries: QueueEntry[] = [];
  for (const candidate of candidates) {
    if (candidate.base !== base) continue;
    if (candidate.records === undefined) return undefined;
    const approval = approvalOn(candidate.records, candidate);
    if (approval) entries.push({ number: candidate.number, approval });
  }
  return entries.sort((a, b) => a.approval.approvedAt - b.approval.approvedAt || a.number - b.number);
}

/** What the queue's job does with its head pull request when the merge was refused. */
export type HeadAction =
  /** Merge the base in, carry the approval, start validation. */
  | "update"
  /** CI is running or about to, and its validation starts the job again. */
  | "wait"
  /** Withdraw, give the turn to the agent that opened it, take the next one. */
  | "return-to-author"
  /** Withdraw, give the turn to a person, take the next one. */
  | "hand-to-person";

/** Blockers that merging the base in replaces with a new head's own answer. */
const SUPERSEDED_BY_UPDATE: readonly BlockerKind[] = [
  "behind",
  "checks-pending",
  "checks-missing",
  "validation-not-started",
  // GitHub recomputes it after a sibling merges; a real conflict makes the base merge fail.
  "mergeability-unknown",
];

/**
 * `validationInFlight` is the merge signal of that name: a validation is dispatched and CI has
 * not registered yet, so a missing check is one on its way. It is read off the validation's
 * hold comment, which whoever dispatches one for the queue therefore has to leave.
 */
export function headAction(blockers: readonly Blocker[], validationInFlight: boolean): HeadAction {
  const kinds = blockers.map((b) => b.kind);
  if (kinds.includes("conflicting") || kinds.includes("checks-failing")) return "return-to-author";
  if (kinds.includes("behind") && kinds.every((k) => SUPERSEDED_BY_UPDATE.includes(k))) return "update";
  const settlesByItself = (k: BlockerKind) =>
    k === "checks-pending" || k === "mergeability-unknown" || (k === "checks-missing" && validationInFlight);
  if (kinds.length > 0 && kinds.every(settlesByItself)) return "wait";
  return "hand-to-person";
}

/** What `merge_pr` knows when it decides between merging, queueing and refusing. */
export interface MergeRequest {
  readonly blockers: readonly Blocker[];
  readonly validationInFlight: boolean;
  /** `mergeQueue` of the pull request's base, without the pull request itself. */
  readonly queue: readonly QueueEntry[] | undefined;
}

export type MergeRoute = "merge" | "enqueue" | "refuse";

/**
 * Queued when the queue's job can finish the merge by itself: merging the base in, or waiting for
 * CI. An unreadable queue lets a ready pull request merge as it would have without one.
 */
export function mergeRoute(request: MergeRequest): MergeRoute {
  if (request.blockers.length === 0) return request.queue !== undefined && request.queue.length > 0 ? "enqueue" : "merge";
  const action = headAction(request.blockers, request.validationInFlight);
  return action === "update" || action === "wait" ? "enqueue" : "refuse";
}

/** What `POST /merges` answered when asked to merge the base into the approved head. */
export type BaseMerge =
  | { readonly kind: "merged"; readonly sha: string; readonly parents: readonly string[] }
  /** 204: the head already holds the base. */
  | { readonly kind: "unchanged" }
  /** A conflict or any other refusal. */
  | { readonly kind: "refused" };

export type AfterBaseMerge =
  /** Record `approval`, which names the new head; no second review. */
  | { readonly kind: "carry"; readonly approval: Approval }
  /** The branch moved while merging, so the new head holds commits nobody approved. */
  | { readonly kind: "drop" }
  | { readonly kind: "return-to-author" }
  /** Behind, yet nothing to merge: the two answers contradict each other. */
  | { readonly kind: "hand-to-person" };

export function afterBaseMerge(approval: Approval, approvedHead: string, answer: BaseMerge): AfterBaseMerge {
  if (answer.kind === "refused") return { kind: "return-to-author" };
  if (answer.kind === "unchanged") return { kind: "hand-to-person" };
  if (answer.parents[0] !== approvedHead) return { kind: "drop" };
  return { kind: "carry", approval: { ...approval, head: answer.sha } };
}
