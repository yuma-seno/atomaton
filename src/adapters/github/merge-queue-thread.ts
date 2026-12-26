/**
 * The merge queue's record on a pull request's thread (#2190): the mark `merge_pr` puts on
 * the report comment, and the marks the queue writes after it. The rules that read them are
 * `domain/delivery/merge-queue.ts`'s.
 */
import { PROVENANCE_CREATOR } from "../../domain/delivery/auto-merge.ts";
import { approvalOn, mergeQueue, mergeRoute, type Approval, type QueueEntry, type QueueRecord } from "../../domain/delivery/merge-queue.ts";
// Not `MergeRequest["hold"]` from `merge-execution.ts`: that module reaches the dispatch, which
// reads this one through `node-snapshot.ts`, and a type import closes the cycle too.
import type { PullRequestRefs } from "./merge-signals.ts";
import type { Blocker } from "../../domain/delivery/merge-readiness.ts";
import { ghRead, splitConcatenatedJson } from "./gh.ts";
import { QUEUE_TAG, TOOK_TAG } from "./tags.ts";
import { listComments, shapeComment, type Comment } from "./thread.ts";

export interface QueueThread {
  /** Oldest first. */
  readonly records: readonly QueueRecord[];
  /** Epoch seconds the pull request's turn was last claimed. */
  readonly turnTakenAt: number | undefined;
}

/** The mark goes on the first line, which is the one place agent text never reaches. */
export function queueRecordBody(record: QueueRecord, body: string): string {
  return `${QUEUE_TAG.write(record)}\n${body}`;
}

/** Throws when a claim carries no time. */
export function queueThreadOf(comments: readonly Comment[]): QueueThread {
  const records = comments
    .filter((c) => c.user?.login === PROVENANCE_CREATOR)
    .map((c) => QUEUE_TAG.read((c.body ?? "").split("\n", 1)[0]!))
    .filter((r) => r !== undefined);
  // A claim is the only way an agent, or a person through an agent, takes the turn; a
  // person's own push makes a head no record names.
  const claimed = comments
    .map(shapeComment)
    .filter((c) => !c.isHuman && !c.quoted && TOOK_TAG.readProse(c.body) !== undefined)
    .map((c) => Math.floor(Date.parse(c.at ?? "") / 1000));
  if (claimed.some(Number.isNaN)) throw new Error("a claim on the thread carries no time");
  return { records, turnTakenAt: claimed.length === 0 ? undefined : Math.max(...claimed) };
}

/** Undefined when the thread could not be read. */
export function readQueueThread(repo: string, number: number): QueueThread | undefined {
  try {
    return queueThreadOf(listComments(repo, number));
  } catch (error) {
    console.error(`could not read the queue record of #${number}: ${(error as Error).message}`);
    return undefined;
  }
}

export interface OpenPull {
  readonly number: number;
  readonly state: string;
  readonly head: string;
  readonly branch: string;
  readonly base: string;
  readonly body: string;
  readonly authoredByBot: boolean;
  readonly intoDefaultBranch: boolean;
}

interface WirePull {
  number: number;
  state: string;
  body: string | null;
  head: { sha: string; ref: string };
  base: { ref: string; repo?: { default_branch?: string } };
  user?: { type?: string } | null;
}

/** The open pull requests aimed at `base`, or undefined when they could not be listed. */
export function openPullsOf(repo: string, base: string): OpenPull[] | undefined {
  const read = ghRead("api", `repos/${repo}/pulls?state=open&base=${encodeURIComponent(base)}&per_page=100`, "--paginate");
  if (read.code) return undefined;
  try {
    const pages = splitConcatenatedJson(read.stdout);
    if (!pages.every(Array.isArray)) return undefined;
    return (pages.flat() as WirePull[]).map((p) => ({
      number: p.number,
      state: p.state,
      head: p.head.sha,
      branch: p.head.ref,
      base: p.base.ref,
      body: p.body ?? "",
      authoredByBot: p.user?.type === "Bot",
      intoDefaultBranch: p.base.ref === p.base.repo?.default_branch,
    }));
  } catch {
    return undefined;
  }
}

/** The queue of `base` without `except`, or undefined when it could not be read. */
export function readMergeQueue(repo: string, base: string, except: number): QueueEntry[] | undefined {
  const pulls = openPullsOf(repo, base)?.filter((p) => p.number !== except);
  if (pulls === undefined) return undefined;
  return mergeQueue(
    base,
    pulls.map((p) => {
      const thread = readQueueThread(repo, p.number);
      return { number: p.number, base: p.base, head: p.head, turnTakenAt: thread?.turnTakenAt, records: thread?.records };
    }),
  );
}

/** A comment carrying no record at all cannot queue a head, so this answers for one head. */
export function queuedApproval(repo: string, number: number, base: string, head: string): Approval | undefined {
  const thread = readQueueThread(repo, number);
  return thread && approvalOn(thread.records, { base, head, turnTakenAt: thread.turnTakenAt });
}

/** `executeMerge`'s `hold`: true when the queue is to take the pull request rather than this call. */
export function holdForQueue(repo: string, number: number) {
  return ({ blockers, refs, validationInFlight }: {
    readonly blockers: readonly Blocker[];
    readonly refs: PullRequestRefs;
    readonly validationInFlight: boolean;
  }): boolean => {
    // The queue is read only where it can change the answer.
    const alone = mergeRoute({ blockers, validationInFlight, queue: [] });
    if (alone !== "merge") return alone === "enqueue";
    return mergeRoute({ blockers, validationInFlight, queue: readMergeQueue(repo, refs.baseRefName, number) }) === "enqueue";
  };
}
