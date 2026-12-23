/**
 * turn-standing.ts — how a turn ended, from the thread as it stands (#1122 群1).
 *
 * ## The question
 *
 * `domain/work/turn.ts` decides a turn's ending from `TurnSignals`, and every one of
 * those signals used to be filled by a workflow step from somewhere the thread is not:
 * whether a run this turn started was still coming (`read-chain-continues.ts`, over the
 * node's newest unclaimed ask), how much work was open under the node
 * (`read-open-under.ts`), what the run's own `check_merge_readiness` answer said, and
 * whether it merged — each read into a step output, each an answer taken seconds before
 * the decision. Two of them were read twice, once for the label and once for the comment,
 * and the runs where the two readings disagreed wrote `handoff` over a thread whose
 * dispatch had been dropped (#1105).
 *
 * So the signals are not filled from step outputs any more. They are folded here, out of
 * the canonical standing `domain/work/thread-standing.ts` reads at the moment of the
 * decision, and `readThreadStanding` makes those reads itself — a snapshot taken at the
 * caller's top is exactly the stale view #1066 exists to remove.
 *
 * ## What the standing answers, and what the run does
 *
 * | signal | read from |
 * | --- | --- |
 * | `chainContinues` / `…Unread` | the thread asks with nobody claiming it, and the run infrastructure lists a live run for the node |
 * | `launchedOpenUnder` / `…Unread` | the standing's read of the issue tree, narrowed to children something is already coming for |
 * | `checksNotLanded` / `checksRed` / `checksUnread` | the pull request's own record of its head and its required checks |
 * | `merged` | the node's closure — the record a merge leaves |
 *
 * What is left in `RunWord` is the run's account of ITSELF: whether the step came back,
 * the core's word for how it ended, whether it left a report, and the agent its closing
 * line named. None of those is a fact about the node, and no thread can answer them —
 * that boundary is `domain/work/turn.ts`'s and stays there. Everything a judgment about
 * the NODE needs comes from the standing beside it.
 *
 * ## Why the dispatch is read off the run infrastructure
 *
 * "A run this turn started is still on its way" is a claim about a run, so the thread
 * can only say half of it: an ask standing with no claim is a request nothing has taken
 * up. Whether anything is coming is the run listing's answer (`RunLiveness.node`), and
 * `source: "run-infrastructure"` is on the type so this cannot be read as the thread's
 * own word. A listing nobody could read is `unknown`, which holds — the direction that
 * costs a label, where releasing the node a dispatch is about to take costs the work.
 */

import type { Addressee } from "./addressee.ts";
import { childStillWorking, type CheckStanding, type MergeStanding, type ThreadStanding } from "./thread-standing.ts";
import { endingOf, workOpenUnder, type TurnEnding } from "./turn.ts";

/**
 * The run's own account of itself — the facts a thread cannot carry.
 *
 * Each is a read of the run's own record (`read-run-ending.ts`'s session, the step's
 * outcome, and the closing message the run wrote), and none is a fact about the node.
 */
export interface RunWord {
  /** Did the agent step complete, as opposed to crashing or being skipped? */
  readonly succeeded: boolean;
  /** The core's word for how the run ended (`read-run-ending.ts`). */
  readonly endedBecause: string;
  /** Did the last thing it said have words in it? */
  readonly reported: boolean;
  /**
   * The agent its closing line named, resolved against the roster — or absent when it
   * named nobody, which is the ordinary case.
   *
   * Resolved where the text became a value (`domain/work/addressee.ts`); the ending
   * reads a destination, never a name.
   */
  readonly directive?: Addressee;
  /** The cross-run chain reached its own limit, counted from the thread by its owner. */
  readonly loopLimitReached: boolean;
  /**
   * Whether the node is a pull request. Only a pull request has a head whose checks can be
   * waited for, so on any other node a thread nobody could read is not a wait either: an
   * issue has nothing for `arm_checks` to validate (#1701).
   */
  readonly isPullRequest: boolean;
}

/** What a turn came to, and the facts beside the ending its writers read. */
export interface StandingEnding {
  /** The ending, from `endingOf` over the signals the standing answered. */
  readonly ending: TurnEnding;
  /**
   * Whether a run this turn started is still on its way — or nobody could tell.
   *
   * Beside the ending for the reason `CompletionSignals.chainContinues` is: an ending
   * decided ABOVE this fact (a stop, a ceiling, a failure) carries no `continues` of its
   * own, and the mention rule still must not say "nothing runs next" over a run that
   * has already gone out.
   */
  readonly chainContinues: boolean;
  /**
   * Whether work is open under this node (#1118).
   *
   * Beside the ending rather than derived from its word: the chain's limit is decided
   * ABOVE the park, and a run that hit it with a child running has both refused a
   * hand-off and left the node held. The limit's notice reads this before it invites
   * anybody to resume.
   */
  readonly heldByOpenWork: boolean;
}

/** Whether a run this turn started is still on its way, and whether that could be read. */
type DispatchComing = "coming" | "gone" | "unknown";

/**
 * Whether the thread asks for a run that has not taken it up yet (#1105, #1122).
 *
 * The thread half is `holder`: `machine` means the newest word is a request nothing has
 * claimed — the machinery's own ask, or a person's command, and in either case a run is
 * what answers it. What decides whether one is really coming is the run listing: a live
 * run for the node is the dispatch arriving. Neither "not yet registered" nor "died
 * before it started" is readable from the thread, so an unreadable listing holds.
 */
function dispatchComing(standing: ThreadStanding): DispatchComing {
  // A thread nobody could read names no request and no absence of one.
  if (!standing.readable) return "unknown";
  // Somebody has taken it up (a claim is open), or nothing asks at all.
  if (standing.holder !== "machine") return "gone";
  const liveness = standing.runLiveness;
  // A path that did not ask: "nothing is coming" is the documented answer for it, and it
  // is the direction that hands the node back rather than holding it on a read nobody made.
  if (liveness === undefined) return "gone";
  if (!liveness.node.read) return "unknown";
  return liveness.node.live ? "coming" : "gone";
}

/**
 * Whether the head carries a required check that has not landed (#937, #1122).
 *
 * The old answer was the blocker kinds the run's own readiness call reported, which was a
 * fact about what the run asked. This is the pull request's own record: a workflow run
 * still going on the head, a required context the commit carries nothing of, or a check
 * still pending — any of those means the verdict has not landed. A FAILING check is a
 * decision rather than a wait, and hands back: waiting cannot change it.
 *
 * `not-asked` is the issue node, which has no head of its own to wait for.
 */
type ChecksStanding = "waiting" | "settled" | "unread" | "not-asked";

function checksStanding(standing: ThreadStanding, isPullRequest: boolean): ChecksStanding {
  // A failed thread read says nothing about the head of a node that has none; the issue
  // falls to the park a failed read already leaves it (`PARK_COLLECTION_MINUTES` recovers).
  if (!isPullRequest) return "not-asked";
  if (!standing.readable) return "unread";
  const merge = standing.mergeSignals;
  if (merge === undefined) return "not-asked";
  if (!merge.read) return "unread";
  return checksOf(merge.signals);
}

/**
 * Whether a required check on the head is failing, whatever else is running on it.
 *
 * Its own question because `checksStanding` answers `waiting` as soon as anything runs on
 * the head, and a hand-off written over a red check must not be held for that (#2211).
 */
function hasRedRequired(standing: ThreadStanding): boolean {
  if (!standing.readable || !standing.mergeSignals?.read) return false;
  return anyRed(standing.mergeSignals.signals);
}

function requiredStandings(signals: MergeStanding): readonly CheckStanding[] {
  // Per CONTEXT, never by count: `checks` is every name the head carries a run of, so a
  // green check nobody requires would stand in for an absent required one under a length
  // comparison (#1145 review). `delivery`'s `explainRequiredChecks` asks the same question
  // of the same list, through `standingFor`.
  return signals.requiredChecks.map((context) => standingFor(signals.checks, context));
}

function anyRed(signals: MergeStanding): boolean {
  return requiredStandings(signals).some((check) => check.standing === "failing");
}

function checksOf(signals: MergeStanding): ChecksStanding {
  // Something is running on the head: its verdict has not landed, whatever the check
  // runs so far say — which is also how a required context that has not registered yet
  // reads (`domain/delivery/merge-readiness.ts` makes the same distinction).
  if (signals.activeRuns.length > 0) return "waiting";
  const required = requiredStandings(signals);
  // A red required check is a defect to return, not a wait: no validation changes it.
  if (anyRed(signals)) return "settled";
  // A required context with nothing standing for it, still running, or concluded green in
  // a mirror CI's own run of the name has since contradicted: all three are answered by
  // another validation of the same head, which is what `arm_checks` starts. The stale case
  // is already here, because only a verdict that is not `passing` can be stale
  // (`delivery/standing-verdict.ts`), so it is not a field this read needs.
  return required.some((check) => check.standing !== "passing") ? "waiting" : "settled";
}

/**
 * What stands for one required context, in `delivery`'s own rule — a context nothing has
 * run is `absent`, and a name with several runs is judged by the one `standingVerdict` kept.
 */
function standingFor(checks: readonly CheckStanding[], context: string): CheckStanding {
  return checks.find((check) => check.name === context) ?? { name: context, standing: "absent" };
}

/**
 * How this turn ended, from the thread as it stands at this call.
 *
 * One fold, because two writers need the same answer: `post-result-comment.ts` writes it
 * onto the thread, and `decide-turn-ending.ts` takes the label and the dispatch from it.
 * They run in separate processes with the comment between them, so each asks this of its
 * own read — the comment's `atomaton:ended` and the label then name one ending, which is
 * what the two step-output readings could not guarantee (#1105).
 */
export function endingFromStanding(standing: ThreadStanding, word: RunWord): StandingEnding {
  const dispatch = dispatchComing(standing);
  const openUnder = openUnderOf(standing);
  const checks = checksStanding(standing, word.isPullRequest);
  return {
    chainContinues: dispatch !== "gone",
    ending: endingOf({
      succeeded: word.succeeded,
      endedBecause: word.endedBecause,
      loopLimitReached: word.loopLimitReached,
      chainContinues: dispatch === "coming",
      chainContinuesUnread: dispatch === "unknown",
      ...openUnder,
      directive: word.directive,
      reported: word.reported,
      checksNotLanded: checks === "waiting",
      checksUnread: checks === "unread",
      checksRed: hasRedRequired(standing),
      // The record a merge leaves is the node's closure. A merge and a close without one
      // read alike here, and they answer this signal alike: what it says is that this
      // turn's judgement landed, so nothing is waiting for a check.
      ...(standing.readable && standing.nodeClosed ? { merged: true } : {}),
    }),
    heldByOpenWork: workOpenUnder(openUnder),
  };
}

/**
 * The park's signal, off the standing's own read of the issue tree (#1118, #1278).
 *
 * The same thing the reader this replaces counted (`issue-links.ts`'s `openUnderOf`) —
 * children AND pull requests — narrowed to the ones something is already coming for. A
 * leaf issue has no children, and the park a `create_pr` leaves is the pull request it
 * opened: counting only children released the node mid-review, and the `done` this turn
 * then wrote cancelled the `waiting` the tool had posted (#1145 review). So an open pull
 * request still counts, because `create_pr` dispatched its validation.
 *
 * What does NOT count is an open child nobody started: no run is coming for it and no
 * aggregation re-invocation fires, so it held the node for a turn that could never come.
 * `childStillWorking` is that predicate, shared with the aggregation gate
 * (`adapters/github/sibling-check.ts`) so the two cannot answer it differently. This is
 * the intended change of behaviour (#1277): a parent whose launched children have all
 * finished, with only unlaunched ones still open, now ends ordinarily and the completion
 * mention asks a person, where it used to park in silence.
 *
 * A path that did not ask reads "nothing known open", the direction that cannot leave a
 * guard held on a read nobody made. A read that failed is `openUnderUnread` instead, and
 * parks: releasing a node whose subtree may be working is the one error nothing collects.
 */
function openUnderOf(standing: ThreadStanding): { launchedOpenUnder?: number; openUnderUnread?: boolean } {
  if (!standing.readable) return { openUnderUnread: true };
  const siblings = standing.siblings;
  if (siblings === undefined) return {};
  if (!siblings.read) return { openUnderUnread: true };
  const pullRequests = siblings.pullRequests.filter((linked) => linked.state === "open").length;
  const working = siblings.children.filter(
    (child) => child.state === "open" && childStillWorking(child),
  ).length;
  return { launchedOpenUnder: pullRequests + working };
}
