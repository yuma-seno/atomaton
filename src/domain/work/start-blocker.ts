/**
 * start-blocker.ts — whether an agent may still be started on a node, judged over the
 * node and every ancestor above it.
 *
 * One question asked at two moments: when a run is asked for (`dispatchRunner`) and
 * right after it took the turn (`claim-turn`). Both used to ask a narrower one — "is this
 * node open" — and each entry asked it its own way, so a parent that closed or was
 * stopped between the two was never seen. The chain is read by the caller
 * (`adapters/github/start-chain.ts`); this decides.
 *
 * Whether a stop or a freeze holds the chain is `tree-hold.ts`'s answer.
 *
 * Pure: times are epoch milliseconds, and "nothing is older" is `-Infinity`.
 */
import { treeHold, type HoldMarks } from "./tree-hold.ts";

/** What the caller read of one node. */
export type ChainNode =
  | (HoldMarks & {
      readonly number: number;
      readonly read: true;
      readonly kind: "issue" | "pr";
      readonly state: "open" | "closed" | "merged";
      /** A node that is not open and whose thread could not be read: whether it is frozen is unknown. */
      readonly threadUnread?: true;
    })
  | {
      /** `0` when the node itself is unknown — a parent that could not be named. */
      readonly number: number;
      readonly read: false;
      /** What could not be read: the node's state, its thread (the stops), or the edge up. */
      readonly of: "state" | "thread" | "parent";
      readonly why: string;
    };

export type StartBlock =
  | { readonly kind: "clear" }
  | {
      readonly kind: "blocked";
      readonly node: number;
      readonly reason: "closed" | "merged" | "stopped" | "frozen";
      /** With `closed`: every closed node in the chain, the one nearest the root first. */
      readonly toOpen?: readonly number[];
    }
  /** No node blocks, but one could not be read — the caller decides what not knowing means. */
  | { readonly kind: "unreadable"; readonly node: number; readonly of: "state" | "thread" | "parent"; readonly why: string };

/**
 * Why an agent may not start, or that it may.
 *
 * `chain` runs from the node itself to the root. A node that blocks wins over one that
 * could not be read: a refusal that is certain is not made uncertain by a neighbour.
 *
 * `since` is when the person asked for this run; a start the machinery began passes
 * `-Infinity`, which lifts nothing.
 */
export function startBlocker(chain: readonly ChainNode[], since: number): StartBlock {
  const read = chain.map((node) => (node.read ? node : { number: node.number }));
  const hold = treeHold(read, since);
  // Ahead of the walk: a frozen tree is refused differently (nothing is written), so a
  // closed node under the freeze must not answer first.
  if (hold.kind === "frozen") return { kind: "blocked", node: hold.node, reason: "frozen" };
  let unreadable: StartBlock | undefined;
  for (const node of chain) {
    // Closed or merged is said ahead of a stop on the same node: it has to be opened first.
    if (node.read && node.state === "closed") {
      const toOpen = chain.flatMap((other) => (other.read && other.state === "closed" ? [other.number] : [])).reverse();
      return { kind: "blocked", node: node.number, reason: "closed", toOpen };
    }
    if (node.read && node.state === "merged") return { kind: "blocked", node: node.number, reason: "merged" };
    if (hold.kind !== "none" && hold.node === node.number) return { kind: "blocked", node: node.number, reason: hold.kind };
    if (!node.read) unreadable ??= { kind: "unreadable", node: node.number, of: node.of, why: node.why };
  }
  return unreadable ?? { kind: "clear" };
}
