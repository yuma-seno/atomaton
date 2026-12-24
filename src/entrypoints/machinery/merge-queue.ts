/**
 * merge-queue.ts — the two jobs of `atomaton-merge-queue.yml` (#2190).
 *
 *   record   write the approval status on the head a reviewer read
 *   advance  walk the queue of one base branch until it is empty or has to wait
 *
 * The rules are `domain/delivery/merge-queue.ts`'s. This file only reads and acts.
 * The queue is read again on every step, so a second run finds what the first left
 * behind. Nothing is caught: a failure reds the job.
 */

import { parseArgs } from "node:util";
import {
  APPROVAL_CONTEXT,
  afterBaseMerge,
  describeApproval,
  describeWithdrawal,
  headAction,
  mergeQueue,
  type Approval,
  type BaseMerge,
  type CommitStatus,
  type QueueCandidate,
} from "../../domain/delivery/merge-queue.ts";
import type { DispatchOutcome } from "../../adapters/actions/dispatch.ts";
import type { Blocker } from "../../domain/delivery/merge-readiness.ts";
import { defineScript } from "./lib/script-ref.ts";
import { writeStepOutput } from "./lib/step-output.ts";

export const ref = defineScript<{ job: string; repo: string; number?: string; sha?: string; base?: string }>(import.meta.url);

export interface OpenPull {
  readonly number: number;
  readonly state: string;
  readonly head: string;
  readonly branch: string;
  readonly base: string;
  readonly body: string;
}

export type MergeAttempt =
  | { readonly kind: "merged" }
  /** The head is no longer the approved one, so nothing was merged. */
  | { readonly kind: "moved" }
  | { readonly kind: "not-ready"; readonly blockers: readonly Blocker[]; readonly validationInFlight: boolean };

export interface QueuePorts {
  pull(number: number): OpenPull;
  openPulls(base: string): readonly OpenPull[];
  statuses(sha: string): readonly CommitStatus[] | undefined;
  /** Epoch seconds the pull request's turn was last claimed. */
  turnTakenAt(number: number): number | undefined;
  writeStatus(sha: string, description: string): void;
  /** Merges `head` and no other. Throws when GitHub refuses a merge the gate allowed. */
  merge(number: number, head: string): MergeAttempt;
  afterMerge(number: number): Promise<void>;
  mergeBase(branch: string, base: string): BaseMerge;
  /** Leaves the validation hold, then dispatches validation. Throws when either fails. */
  validate(number: number, head: string, branch: string): void;
  /** Asks the agent that opened it to take the pull request up again. */
  startAuthor(pull: OpenPull, why: string): DispatchOutcome | "no-author";
  handToPerson(number: number, why: string): void;
}

export function record(ports: QueuePorts, number: number, reviewedSha: string, now: number): string {
  const pull = ports.pull(number);
  if (pull.state !== "open") throw new Error(`#${number} is not open, so no approval was recorded`);
  if (pull.head !== reviewedSha) {
    throw new Error(`#${number} is at ${pull.head}, not the reviewed ${reviewedSha}, so no approval was recorded`);
  }
  const description = describeApproval({ reviewedSha, base: pull.base, approvedAt: now });
  if (description === undefined) throw new Error(`the approval of #${number} does not fit a status description`);
  ports.writeStatus(reviewedSha, description);
  return pull.base;
}

export async function advance(ports: QueuePorts, base: string): Promise<void> {
  // A pull request this run has dealt with is skipped even if the list still shows it.
  const done = new Set<number>();
  for (;;) {
    const pulls = ports.openPulls(base).filter((p) => !done.has(p.number));
    const candidates: QueueCandidate[] = pulls.map((p) => ({
      number: p.number,
      base: p.base,
      turnTakenAt: ports.turnTakenAt(p.number),
      statuses: ports.statuses(p.head),
    }));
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
  const attempt = ports.merge(pull.number, pull.head);
  if (attempt.kind === "moved") {
    // As with "drop" below: the new head carries no approval.
    ports.handToPerson(pull.number, "the branch moved after it was approved");
    return true;
  }
  if (attempt.kind === "merged") {
    await ports.afterMerge(pull.number);
    return true;
  }
  const why = attempt.blockers.map((b) => b.kind).join(", ");
  // The turn is given first: if that fails, the approval still stands and the pull
  // request is still the queue's.
  const sendBack = (reason: string): true => {
    const started = ports.startAuthor(pull, reason);
    // Anything but a run known to be coming would leave it in nobody's turn once the
    // approval is withdrawn. A peer's dispatch is that run.
    if (started !== "dispatched" && started !== "refused-peer") {
      ports.handToPerson(pull.number, `${reason}; its author was not started (${started})`);
    }
    ports.writeStatus(pull.head, describeWithdrawal(reason));
    return true;
  };
  const toPerson = (reason: string): true => {
    ports.handToPerson(pull.number, reason);
    ports.writeStatus(pull.head, describeWithdrawal(reason));
    return true;
  };
  switch (headAction(attempt.blockers, attempt.validationInFlight)) {
    case "wait":
      return false;
    case "return-to-author":
      return sendBack(why);
    case "hand-to-person":
      return toPerson(why);
    case "update": {
      const next = afterBaseMerge(approval, pull.head, ports.mergeBase(pull.branch, pull.base));
      switch (next.kind) {
        case "return-to-author":
          return sendBack("the base branch could not be merged in");
        case "hand-to-person":
          return toPerson("behind its base, yet there was nothing to merge");
        case "drop":
          // Commits nobody approved: the new head carries no approval, and needs a reviewer.
          ports.handToPerson(pull.number, "the branch moved while its base was being merged in");
          return true;
        case "carry": {
          const description = describeApproval(next.approval);
          if (description === undefined) throw new Error(`the approval of #${pull.number} does not fit a status description`);
          ports.writeStatus(next.head, description);
          ports.validate(pull.number, next.head, pull.branch);
          return false;
        }
      }
    }
  }
}

async function main(): Promise<void> {
  const { values } = parseArgs({
    options: { job: { type: "string" }, repo: { type: "string" }, number: { type: "string" }, sha: { type: "string" }, base: { type: "string" } },
  });
  const { githubQueuePorts } = await import("./lib/merge-queue-ports.ts");
  const ports = githubQueuePorts(values.repo ?? "", APPROVAL_CONTEXT);
  if (values.job === "record") {
    const base = record(ports, Number(values.number), values.sha ?? "", Math.floor(Date.now() / 1000));
    writeStepOutput({ base });
  } else if (values.job === "advance" && values.base) {
    await advance(ports, values.base);
  } else {
    throw new Error("usage: merge-queue.ts --job record|advance --repo OWNER/REPO ...");
  }
}

if (import.meta.main) await main();
