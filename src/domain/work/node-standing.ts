/**
 * node-standing.ts — whose turn a node is, judged from its thread and from the facts the
 * thread makes necessary (#1974).
 *
 * Pure but for the reads `NodeSnapshot` hands in: `adapters/github/node-snapshot.ts` makes
 * them, and only the ones a thread needs are called. Labels are deliberately not among
 * them: the machinery's labels are output, and a person's label decides no turn.
 *
 * No answer here says anything about the API ("not read yet"): a fact that cannot be read
 * makes the whole answer `unreadable`.
 */
import type { RequestEntry } from "./request.ts";

export interface NodeComment extends RequestEntry {
  readonly isHuman: boolean;
  /** Who wrote it, for the permission a person's command needs. */
  readonly author?: string;
  /** ISO-8601. */
  readonly at?: string;
  /** The run that claimed an ask with this comment. */
  readonly tookRun?: number;
  /** The run whose end mark this comment is. */
  readonly endedRun?: number;
  /** The agent a dispatch marker started. */
  readonly dispatchedAgent?: string;
  /** The machinery recorded that this node's children were started and its run ended. */
  readonly launched?: true;
  /** The machinery already told a person this node is stuck. */
  readonly escalated?: true;
}

/** A sub-issue, linked pull request or awaited issue. */
export interface ChildNode {
  readonly number: number;
  readonly open: boolean;
  /** ISO-8601; absent while open, or when the read carries no time. */
  readonly closedAt?: string;
}

export interface RunRecord {
  readonly id: number | undefined;
  /** `agent` takes a node's turn, `validation` runs its checks, a `router` passes a comment on. */
  readonly workflow: "agent" | "validation" | "router";
  readonly live: boolean;
  /** A queued run is coming, not two runs at once. */
  readonly running: boolean;
  readonly createdAt: string;
  /** Finished, and not in success. */
  readonly unsuccessful?: true;
}

/**
 * The facts about one node. The four functions read GitHub when called and throw when it
 * does not answer.
 */
export interface NodeSnapshot {
  readonly open: boolean;
  readonly isPullRequest: boolean;
  /** Oldest first. A person's `command` is as written: `canWrite` has not been asked. */
  readonly comments: readonly NodeComment[];
  /** A launch of children waits for this commit's checks. */
  readonly heldLaunch?: { readonly sha: string };
  /** The pull request stands in the merge queue. */
  readonly queued?: true;
  /** One of these runs that is not over, if any. */
  readonly liveRun: (runs: readonly number[]) => number | undefined;
  /** This node's runs created at or after `at`. */
  readonly runsSince: (at: string) => readonly RunRecord[];
  readonly children: () => readonly ChildNode[];
  readonly canWrite: (login: string | undefined) => boolean;
}

export type SnapshotRead =
  | { readonly read: true; readonly node: NodeSnapshot }
  | { readonly read: false; readonly why: string };

export type Turn =
  | { readonly holder: "person" }
  | { readonly holder: "child"; readonly open: readonly number[] }
  /** `run`: a claim's run is alive. `start`: a run is coming. `checks`: only CI or the merge queue. */
  | { readonly holder: "machine"; readonly on: "run" | "start" | "checks" };

export type Due =
  | { readonly kind: "nothing" }
  | { readonly kind: "resume"; readonly agent: string }
  | { readonly kind: "redispatch"; readonly ask: number }
  /** The thread records children as launched, and there are none. */
  | { readonly kind: "notify"; readonly comment: number };

export type Standing =
  | { readonly kind: "unreadable"; readonly why: string }
  | { readonly kind: "settled"; readonly turn: Turn; readonly due: Due };

export function standNode(_snapshot: SnapshotRead, _nowMs: number): Standing {
  return { kind: "unreadable", why: "" };
}

/** Two agent runs executing on one node at once, which the patrol reports. */
export function twoRunsOf(_runs: readonly RunRecord[]): readonly (number | undefined)[] | undefined {
  return [];
}
