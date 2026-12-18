/**
 * wake-held-children.ts — what the end of a run does for the children held on its branch.
 *
 * `base-sync-gate.ts` holds a child's run when an ancestor branch would not take the base,
 * leaving a `base-sync-hold` record on the child's thread. This is the other half: once
 * the node whose run is ending has a branch that holds what it follows, each child that
 * carries a record is started again as the agent the record names, and the record is taken
 * off.
 *
 * It does not decide that the child may run. The re-dispatched run goes through the gate
 * again, which merges and judges afresh; waking too early costs a "still on hold" comment,
 * not a run on a stale tree. A node that does not follow its base yet wakes nobody.
 *
 * ## No double wake
 *
 * The record is taken off BEFORE the dispatch, so a second run ending on the same node
 * finds nothing to wake. A dispatch that is refused puts the record back: a hold nobody
 * will wake is a run that never comes back, which is worse than a second try.
 *
 * Pure over `WakeEffects`, so each outcome is tested without a runner.
 */
import { readBaseSyncHolds, withoutBaseSyncHolds } from "../../../adapters/github/base-sync-hold.ts";

/** A comment on a child's thread that carries a hold. */
export interface HoldComment {
  readonly id: number;
  readonly body: string;
}

export interface WakeEffects {
  /** The open sub-issues of `node`, or undefined when they cannot be read. */
  childrenOf(node: number): readonly number[] | undefined;
  /** The machinery-written comments of `child` that carry a hold, or undefined when unreadable. */
  holdCommentsOf(child: number): readonly HoldComment[] | undefined;
  /** Does `node`'s branch hold what it follows? undefined when nobody can tell. */
  followsBase(node: number): boolean | undefined;
  /** Replace a comment's body; false when it did not land. */
  rewrite(commentId: number, body: string): boolean;
  /** Dispatch `agent` on `child`, or on pull request `pr` when the hold was a pull request run's (`pr` > 0); true when the run was started. */
  redispatch(child: number, agent: string, dispatchedBy: string, pr: number): boolean;
  log(message: string): void;
}

/** The children woken, for the caller's log and the tests. */
export function wakeHeldChildren(fx: WakeEffects, node: number): number[] {
  const children = fx.childrenOf(node);
  if (children === undefined) {
    fx.log(`WARN could not list the sub-issues of #${node}; nothing woken`);
    return [];
  }

  const held: { child: number; comments: readonly HoldComment[] }[] = [];
  for (const child of children) {
    const comments = fx.holdCommentsOf(child);
    if (comments === undefined) {
      fx.log(`WARN could not read #${child}; not waking it`);
      continue;
    }
    if (comments.length > 0) held.push({ child, comments });
  }
  if (held.length === 0) return [];

  if (fx.followsBase(node) !== true) {
    fx.log(`#${node} does not hold what it follows yet; ${held.length} held child(ren) stay held`);
    return [];
  }

  const woken: number[] = [];
  for (const { child, comments } of held) {
    // The newest record names the run that was held last.
    const hold = readBaseSyncHolds(comments[comments.length - 1]!.body).at(-1)!;
    const cleared: HoldComment[] = [];
    let clearedAll = true;
    for (const comment of comments) {
      if (fx.rewrite(comment.id, withoutBaseSyncHolds(comment.body))) cleared.push(comment);
      else clearedAll = false;
    }
    if (!clearedAll) {
      // A record left standing would be woken again by the next run to end here.
      fx.log(`WARN could not take the hold off #${child}; restoring it and not waking it`);
      for (const comment of cleared) fx.rewrite(comment.id, comment.body);
      continue;
    }
    if (fx.redispatch(child, hold.agent, hold.by, hold.pr)) {
      woken.push(child);
    } else {
      fx.log(`WARN dispatching ${hold.agent} on #${child} was refused; putting the hold back`);
      for (const comment of comments) fx.rewrite(comment.id, comment.body);
    }
  }
  return woken;
}
