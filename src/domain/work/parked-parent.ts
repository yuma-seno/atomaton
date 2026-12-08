/**
 * parked-parent.ts — the sentence a child's death notice carries when the parent is
 * parked on the work under it.
 *
 * ## The shape it is for
 *
 * A run that starts work under its node ends inside the tool call that started it, and
 * the parent's turn is PARKED on those children (`turn.ts`'s `waiting` ending). The park
 * is collected when its last child closes, not by a clock — so a child whose run dies
 * leaves the parent parked with nothing running under it. No run will resume the child,
 * no close will come, and every reader of the parent's thread still reads an agent
 * holding the turn. The child's own thread is where that death is reported, and until
 * this sentence existed the report reached a person without saying the parent was
 * waiting on it.
 *
 * ## What it deliberately leaves alone
 *
 * It does not release the park and it does not judge it. A park that has missed its
 * collection is `stale-lock.ts`'s question, asked on the parent's own thread and only
 * after a grace; a notice for the CHILD's death is not that decision. The parent is
 * named where it explains why the child is worth resuming, and nothing here acts on it.
 *
 * And it reads nothing. `ParentWait` is the caller's read, and a read that failed is
 * `undefined` — the sentence is left out rather than speaking for a parent nobody asked.
 */

/** What the caller read about the node's parent. */
export interface ParentWait {
  /** The parent's number. `0` is a node with no parent — a root issue. */
  readonly parent: number;
  /** The parent issue reads open. A closed parent has nothing left to resume. */
  readonly open: boolean;
  /** The parent's newest turn event is a park on the agents working under it. */
  readonly parked: boolean;
}

/**
 * The sentence, or `undefined` when no parent is waiting on this node.
 *
 * One answer for every way there is nothing to say — no parent, a parent that closed, a
 * parent whose newest event is not a park, and a read that failed — because the notice's
 * silence is the same for all of them. What the person needs is the one fact the notice
 * cannot see: their run stopped, and something above it is still parked on the close
 * that run was going to write.
 */
export function parkedParentLine(wait: ParentWait | undefined): string | undefined {
  if (wait === undefined || wait.parent <= 0 || !wait.open || !wait.parked) return undefined;
  return (
    `Parent #${wait.parent} is parked on the work under it, and nothing is running there. ` +
    "This issue is one of the children that park waits on, so resuming this work here — or " +
    "closing the issue if it is no longer needed — is what lets the parent continue."
  );
}
