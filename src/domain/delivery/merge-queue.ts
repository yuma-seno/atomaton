/**
 * merge-queue.ts — the rules for merging an approved pull request that is only behind its base.
 *
 * A reviewer's approval is a commit status on the head it reviewed, and that status is the
 * only record of "approved and waiting": the queue is not stored, it is read off the open
 * pull requests each time. So every way an approval stops counting is a way of reading it as
 * absent, and nothing here has to clean up.
 *
 * Pure: the workflow that writes the status and walks the queue does the reading (#2190).
 */

import { PROVENANCE_CREATOR } from "./auto-merge.ts";
import type { Blocker, BlockerKind } from "./merge-readiness.ts";

export const APPROVAL_CONTEXT = "atomaton/approved";

/** GitHub refuses a longer status description. */
const DESCRIPTION_LIMIT = 140;

export interface Approval {
  /** The head the reviewer read. A machine merge of the base carries the approval off it. */
  readonly reviewedSha: string;
  readonly base: string;
  /** Epoch seconds. Kept when carried, so the pull request keeps its place in the queue. */
  readonly approvedAt: number;
}

/** A commit status as the list endpoint answers it. */
export interface CommitStatus {
  readonly context: string;
  readonly state: string;
  readonly creator: string | undefined;
  readonly description: string;
}

const APPROVED = /^approved at=(\d+) reviewed=([0-9a-f]{40}) base=(\S+)$/;

/**
 * The status description recording `approval`, or undefined when it does not fit: a
 * truncated base name would be read back as an approval for another base.
 */
export function describeApproval(approval: Approval): string | undefined {
  const text = `approved at=${approval.approvedAt} reviewed=${approval.reviewedSha} base=${approval.base}`;
  return text.length <= DESCRIPTION_LIMIT && APPROVED.test(text) ? text : undefined;
}

/**
 * The description that withdraws an approval. The status stays `success`: a `failure` would
 * be read by the merge readiness as a failing check.
 */
export function describeWithdrawal(why: string): string {
  return `withdrawn: ${why}`.slice(0, DESCRIPTION_LIMIT);
}

/** What an approval has to still match to count. */
export interface ApprovalStanding {
  /** The base the pull request aims at now. */
  readonly base: string;
  /** Epoch seconds a person or an agent last took the pull request's turn, if ever. */
  readonly turnTakenAt: number | undefined;
}

/**
 * The approval that counts on a head, from that head's statuses, newest first. A push by
 * anyone else needs no test here: it makes a head that carries no status.
 *
 * Only the workflow token's status counts. No agent holds `statuses: write`, so that login
 * is what tells an approval from a status somebody else wrote under the same context.
 */
export function approvalOn(statuses: readonly CommitStatus[], standing: ApprovalStanding): Approval | undefined {
  const newest = statuses.find((s) => s.context === APPROVAL_CONTEXT);
  if (newest?.state !== "success" || newest.creator !== PROVENANCE_CREATOR) return undefined;
  const match = APPROVED.exec(newest.description);
  if (match === null) return undefined;
  const approval = { approvedAt: Number(match[1]), reviewedSha: match[2]!, base: match[3]! };
  if (approval.base !== standing.base) return undefined;
  if (standing.turnTakenAt !== undefined && standing.turnTakenAt > approval.approvedAt) return undefined;
  return approval;
}

/** An open pull request, as the queue reads it. */
export interface QueueCandidate extends ApprovalStanding {
  readonly number: number;
  /** The head's statuses, or undefined when they could not be read. */
  readonly statuses: readonly CommitStatus[] | undefined;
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
    if (candidate.statuses === undefined) return undefined;
    const approval = approvalOn(candidate.statuses, candidate);
    if (approval) entries.push({ number: candidate.number, approval });
  }
  return entries.sort((a, b) => a.approval.approvedAt - b.approval.approvedAt || a.number - b.number);
}

/** What `merge_pr` knows when it decides between merging, queueing and refusing. */
export interface MergeRequest {
  readonly callerIsReviewer: boolean;
  readonly blockers: readonly Blocker[];
  /** The head when the run claimed the turn, or undefined when that is unknown. */
  readonly claimedHead: string | undefined;
  readonly head: string;
  /** `mergeQueue` of the pull request's base. */
  readonly queue: readonly QueueEntry[] | undefined;
}

export type MergeRoute = "merge" | "enqueue" | "refuse";

/**
 * Only the reviewer's call records an approval, and only of the head its run started on:
 * anything else is a head nobody is known to have reviewed. An unreadable queue lets a
 * pull request that is not behind merge as it would have without one.
 */
export function mergeRoute(request: MergeRequest): MergeRoute {
  const { blockers, queue } = request;
  if (blockers.some((b) => b.kind !== "behind")) return "refuse";
  const mayQueue = request.callerIsReviewer && request.claimedHead === request.head;
  if (blockers.length > 0) return mayQueue ? "enqueue" : "refuse";
  return mayQueue && queue !== undefined && queue.length > 0 ? "enqueue" : "merge";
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

/** What `POST /merges` answered when asked to merge the base into the approved head. */
export type BaseMerge =
  | { readonly kind: "merged"; readonly sha: string; readonly parents: readonly string[] }
  /** 204: the head already holds the base. */
  | { readonly kind: "unchanged" }
  /** A conflict or any other refusal. */
  | { readonly kind: "refused" };

export type AfterBaseMerge =
  /** Write `approval` on `head`; no second review. */
  | { readonly kind: "carry"; readonly head: string; readonly approval: Approval }
  /** The branch moved while merging, so the new head holds commits nobody approved. */
  | { readonly kind: "drop" }
  | { readonly kind: "return-to-author" }
  /** Behind, yet nothing to merge: the two answers contradict each other. */
  | { readonly kind: "hand-to-person" };

export function afterBaseMerge(approval: Approval, approvedHead: string, answer: BaseMerge): AfterBaseMerge {
  if (answer.kind === "refused") return { kind: "return-to-author" };
  if (answer.kind === "unchanged") return { kind: "hand-to-person" };
  if (answer.parents[0] !== approvedHead) return { kind: "drop" };
  return { kind: "carry", head: answer.sha, approval };
}
