/**
 * awaited-issues.ts — the environment issues a node's turn is parked on.
 *
 * The edge is not a parent link, so nothing that reads the issue tree sees it. Every reader
 * of "is work open under this node" adds this one, so the patrol, the labels and the ending
 * treat the wait as they treat a child.
 */
import { AWAITS_TAG, ENDED_TAG } from "./tags.ts";
import { readTargetState } from "./target-state.ts";
import { readAskState } from "./thread.ts";

/**
 * The open issues `number` is waiting for. Throws when the thread or an issue cannot be
 * read: an unanswered read is not "waiting for nothing".
 */
export function awaitedOpenOn(repo: string, number: number): number[] {
  const awaited = new Set<number>();
  // The shaped read has already dropped a person's tags, so no person can park a node.
  for (const { body, quoted } of readAskState(repo, number).comments) {
    if (quoted) continue;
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
