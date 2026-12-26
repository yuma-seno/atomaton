/**
 * launch-readiness.ts — a parent that has finished does not start a child (#1283).
 *
 * ## The shape it is for
 *
 * A parent hands work out and its turn is parked on what it launched. When the last
 * of those closes, the aggregation gate re-invokes the parent to accept what came
 * back, and that run concludes. Every child the parent means to start has to be
 * started BY THEN: on palm #142 an unlaunched child of the already-concluded parent
 * was dispatched afterwards (#144), and that child's close then ran the aggregation
 * gate again on a parent that had nothing left to accept. Parent and child had
 * swapped places, and the second acceptance had nothing to accept.
 *
 * The other half of the same rule is on the close path
 * (`entrypoints/tools/lib/conclude-issue.ts`): a parent with an open child that was
 * never launched is not concluded either. Between them, no child can run behind its
 * parent's acceptance.
 *
 * ## Why the parent's thread, and not the child's
 *
 * The child is open, linked and perfectly launchable; nothing on it says the parent
 * is done. The two facts that do are on the parent: it closed, or its newest ending is
 * `done` — the ending a run writes when it has nothing left open under it, which is
 * the acceptance `request_close_issue` posts.
 *
 * ## What "nothing since" excludes
 *
 * An aggregation marker is an ask, and the gate writes it to re-invoke the parent —
 * so a `done` ending with one written after it is the parent being woken to accept
 * its children, and a run started that way may not launch. A run started by a
 * person's command, or by a dispatch their comment triggered, is a new round asked
 * for after the conclusion, and may: the parent is open, the work is new, and the
 * child it launches runs before that round's acceptance rather than behind it.
 *
 * The direction is the same at both ends. This refuses a launch that would land
 * behind an acceptance; the close refuses an acceptance written in front of a child
 * nobody started. Between them, a parent cannot be accepted while a child of it has
 * never run, and cannot start one after it was accepted.
 */
import { AGGREGATED_TAG, ENDED_TAG } from "../../../adapters/github/tags.ts";
import { readers, threadOrUnreadable } from "../../../adapters/github/thread.ts";
import { readTargetState } from "../../../adapters/github/target-state.ts";
import type { IdentifiedComment } from "../../../domain/work/thread.ts";

/**
 * Why this run may not start a sub-agent on its own issue, or `undefined` when it may.
 *
 * Read at the call, not at the top of the run: the parent's conclusion can land
 * between the run starting and this dispatch, which is the whole reason the check is
 * here rather than in the run's own start-up.
 *
 * Every read that fails answers a refusal. A dispatch that should not have happened
 * leaves a child running behind its parent's acceptance, and its close re-awakens a
 * parent nobody is waiting for; a dispatch that was refused can be made again on the
 * next turn, so the two errors are not the same size.
 */
export function launchRefusal(repo: string, parent: number): string | undefined {
  const state = readTargetState(parent, repo);
  if (!state.known) {
    return (
      `Could not read the state of #${parent}, the issue every task would hang under, so nothing was ` +
      `dispatched: ${state.why}. A parent that has concluded cannot start a child, and this cannot tell ` +
      "whether it has — retry once GitHub answers."
    );
  }
  if (state.state !== "open") {
    return (
      `#${parent} is closed, so no sub-agent was started from it: a child is launched while the parent ` +
      "is still gathering, and a closed parent has already accepted what its children delivered. A child " +
      "started now would run behind that acceptance, and its close would wake an issue that has nothing " +
      "left to do with it. Reopen the issue and ask again if the work belongs to it, or file the work as " +
      "a new issue."
    );
  }

  // As written, not as the guard shapes it: a claim nothing closed (#2350: a release that
  // answered the waiting ending rather than the claim's ask) reads a person's later command
  // as an interruption and drops it, which is the very request this has to see.
  const comments = threadOrUnreadable(repo, parent);
  if (comments === undefined) {
    return (
      `Could not read the thread on #${parent}, so nothing was dispatched: this cannot tell whether the ` +
      "issue has already concluded, and a child started behind its parent's conclusion runs out of order " +
      "(#1283). Retry once GitHub answers."
    );
  }
  if (!concluded(comments)) return undefined;

  return (
    `#${parent}'s last turn ended with its work complete, and nothing has asked for a new round since — ` +
    "so no sub-agent was started from it. A child started after the parent has accepted its children's " +
    "work runs behind that acceptance, and its close re-invokes a parent that has already finished " +
    "(#1283): launch every sub-issue the parent still means to hand out before it concludes. If more " +
    "work is wanted now, it is a new round — comment on the issue and ask for it — and that round may " +
    "decompose again."
  );
}

/**
 * Whether the parent's newest ending concluded its turn, with nothing since that
 * asked for a new one.
 *
 * The walk is backwards from the newest comment and stops at the first ending: that
 * ending is the last thing that decided how a turn ended, and the comments above it
 * are the only ones that can have asked for another. An ending that is not `done` —
 * `waiting` for parked children, `handoff`, `stopped`, `limit`, `refused` — is a turn
 * that has not concluded, and a run after it is business as usual.
 *
 * An aggregation marker is not an ask for a new round: it is the gate re-invoking the
 * parent to accept (`adapters/aggregation.ts`), which is the wake-up this rule must
 * still refuse behind. Everything else that asks — a person's `/<agent>` command, or
 * the dispatch marker the trigger wrote from their comment — is.
 */
function concluded(comments: readonly IdentifiedComment[]): boolean {
  for (let i = comments.length - 1; i >= 0; i -= 1) {
    const comment = comments[i];
    if (comment === undefined) break;
    if (comment.quoted) continue;
    const ending = ENDED_TAG.readProse(comment.body)?.verb;
    if (ending === undefined) continue;
    return ending === "done" && !askedSince(comments.slice(i + 1));
  }
  return false;
}

/** Whether anything newer than the conclusion asked for a round of its own. */
function askedSince(comments: readonly IdentifiedComment[]): boolean {
  return comments.some((comment) => {
    if (comment.quoted) return false;
    // The gate's own marker, which asks the parent to come and accept — not a new
    // round, and the one ask this refusal has to see through.
    if (AGGREGATED_TAG.hasProse(comment.body)) return false;
    return readers.requestedAgent(comment.body) !== "" || readers.isDispatchMarker(comment.body);
  });
}
