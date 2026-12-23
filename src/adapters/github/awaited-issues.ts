/**
 * awaited-issues.ts — the environment issues a node's turn is parked on.
 *
 * The edge is not a parent link, so nothing that reads the issue tree sees it. Every reader
 * of "is work open under this node" adds this one, so the patrol, the labels and the ending
 * treat the wait as they treat a child.
 */
import { actorOfUserType } from "./actor.ts";
import { listComments } from "./comment-list.ts";
import { AWAITS_TAG, ENDED_TAG, isQuotation } from "./tags.ts";
import { readTargetState } from "./target-state.ts";

/**
 * The open issues `number` is waiting for. Throws when the thread or an issue cannot be
 * read: an unanswered read is not "waiting for nothing".
 */
export function awaitedOpenOn(repo: string, number: number): number[] {
  const awaited = new Set<number>();
  for (const { body = "", user } of listComments(repo, number)) {
    // A tag is a record only where the machinery wrote it, so no person can park a node.
    if (actorOfUserType(user?.type) === "person" || isQuotation(body)) continue;
    const on = AWAITS_TAG.readProse(body);
    if (on !== undefined) awaited.add(on);
    // Any other ending (a `/stop`, a run that handed the node back) ends the wait, or a
    // node a person holds would read as working until the environment issue closed.
    else if ((ENDED_TAG.readProse(body)?.verb ?? "waiting") !== "waiting") awaited.clear();
  }
  return [...awaited].filter((issue) => {
    const state = readTargetState(issue, repo);
    if (!state.known) throw new Error(`could not read awaited issue #${issue}: ${state.why}`);
    return state.state === "open";
  });
}
