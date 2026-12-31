/**
 * merge-standing.ts — the merge judgment's input, taken at the moment of the act (#1149).
 *
 * `domain/work/thread-standing.ts` is the canonical read: the thread folded once, and the
 * facts beside it read over that fold at the same call. `domain/delivery/merge-readiness.ts`
 * decides on what it returns, so a merge refuses on what the pull request says AND on what
 * its thread says — and neither is a snapshot the caller took earlier.
 *
 * ## Why one read, put together here
 *
 * The pull request is read for two things: the standing's `mergeSignals` fact, and the
 * tree facts the declaration carries (`stackedMerge`, the governed paths, the project's
 * own gates). Those are one `gatherMergeSignals` call, and this is the only place the two
 * halves are separated, so the judgment over a merge cannot see a pull request read at one
 * moment beside a thread read at another.
 *
 * ## Layering
 *
 * An adapter, not the machinery's entry (`entrypoints/machinery/lib/thread-standing.ts`):
 * `adapters/github/merge-execution.ts` is the one module that merges, so the fold it
 * decides on is made here rather than reached upward into an entrypoint.
 */
import type { Fresh, NodeRef } from "./fresh.ts";
import type { MergeDeclaration } from "../../domain/delivery/merge-readiness.ts";
import {
  readThreadStanding,
  type MergeStanding,
  type ThreadStanding,
} from "../../domain/work/thread-standing.ts";
import { gatherMergeSignals, type PullRequestRefs } from "./merge-signals.ts";
import { readers, threadOrUnreadable, type Comment } from "./thread.ts";

/** What a merge is decided on: the node as it stands, and this project's declaration. */
export interface MergeInput {
  /** The thread as it stands, with what GitHub says of the pull request beside it. */
  readonly standing: ThreadStanding;
  /** The project's own configuration, and the tree facts derived from the same read. */
  readonly declared: MergeDeclaration;
  /** The branches and head commit the merge itself needs. */
  readonly refs: PullRequestRefs;
  /** The pull request as read here: what is written on a verdict of this read is written to it. */
  readonly view: Fresh<NodeRef>;
  /** The comments the standing's thread was read from; absent when that read failed. */
  readonly comments?: readonly Comment[];
}

/**
 * Read the merge's input, once.
 *
 * `throwOnFailure` is the caller's, as it is for `gatherMergeSignals`: a failure to read
 * the pull request at all ends the call, while a failure to read the THREAD arrives as
 * the standing's `readable: false` — a fact the judgment stands down on rather than an
 * exception, because it can still say what it could not read.
 */
export function mergeInputOn(
  repo: string,
  number: number,
  throwOnFailure: (message: string) => never,
): MergeInput {
  const { standing, declared, refs, thread } = gatherMergeSignals(repo, number, throwOnFailure);
  const signals: MergeStanding = standing;
  let comments: Comment[] | undefined;
  return {
    view: { repo, number: String(number), fresh: true },
    standing: readThreadStanding({
      readers,
      thread: () => threadOrUnreadable(repo, number, () => (comments = thread())),
      // The read above already happened, at this call. Handing it in is the point: the
      // canonical read exists to make the read happen at the act, not to make it happen
      // twice.
      mergeSignals: () => ({ source: "merge-signals", read: true, signals }),
    }),
    declared,
    refs,
    // After `standing`, whose read is what fills it.
    ...(comments === undefined ? {} : { comments }),
  };
}
