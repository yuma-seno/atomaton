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
 * Pure: times are epoch milliseconds, and "nothing is older" is `-Infinity`.
 */

/** What the caller read of one node. */
export type ChainNode =
  | {
      readonly number: number;
      readonly read: true;
      readonly kind: "issue" | "pr";
      readonly state: "open" | "closed" | "merged";
      /**
       * When the newest `!stop` receipt that nothing has taken the turn since was
       * written. Absent when no stop stands on the node.
       */
      readonly stopAt?: number;
    }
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
  | { readonly kind: "blocked"; readonly node: number; readonly reason: "closed" | "merged" | "stopped" }
  /** No node blocks, but one could not be read — the caller decides what not knowing means. */
  | { readonly kind: "unreadable"; readonly node: number; readonly of: "state" | "thread" | "parent"; readonly why: string };

/**
 * Why an agent may not start, or that it may.
 *
 * `chain` runs from the node itself to the root. A node that blocks wins over one that
 * could not be read: a refusal that is certain is not made uncertain by a neighbour.
 *
 * A stop blocks only when it is newer than `since` — the moment the ask this run answers
 * was made. A person who asked again after stopping has withdrawn the stop, and a stop
 * older than the ask never saw it. A start the machinery began passes `-Infinity`:
 * nobody asked for it after the stop, so any standing stop holds.
 */
export function startBlocker(chain: readonly ChainNode[], since: number): StartBlock {
  let unreadable: StartBlock | undefined;
  for (const node of chain) {
    if (!node.read) {
      unreadable ??= { kind: "unreadable", node: node.number, of: node.of, why: node.why };
      continue;
    }
    if (node.state !== "open") return { kind: "blocked", node: node.number, reason: node.state };
    if (node.stopAt !== undefined && node.stopAt > since) {
      return { kind: "blocked", node: node.number, reason: "stopped" };
    }
  }
  return unreadable ?? { kind: "clear" };
}
