/**
 * freeze-gate.ts — whether a freeze holds a node, asked just before writing to GitHub.
 *
 * A frozen tree is written to by nothing. Refused requests are left open, not closed, so
 * that they are judged again once the freeze is lifted.
 */
import { listComments } from "./comment-list.ts";
import { actorOfUserType } from "./actor.ts";
import { FREEZE_STOP_TAG, FREEZE_TAG, withLLMContext } from "./tags.ts";
import { treeHold } from "../../domain/work/tree-hold.ts";
import { holdMarksOn, readStartChain } from "./start-chain.ts";

export type FreezeState =
  | { readonly kind: "clear" }
  | { readonly kind: "frozen"; readonly node: number }
  /** A node up the chain could not be read, so a freeze there cannot be ruled out. */
  | { readonly kind: "unknown"; readonly why: string };

/** The freeze on `number`'s own thread, for a caller walking a tree whose top it has asked about. */
export function freezeOnThread(repo: string, number: number): FreezeState {
  const marks = holdMarksOn(repo, number);
  if (marks === "unreadable") return { kind: "unknown", why: `could not read the thread on #${number}` };
  return treeHold([{ number, ...marks }]).kind === "frozen" ? { kind: "frozen", node: number } : { kind: "clear" };
}

export function freezeOn(repo: string, number: number): FreezeState {
  const chain = readStartChain(repo, number);
  const hold = treeHold(
    chain.map((node) => (node.read ? node : { number: node.number })),
    Number.NEGATIVE_INFINITY,
  );
  if (hold.kind === "frozen") return { kind: "frozen", node: hold.node };
  for (const node of chain) {
    if (!node.read) return { kind: "unknown", why: node.why };
    if (node.threadUnread) return { kind: "unknown", why: `could not read the thread on #${node.number}` };
  }
  return { kind: "clear" };
}

/**
 * True when `number` is known to be frozen, with a line in the log saying what was left
 * alone. An unreadable chain answers false: a caller that must not act on one (a merge, a
 * comment deletion) asks `freezeOn`.
 */
export function leftFrozen(repo: string, number: number, what: string): boolean {
  const state = freezeOn(repo, number);
  if (state.kind !== "frozen") return false;
  console.error(`[freeze] #${state.node} is frozen, so ${what} #${number} was not done`);
  return true;
}

/** The id of the newest freeze accepted on `number`. Throws when the thread cannot be read. */
export function freezeMarkOn(repo: string, number: number): number | undefined {
  return listComments(repo, number).findLast(
    (comment) => actorOfUserType(comment.user?.type) !== "person" && FREEZE_TAG.hasProse(comment.body ?? ""),
  )?.id;
}

/** The record that a run here was stopped by the freeze `freeze`, which `!unfreeze` starts `agent` again from. */
export function freezeStopBody(freeze: number, agent: string, root: number): string {
  return withLLMContext(
    "exclude",
    [
      FREEZE_STOP_TAG.write({ freeze, agent }),
      `Atomaton: #${root} is frozen, so \`${agent}\` is stopped here. Comment \`!unfreeze\` on #${root} to start it again.`,
    ].join("\n"),
  );
}
