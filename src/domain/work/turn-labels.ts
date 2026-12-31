/**
 * turn-labels.ts — the turn labels a node should wear, projected from the thread (#1122
 * group 3).
 *
 * ## The question
 *
 * The two turn labels are complements: `atomaton/in-progress` says work is in flight
 * under the node, `atomaton/waiting-for-person` says the turn came back to a person, and
 * a closed node wears neither (#352). They were moved at many entrances, and each
 * entrance decided for itself — mostly from what its own step had published: the runner
 * released on two of its own outputs, an expiry moved them on its verdict, a
 * watch moved them on its idea of what a dead run left. A decision made that way is about
 * the run's bookkeeping, not about the node, and the two come apart in production:
 * `palm` #4 ended `ended=done` with the turn a person's and `atomaton/in-progress` still
 * on, and `atoma` #25 kept it after the run was over.
 *
 * So the labels copy one answer: `standNode`'s (`labelPhase`). The labels the node is wearing
 * now are deliberately NOT an input: a projection that read them would be describing the
 * state it is supposed to correct.
 *
 * ## The act, and why it is the caller's
 *
 * `reconciling` is the copy proper: nothing in it comes from the caller but the node. The
 * acts that name a side are there for the moment a caller has just written its own word and
 * a read may not show it yet: a run that has just claimed reads a thread that may still say
 * the ask is unclaimed, and an expiry that has just posted its notice reads a thread whose
 * newest word is still the run it is answering.
 *
 * `closing` is the close-event strip: the caller's event IS the closure, and the caller
 * still reads the node open-or-closed just before the write (`restandWear`, #352), because
 * that read has to be the one made at the write.
 *
 * ## What the projection leaves to the applier
 *
 * The phase, and only the phase. Turning it into two `gh issue edit` calls, and the
 * closed-node bend for the phases that bring their own side (#352), stay in
 * `applyTurnLabels` — the one function every writer already calls, and the one that
 * verifies the move landed (#1125).
 */
import { restartDecision, type RestartFacts } from "./patrol-restart.ts";
import { openUnder, type ThreadStanding } from "./thread-standing.ts";
import type { Due, Standing, Turn } from "./node-standing.ts";

/**
 * Which of the five states the node's labels should show. `untouched` is an open node no
 * run was ever asked to take: no turn label belongs on it, and unlike `closed` it is
 * applied to an open node. `waiting-for-retry` is a stopped turn the patrol will restart
 * by itself: it is nobody's to act on, so it is neither `running` nor `with-person`.
 */
export type TurnLabelPhase = "running" | "with-person" | "waiting-for-retry" | "closed" | "untouched";

/**
 * What the caller is doing at the moment it asks.
 *
 * The identity half: the thread says whose the ball has been, and this says which side of
 * the turn the caller stands on. See the header for why the acts besides `reconciling`
 * cannot be dropped.
 */
export type TurnLabelAct =
  /** A run took the turn: its claim may be newer than anything a read has seen yet. */
  | "taking"
  /** The caller is handing the turn back: the word it just wrote may not be read yet. */
  | "giving-back"
  /** Nothing but the thread speaks: the labels copy `standNode`'s answer (`labelPhase`). */
  | "reconciling"
  /** The caller's own event is the node's close (#352). */
  | "closing";

/** The labels the node should wear, or why the projection will not say. */
export type TurnLabelMove =
  | {
      readonly write: true;
      readonly phase: TurnLabelPhase;
      readonly why: string;
    }
  | {
      readonly write: false;
      readonly why: string;
    };

/**
 * The labels for a caller that names its side of the turn. Pure: `standing` is what says
 * whether work is open under the node, and `undefined` is a path that made no read.
 */
export function projectTurnLabels(
  standing: ThreadStanding | undefined,
  act: Exclude<TurnLabelAct, "reconciling">,
): Extract<TurnLabelMove, { readonly write: true }> {
  switch (act) {
    case "closing":
      // The caller's event is the closure. Whether the node is still open at the write is
      // answered by the read handed to `applyTurnLabels` (#352): a strip on a node it says is open writes
      // nothing, and a close event's phase must not be talked out of by an older read.
      return { write: true, phase: "closed", why: "the node closed, so neither turn label belongs on it" };
    case "taking":
      // Not read off the thread: a run's claim is written immediately before this, and a
      // read taken now may not show it (see the header's "the act").
      return { write: true, phase: "running", why: "a run took the turn" };
    case "giving-back":
      // The caller's own word, like `taking`: the request it is answering may still read
      // as open on a thread that does not show its hand-back yet.
      return (
        heldByOpenWork(standing) ?? { write: true, phase: "with-person", why: "the caller is handing the turn to a person" }
      );
  }
}

/**
 * `standNode`'s answer, as labels.
 *
 * A `with-person` out of here is still to be passed through `projectTurnLabels(…,
 * "giving-back")` with the children read: work open under a node keeps it running (#1850,
 * #2060), and the caller reads them only then.
 */
export function labelPhase(args: {
  readonly open: boolean;
  readonly standing: Standing;
  /** The record of the same thread. */
  readonly thread: Extract<ThreadStanding, { readonly readable: true }>;
  /** A person was already told that nothing is coming. */
  readonly escalated: boolean;
  /** The caller knows the node is held (the patrol's waits). */
  readonly held?: boolean;
  /**
   * What `restartDecision` is asked about, when a request of this node is stopped. Not
   * called while the machinery holds the turn.
   */
  readonly retry?: (turn: Turn, due: Due) => RestartFacts | undefined;
}): TurnLabelMove {
  const { open, standing, thread, escalated } = args;
  const to = (phase: TurnLabelPhase, why: string): TurnLabelMove => ({ write: true, phase, why });
  if (!open) return to("closed", "the node closed (#352), so neither turn label belongs on it");
  if (standing.kind === "unreadable") return { write: false, why: `whose turn it is could not be read (${standing.why})` };
  // No turn event and no open claim: nothing ever started on this node, so its empty
  // thread's "person" is not a hand-back.
  if (thread.newestTurnEvent === undefined && thread.openClaim === undefined) {
    return to("untouched", "the thread holds no turn event, so Atomaton never started on this node");
  }
  const { turn, due } = standing;
  if (turn.holder === "person" && args.held === true) return to("running", "the turn is held, not handed to a person");
  // Not on the machinery's turn: a run is alive, or a newer request stands. The ending a
  // run wrote to ask for it would read as a hand-back of the request that run answered.
  const facts = turn.holder === "machine" ? undefined : args.retry?.(turn, due);
  if (facts !== undefined) {
    const decision = restartDecision(facts);
    return decision.action === "restart"
      ? to("waiting-for-retry", "the turn is stopped and the patrol will restart it")
      : to("with-person", `the patrol leaves it (${decision.why}), so the turn is a person's`);
  }
  if (turn.holder === "person") return to("with-person", "the turn is a person's");
  // A person was told nothing is coming, and no run says otherwise.
  if (escalated && turn.holder === "machine" && turn.on !== "run") return to("with-person", "a person was already told");
  return to("running", turn.holder === "child" ? "work is open under this node" : "the machinery holds the turn");
}

/**
 * The labels for a checks-wait expiry that could not answer the claim the park left open.
 *
 * Not `labelPhase`, though the question is the same: the expiry has already read the claim's
 * run, and `standNode` would read for itself on top of that. A run that could not be read
 * decides nothing.
 */
export function claimOpenLabels(standing: ThreadStanding): TurnLabelMove {
  if (standing.nodeClosed) return { write: true, phase: "closed", why: "the node closed (#352), so neither turn label belongs on it" };
  if (!standing.readable) return { write: false, why: "the thread could not be read, so nobody can say whose turn this is" };
  if (standing.holder === "machine") return { write: true, phase: "running", why: "a request stands that no run has claimed yet (#965)" };
  if (standing.holder === "agent") {
    const claim = standing.runLiveness?.claim;
    if (claim === undefined) return { write: false, why: "the standing carries no word on the run holding the turn" };
    if (!claim.read) return { write: false, why: `the run holding the turn could not be read (${claim.why})` };
    if (!claim.finished) return { write: true, phase: "running", why: "the run that claimed the turn is still running" };
  }
  const read = standing.request;
  const request = read?.read === true ? read.request : undefined;
  if (request?.state === "waiting" && request.to === "person") {
    return { write: true, phase: "with-person", why: "the open request is for a person" };
  }
  const held = heldByOpenWork(standing);
  if (held !== undefined) return held;
  // A hand-back written after the request outranks it: one that answers no ask (`answers=0`)
  // leaves the request reading as open, and the turn it gave away is a person's (#1872).
  const newest = standing.newestTurnEvent;
  const handedBackSince = newest?.event === "returned" && request !== undefined && newest.id > request.ask;
  if (newest?.event === "waiting") {
    return { write: true, phase: "running", why: "the newest ending waits on work the machinery will move" };
  }
  if (request?.state === "waiting" && !handedBackSince) {
    return { write: true, phase: "running", why: `the open request is for ${request.to}, not a person` };
  }
  return { write: true, phase: "with-person", why: "nothing is working on the node, so the turn is a person's" };
}

/**
 * Running while work is open under the node, unless the open request names a person: that
 * wait is a person's whatever else is open.
 */
function heldByOpenWork(standing: ThreadStanding | undefined): Extract<TurnLabelMove, { readonly write: true }> | undefined {
  if (standing?.readable !== true) return undefined;
  const request = standing.request?.read === true ? standing.request.request : undefined;
  if (request?.state === "waiting" && request.to === "person") return undefined;
  if (standing.siblings?.read !== true) return undefined;
  if ((standing.siblings.awaited?.length ?? 0) > 0) {
    return { write: true, phase: "running", why: "the turn is parked on an open environment issue, not on a person" };
  }
  if (openUnder(standing.siblings) === 0) return undefined;
  return { write: true, phase: "running", why: "work is still open under this node, so the turn waits on it, not on a person (#1850, #2060)" };
}
