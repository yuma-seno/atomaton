/**
 * base-sync-gate.ts — what a run does about the ancestor branches before it starts.
 *
 * The run's ancestors are brought up to the base (`syncAncestorBranches`). When one of
 * them conflicts, the run is HELD rather than started on a stale tree: the child's thread
 * gets a hold record, the conflicted ancestor is asked to resolve it once, and the run's
 * agent does not start.
 *
 * ## Why the state is on the thread, not on a label
 *
 * `removeLabelStep` rebuilds the labels from the thread (#1122), so a label placed here
 * would be overwritten at the end of the run. The hold is a `waiting` ending that answers
 * the run's ask — the same word `create_pr` leaves when the ball is with something else —
 * and `base-sync-hold` inside it is what the step that wakes held children reads.
 *
 * ## One resolution request per hold
 *
 * The hold record is also the count. The first conflict at #P posts the record and asks
 * #P for a resolution; a run that finds a record on #P already is looking at a conflict
 * that was asked about once. Then either that request is still on its way (hold again,
 * ask nobody) or it has finished and the base still will not merge: a person is told and
 * the turn goes back to them. Two siblings conflicting at once may both ask #P; the second
 * request's run finds the branch up to date and ends, which costs nothing.
 *
 * Pure over `GateEffects`, so the three outcomes are tested without a runner.
 */
import type { AncestorSync } from "../../../adapters/github/ancestor-sync.ts";
import { readBaseSyncHolds, writeBaseSyncHold } from "../../../adapters/github/base-sync-hold.ts";
import { isResultComment, withLLMContext } from "../../../adapters/github/tags.ts";
import { turnCommentBody } from "../../../adapters/github/turn-comment.ts";
import type { ReadableStanding, ThreadStanding } from "../../../domain/work/thread-standing.ts";

/**
 * The agent asked to resolve a conflicted ancestor branch. Named here because the request
 * is to run `merge_base_into_branch` and push, which is the engineer's work in every
 * project that ships the default roster.
 */
export const RESOLVER_AGENT = "engineer";

/**
 * Is the node's turn parked on the agents under it? The newest `waiting` ending that is
 * not a validation's hold on its checks, with no claim written after it (a claim is the
 * run that took the park back up). Later comments do not matter: a child's start lands
 * on the parent's thread after the park and reads as an `asked` event.
 */
function parkedOnChildren(standing: ReadableStanding): boolean {
  const { comments, readers } = standing;
  for (let index = comments.length - 1; index >= 0; index -= 1) {
    const body = comments[index]!.body;
    if (readers.claim(body) !== undefined) return false;
    const ending = readers.ending(body);
    if (ending === "") continue;
    return ending === "waiting" && !isResultComment(body);
  }
  return false;
}

/**
 * Is a resolution request or a run already on its way on a node? undefined when nobody can tell.
 *
 * Only an unclaimed request (a dispatch nobody has taken yet) or a live claim counts. The
 * machinery's turn while it waits for a validation verdict is also `holder === "machine"`,
 * but it holds nothing a resolution would collide with, and it does not expire while work
 * is open below the node — counting it meant a conflicted ancestor was never asked.
 * A node parked on its sub-issues is the same: it has no run of its own on the branch.
 * Its newest turn event may be a child's start (`asked`) rather than the park's `waiting`
 * ending, so the park is read from the ending and the claims, not from the newest event.
 */
export function inFlightFrom(standing: ThreadStanding): boolean | undefined {
  if (!standing.readable) return undefined;
  if (standing.holder === "person") return false;
  if (standing.holder === "machine") {
    if (parkedOnChildren(standing)) return false;
    return standing.newestTurnEvent?.id !== standing.machineryHold;
  }
  const claim = standing.runLiveness?.claim;
  if (claim === undefined || !claim.read) return undefined;
  return !claim.finished;
}

/** What the run being gated is. */
export interface GateRun {
  readonly issue: number;
  /** The agent this run would have been. */
  readonly agent: string;
  /** Who dispatched it; empty when a person or the machinery did. */
  readonly dispatchedBy: string;
  /** The ask comment this run took up, or 0 for a body-started run. */
  readonly ask: number;
  readonly runId: number;
  /** The pull request this run is on when it is a `pr` run; `issue` is then the issue it delivers. */
  readonly pr?: number;
}

/** Everything the gate does to the outside world. */
export interface GateEffects {
  sync(): AncestorSync;
  /** The comment bodies of the run's own thread, or undefined when they cannot be read. */
  threadOf(issue: number): readonly string[] | undefined;
  /** Post a comment; false when it did not land. */
  comment(issue: number, body: string): boolean;
  /** Is a request or a run already on its way on this issue? undefined when nobody can tell. */
  inFlight(issue: number): boolean | undefined;
  /** Ask `RESOLVER_AGENT` on the ancestor to resolve the conflict. */
  requestResolution(ancestor: number, child: number): void;
  /** Validate the open pull request from each branch, if it has one. */
  validateOpenPullRequests(branches: readonly string[]): void;
  /** The `@login` line for whoever the ancestor's work belongs to, or "". */
  mentionFor(ancestor: number): string;
  log(message: string): void;
}

export interface GateResult {
  /** The run must not start its agent. */
  readonly held: boolean;
}

function endingOn(run: GateRun, ended: "waiting" | "done", body: string): string {
  return turnCommentBody({
    ended,
    audience: "person",
    agent: run.agent,
    answers: run.ask,
    run: run.runId,
    body,
  });
}

export function gateRun(fx: GateEffects, run: GateRun): GateResult {
  const synced = fx.sync();
  if (synced.kind === "unknown") return { held: false };
  if (synced.kind === "synced") {
    if (synced.advanced.length > 0) fx.validateOpenPullRequests(synced.advanced);
    return { held: false };
  }

  const at = synced.at;
  const thread = fx.threadOf(run.issue);
  if (thread === undefined) {
    fx.log(`WARN could not read #${run.issue}, so a conflict at #${at} cannot be recorded; not holding the run`);
    return { held: false };
  }
  const asked = thread.some((body) => readBaseSyncHolds(body).some((hold) => hold.on === at));
  const inFlight = fx.inFlight(at);

  if (!asked) {
    const record = writeBaseSyncHold({ on: at, agent: run.agent, by: run.dispatchedBy, pr: run.pr ?? 0 });
    const note = endingOn(
      run,
      "waiting",
      `Atomaton: on hold. The branch of #${at} would not take the base (merge conflict), so this run would start from a stale tree. #${at} is asked to resolve it once no other sub-issue under it is working; this issue goes on once its branch is up to date.`,
    );
    // The record is what a later step wakes this issue from. Without it the hold would be
    // a run that never comes back, so a post that did not land lets the run start.
    if (!fx.comment(run.issue, `${record}\n${note}`)) {
      fx.log(`WARN could not post the hold record on #${run.issue}; not holding the run`);
      return { held: false };
    }
    if (inFlight === false) fx.requestResolution(at, run.issue);
    else fx.log(`#${at} already has work on its way (${inFlight === true ? "in flight" : "unreadable"}); no resolution request sent`);
    return { held: true };
  }

  if (inFlight !== false) {
    fx.comment(
      run.issue,
      endingOn(run, "waiting", `Atomaton: still on hold; the resolution asked of #${at} has not finished.`),
    );
    return { held: true };
  }

  // The request was made, its run is over, and the base still does not merge. A second
  // request would repeat the first; it is a person's to settle.
  const mention = fx.mentionFor(at);
  fx.comment(
    at,
    withLLMContext(
      "exclude",
      `${mention ? `${mention} ` : ""}Atomaton: the base branch still conflicts with this issue's branch after a resolution was requested, and #${run.issue} is held on it. Merge the base into the branch and push; nothing further is requested automatically.`,
    ),
  );
  fx.comment(
    run.issue,
    endingOn(run, "done", `Atomaton: held on #${at}, whose branch still conflicts with the base after a resolution was requested. A person has been told on #${at}.`),
  );
  return { held: true };
}
