/**
 * tree-hold.ts — whether `!stop` or a freeze holds a node, judged over the node and every
 * ancestor above it.
 *
 * The one place that says what lifts a hold:
 *
 *   - a stop is lifted by a person's request accepted after it, never by a run ending, a
 *     claim or a request the machinery wrote. A request on a node lifts the stops typed on
 *     that node or above it, and only for that node and what is under it. A stop copied
 *     onto a descendant counts as typed where it came from
 *   - a reopen lifts only the stops on the reopened node
 *   - a freeze is lifted by an unfreeze, or by a newer stop on the frozen node
 *
 * All of it is read from the machinery's own comments, not from a person's: those were
 * written after the person's permission was checked, and nobody edits them afterwards.
 *
 * Pure: times are epoch milliseconds.
 */

export interface Stop {
  readonly at: number;
  /** The node the stop was typed on, when this is the copy written on a descendant. */
  readonly from?: number;
}

/** What one node's thread says. A time is absent when the thing never happened. */
export interface HoldMarks {
  readonly stops?: readonly Stop[];
  /** The newest request of a person's that the machinery accepted on this node. */
  readonly askedAt?: number;
  /** The newest reopen. Nothing records one on a thread yet (#2146). */
  readonly reopenedAt?: number;
  readonly frozenAt?: number;
  readonly unfrozenAt?: number;
}

export type TreeHold =
  | { readonly kind: "none" }
  | { readonly kind: "stopped" | "frozen"; readonly node: number };

/** How each mark is recognised in one comment's body. */
export interface HoldReads {
  /** A stop receipt, with the node it was copied from when it is a copy. */
  readonly stop: (body: string) => { readonly from?: number } | undefined;
  /** When the person whose request this comment accepted made it. */
  readonly askedByPerson: (body: string) => number | undefined;
  readonly freeze: (body: string) => boolean;
  readonly unfreeze: (body: string) => boolean;
}

type Node = HoldMarks & { readonly number: number };

/**
 * What it takes to say whether the stop on one node's thread still holds it: a person's
 * request on an ancestor lifts it, and the node's own thread cannot show that one.
 */
export interface HoldSource {
  readonly reads: HoldReads;
  readonly number: number;
  /** The ancestors, nearest first. Asked only when the node's own thread has a stop. */
  readonly above: () => readonly Node[];
}

/**
 * The hold on the first node of `chain`, which runs from the node itself to the root.
 *
 * `requestedAt` is the person's request this start answers, when a person made it: it
 * counts on the node itself even before the machinery has recorded it there.
 */
export function treeHold(chain: readonly Node[], requestedAt = Number.NEGATIVE_INFINITY): TreeHold {
  const frozen = chain.find(isFrozen);
  if (frozen !== undefined) return { kind: "frozen", node: frozen.number };
  const stopped = chain.find((node, index) =>
    (node.stops ?? []).some((stop) => {
      // A request lifts the stop only from between this node and where it was typed. A
      // node the chain does not reach counts as not above, which holds more.
      const typed = chain.findIndex((other) => other.number === (stop.from ?? node.number));
      const askers = chain.slice(0, Math.max(typed, index) + 1);
      const liftedAt = Math.max(
        requestedAt,
        node.reopenedAt ?? Number.NEGATIVE_INFINITY,
        ...askers.map((asker) => asker.askedAt ?? Number.NEGATIVE_INFINITY),
      );
      // Negated so that a stop whose time cannot be told stands.
      return !(liftedAt >= stop.at);
    }),
  );
  return stopped === undefined ? { kind: "none" } : { kind: "stopped", node: stopped.number };
}

function isFrozen(node: Node): boolean {
  const at = node.frozenAt;
  if (at === undefined) return false;
  return !(node.unfrozenAt !== undefined && node.unfrozenAt >= at) && !(node.stops ?? []).some((stop) => stop.at >= at);
}

/** The marks one thread carries, oldest first, and the comment holding the newest stop. */
export function holdMarks(
  comments: readonly { readonly id: number; readonly body: string; readonly createdAt?: string }[],
  reads: HoldReads,
): { readonly marks: HoldMarks; readonly stopId?: number } {
  const stops: Stop[] = [];
  const marks: { -readonly [K in keyof HoldMarks]: HoldMarks[K] } = {};
  let stopId: number | undefined;
  for (const comment of comments) {
    const at = Date.parse(comment.createdAt ?? "");
    // Quotations are not stepped over: a receipt that preserves a removed comment is one,
    // and the stop on it is the machinery's own prose, above the fence (#297).
    const stop = reads.stop(comment.body);
    if (stop !== undefined) {
      stops.push({ at, ...stop });
      stopId = comment.id;
    }
    const asked = reads.askedByPerson(comment.body);
    if (asked !== undefined) marks.askedAt = Math.max(asked, marks.askedAt ?? asked);
    if (reads.freeze(comment.body)) marks.frozenAt = at;
    if (reads.unfreeze(comment.body)) marks.unfrozenAt = at;
  }
  if (stops.length > 0) marks.stops = stops;
  return stopId === undefined ? { marks } : { marks, stopId };
}
