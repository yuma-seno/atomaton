/**
 * turn.ts — how one agent's attempt on one node ended, and what follows from it.
 *
 * A **turn** is one agent advancing one node: the unit the rest of this domain is
 * written in terms of, and until this module the one it could not name. Its ending
 * existed as six loose signals that three different places each derived their own
 * answer from — one of them in GitHub Actions expression syntax, where nothing
 * could test it.
 *
 * ## What this replaces
 *
 * `domain/work/serialization-guard.ts` held one of those answers, and its header
 * recorded the same defect one level down: before it existed, the rule was
 * "a string-concatenated GitHub Actions `if:` expression inside
 * atomaton-runner.wac.ts (`REMOVE_LABEL_GUARD`) -- untestable, unnamed, and only
 * readable by parsing bash-adjacent expression syntax."
 *
 * That was fixed for the guard and not for its neighbour. `DISPATCH_NEXT_GUARD`
 * stood thirty lines below the step that asked the domain, deciding *does the chain
 * continue* from four of the same six signals, as an expression — and
 * `docs/concepts/how-it-works.md` forbids exactly
 * that, in a paragraph the expression sat beside.
 *
 * So the signals are read once, into a name, and every question is asked of the
 * name.
 *
 * ## Why these ten endings
 *
 * Each is a different sentence a person says about a run that has stopped, and that
 * is the test applied: not "which flags were set" but "what would you tell somebody
 * who asked what happened".
 *
 * Each sentence names two things — where the node's turn went (an agent, the machinery,
 * or a person) and why it moved — and that pair is what the first line of every variant
 * below is. The `atomaton:ended` verb and the thread's `TurnEvent` say the same pair
 * more coarsely; `docs/reference/glossary.md` holds the three layers against each other in one
 * table, so that a situation nobody has seen yet arrives as a row there rather than as
 * another word for hand-over.
 *
 * `control-commands.ts` argued the hard part already — a stop is not a state of its
 * own, because "a stopped run has ended and handed back to a person, which is the
 * same terminal state as an agent that finished its turn, ran out of time, or hit
 * the chain's limit". Same terminal state, different sentences; they are told apart
 * here and treated alike by the guard, which is what that argument asks for.
 */

import type { Addressee } from "./addressee.ts";

/** Who a turn named to run next. Always on the same node: a directive hands the node over, it does not move the work. */
export interface NextTurn {
  /**
   * The destination, already resolved against the roster.
   *
   * It was a bare `string`, which is how a name nobody can start reached the
   * dispatch step: `next` was built from whatever the closing line said, and the
   * reader that started the run was the first place the name was checked. The value
   * is now an `Addressee` — `domain/work/addressee.ts` — so a turn cannot name a
   * destination that does not exist.
   */
  readonly agent: Addressee;
}

/**
 * How a turn ended: where the node's turn went, and why it moved.
 *
 * `spent` and `chain-over` are two different ceilings and are named apart because a
 * person goes and looks at different things: the first is this run reaching the
 * limit set on it, the second is a chain of runs going on too long without getting
 * anywhere. They were one `if:` condition away from being reported as each other.
 *
 * `no-report` and `finished` are the same split one level further in. `finished` used
 * to be the bottom of this list in the sense of "none of the above", and was then read
 * as "completed" by everything downstream. It is not the same sentence: "it is done"
 * and "it ended and never said a word" are what a person would tell you about two very
 * different runs.
 */
export type Ending =
  /** Destination: a person. Why: the run itself did not complete, so nothing below it is known. */
  | "failed"
  /**
   * Destination: a person. Why: the repetition circuit breaker fired — the model got
   * stuck repeating itself and the completion was cut off.
   *
   * Named apart from `failed` because it is the one failure a person can act on. A
   * provider that hung up is nothing to look at; a run that looped is a run whose
   * turn can be asked again, and the person deciding whether to retry wants to know
   * which of the two they have.
   */
  | "looped"
  /** Destination: a person. Why: a person asked it to stop, and it did. */
  | "stopped"
  /** Destination: a person. Why: it reached the limit set on this run. */
  | "spent"
  /**
   * Destination: a person. Why: the chain of runs reached ITS limit, so the successor
   * the run named is refused rather than started.
   */
  | "chain-over"
  /**
   * Destination: an agent. Why: work continues ON THIS NODE — it named the next agent,
   * and that agent runs here.
   *
   * Deliberately not "a run started somewhere". A tool call that dispatches onto
   * ANOTHER node — a merged pull request re-invoking the issue it delivers — starts a
   * run that answers nothing on this node, and writing that as a hand-off leaves the
   * node permanently promising a successor nobody will send (#449). What that run did
   * is `TurnEnding.continues`.
   */
  | "handed-off"
  /**
   * Destination: the machinery. Why: work is still under way UNDER this node — a child a
   * run was started on, or a pull request — so the node is held rather than handed back,
   * and the collection of that work is what calls the node again.
   *
   * Read off the thread's own links (`openUnderOf`), not off what the run did
   * (#1118). It used to mean "the run ended inside a child-starting call", derived
   * from the ops log's `dispatch-elsewhere`; that is a fact about the run's path
   * rather than about the node, and a run that starts something under its node and
   * then names its successor satisfies both. The log then said parked while the
   * thread said hand-off, and the dispatch the run asked for was dropped (#1105).
   * What makes a node wait is work still under way beneath it — the same fact
   * `stale-lock.ts`'s `lockVerdict` reads for a thread that says it is waiting.
   *
   * "Still under way" is the whole of it (#1278): a child nobody started collects
   * nothing, so it parks nothing — that parent ends ordinarily and a person is asked.
   *
   * Named apart from `handed-off` because the two hold the node differently: a
   * hand-off moves this node to the next agent, while a park leaves it held by
   * this run's own machinery until the children finish — the label stays on
   * (`shouldReleaseGuard`), and the aggregation re-invocation is the collection
   * of the parked turn, not a new one. See `domain/work/thread.ts`'s `waiting`.
   */
  | "parked"
  /**
   * Destination: the machinery. Why: the merge this turn was asked to make is held by
   * required checks that have not landed — or by an answer nobody could read — and the
   * turn ended without delivering a verdict, so the validation the ending armed reads
   * the head again and its verdict calls the same agent.
   *
   * `parked`'s sibling (#937). A park waits on work UNDER the node; this waits on a
   * check run on the node's own head, which the machinery is holding the ticket to
   * collect: one Validate PR dispatch was armed when the turn ended.
   *
   * The two conditions are both required, and both are read rather than guessed. The
   * head carries a required check that has not landed (`checksNotLanded`), or that state
   * could not be read at all (`checksUnread`, #947) — the same "nobody knows yet" from
   * the other side, and one a `false` would have written as "the merge is ready". Both
   * are read off the node's own record at the moment of the ending (#1122), not off what
   * the run happened to ask. And the run delivered no judgement of its own — no directive
   * (`next` below is what a hand-off is), no merge. A reviewer that returned findings,
   * merged, or handed the work on has answered; nothing here is waiting for a check.
   *
   * The guard is held, exactly as for `parked` and `handed-off`: the node is still
   * somebody's, and `atomaton/waiting-for-person` would say the opposite.
   */
  | "awaiting-checks"
  /**
   * Destination: a person. Why: it ran to an ordinary end and left no report — a last
   * turn of tool calls and no words.
   *
   * Named so it cannot be read as a success, because it was being read as one.
   * Measured over 396 stored sessions: 39 ended without a line of closing text, and
   * three of those the core itself called `completed` — 313, 173 and 110 tool calls,
   * nothing said, recorded as work done. Nothing was wrong with the record; the
   * vocabulary had no word for it, so it fell into `finished` with the runs that
   * really had finished.
   */
  | "no-report"
  /**
   * Destination: a person. Why: it is done, it said so, and nothing follows.
   *
   * A run this turn started elsewhere, still on its way (`continues`), does not
   * change the destination: the run is real and it is not on this node.
   */
  | "finished";

export interface TurnEnding {
  readonly ended: Ending;
  /**
   * Who it named, when it named anybody.
   *
   * Present on `handed-off`, where it is dispatched, and on `chain-over`, where it
   * is not — the name is what the notice tells a person was about to happen. Absent
   * on a hand-off that a tool call already started, which needs no dispatch because
   * the run is already going.
   */
  readonly next?: NextTurn;
  /**
   * On `handed-off`: the request waits for the checks of this commit (`when=checks@<sha>`)
   * and is not dispatched by the ending. Present exactly when the run pushed and the work
   * is not merged; absent means the request has no condition and is dispatched now.
   */
  readonly checksSha?: string;
  /**
   * A run this turn started has not been taken up yet, so "nothing runs next" is
   * not true even though this node has handed back.
   *
   * Its own signal rather than an ending (#449). The two facts are different
   * questions and one word for both wrote a lie onto the thread: a merged pull
   * request re-invokes the issue it delivers, and calling that a hand-off said
   * "the next agent runs HERE", which nothing was ever going to do — so every
   * reader of `atomaton:ended=handoff` treated the merged pull request as a node
   * with work in flight, forever.
   *
   * So `ended` says what became of THIS node (it handed back — `finished`, or a
   * person was fetched), and this says what happened elsewhere. Read by exactly the
   * two consumers that need it: `shouldReleaseGuard` (the dispatch's own label
   * behaviour is unchanged) and `completion-mention.ts` (a started run still
   * silences the "no agent will run next" sentence).
   *
   * Also set when the dispatch could not be READ (`TurnSignals.chainContinuesUnread`):
   * an unanswered question is not "nothing is coming", and the two readers above are
   * the ones that act, so both take the hold.
   */
  readonly continues?: true;
  /**
   * Work is open UNDER this node, whatever `ended` says (#1118).
   *
   * Usually the word says it too: work open under the node is what `parked` means.
   * This is for the endings decided ABOVE a park — a failure, a ceiling, the chain's
   * own limit — where the word is about what stopped the run or refused its hand-off
   * and says nothing about the subtree. The label still has to follow the work: a run
   * that hit the chain limit with a child running has not handed the node back, and
   * stamping `atomaton/waiting-for-person` says it has.
   *
   * Beside the word rather than a word of its own, for the reason `continues` is: the
   * two are different questions and one word for both is how a thread ends up
   * promising something nobody sends. Read by `shouldReleaseGuard` and by the step that
   * posts the chain limit's notice.
   */
  readonly openUnder?: true;
}

/** The raw signals a finished run leaves behind, as the workflow reads them. */
export interface TurnSignals {
  /**
   * The commit this run pushed, as `commit_and_push` recorded it; absent when it pushed
   * nothing. Never the API's head: that read can still show the commit before the push.
   */
  pushedSha?: string;
  /** Did the agent step complete, as opposed to crashing or being skipped? */
  succeeded: boolean;
  /**
   * How the CORE says the run ended: `completed`, `iterations`, `runtime`,
   * `stopped`, `loop`, `context_limit`, or `failed`.
   *
   * Its word, not a translation of it. `atoma` classifies its own ending and
   * records it in the session; `read-run-ending.ts` reads that back. This was two
   * booleans, `limitReached` and `stopRequested`, inferred outside the run from an
   * exit code and whether a file existed — a guess that collapsed two different
   * ceilings into one and raced the watcher writing the file.
   *
   * An unrecognised word lands on `finished`, which is the same place `completed`
   * lands. A core that grows another ending should be read as having finished
   * rather than as having failed, until somebody here decides what it means.
   */
  endedBecause: string;
  /** The cross-run chain reached its own limit. */
  loopLimitReached: boolean;
  /**
   * A run this turn started is still on its way, as the thread says.
   *
   * Read from the canonical standing (#1122): the thread asks and nobody has taken it up
   * — the machinery's turn — and the run infrastructure lists a run for the node that has
   * not finished. It used to be the ops log's `"op":"dispatch"`, then a step of its own
   * reading the node's newest unclaimed ask; both are facts beside the thread rather than
   * in it, and `domain/work/turn-standing.ts` is where the standing becomes this
   * signal now.
   */
  chainContinues: boolean;
  /**
   * The dispatch check could not be made: the thread, or the run listing behind it,
   * could not be read.
   *
   * Its own signal for the reason `checksUnread` is one — "a run is coming" and
   * "nobody could tell" must not arrive as the same `false` — and it holds: the
   * label stays and the person is told nothing about nothing running. The hold is
   * the label's only, and it lasts until the node is read again; the same grace that
   * decides a stranded ask (`ASK_RUN_GRACE_MINUTES`) decides that read, so a
   * dispatch that really died is released rather than held forever.
   */
  chainContinuesUnread?: boolean;
  /**
   * How many things under this node are already work under way — children a run was
   * started on that have neither reported nor merged, and pull requests this node opened
   * (#1278).
   *
   * The park's whole signal. It is read rather than inferred, and read from the same
   * account of the node the guard asks about a `waiting` thread, so the two cannot
   * describe one node differently. A pull request counts because `create_pr` opened it and
   * dispatched its validation: something is already coming for it.
   *
   * An open child NOBODY STARTED is deliberately not counted. A later phase of a plan sits
   * unlaunched until the phase before it finishes, so nothing collects it — no run is
   * coming and no aggregation re-invocation fires — and parking on it held the node for a
   * turn that could not come, silently, with no mention either (#1277's measurement). That
   * parent ends ordinarily instead, and the completion mention asks a person.
   *
   * Optional, and absent means "nothing known open" — which is the answer for every
   * caller that predates the park concept, and the same answer those runs deserve.
   * A read that FAILED is not this: it is `openUnderUnread` beside it.
   */
  launchedOpenUnder?: number;
  /**
   * The links could not be read, so nobody knows whether work is open under this node.
   *
   * Its own signal for the reason `checksUnread` is one: an empty count and a
   * count of zero would otherwise be the same number, and they are opposite answers.
   * The turn is parked on it — the node is held rather than released under work that
   * may be running, which is `lockVerdict`'s `undetermined` said the other way round
   * — and a park nothing collects is released by `PARK_COLLECTION_MINUTES`.
   */
  openUnderUnread?: boolean;
  /**
   * The head's required checks have not landed, read off the thread's own record of the
   * pull request at the moment the ending was decided (#1122).
   *
   * It used to be the blocker KINDS the run's own `check_merge_readiness` answer
   * reported, read out of the run's ops log — a fact about what the run asked, in place
   * of the fact the question is about. A check that has not landed is a state of the
   * node, and the node's record says it whether or not the run asked.
   */
  checksNotLanded?: boolean;
  /**
   * That state could not be read at all (#947, #1122).
   *
   * Its own signal rather than folded into `checksNotLanded`: "a check is still
   * coming" and "nobody could tell" are opposite answers that decide the same ending
   * from opposite premises, and a `false` there would say the merge is ready.
   */
  checksUnread?: boolean;
  /**
   * Whether the turn carried out a merge, as the node's own state says it did.
   *
   * Beside the checks rather than derived from them: a reviewer told a check had not
   * landed and that merged once it had did deliver its judgement — and what the head's
   * checks say belongs to the state before it did. Read off the node's closure, which
   * is the record the merge left, not off the run's own account of itself (#1122).
   */
  merged?: boolean;
  /**
   * The agent the closing line named to go next, resolved against the roster — or
   * absent when it named nobody, which is the ordinary case.
   *
   * Resolved where the text became a value, not here: this module is pure, and a
   * name that had to be looked up (or silently dropped) after the fact is what
   * `domain/work/addressee.ts` exists to end.
   */
  directive?: Addressee;
  /**
   * Did the run leave a report — did the last thing it said have words in it?
   *
   * An observation, not a claim the agent makes about itself. The session records
   * every message; the last assistant message either carries text or carries only
   * tool calls, and nothing has to be asked or trusted to tell which.
   *
   * The last one rather than any one, because this repository has already measured
   * what an earlier message is worth: these agents write prose exactly once, in their
   * final turn (450 assistant turns with 1 carrying text; 204 with 1; 200 with 0).
   * A sentence from the middle of the work is not a report, and
   * `post-result-comment.ts` labels one as such when it shows it.
   *
   * Read by `read-run-ending.ts`, from the same session it reads `endedBecause` out
   * of, so the two facts about one run come from one file at one moment.
   */
  reported: boolean;
}

/**
 * Read the signals into the one name.
 *
 * The order is the precedence, and it reads downward from "we know least" to "we
 * know most": a run that did not complete tells us nothing about what it intended,
 * so nothing below it is consulted.
 *
 * `stopped` and `spent` are one field now and cannot both hold. They were two
 * booleans guessed from outside, where they could.
 *
 * `spent` covers the core's ceilings -- `iterations`, `runtime` and
 * `context_limit` -- because the decisions below turn on the same answer for any of
 * them: the turn ended without anybody choosing to end it, and nothing it planned
 * will run. Which ceiling is a sentence rather than a decision, so it stays on the
 * word and is read by whatever writes that sentence -- see the result comment.
 * `context_limit` is a ceiling on the model's input rather than on the run's own
 * time or churn, and it is the one a person can often clear by re-scoping or by
 * raising the window.
 *
 * `no-report` sits BELOW `handed-off` on purpose, and that placement is most of what
 * makes it usable. A run that ends by calling `create_pr`, `launch_sub_agent` or
 * `request_close_issue` gets no further turn — atoma's loop stops the moment the tool
 * returns — so "the last thing it said" is that tool call. Asked before the hand-off,
 * this would label every one of those as having reported nothing. Asked after, it is
 * left with exactly the runs where nothing continues AND nothing was said.
 */
export function endingOf(signals: TurnSignals): TurnEnding {
  const next = signals.directive === undefined ? undefined : { agent: signals.directive };
  // Asked once, because two things follow from it and they must not disagree: the park
  // is this fact, and the endings decided above a park carry it so the label can still
  // follow the work (#1118).
  const held = workOpenUnder(signals) ? ({ openUnder: true } as const) : {};
  // A run on its way, or nobody able to say whether one is. Both hold, for the same
  // reason `openUnderUnread` parks: an unanswered question is not the answer "nothing is
  // coming", and the cost of the two errors is not the same — holding a node nobody is
  // coming to costs a label, releasing the one a dispatch is about to take removes what
  // the run would have been handed.
  const stillComing = signals.chainContinues || signals.chainContinuesUnread === true;

  if (!signals.succeeded || signals.endedBecause === "failed") return { ended: "failed", ...held };
  if (signals.endedBecause === "loop") return { ended: "looped", ...held };
  if (signals.endedBecause === "stopped") return { ended: "stopped", ...held };
  if (
    signals.endedBecause === "iterations" ||
    signals.endedBecause === "runtime" ||
    signals.endedBecause === "context_limit"
  )
    return { ended: "spent", ...held };
  // The chain's own ceiling is decided before the hand-off because it is about the
  // hand-off: the limit is what refuses the name below, and a turn reported as
  // `handed-off` would dispatch past it.
  if (signals.loopLimitReached)
    return { ended: "chain-over", ...(next ? { next } : {}), ...held };
  // A directive is a hand-off: the agent it names runs on THIS node, so the node is
  // still somebody's and the thread must say so.
  //
  // It outranks a park (#1118). A park's premise is that the children are already
  // running and nothing on this node is going to speak for it; a directive is the
  // run's last word on this node, written after those children were started, and it
  // says somebody is coming here next. The successor collects what the children
  // report, so the node is that successor's and not the machinery's — which is what
  // makes the dispatch below it the right thing to send rather than a second run
  // stacked on a held node.
  //
  // A hand-off written after a push is always conditioned on that commit's checks
  // (`checksSha`), whatever the head's checks look like at this instant: the moment's read
  // raced the push (#1872), and a condition written from it was wrong whenever the API
  // still showed the commit before. A conditioned request is not dispatched here
  // (`nextToDispatch`); the validation of that sha starts it.
  //
  // Not once the work is merged: nothing is left to check.
  if (next)
    return {
      ended: "handed-off",
      next,
      ...(signals.pushedSha !== undefined && !signals.merged ? { checksSha: signals.pushedSha } : {}),
      ...(stillComing ? { continues: true as const } : {}),
    };
  // A park is read from the thread, not from this run's path (#1118): work is open
  // under this node. It beats every ordinary ending below, because that work is
  // running under the node and the aggregation re-invocation is what collects the
  // turn. An unreadable read is parked too, deliberately: releasing a node whose
  // subtree may be working is the one error nothing recovers from, while a park
  // nothing collects is released by `PARK_COLLECTION_MINUTES` (`stale-lock.ts`).
  if (workOpenUnder(signals)) return { ended: "parked" };
  // A dispatch somewhere else is not a hand-off either (#449). The two were one
  // branch: a merged pull request re-invokes the issue it delivers, a run there is on
  // its way, and filing it as `handed-off` wrote "the next agent runs here" onto a
  // thread where nothing ever would. `finished` is what happened to THIS node — it
  // handed back — and `continues` carries the other fact to the two readers of it.
  const continues = stillComing ? ({ continues: true } as const) : {};
  // Below the hand-off, deliberately: a directive IS a judgement delivered, so a turn
  // that named somebody has answered and is not waiting on a check. Below the chain
  // limit too — that refusal is a sentence a person reads, and the check it might also
  // have been waiting for is no longer what holds the node.
  //
  // `checksUnread` is the same sentence from the other side (#947): the head's checks
  // could not be read, so there is no standing to compare, and `false` there would read
  // as "the merge is ready" — the opposite of what happened. The ball goes to the
  // validation the machinery arms, which reads it again.
  if (!signals.merged && (signals.checksUnread === true || signals.checksNotLanded === true))
    return { ended: "awaiting-checks", ...continues };
  if (!signals.reported) return { ended: "no-report", ...continues };
  return { ended: "finished", ...continues };
}

/**
 * Whether the at-most-one-turn-per-node guard should be released.
 *
 * Three endings hold it. `handed-off` is work actively going on THIS node, possibly
 * after the run that held it stopped. `parked` is work going on UNDER this node —
 * something is still open under it, and the aggregation re-invocation is what
 * continues the turn (#208). `awaiting-checks` is the machinery holding the node
 * for a check it armed a validation for — or for a readiness answer nobody could read,
 * which the same validation reads again (#947): the turn is not over, and a person is
 * not the one who will take it next. Every other ending has handed back — to a person,
 * or to nobody — and a node nothing is working on must not stay locked.
 *
 * `continues` holds it too, and that arm is deliberately the same answer as before
 * #449 rather than a new opinion: a run this one started is a run somebody has to
 * account for, and the label's own moving is not what that issue was about. What
 * changed is only what the THREAD says — the ending is `finished`, so a merged pull
 * request stops promising a successor — while the label behaviour the aggregation
 * and the release rule already depend on is untouched.
 *
 * The mechanism that enacts this is the `atomaton/in-progress` label, in
 * `entrypoints/machinery/manage-turn-labels.ts`. It is deliberately not named
 * here: the rule is about turns and the label is one way to persist it.
 */
export function shouldReleaseGuard(ending: TurnEnding): boolean {
  // Work open under the node comes first, whatever the word says (#1118). It is the
  // whole answer for a park, and for the endings decided above one — the chain's limit,
  // a failure, a spent ceiling — the word is about what stopped the run and the label
  // is about what is still going on under it. A person is told about those endings by
  // the mention, which this does not silence; what it withholds is the claim that the
  // node is free.
  if (ending.openUnder === true) return false;
  if (ending.continues === true) return false;
  return ending.ended !== "handed-off" && ending.ended !== "parked" && ending.ended !== "awaiting-checks";
}

/**
 * Whether work is open UNDER this node that something is already coming for.
 *
 * One derivation, because three readers need the same answer: the park (`endingOf`),
 * the label (`shouldReleaseGuard`, through the ending's `openUnder`), and the chain
 * limit's notice, which must not tell a person to start what a running child will
 * collect (`entrypoints/machinery/decide-turn-ending.ts`). An unreadable read is held
 * too — see `TurnSignals.openUnderUnread` for why that direction and not the other.
 *
 * The count is `launchedOpenUnder`, so a child nobody started does not hold the node
 * (#1278): nothing collects that child, so the parent hands back and the completion
 * mention asks a person instead of the node waiting in silence (#1277).
 */
export function workOpenUnder(
  signals: Pick<TurnSignals, "launchedOpenUnder" | "openUnderUnread">,
): boolean {
  return signals.openUnderUnread === true || (signals.launchedOpenUnder ?? 0) > 0;
}

/**
 * Whether the machinery still has to arm the wait for this turn.
 *
 * The ending does not dispatch the recovery itself: the runner's release step
 * dispatches one Validate PR for it, and the wait lives in that run. One arm per
 * ending, which is this predicate's whole content — a step runs once per run, so
 * "armed once" is a property of the shape rather than of a flag.
 *
 * The ending covers both shapes of "not known yet": a check that has not landed, and a
 * readiness read that failed (#947). Both are settled by one validation of the same
 * head — a check that lands, and a re-read of the answer nobody could read.
 *
 * It is deliberately NOT suppressed by an earlier dispatch. `check_merge_readiness`
 * starts a validation itself for a required check that has never run
 * (`needsCiDispatch`), and that dispatch carries no ask of its own — so the verdict's
 * dispatch answers whatever the pull request's thread still asks for (#1230). Two runs
 * in `atomaton-validate-<number>` cancel each other on that group, so arming over the
 * earlier one costs a cancelled start and is the only way the wait ends with a dispatch
 * that can actually deliver (#937 review).
 *
 * What the arm no longer does is call the parked agent back by itself (#1402). A call is
 * made once, so the body's `/<agent>` line is spent by the first dispatch that served it,
 * and the validating verdict starts only what a COMMENT asks for: green ends the wait,
 * writes the verdict and the mirror, and — where nobody stands in the thread — hands the
 * pull request to a person, with the park written off (#1347). The recovery is still
 * worth arming, because that green verdict is the record and the check, and because a
 * thread that does carry a call routes it.
 */
export function armsChecksWait(ending: TurnEnding): boolean {
  return ending.ended === "awaiting-checks";
}

/** Who to start now, when this turn handed off to somebody and the chain may continue. */
export function nextToDispatch(ending: TurnEnding): NextTurn | undefined {
  return ending.ended === "handed-off" && ending.checksSha === undefined ? ending.next : undefined;
}

/**
 * Who this turn named, when the chain's own limit is what stops them running.
 *
 * Separate from `nextToDispatch` because the two are what a person reads the
 * difference between: one is a hand-off that happened, the other is a hand-off that
 * was refused and is now somebody's to take by hand.
 */
export function refusedByChainLimit(ending: TurnEnding): NextTurn | undefined {
  return ending.ended === "chain-over" ? ending.next : undefined;
}
