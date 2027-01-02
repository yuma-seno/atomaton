/**
 * aggregation.ts — the ONE canonical implementation of "check whether all
 * sub-issues of an orchestrated parent are done, and if so, dispatch the
 * atomaton for re-invocation".
 *
 * It sits at the root of `adapters/` rather than under one of the layer's
 * folders because it reaches across them (`github/` and `actions/`), the way a
 * test that spans folders sits above them. architecture.md declares this as the
 * layer's mediation: use-case orchestration among its own adapters is one of
 * the things `adapters/` holds, and there is no separate `app/` layer.
 *
 * Three call sites need this exact gate, previously reimplemented
 * independently with subtly different retry/idempotency behavior:
 *
 * - `dispatchOrchestratorIfSubIssueReady` below, reached from the MCP server
 *   whenever an agent closes a sub-issue (atomaton-side, post-close). The close
 *   that precedes it has just posted the child's report on this parent's thread
 *   (`adapters/github/sub-issue-report.ts`).
 * - dispatch-if-siblings-done.ts (workflow-side, manual-close fallback).
 * - aggregate-sub-issues.ts (workflow-side, PR-merge primary path).
 *
 * The gate carries nothing into the parent's session. It used to offer a
 * `beforeDispatch` hook, and `aggregate-sub-issues.ts` was its only user: it read
 * every child's title and linked pull requests and overwrote the parent's last tool
 * message with them. The other two callers never passed one, which is why a parent
 * woken by an in-process close was re-invoked knowing nothing about its children —
 * and why the summary those closers held was posted to the child's thread, where the
 * parent never looks. One route replaced both: the child's closing run writes the
 * report on the parent's thread, and every path that re-invokes the parent reads the
 * same thread.
 *
 * Idempotency: two of the three can race for the SAME completion -- a PR merge
 * triggers the event-driven aggregate-sub-issues.ts AND, asynchronously, an
 * origin-agent re-invocation that eventually closes the sub-issue itself and
 * reaches the first path. The `atomaton:aggregated` marker check below makes
 * whichever caller gets here first win and the other a no-op.
 */
import { commentFromView, commentFromViewWithId, commentOn, commentOnWithId, deleteComment, updateCommentDetailed } from "./github/ops/comment.ts";
import { allStillOpen, openSiblings, type OpenSiblings } from "./github/sibling-check.ts";
import { heldFromAutoWake } from "./github/awaited-issues.ts";
import { dispatchRunner } from "./actions/dispatch.ts";
import { resolveNotify } from "./github/notify.ts";
import { holdSource } from "./github/start-chain.ts";
import { AGGREGATED_TAG, DISPATCHES_TAG, DISPATCH_TAG, SUB_RESULT_TAG, withLLMContext } from "./github/tags.ts";
import { parentIssueOf, type ParentIssue } from "./github/parent-issue.ts";
import type { IssueLinks } from "../domain/work/issue-links.ts";
import { lastReopenedAt } from "./github/reopened.ts";
import { describeUnfinished, standingUnfinishedMarker, unfinishedAmong, type UnfinishedChild } from "./github/unfinished.ts";
import { mostRecentAgentOn } from "./github/agent-on-issue.ts";
import { listComments } from "./github/comment-list.ts";
import { readers, threadOrUnreadable, wasLaunchedByAgentOn } from "./github/thread.ts";
import type { Fresh, NodeRef } from "./github/fresh.ts";
import { restandThread } from "./github/node-snapshot.ts";
import { mergeProgressIntoReport, subIssueProgressLine } from "./github/sub-issue-report.ts";
import { readThreadStanding } from "../domain/work/thread-standing.ts";
import type { IdentifiedComment } from "../domain/work/thread.ts";
import { dispatchFailedNotice } from "../domain/work/closed-target.ts";
import { ASK_RUN_GRACE_MINUTES } from "../domain/work/stale-lock.ts";
import { mentionPrefix } from "../domain/work/mention.ts";
import { pause } from "./runner/pause.ts";
import { leftFrozen } from "./github/freeze-gate.ts";

/**
 * The agent that was working on the parent issue, read from its own thread.
 *
 * This was the literal `"atomaton"`, and that is the defect the whole
 * `agents` section of config.yaml exists to remove: a project that renamed its
 * atomaton got an aggregation that dispatched an agent with no definition,
 * from a workflow nobody was watching. The name is in the thread already --
 * every result comment carries `atomaton:agent` -- so it is read rather than
 * remembered.
 *
 * The same reader `/resume` uses, deliberately: "which agent ran on this node" is
 * one question, and two answers to it would be two things to keep in step.
 *
 * Empty when nothing ran there, which `dispatchRunner` refuses rather than
 * dispatching an agent called "". The gate's caller reports that as
 * `dispatch-failed`, which is what it is: the work is done and nobody was
 * started to aggregate it.
 *
 * ## Why the request is read too
 *
 * This used to read only the result comment's `atomaton:agent`, and that is the
 * defect #18 walked into: an atomaton that decomposes work ends by calling
 * `launch_sub_agent`, a session-ending tool, so it posts no result comment and
 * leaves no `atomaton:agent`. The parent of every orchestrated subtree therefore
 * read `""`, and the gate dispatched an agent called "" -- which GitHub refused with
 * `HTTP 422: Required input 'agent' not provided`. The request that started the run
 * (a person's `/agent` command, or the `atomaton:dispatch` marker) is always there,
 * so `mostRecentAgent` reads the newest of the two records.
 */
function parentAgent(repo: string, parent: number, list: typeof listComments): string {
  return mostRecentAgentOn(repo, parent, list);
}

export interface DispatchGateOptions {
  repo: string;
  parent: number;
  /** The sub-issue whose completion triggered this check. */
  closedNum: number;
  /**
   * Retry the sibling count with backoff (4 attempts), for the lag between
   * closing an issue and GitHub reporting it closed -- needed when called right
   * after OUR OWN close of `closedNum`.
   */
  retry?: boolean;
  /**
   * Post the "N sub-task(s) still in progress" line when siblings remain. Omit to
   * post nothing in that case, which is the manual-close fallback's behaviour: a
   * person who closed an issue knows there is other work.
   *
   * Where the line goes is `sub-issue-report.ts`'s business, and it is edited into
   * the child's report when that report is already on the thread — one completion,
   * one comment. A boolean rather than the sentence itself, so that the writer and
   * the merger cannot describe the same line in two different shapes.
   */
  progress?: boolean;
  /**
   * The dispatch this gate is about to start is the calling run's own conclusion
   * continuing on the parent — not work started under the caller's node. Passed
   * through to `dispatchRunner` so the ops log records `dispatch` rather than
   * `dispatch-elsewhere`. Set by `merge_pr`'s close-directly fallback, which
   * concludes the pull request's own issue; the machinery callers omit it, because
   * their dispatches are work under the node that closed the sub-issue. See
   * `RunnerDispatch.continuesChain`.
   */
  continuesChain?: boolean;
  /**
   * The patrol is the caller, and it comes back: nothing is said to be beyond retry, and a
   * marker whose dispatch failed stays. Standing, it is a request the patrol's restart rules
   * retry, count and hand to a person; taken back, every later pass would post the same
   * failure notice again, with no limit.
   */
  fromPatrol?: boolean;
}

/**
 * What the gate did, as one of seven distinguishable answers.
 *
 * It used to be `{ready, remaining, dispatched}`, in which
 * `{ready: true, dispatched: false}` meant four different things: another
 * caller won the race (benign), the comment read failed so the gate refused to
 * decide, the dispatch failed, or -- once the write below started being checked
 * -- the marker write failed. Only some of those leave work undone.
 *
 * Both callers knew, and papered over it with the same duplicated sentence:
 * "another caller already handled this completion, or the dispatch failed --
 * check for a WARN above." Both were already out of date, naming two causes
 * where there were three. A hedge repeated verbatim in two files is the tell
 * that the return type cannot say what happened.
 */
export type DispatchGateResult =
  /** The parent is in a frozen tree: nothing was started or written. */
  | { kind: "frozen" }
  /** Not this issue's business: GitHub has it under nothing. */
  | { kind: "not-tracked" }
  /**
   * Not this issue's business either: the child that closed was started by somebody
   * other than an agent — a person, or another machinery route — so its completion is
   * not a completion of this parent's plan (#1283).
   *
   * Its own answer rather than `not-tracked`, which is about the tree: the child IS
   * linked under this parent, and this is about who started the work. Its own answer
   * rather than a silent `waiting`-like no-op because the run log is where a person
   * finds out why a parent was not woken, and "a person started this one" is a
   * different sentence from "siblings are still open".
   */
  | { kind: "not-attributed" }
  /** Siblings are still open. `remaining` is how many. */
  | { kind: "waiting"; remaining: number }
  /** Another caller reached this completion first. The normal race, and harmless. */
  | { kind: "already-aggregated" }
  /** The atomaton is running. */
  | { kind: "dispatched" }
  /** Everything was ready and the dispatch itself failed. The marker was taken back, so a later close retries. */
  | { kind: "dispatch-failed" }
  /**
   * Everything was ready and the parent is closed, so no atomaton was started.
   *
   * Distinct from `dispatch-failed` because nothing malfunctioned: somebody closed the
   * parent while its children were finishing. Work is still left undone, so this needs
   * a person as much as a failure does -- and `dispatchRunner` has already told the one
   * who asked for the run, which is why this kind carries no `why`.
   */
  | { kind: "parent-closed" }
  /**
   * Everything was ready and the parent already had an agent asked for on it, so no
   * atomaton was started.
   *
   * Distinct from `dispatch-failed` for the same reason `parent-closed` is: nothing
   * malfunctioned. Somebody asked for an agent on the parent while its children were
   * finishing, and that request stands. `dispatchRunner` removed its own marker and
   * said so in the log, and so did this gate: the aggregation marker is taken back so
   * this completion can still be aggregated once the earlier run is done.
   */
  | { kind: "parent-busy" }
  /**
   * Something could not be read or written, so the gate refused to decide.
   *
   * Distinct from every answer above, because the safe move here is to do
   * nothing and say so -- and a caller that cannot tell this from
   * `already-aggregated` reports a benign race when work has actually stalled.
   */
  | { kind: "undetermined"; why: string }
  /**
   * Everything was ready and a person had stopped the parent, so no atomaton was
   * started (#1196).
   *
   * A stop no person has asked past is a live instruction, and re-invoking the
   * parent over it is exactly what the person asked not to happen. Nothing
   * malfunctioned, and work IS left undone — the aggregation has not run and nothing
   * will run it on its own — so this needs a person as much as a failure does. The
   * gate posts the reason on the parent's thread, which is why this kind carries no
   * `why`: `withNotice`'s shape already says what a person can do about it.
   */
  | { kind: "parent-stopped" }
  /**
   * The parent waits for an environment issue, so no atomaton was started and no marker
   * written. The close of that issue resumes the parent.
   */
  | { kind: "parent-held" };

/** True when the atomaton was not started and something is left undone. */
export function needsAttention(result: DispatchGateResult): boolean {
  return (
    result.kind === "dispatch-failed" ||
    result.kind === "undetermined" ||
    result.kind === "parent-closed" ||
    result.kind === "parent-busy" ||
    result.kind === "parent-stopped"
  );
}

/**
 * The one sentence a gate result deserves in a run log.
 *
 * Both callers used to print the same hedge -- "another caller already handled
 * this completion, or the dispatch failed" -- because the old return type could
 * not tell those apart. It listed two causes where there were three, in two
 * files, and neither noticed. A sentence duplicated verbatim across call sites
 * is a return type asking to be a union.
 */
export function describeGateResult(result: DispatchGateResult, closedNum: number, parent?: number): string {
  // `parent` is optional because the in-run callers do not know it: a close
  // reaches the gate through the sub-issue's own link. Named as "the parent"
  // there rather than printed as `#0`, which would be a number that identifies
  // a different thing.
  const which = parent === undefined ? "the parent issue" : `#${parent}`;
  switch (result.kind) {
    case "frozen":
      return `${which} is under a freeze, so nothing was started or written for the completion of #${closedNum}.`;
    case "not-tracked":
      return `#${closedNum} is not a tracked sub-issue; nothing to aggregate.`;
    case "not-attributed":
      return (
        `#${closedNum} was not started by an agent, so ${which} is not woken for its completion: ` +
        `a run a person started by hand is theirs, not ${which}'s. Nothing to do.`
      );
    case "waiting":
      return `${result.remaining} sibling(s) of ${which} still open. No action needed.`;
    case "already-aggregated":
      return (
        `Another caller already aggregated #${closedNum} — or is aggregating ${which} for a sibling's ` +
        `completion written at the same moment. Nothing to do: this is the normal race, and the ` +
        `parent is woken once.`
      );
    case "dispatched":
      return `All sub-tasks of ${which} complete. The parent's agent was re-invoked.`;
    case "dispatch-failed":
      return (
        `All sub-tasks of ${which} complete, but the dispatch FAILED. ` +
        `The aggregation marker was removed, so closing a sub-issue again retries it -- ` +
        `or re-run the parent's agent by hand.`
      );
    case "parent-closed":
      return (
        `All sub-tasks of ${which} complete, but ${which} is closed, so no agent was started. ` +
        `The aggregation marker is already written, so no other caller will retry: ` +
        `reopen it and run the parent's agent by hand. Whoever asked for the run has been told on the issue.`
      );
    case "parent-busy":
      return (
        `All sub-tasks of ${which} complete, but ${which} already had an agent asked for on it, ` +
        `so no second one was started. The aggregation marker was removed, so closing a sub-issue ` +
        `again retries it once that run is done: the run that was asked for first is the one to ` +
        `wait for.`
      );
    case "undetermined":
      return `Did not aggregate #${closedNum}: ${result.why}. Nothing was dispatched, and nothing will retry.`;
    case "parent-stopped":
      return (
        `All sub-tasks of ${which} complete, but a person stopped ${which} and nobody has asked for it ` +
        `again since, so no agent was started. Nothing will start it on its own: comment \`!resume\` on ${which} ` +
        `to run the aggregation. The reason is on the thread.`
      );
    case "parent-held":
      return (
        `All sub-tasks of ${which} complete, but ${which} is waiting for an environment issue, so no agent was started.`
      );
  }
}
export function dispatchOrchestratorIfReady(opts: DispatchGateOptions): DispatchGateResult {
  // Only a child an agent started is a completion of this parent's plan (#1283).
  //
  // A person can start a run on a sub-issue by hand, and the run they start is theirs:
  // when it closes, waking the parent here folds it into an acceptance that never asked
  // for it. palm #142 is the measured case — the parent had concluded, a person then
  // started #144 by hand, and #144's close re-invoked the finished parent.
  //
  // The dispatch marker is where the difference is written: `atomaton:dispatched-by` is
  // on the marker of every run an agent started, and on no other. A failed read is
  // `undetermined` rather than "not ours", the same direction the rest of this gate
  // takes — waking the parent over work it does not own is the defect, and a person can
  // re-ask when the answer is unknown.
  if (leftFrozen(opts.repo, opts.parent, "waking the parent")) return { kind: "frozen" };
  let attributed: boolean;
  try {
    attributed = wasLaunchedByAgentOn(opts.repo, opts.closedNum);
  } catch (error) {
    const why = `could not read the launch record of #${opts.closedNum}: ${(error as Error).message}`;
    console.error(why);
    return withNotice(opts, { kind: "undetermined", why });
  }
  if (!attributed) {
    console.error(
      `#${opts.closedNum} carries no agent's dispatch record, so #${opts.parent} is not woken for its completion`,
    );
    return { kind: "not-attributed" };
  }

  // No exclusion (#2060): an open child an agent launched counts, the one that woke this
  // gate included, whatever its report or pull request says.
  const siblings = () => openSiblings({ repo: opts.repo, parent: opts.parent });
  const count = () => siblings().remaining;

  // `countOpenSiblings` throws when the sub-issue links could not be read, while every other
  // failure in this module is a return value. That exception used to escape the
  // gate entirely, and the two call sites were inconsistent about it -- one
  // wrapped the whole thing in try/catch and the other did not, which is not a
  // policy, it is one of them having remembered. Caught here so the gate has one
  // way of saying "could not tell".
  let remaining: number;
  let abandoned: number[];
  try {
    let counted: OpenSiblings = siblings();
    remaining = counted.remaining;
    if (opts.retry) {
      for (let attempt = 1; remaining > 0 && attempt < 4; attempt++) {
        pause(2000 * attempt);
        // The wait is for a close GitHub has not shown yet. While every counted child
        // still reads open there is none, and a full count would read all of it again.
        if (counted.held === 0 && allStillOpen(opts.repo, counted.open)) continue;
        counted = siblings();
        remaining = counted.remaining;
      }
    }
    abandoned = counted.abandoned;
  } catch (error) {
    const why = `could not count #${opts.parent}'s open sub-issues: ${(error as Error).message}`;
    console.error(why);
    return withNotice(opts, { kind: "undetermined", why });
  }

  if (remaining > 0) {
    if (opts.progress) {
      let needs: number | undefined;
      try {
        needs = abandoned.includes(opts.closedNum) ? standingUnfinishedMarker(opts.repo, opts.closedNum) : undefined;
      } catch (error) {
        const why = `could not read whether #${opts.closedNum} is unfinished: ${(error as Error).message}`;
        console.error(why);
        return withNotice(opts, { kind: "undetermined", why });
      }
      const line = subIssueProgressLine(opts.closedNum, remaining, needs);
      // The report the child's closing run posted on this thread is where this belongs:
      // one completion is one comment, and an edit notifies nobody while a second
      // comment notifies everyone watching. The POST below is the fallback, unchanged
      // from when it was the only route — no report on the thread yet (a person merging
      // a pull request is not a run with anything to say), or an edit that did not land.
      // Either way the fallback costs a comment and never information.
      const { merged, parent } = mergeProgressIntoReport(opts.repo, opts.parent, opts.closedNum, line);
      if (!merged) {
        const fallback = withLLMContext("exclude", `${SUB_RESULT_TAG.write(opts.closedNum)}\n${line}`);
        // With the thread unread no view decides the line: it says what was counted, and
        // nothing reads it back.
        const posted = parent ? commentFromView(parent, fallback).ok : commentOn(opts.repo, opts.parent, fallback);
        // Both routes are checked: an edit that did not land followed by a POST that did
        // not land leaves the thread saying nothing about the siblings still open, and
        // the `waiting` answer below is the only other record of it.
        if (!posted) {
          console.error(
            `could not post the "still in progress" line on #${opts.parent}: the edit did not land either, ` +
              `so the thread does not say ${remaining} sibling(s) remain`,
          );
        }
      }
    }
    return { kind: "waiting", remaining };
  }

  // The parent as it stands, read ONCE (#1196): two questions are asked of this thread
  // before anything is written — whether a person's stop still stands, and whether a
  // marker already claims this completion — and two reads of the same thread could
  // disagree about it when the second one lands.
  //
  // The exit code matters here: this read IS the idempotency check. A failed one
  // returns no comments, the marker is not found, and both racing callers then
  // decide they are the first — which is the one thing the marker exists to
  // prevent. Not finding the marker and not being able to look are different
  // answers, and only one of them means "go ahead". `readThreadStanding` carries a
  // failed read as `readable: false` rather than throwing, and every judgment over it
  // stands down on that fact.
  //
  // The whole thread, not a page: `threadOrUnreadable` reads through `listComments`
  // (`--paginate`), because `gh issue view --json comments` returns a bounded page — on
  // a long thread the marker written by the first racer is not in the page the second
  // racer reads, so the second concludes it is first and dispatches again. A missed
  // aggregation is recoverable by the other racer; a double dispatch is not, which is why
  // this read has to see the whole thread.
  //
  // The marker is decided per body with `readProse` (#304): a comment quoting the marker
  // inside a fenced sample has not claimed anything, and an unclosed fence in one
  // comment cannot swallow the next comment's marker the way one `proseOnly` over the
  // joined text would.
  //
  // And the bodies are the SHAPED ones, which is what makes "the machinery wrote this
  // marker" part of the read: a person's tag is prose about the format, dropped by
  // `shapeComment` before it reaches `markerCovering`, so their remark cannot claim a
  // completion (#1192).
  //
  // `standingStop` is the canonical answer about a stop (#1232), so "a person stopped this
  // and nobody has asked for it again" is the one answer `patrol-turns.ts` and
  // `reask-decision.ts` also act on — a second spelling of it here is how the gate would
  // come to re-invoke a node a person had already stopped.
  // The three readers of this thread below share one read: nothing is written between them.
  let listed: ReturnType<typeof restandThread> | undefined;
  const parentView = () => (listed ??= restandThread(opts.repo, opts.parent));
  const parentComments = () => parentView().comments;
  const standing = readThreadStanding({
    readers,
    thread: () => threadOrUnreadable(opts.repo, opts.parent, parentComments),
    hold: holdSource(opts.repo, opts.parent),
  });
  if (!standing.readable) {
    const why = `could not read #${opts.parent}'s comments, so this cannot tell whether the aggregation already ran`;
    console.error(`${why}; not dispatching`);
    return withNotice(opts, { kind: "undetermined", why });
  }
  // The claim is checked BEFORE the stop, because the two answer different questions and
  // the order decides which one a reader is told. "This completion was already aggregated"
  // is a fact about the work and needs nobody; "a person stopped this issue" is a fact
  // about the next run and asks somebody to `!resume`. A thread that holds both — the
  // gate ran, then a person stopped the parent, then the same child's close reached the
  // gate again — used to answer the second, telling a person that no agent had been
  // re-invoked about a completion that had been aggregated, and sending them to resume a
  // run that was never stopped from happening.
  const claimed = markerCovering(opts, standing.comments);
  if (claimed.kind === "undetermined") return withNotice(opts, claimed);
  if (claimed.kind === "claimed") {
    // Another caller already handled this exact completion (see module doc
    // comment for the race this guards against).
    return { kind: "already-aggregated" };
  }

  // A stop no person has asked past is a person saying no to the next run
  // on this node (#1196). The gate used to re-invoke the parent over it: a person stopped
  // the parent, the remaining child closed, and the aggregation started the very run the
  // stop had asked not to happen — with the stop receipt still standing above it.
  //
  // Nothing is claimed here, deliberately. Writing the marker would make every later
  // close answer `already-aggregated` — the trap #7 is made of — so the completion stays
  // unclaimed and a close after the person resumes aggregates it.
  if (standing.standingStop !== undefined) {
    return stoppedParentNotice(opts, parentView(), standing.standingStop.id);
  }

  try {
    if (heldFromAutoWake(opts.repo, opts.parent, parentComments)) return { kind: "parent-held" };
  } catch (error) {
    const why = `could not read what #${opts.parent} waits for: ${(error as Error).message}`;
    console.error(why);
    return withNotice(opts, { kind: "undetermined", why });
  }

  // The exit code matters here too, and used to be discarded.
  //
  // The read above is guarded, with five lines explaining why: not finding the
  // marker and not being able to look are different answers. The same argument
  // applies to writing it, and was not applied. A rate limit or a transient 5xx
  // on this one comment leaves no marker -- and the other racer, which by
  // construction is running at this same moment, then finds none, decides it is
  // first, and dispatches the atomaton a second time. Two runs aggregate the
  // same completion, post two final reports, and start two runs.
  //
  // A missed aggregation is recoverable by the other racer. A double dispatch is
  // not, and that asymmetry is exactly what the read already relies on.
  //
  // `--jq .id` so the marker can be taken back below. The id is what `/issues/comments/{id}`
  // deletes, and a marker this function cannot remove is one it can only apologise for.
  // `commentOnWithId` and not `gh issue comment ... --jq .id`, which cannot work:
  // `--jq` belongs to `gh api` and the list commands, and `gh issue comment` exits on
  // the unknown flag before writing anything — so every later caller's idempotency
  // read found nothing and the parent aggregated twice (#143).
  //
  // The body carries the dispatch tag as well, because this comment is now also the
  // dispatch's marker and the run's ask — see the dispatch below. The id is what the
  // dispatch's ordering check probes for, and the TAG is what keeps this one comment
  // being one comment: `claim-turn.ts` appends its `atomaton:took` line to a comment
  // carrying `atomaton:dispatch`, and posts a separate claim for any other. Without it
  // every aggregation would be two new comments, which is the thing this is here to
  // stop. `mostRecentAgentOn` reads the agent's name off it too, which is the same
  // answer it already took from the previous dispatch marker.
  //
  // Written from the agent the gate is about to re-invoke, and omitted when the thread
  // names none — an empty `atomaton:dispatch=` is a tag no reader matches, and the
  // dispatch below refuses an empty agent anyway.
  //
  // The two lines without the tag are kept apart because one outcome has to write the
  // marker WITHOUT it — see `takeBackDispatchTag` and the `parent-closed` branch below.
  const agent = parentAgent(opts.repo, opts.parent, parentComments);
  // Named on the wake-up itself, so the parent learns of them even where a child's own
  // report did not post.
  let unfinished: UnfinishedChild[];
  try {
    unfinished = unfinishedAmong(opts.repo, abandoned);
  } catch (error) {
    const why = `could not read which sub-issues of #${opts.parent} are unfinished: ${(error as Error).message}`;
    console.error(why);
    return withNotice(opts, { kind: "undetermined", why });
  }
  // Closed for good without being completed: the parent decides whether its plan still holds.
  const dropped = abandoned.filter((child) => !unfinished.some((u) => u.child === child));
  const allCompleted = unfinished.length === 0 && dropped.length === 0;
  const droppedNote =
    dropped.length === 0
      ? ""
      : ` Closed as \`not planned\` or \`duplicate\`, not completed: ${dropped.map((n) => `#${n}`).join(", ")}. ` +
        "Check whether the plan still holds without them.";
  const markerLines = [
    AGGREGATED_TAG.write(opts.closedNum),
    allCompleted
      ? `Atomaton: All sub-tasks completed (last: #${opts.closedNum}). Re-invoking the parent's agent for aggregation.`
      : `Atomaton: All sub-tasks have ended (last: #${opts.closedNum})` +
        (unfinished.length === 0 ? "." : `, and these are unfinished: ${describeUnfinished(unfinished)}.`) +
        `${droppedNote} Re-invoking the parent's agent.`,
  ];
  // The dispatch tag and the request it serves (#1299). `self`, because this comment is
  // both: the aggregation is not made for an older request on the parent — the child's
  // completion is what asks for it, and that lives on the child. Both lines go together,
  // so `takeBackDispatchTag` below takes the record with the tag.
  const { id: markerId } = commentFromViewWithId(
    parentView(),
    [...(agent === "" ? [] : [DISPATCH_TAG.write(agent), DISPATCHES_TAG.write({ kind: "self" })]), ...markerLines].join("\n"),
  );
  if (markerId === null) {
    const why =
      `could not write the aggregation marker on #${opts.parent} (the comment POST failed)`;
    console.error(`${why}; not dispatching, because without the marker a second caller would dispatch too`);
    return withNotice(opts, { kind: "undetermined", why });
  }

  // The marker is the dispatch's evidence, not a comment posted beside it: it is the
  // ask the run claims and the record every later reader accounts the run by, so
  // `dispatchRunner` is told to use it instead of writing a second marker of its own.
  // What that buys is one comment per completion instead of two, and a dispatch whose
  // refusal removes the very comment the run would have claimed — so a refused
  // aggregation leaves nothing claiming it was aggregated.
  const ended = allCompleted ? "are complete" : "have ended";
  const context = `all sub-issues of #${opts.parent} ${ended}, so the agent that was on it was to be re-invoked`;
  const notify = resolveNotify(opts.repo, opts.parent);
  // GitHub's side of a failure, handed over rather than returned because `dispatchRunner`
  // answers only the outcome. Undefined is the one `failed` that never made a call — an
  // empty agent, refused before anything was sent — which `dispatchFailedNotice` cannot
  // quote; `withDispatchFailureNotice` says which of the two it is.
  let rejection: { readonly cause: string; readonly attempts: number } | undefined;
  let unreadable = "";
  const outcome = dispatchRunner({
    onUnreadable: (why) => {
      unreadable = why;
    },
    context,
    agent,
    type: "issue",
    number: opts.parent,
    notify,
    repo: opts.repo,
    continuesChain: opts.continuesChain,
    markerCommentId: markerId,
    // Two children closing within seconds give two gates, each of which finds the
    // other's marker standing (#1196). Without this, both read that as "a run is
    // already asked for" and both stand down, and the parent is woken by nobody.
    peerMark: peerAggregationMarker,
    onRejected: (failed) => {
      rejection = failed;
    },
  });

  // Reported rather than assumed. The marker is a claim that this completion has been
  // aggregated -- and it is only true if a run started. When the dispatch did not go
  // out, the claim is false and has to be taken back, or nothing will ever retry: the
  // marker is exactly what makes every later caller answer `already-aggregated`. #7 is
  // that sequence observed by hand -- marker written, dispatch failed, parent stayed
  // open with every child closed and no path back in.
  //
  // The removal is best-effort: if it fails too, the parent is where #7 left it, and
  // the log is the only record. Nothing here can make that worse — but the notice below
  // must not promise the retry it cannot deliver, so the answer is returned.
  //
  // It runs only for `failed`, the one outcome that leaves the marker standing. Since the
  // marker is the comment `dispatchRunner` was handed as its `markerCommentId`, its own
  // refusals (`refused-outstanding`, `refused-peer`, `unconfirmed`) have already deleted
  // it — see the outcomes below. `refused-closed` keeps it too, and edits it rather than
  // deleting: `takeBackDispatchTag`.
  const takeBackMarker = (why: string): boolean => {
    const removed = deleteComment(opts.repo, markerId);
    if (removed.code === 0) {
      console.error(`${why}; the aggregation marker was removed so this can be retried`);
      return true;
    }
    console.error(
      `${why}; AND the aggregation marker could not be removed (${removed.stderr.trim() || removed.stdout.trim()}), ` +
        `so nothing will retry: aggregate #${opts.parent} by hand`,
    );
    return false;
  };

  /**
   * Edit the marker back to the idempotency claim alone, without the dispatch tag.
   *
   * The one outcome that needs it is a closed parent, where no run will ever claim the
   * ask the tag writes — see that branch. Best-effort like the take-back: if the edit
   * does not land, the node is left holding a promise nothing keeps, which is worth a
   * line in the log and no more.
   */
  const takeBackDispatchTag = (): void => {
    const { code, stdout, stderr } = updateCommentDetailed(opts.repo, markerId, markerLines.join("\n"));
    if (code !== 0) {
      console.error(
        `#${opts.parent} is closed, and the dispatch tag could not be taken off its marker ` +
          `(${stderr.trim() || stdout.trim()}): the thread will read as though a run were coming.`,
      );
    }
  };

  if (outcome === "dispatched") return { kind: "dispatched" };
  // A closed parent is not a fault, and the person who asked for the run has already
  // been told by `dispatchRunner` itself. Kept apart from `dispatch-failed` so this
  // does not read in the log as GitHub having rejected something. The marker STAYS:
  // the parent is closed, so there is nothing a retry could start, and leaving the
  // claim says "this completion was dealt with", which is true.
  //
  // The dispatch TAG comes off it, though, and this is the one outcome that edits the
  // marker rather than deleting or keeping it whole. `atomaton:dispatch` is a promise
  // that a run is coming; on a closed node no run will ever claim it, and a standing
  // request reads as a run coming: the machine's turn on a node nothing will run on,
  // which `prune-atomaton-data` keeps. The idempotency line stays, because "aggregated"
  // is the true half: this completion was dealt with as far as it can be.
  if (outcome === "refused-closed") {
    takeBackDispatchTag();
    return { kind: "parent-closed" };
  }
  // Not knowing is not closed (#2106): the claim comes back so a later close aggregates.
  if (outcome === "refused-unreadable") {
    const why = `could not read the state of #${opts.parent} (${unreadable})`;
    return withNotice(opts, { kind: "undetermined", why }, takeBackMarker(why));
  }
  // The parent already had an agent asked for on it, so this dispatch stood down. The
  // marker has to come back for the same reason as a failure: it claims an aggregation
  // that did not happen, and the run that was asked for first is not this one. If that
  // first run finishes without aggregating, this completion must still be able to.
  // `dispatchRunner` deleted it, because the marker it was given is the one it removes
  // on this outcome — so there is no DELETE here, and a second one would answer 404.
  if (outcome === "refused-outstanding") return { kind: "parent-busy" };
  // A sub-issue started between the count above and the dispatch. Its own close reaches
  // this gate, and the marker is already gone.
  if (outcome === "refused-working-children") {
    try {
      return { kind: "waiting", remaining: count() };
    } catch (error) {
      return withNotice(opts, { kind: "undetermined", why: `could not count #${opts.parent}'s open sub-issues: ${(error as Error).message}` });
    }
  }
  // Work is still running under the parent (#2083). The claim is taken back so a later
  // close aggregates, and the thread is told: a child a person started wakes nobody.
  if (outcome === "refused-busy") {
    takeBackMarker(`work under #${opts.parent} is still running`);
    const line =
      `Atomaton: #${opts.closedNum} completed, but \`${agent}\` was not started on #${opts.parent} because work under it ` +
      `is still running. If nothing wakes it when that finishes, comment \`/${agent}\` here (\`!stop\` stops the work first).`;
    // Not from the patrol, which comes back and would post this line on every pass.
    if (!opts.fromPatrol) commentOn(opts.repo, opts.parent, withLLMContext("exclude", line));
    return { kind: "parent-busy" };
  }
  // The other refusal of a marker: a PEER's marker was older, so it is the one carrying
  // this completion and the parent is woken by it (#1196). Nothing is left undone, and
  // nothing is left on the thread by this gate — the peer's marker is the record, which
  // is why this answers `already-aggregated` rather than `parent-busy` (whose sentence
  // would claim the parent already had an agent asked for, which is not what happened)
  // and why it does not need attention: standing down here is the race resolving.
  if (outcome === "refused-peer") return { kind: "already-aggregated" };
  // `unconfirmed`: the marker never became visible, or never got posted, so nothing
  // started and `dispatchRunner` has already deleted it — the same end state as a
  // rejection, reached by the other route. No `takeBackMarker`: a second DELETE answers
  // 404, which would be reported as "the marker could not be removed, so nothing will
  // retry", the opposite of what happened.
  //
  // `dispatchRunner` also told the parent's thread, through `dispatchUnconfirmedNotice`,
  // before answering — so this outcome is the one `dispatch-failed` that posts nothing here.
  if (outcome === "unconfirmed") return { kind: "dispatch-failed" };
  // What is left is `failed`: GitHub rejected the dispatch itself, having been given a
  // marker that is now a phantom ask nothing will claim, or the thread named no agent to
  // re-invoke. That is the one outcome whose marker is still standing, so this is the one
  // take-back — and whether it worked decides what the notice may promise.
  if (opts.fromPatrol) return { kind: "dispatch-failed" };
  const markerRemoved = takeBackMarker(`the dispatch of ${agent || "(no agent)"} onto #${opts.parent} failed`);
  withDispatchFailureNotice(opts, { agent, notify, context, rejection, markerRemoved });
  return { kind: "dispatch-failed" };
}

/**
 * Whether a standing marker is a PEER of the one this gate just wrote (#1196).
 *
 * A peer is another aggregation marker that could still be carrying the SAME wake-up:
 * two children closing together, two gates, one run. That is what the tie-break in
 * `checkDispatchMarker` needs, and nothing more.
 *
 * ## Two things it is not
 *
 * A marker whose dispatch tag was taken back is not a peer: that edit is what a closed
 * parent leaves behind (`takeBackDispatchTag`), so the marker promises no run and has no
 * claim to win.
 *
 * And a marker older than `ASK_RUN_GRACE_MINUTES` is not a peer either. A gate that wrote
 * its marker and then died — cancelled, rate-limited out, a crash between the POST and
 * the workflow call — leaves a marker nothing will ever claim or answer. Reading it as a
 * peer would make this gate stand down as "the normal race" for good: the parent is not
 * woken by this close, and nothing is left on the thread to say why, which is the defect
 * #1196 was filed for, reached one crash later. Answering "not a peer" hands it to the
 * standing-ask judgement instead, which finds no claim, no answer, no run, an age past
 * the grace — and dispatches past it.
 *
 * The same window a dispatch that never fired gets, from `stale-lock.ts`: one number for
 * "a run that is real and not yet visible", so the two readers of that question cannot
 * disagree.
 *
 * A marker whose time cannot be read is NOT a peer, for the same reason: the tie-break
 * must not be decided on a fact nobody has.
 */
function peerAggregationMarker(body: string, createdAt: string): boolean {
  if (!AGGREGATED_TAG.hasProse(body) || DISPATCH_TAG.readProse(body) === undefined) return false;
  const written = Date.parse(createdAt);
  if (!Number.isFinite(written)) return false;
  return Date.now() - written < ASK_RUN_GRACE_MINUTES * 60_000;
}

/**
 * Whether an `atomaton:aggregated` marker already covers THIS completion.
 *
 * ## Why the marker alone was not the answer (#1196)
 *
 * The marker used to be read as "this child's completion was aggregated", full stop, and
 * that is true forever — while the child itself is not finished forever. Reopening a
 * sub-issue and closing it again is the documented way back into an issue a run has
 * already closed (`docs/how-to/stop-resume-restart.md`: reopen it,
 * then `!resume`), and the second close is a completion the first marker says nothing
 * about. The gate found the marker, answered `already-aggregated`, and the parent was
 * never re-invoked — with `already-aggregated` outside `needsAttention`, so nothing
 * failed and nobody was told either.
 *
 * ## Why the reopen, and not the close time
 *
 * Comparing the marker's `created_at` with the child's `closed_at` answers the wrong
 * question, and wrongly in the direction that starts a second run: a child's pull request
 * can merge while the child is still open, so the gate aggregates, writes its marker, and
 * native auto-close lands on the child a moment LATER. `closed_at` is then newer than the
 * marker for a completion the marker already covered. A REOPEN is not that: it says the
 * completion the marker claimed was undone, so whatever close follows it is a different
 * piece of work. See `adapters/github/reopened.ts`.
 *
 * A marker still covers the child when it was written at or after the child's last
 * reopen. With no reopen at all, every marker for the child covers it — the only thing a
 * later close can be is the auto-close of the same completion.
 *
 * ## What it will not guess
 *
 * A marker with no `created_at`, or a reopen that could not be read, is `undetermined`
 * rather than a silent `already-aggregated`: that silence is the defect, and it is the
 * one answer nothing retries. `withNotice` puts the reason on the parent's thread.
 */
function markerCovering(opts: DispatchGateOptions, comments: readonly IdentifiedComment[]):
  | { readonly kind: "unclaimed" }
  | { readonly kind: "claimed" }
  | { readonly kind: "undetermined"; readonly why: string } {
  const marks = comments.filter((comment) => AGGREGATED_TAG.readProse(comment.body) === opts.closedNum);
  if (marks.length === 0) return { kind: "unclaimed" };

  // The newest marker is the one whose claim is the strongest: an older marker that a
  // reopen made stale cannot be the current one if a newer marker exists at all.
  const written = marks.map((mark) => mark.createdAt).filter((at): at is string => at !== "" && at !== undefined);
  if (written.length === 0) {
    return {
      kind: "undetermined",
      why:
        `the aggregation marker for #${opts.closedNum} on #${opts.parent} carries no creation time, so this ` +
        `cannot tell whether a later close of #${opts.closedNum} was already aggregated`,
    };
  }
  const newest = written.reduce((latest, at) => (at > latest ? at : latest));
  const reopened = lastReopenedAt(opts.repo, opts.closedNum);
  if (!reopened.known) return { kind: "undetermined", why: reopened.why };
  if (reopened.at === undefined) return { kind: "claimed" };
  // ISO-8601 UTC on both sides — GitHub writes `Z` for both a comment's `created_at`
  // and an event's `createdAt` — so the comparison is the string's own ordering.
  return newest >= reopened.at ? { kind: "claimed" } : { kind: "unclaimed" };
}

/**
 * A `parent-stopped` result, with the reason left on the parent's thread (#1196).
 *
 * `withNotice`'s shape, and for the same reason: the answer on its own reaches the run
 * log, and the log of a job nobody is watching is not where a person finds out that the
 * aggregation they expected did not happen. The gate stands down because of something a
 * person DID — a `!stop` no person has asked past — so the thread is where the
 * answer belongs, beside the receipt that caused it.
 *
 * It carries `llm-context=exclude` for the envelope every machinery notice uses: it is
 * bookkeeping about a stand-down, not a turn. It is not a turn event either way — no
 * ending, no claim — so the stop it defers to goes on standing while the notice sits
 * under it.
 *
 * Not deduplicated: two children closing within the same second while the parent is
 * stopped write one notice each. Nothing is claimed before this point — writing the
 * marker would make every later close answer `already-aggregated` after the person
 * resumes — so there is nothing to deduplicate against, and the cost is a second copy of
 * a sentence rather than a wrong answer.
 */
function stoppedParentNotice(opts: DispatchGateOptions, parent: Fresh<NodeRef>, stopId: number): DispatchGateResult {
  const body = withLLMContext(
    "exclude",
    `Atomaton: all sub-tasks of #${opts.parent} are complete, and no agent was re-invoked to aggregate them — ` +
      `a person stopped this issue (#${stopId}), and no person has asked for it again since.\n\n` +
      `Nothing will start it on its own. Comment \`!resume\` here when you want the aggregation to run.`,
  );
  if (!commentFromView(parent, body).ok) {
    console.error(
      `could not post the "this issue is stopped" notice on #${opts.parent}, so the thread does not say why ` +
        `nothing was aggregated — the stop receipt above it is the only record`,
    );
  }
  return { kind: "parent-stopped" };
}

/**
 * An `undetermined` result, with a comment left on the parent when the caller asked for
 * one.
 *
 * ## The gap this closes
 *
 * Every other `needsAttention` outcome tells somebody. `parent-busy` takes the marker
 * back, so closing the sub-issue again retries and the retry speaks. `parent-closed`
 * posts a refusal notice on the parent through `dispatchRunner`, and `dispatch-failed`
 * posts one through `withDispatchFailureNotice` below. `undetermined` did neither: it
 * wrote to the log and returned — and the log of a job that nobody was watching is not a
 * place a person finds out.
 *
 * Measured, on the release whose marker write was broken (#143): three runs closed
 * their sub-issues, the gate answered `undetermined` every time, the parent was never
 * aggregated, and **nothing in the thread said so**. The only reason it was found is
 * that a person read the sub-issue's own close comment and noticed the sentence about
 * aggregation was missing.
 *
 * The notice says what could not be read or written, in the words of the machine that
 * failed, and names the two things a person can do: fix the cause and comment
 * `/atomaton` on the parent, or close a sub-issue again. It carries
 * `llm-context=exclude`, because it is bookkeeping about a failure rather than a turn:
 * it must not be read as somebody having asked the parent for work.
 *
 * Best-effort, and never changes the answer. A comment that cannot be posted leaves
 * the run exactly where it was — `needsAttention` still true, the exit code still
 * non-zero — and it is said in the log, because that is now the only place left that
 * knows the notice is missing.
 */
function withNotice(opts: DispatchGateOptions, result: DispatchGateResult, canRetry = true): DispatchGateResult {
  if (result.kind !== "undetermined" || opts.fromPatrol) return result;
  const body = withLLMContext(
    "exclude",
    `Atomaton: this sub-issue's completion could not be aggregated into this issue — ` +
      `${result.why}.\n\n` +
      `Nothing will retry on its own, and the work under this issue is done. ` +
      (canRetry
        ? `Fix the cause and comment \`/atomaton\` here to continue, or close one of the ` +
          `sub-issues again to retry the aggregation.`
        : `Fix the cause and comment \`/atomaton\` here to continue. Closing a sub-issue again ` +
          `will not retry it, because the aggregation marker could not be removed.`),
  );
  // The exit code is READ, not caught. `gh` returns a result and does not throw, so the
  // `try { … } catch { }` that used to stand here caught nothing at all: a failed post
  // of the notice that exists to say "this completion reached nobody" reached nobody
  // either, silently. A guard around a call that cannot throw is not a guard.
  if (!commentOn(opts.repo, opts.parent, body)) {
    console.error(
      `could not post the "could not aggregate" notice on #${opts.parent}, so nothing on the thread says ` +
        `this completion was not aggregated — the log line above is the only record`,
    );
  }
  return result;
}

/**
 * A `dispatch-failed` result, with the parent's thread told (best-effort).
 *
 * ## The gap this closes
 *
 * `dispatch-failed` was the one `needsAttention` outcome that told nobody on the thread.
 * `undetermined` got the notice above; `parent-closed` and `unconfirmed` are told by
 * `dispatchRunner` itself; `parent-busy` leaves a retry that speaks. This one took its
 * marker back, wrote the account to the job log and returned — and the log of a job nobody
 * is watching is not a place a person finds out. With every sibling already closed, the
 * recovery that log named ("close a sub-issue again") is not something anyone knows to do,
 * so the parent sat open with no way back in (#1059).
 *
 * The reason it was missing was a comment in `refuseRejectedDispatch` saying a notice there
 * "would be a second one" because the aggregation "takes its marker back itself" — read as
 * though the gate posted one. It did not: the take-back is only a DELETE. `onRejected` is
 * the seam that carries the cause across, and this is the writer it carries it to.
 *
 * ## Two causes, two sentences
 *
 * "GitHub refused the call" and "this thread names no agent to re-invoke" are different
 * events, and only the first leaves something to quote: `dispatchRunner` refuses an empty
 * agent before it calls `gh`, so a notice claiming a refusal there would describe a call
 * nobody made. That is why `rejection` being undefined is the discriminant rather than an
 * empty string.
 *
 * ## Why `dispatchFailedNotice`'s own ending is replaced
 *
 * That notice ends "Nothing will retry this", which is true for the hand-off it was written
 * for — the refusal settles its promise — and false here whenever the marker came back.
 * The advice is passed in, and it says which retry actually exists: the take-back has
 * already happened by then, so a DELETE that failed cannot be promised away. The mention,
 * the quoted cause and the attempt count stay the one writer's.
 *
 * Best-effort like `withNotice`, and like it never changes the answer: a comment that cannot
 * be posted leaves the `dispatch-failed`, the take-back and the caller's exit code as they
 * were — and is said in the log, since the thread is exactly what did not get it.
 */
function withDispatchFailureNotice(
  opts: DispatchGateOptions,
  failed: {
    agent: string;
    notify: string;
    context: string;
    rejection: { readonly cause: string; readonly attempts: number } | undefined;
    /** Whether the marker really came back: a marker that stayed makes a retry impossible. */
    markerRemoved: boolean;
  },
): void {
  // Both ways back are named, and which of them exists depends on the take-back: a marker
  // that stayed put makes every later close answer `already-aggregated`, so "close one
  // again" would be advice that cannot work.
  const retry = failed.markerRemoved
    ? "The aggregation marker was removed, so closing one of the sub-issues again retries this."
    : "The aggregation marker could not be removed, so no later close will retry this.";
  const body =
    failed.rejection !== undefined
      ? // Reachable only with an agent, because an empty one never reaches the call that was
        // refused: `dispatchFailedNotice` writes the agent's name into its first sentence.
        dispatchFailedNotice({
          agent: failed.agent,
          number: opts.parent,
          context: failed.context,
          notify: failed.notify,
          rejection: failed.rejection.cause,
          attempts: failed.rejection.attempts,
          advice: `${retry} Comment \`/${failed.agent}\` here to start the aggregation by hand.`,
        })
      : [
          `${mentionPrefix(failed.notify)}Atomaton: all sub-tasks of #${opts.parent} are complete, ` +
            `but no agent was started to aggregate them: this thread names no agent to re-invoke. ` +
            `Nothing was sent to GitHub, so there is no rejected call to quote.`,
          "",
          `${retry} Comment a \`/agent\` command here, naming the one that should aggregate, ` +
            `to start it by hand.`,
        ].join("\n");
  // Read rather than caught, for `withNotice`'s reason: `gh` answers with a result and
  // never throws, so the `try/catch` that stood here was a guard around nothing and the
  // failure notice could be dropped without a trace.
  const notice = withLLMContext("exclude", body);
  if (!commentOn(opts.repo, opts.parent, notice)) {
    console.error(
      `could not post the "the dispatch failed" notice on #${opts.parent}, so nothing on the thread says the ` +
        `aggregation did not happen — the log line above is the only record`,
    );
  }
}

/**
 * Resolves `subIssueNum`'s atomaton parent from GitHub's own sub-issue link,
 * then runs the dispatch gate on it with retry enabled (the sub-issue we just closed
 * a moment ago may still be reported as open for a second or two).
 * Returns `not-tracked` when `subIssueNum` is under nothing (not every closed issue
 * is a tracked Atomaton sub-issue), and `undetermined` when its parent could not be
 * read -- which is a different thing, because an unread one may belong to a sub-issue
 * that just completed.
 *
 * The one canonical "a sub-issue just closed -- is its parent ready?"
 * entry point, used identically by post-merge.ts and
 * concludeIssue's bot-authored-issue branch (previously both
 * spawned the now-removed dispatch_orchestrator_if_ready.ts script).
 *
 * Both callers reach it only on a close that actually happened. An issue whose
 * author was merely asked to close it is still open, and asking this about it
 * would be asking whether every sibling is closed while holding one that is not.
 */
export async function dispatchOrchestratorIfSubIssueReady(
  repo: string,
  subIssueNum: number,
  options: { continuesChain?: boolean; links?: IssueLinks } = {},
): Promise<DispatchGateResult> {
  // `adapters/github/parent-issue.ts`, the same reader `countOpenSiblings` now agrees with.
  //
  // This used to insist on the `atomaton:parent` tag alone and said why: the sibling
  // count was a search for `atomaton:parent=N in:body`, so a parent found through
  // GitHub's native link would have had no countable siblings and the gate would have
  // concluded "all done" on the strength of a search that could never have found any.
  // Two halves that had to agree about what a sibling is, agreeing by both being
  // wrong in the same way. Both halves read the link now, so the constraint is met by
  // the answer being one answer rather than by neither half looking.
  // `links`: the sub-issue's own, when the caller already read them. A close and a comment
  // do not move the parent edge, so it is not read twice.
  const found: ParentIssue =
    options.links && options.links.unavailable === undefined
      ? { known: true, parent: options.links.parent?.number ?? 0 }
      : parentIssueOf(repo, subIssueNum);
  // A parent that could not be READ is not an issue without one. Reported as itself,
  // because the two lead to opposite places: no parent means this issue is untracked
  // and there is nothing to do, while an unread one means a tracked sub-issue may
  // have just completed and the atomaton is never told.
  if (!found.known) {
    const why = `could not read the parent of #${subIssueNum}: ${found.why}`;
    console.error(why);
    return { kind: "undetermined", why };
  }
  if (!found.parent) {
    console.error(`issue #${subIssueNum} is not a sub-issue of anything, nothing to do`);
    return { kind: "not-tracked" };
  }
  return dispatchOrchestratorIfReady({ repo, parent: found.parent, closedNum: subIssueNum, retry: true, continuesChain: options.continuesChain });
}
