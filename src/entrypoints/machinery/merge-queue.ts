/**
 * merge-queue.ts — the job of `atomaton-merge-queue.yml` (#2190): walk the queue of one
 * base branch until it is empty or has to wait.
 *
 * The rules are `domain/delivery/merge-queue.ts`'s. This file only reads and acts.
 * The queue is read again on every step, so a second run finds what the first left
 * behind. Nothing is caught: a failure reds the job.
 */

import { parseArgs } from "node:util";
import {
  afterBaseMerge,
  headAction,
  mergeQueue,
  type Approval,
  type BaseMerge,
  type QueueCandidate,
  type QueueRecord,
} from "../../domain/delivery/merge-queue.ts";
import type { Fresh, NodeRef } from "../../adapters/github/fresh.ts";
import type { OpenPull, QueueThread } from "../../adapters/github/merge-queue-thread.ts";
import type { DispatchOutcome } from "../../adapters/actions/dispatch.ts";
import type { Blocker } from "../../domain/delivery/merge-readiness.ts";
import { defineScript } from "./lib/script-ref.ts";

export const ref = defineScript<{ repo: string; base: string }>(import.meta.url);

export type { OpenPull };

/** `view` is the pull request as the attempt read it; what follows from the answer is written to it. */
export type MergeAttempt = { readonly view: Fresh<NodeRef> } & (
  | { readonly kind: "merged" }
  /** The head is no longer the approved one, so nothing was merged. */
  | { readonly kind: "moved" }
  | { readonly kind: "frozen" }
  /** The gate allowed the merge and GitHub did not make it. */
  | { readonly kind: "refused"; readonly detail: string }
  | { readonly kind: "not-ready"; readonly blockers: readonly Blocker[]; readonly validationInFlight: boolean }
);

export interface QueuePorts {
  openPulls(base: string): readonly OpenPull[];
  /** A freeze holds it: nothing about it is written, and it keeps its place. */
  frozen(number: number): boolean;
  thread(number: number): QueueThread | undefined;
  /** Writes `record` on the pull request's thread, saying `note` to whoever reads it. */
  record(view: Fresh<NodeRef>, record: QueueRecord, note: string): void;
  /** The auto-merge kind, when the machinery may merge this head on its own; throws when that is unreadable. */
  vouched(pull: OpenPull): string | undefined;
  /** Carries the provenance status to the head made by merging the base in; why not, else undefined. */
  carryProvenance(pull: OpenPull, kind: string, head: string): string | undefined;
  /** Merges `head` and no other. */
  merge(number: number, head: string): MergeAttempt;
  afterMerge(number: number): Promise<void>;
  mergeBase(view: Fresh<NodeRef>, branch: string, base: string): BaseMerge;
  /** Leaves the validation hold, then dispatches validation. Throws when either fails. */
  validate(view: Fresh<NodeRef>, head: string, branch: string): void;
  /** Asks the agent that opened it to take the pull request up again. */
  startAuthor(pull: Pick<OpenPull, "number" | "body">, why: string): DispatchOutcome | "no-author";
  handToPerson(view: Fresh<NodeRef>, why: string): void;
}

export async function advance(ports: QueuePorts, base: string): Promise<void> {
  // A pull request this run has dealt with is skipped even if the list still shows it.
  const done = new Set<number>();
  for (;;) {
    const pulls = ports.openPulls(base).filter((p) => !done.has(p.number));
    const candidates: QueueCandidate[] = pulls.map((p) => {
      const thread = ports.thread(p.number);
      return { number: p.number, base: p.base, head: p.head, turnTakenAt: thread?.turnTakenAt, records: thread?.records };
    });
    const queue = mergeQueue(base, candidates);
    if (queue === undefined) throw new Error(`the queue of ${base} could not be read`);
    const entry = queue[0];
    if (entry === undefined) return;
    const pull = pulls.find((p) => p.number === entry.number)!;
    if (!(await step(ports, pull, entry.approval))) return;
    done.add(entry.number);
  }
}

/** Deals with the head of the queue; true when the next one can be taken. */
async function step(ports: QueuePorts, pull: OpenPull, approval: Approval): Promise<boolean> {
  // Ahead of the merge attempt: its other outcomes write too (base merged in, hand-off).
  if (ports.frozen(pull.number)) return true;
  let attempt = ports.merge(pull.number, pull.head);
  // Asked once more: a base that moved between the verdict and the merge reads as `behind` now.
  if (attempt.kind === "refused") attempt = ports.merge(pull.number, pull.head);
  // Frozen since it was asked above.
  if (attempt.kind === "frozen") return true;
  // Left in the queue, a pull request GitHub keeps refusing would stop everything behind it.
  if (attempt.kind === "refused") return leaveToPerson(ports, attempt.view, attempt.detail);
  const { view } = attempt;
  if (attempt.kind === "moved") {
    return leaveToPerson(ports, view, "the branch moved after it was queued");
  }
  if (attempt.kind === "merged") {
    await ports.afterMerge(pull.number);
    return true;
  }
  // Merged or closed since the queue was read, by an overlapping run or a person.
  if (attempt.blockers.some((b) => b.kind === "not-open")) return true;
  const why = attempt.blockers.map((b) => b.kind).join(", ");
  const toPerson = (reason: string): true => leaveToPerson(ports, view, reason);
  // A pull request the machinery merges has no author to start.
  const sendBack = (reason: string): true =>
    ports.vouched(pull) === undefined ? returnToAuthor(ports, view, pull, reason) : toPerson(reason);
  switch (headAction(attempt.blockers, attempt.validationInFlight)) {
    case "wait":
      return false;
    case "return-to-author":
      return sendBack(why);
    case "hand-to-person":
      return toPerson(why);
    case "update": {
      // Asked of the head being left behind: the new one carries no status yet.
      const kind = ports.vouched(pull);
      const next = afterBaseMerge(approval, pull.head, ports.mergeBase(view, pull.branch, pull.base));
      switch (next.kind) {
        case "return-to-author":
          return sendBack("the base branch could not be merged in");
        case "hand-to-person":
          return toPerson("behind its base, yet there was nothing to merge");
        case "drop":
          // Commits `merge_pr` was not called on: the new head is not queued.
          return toPerson("the branch moved while its base was being merged in");
        case "carry": {
          const notCarried = kind === undefined ? undefined : ports.carryProvenance(pull, kind, next.approval.head);
          if (notCarried !== undefined) {
            return toPerson(`${notCarried}; start "Atomaton Validate PR" on the new head before merging`);
          }
          ports.record(view, { kind: "entered", ...next.approval }, "Atomaton: the base branch was merged in; still queued.");
          ports.validate(view, next.approval.head, pull.branch);
          return false;
        }
      }
    }
  }
}

const leave = (ports: QueuePorts, view: Fresh<NodeRef>, reason: string): void =>
  ports.record(view, { kind: "left" }, `Atomaton: this pull request left the merge queue (${reason}).`);

/** The turn is given first: if that fails, the record still stands and the pull request is still the queue's. */
export function returnToAuthor(
  ports: QueuePorts,
  view: Fresh<NodeRef>,
  pull: Pick<OpenPull, "number" | "body">,
  reason: string,
): true {
  const started = ports.startAuthor(pull, reason);
  // Anything but a run known to be coming would leave it in nobody's turn once it is out of the
  // queue. A peer's dispatch is that run.
  if (started !== "dispatched" && started !== "refused-peer") {
    ports.handToPerson(view, `${reason}; its author was not started (${started})`);
  }
  leave(ports, view, reason);
  return true;
}

function leaveToPerson(ports: QueuePorts, view: Fresh<NodeRef>, reason: string): true {
  ports.handToPerson(view, reason);
  leave(ports, view, reason);
  return true;
}

async function main(): Promise<void> {
  const { values } = parseArgs({ options: { repo: { type: "string" }, base: { type: "string" } } });
  if (!values.repo || !values.base) throw new Error("usage: merge-queue.ts --repo OWNER/REPO --base BRANCH");
  const { githubQueuePorts } = await import("./lib/merge-queue-ports.ts");
  await advance(githubQueuePorts(values.repo), values.base);
}

if (import.meta.main) await main();
