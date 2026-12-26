/**
 * node-snapshot.ts — the facts `standNode` judges (`domain/work/node-standing.ts`), read from
 * GitHub only when the thread makes them necessary.
 */
import type { SnapshotRead, Standing } from "../../domain/work/node-standing.ts";
import { standNode } from "../../domain/work/node-standing.ts";

/** A standing read after the caller's last write: what may move a label or start a run. */
export type Fresh<T> = T & { readonly fresh: true };

export interface SnapshotOptions {
  /** Judge only the comments written before this one. */
  readonly before?: number;
}

export function readNodeSnapshot(_repo: string, _number: number, _options: SnapshotOptions = {}): SnapshotRead {
  return { read: false, why: "" };
}

export function restand(repo: string, number: number, options: SnapshotOptions = {}): Fresh<Standing> {
  return { ...standNode(readNodeSnapshot(repo, number, options), Date.now()), fresh: true };
}
