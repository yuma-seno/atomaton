/**
 * fresh.ts — the type a write is decided from: a node as a read made just before found it.
 *
 * Only a function that reads GitHub builds a `Fresh` value, and a write that is decided from
 * a node takes one, so a view put together from an earlier read does not compile. A `Fresh`
 * value held across other work still type-checks: the caller reads after its own last write
 * and passes the result straight on.
 *
 * A write that no view decides takes none: a notice that a read or a call failed, a request
 * for an agent (the start is judged when it is dispatched), the ask a run mints for itself,
 * and a run taking back its own comment after a failed call.
 */

/** A value read after the caller's last write: what may be written from. */
export type Fresh<T> = T & { readonly fresh: true };

/** The node a comment, marker, claim or run is written to. */
export interface NodeRef {
  readonly repo: string;
  readonly number: string;
}
