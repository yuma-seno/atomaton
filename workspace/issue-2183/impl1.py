import re
def edit(p, pairs):
    s=open(p).read()
    for old,new in pairs:
        assert s.count(old)==1,(p,old,s.count(old))
        s=s.replace(old,new)
    open(p,'w').write(s)

p='src/domain/delivery/merge-queue.ts'
s=open(p).read()
a=s.index('/**\n * merge-queue.ts'); b=s.index('/** An open pull request, as the queue reads it. */')
head='''/**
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

'''
s=head+s[b:]
open(p,'w').write(s)
edit(p,[
('''  /** The head's statuses, or undefined when they could not be read. */
  readonly statuses: readonly CommitStatus[] | undefined;''','''  /** The thread's records, or undefined when the thread could not be read. */
  readonly records: readonly QueueRecord[] | undefined;'''),
('''    if (candidate.statuses === undefined) return undefined;
    const approval = approvalOn(candidate.statuses, candidate);''','''    if (candidate.records === undefined) return undefined;
    const approval = approvalOn(candidate.records, candidate);'''),
('''  readonly callerIsReviewer: boolean;
''',''),
('''/**
 * Only the reviewer's call records an approval, and only of the head its run started on:
 * anything else is a head nobody is known to have reviewed. An unreadable queue lets a
 * pull request that is not behind merge as it would have without one.
 */''','''/**
 * A call is recorded only for the head its run started on: anything else is a head the caller
 * is not known to have seen. An unreadable queue lets a pull request that is not behind merge
 * as it would have without one.
 */'''),
('''  const mayQueue = request.callerIsReviewer && request.claimedHead === request.head;''','''  const mayQueue = request.claimedHead === request.head;'''),
('''  | { readonly kind: "drop" }
''','''  | { readonly kind: "drop" }
''') ,
('''  return { kind: "carry", head: answer.sha, approval };''','''  return { kind: "carry", approval: { ...approval, head: answer.sha } };'''),
('''  /** Write `approval` on `head`; no second review. */
  | { readonly kind: "carry"; readonly head: string; readonly approval: Approval }''','''  /** Record `approval`, which names the new head; no second review. */
  | { readonly kind: "carry"; readonly approval: Approval }'''),
])

# tag
p='src/adapters/github/tags.ts'
s=open(p).read()
i=s.index('/**\n * A handover that never completed')
s=s[:i]+'''/**
 * A pull request entering or leaving the merge queue (#2190). Read only off the first line of
 * the machinery's own comment (`merge-queue-thread.ts`): no text an agent writes can be there.
 */
export const QUEUE_TAG = makeCompoundTag<QueueRecord>(
  "queue",
  String.raw`left|entered at=(\\d+) head=([0-9a-f]{40}) base=(\\S+)`,
  (match) => {
    const [, at, head, base] = match;
    if (at === undefined || head === undefined || base === undefined) return { kind: "left" };
    return { kind: "entered", approvedAt: Number(at), head, base };
  },
  (r) => (r.kind === "left" ? "left" : `entered at=${r.approvedAt} head=${r.head} base=${r.base}`),
  () => "atomaton:queue=",
);

'''+s[i:]
s=s.replace('import type { WrappedUpHandover }','import type { QueueRecord } from "../../domain/delivery/merge-queue.ts";\nimport type { WrappedUpHandover }')
open(p,'w').write(s)
