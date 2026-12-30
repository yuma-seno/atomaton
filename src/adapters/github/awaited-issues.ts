/**
 * awaited-issues.ts — the environment issues a node's turn is parked on.
 *
 * The edge is not a parent link, so nothing that reads the issue tree sees it. Every reader
 * of "is work open under this node" adds this one, so the patrol, the labels and the ending
 * treat the wait as they treat a child.
 */
import { actorOfUserType } from "./actor.ts";
import { listComments } from "./comment-list.ts";
import { AWAITS_TAG, ENDED_TAG, TOOK_TAG, UNFIXED_TAG, isQuotation } from "./tags.ts";
import { readTargetState } from "./target-state.ts";

/**
 * What the thread records about waiting: the issues awaited, whether a run has claimed the
 * node since it parked, and a handover no run has taken up.
 */
function readWaits(repo: string, number: number, list = listComments): { awaited: Set<number>; claimed: boolean; unfixed: boolean } {
  const awaited = new Set<number>();
  let claimed = false;
  let unfixed = false;
  for (const { body = "", user } of list(repo, number)) {
    // A tag is a record only where the machinery wrote it, so no person can park a node.
    if (actorOfUserType(user?.type) === "person" || isQuotation(body)) continue;
    if (TOOK_TAG.readProse(body) !== undefined) {
      unfixed = false;
      claimed = true;
    }
    if (UNFIXED_TAG.readProse(body) !== undefined) unfixed = true;
    const on = AWAITS_TAG.readProse(body);
    const verb = ENDED_TAG.readProse(body)?.verb;
    if (on !== undefined || verb === "launched") claimed = false;
    if (on !== undefined) awaited.add(on);
    // Any other ending (a `/stop`, a run that handed the node back) ends the wait, or a
    // node a person holds would read as working until the environment issue closed.
    // Not `refused`: a dispatch that never happened took nothing over, so the wait stands.
    else if (verb !== undefined && verb !== "launched" && verb !== "refused") awaited.clear();
  }
  return { awaited, claimed, unfixed };
}

function stillOpen(repo: string, awaited: Set<number>): number[] {
  return [...awaited].filter((issue) => {
    const state = readTargetState(issue, repo);
    if (!state.known) throw new Error(`could not read awaited issue #${issue}: ${state.why}`);
    return state.state === "open";
  });
}

/** The issues the thread records `number` as waiting for, open or closed. */
export function awaitedOn(repo: string, number: number, list = listComments): number[] {
  return [...readWaits(repo, number, list).awaited];
}

/**
 * The open issues `number` is waiting for. Throws when the thread or an issue cannot be
 * read: an unanswered read is not "waiting for nothing".
 */
export function awaitedOpenOn(repo: string, number: number): number[] {
  return stillOpen(repo, readWaits(repo, number).awaited);
}

/**
 * Whether `number` is still parked on `issue`, whatever state that issue is in now, with no
 * run on top of the park. Not `thread.ts`'s `parkedOn`: a refused command reads there as
 * the node handed back, which would drop the wait.
 */
export function parkedAwaiting(repo: string, number: number, issue: number): boolean {
  const { awaited, claimed } = readWaits(repo, number);
  return awaited.has(issue) && !claimed;
}

/**
 * Whether the machinery must not start anything on `number` by itself: it waits for an open
 * environment issue, or one closed unfixed and no run has taken the node since. A person's
 * command is not asked this. Throws as `awaitedOpenOn` does.
 */
export function heldFromAutoWake(repo: string, number: number, list = listComments): boolean {
  const { awaited, unfixed } = readWaits(repo, number, list);
  return unfixed || stillOpen(repo, awaited).length > 0;
}
