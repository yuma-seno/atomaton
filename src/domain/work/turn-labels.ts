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
 * So the answer is one function over one read. `projectTurnLabels` takes the thread's
 * standing — the canonical read (#1066, extended by #1144) — and says which label the
 * node should be wearing. The labels the node is wearing now are deliberately NOT an
 * input: a projection that read them would be describing the state it is supposed to
 * correct.
 *
 * ## The act, and why it is the caller's
 *
 * `reconciling` is the projection proper: nothing in it comes from the caller but the
 * node, and the thread decides — the holder, and for a claimed turn the run
 * infrastructure's word on whether that run is still there (#1122's boundary: the thread
 * cannot answer it). The two acts that name a side are there for the moment a caller has
 * just written its own word and the thread may not show it yet: a run that has just
 * claimed reads a thread that may still say the ask is unclaimed, and an expiry that has
 * just posted its notice reads a thread whose newest word is still the run it is
 * answering. Waiting for the write to become visible would mean moving the label on a
 * later run's schedule; the act is the caller's identity in #1066's sense — who is
 * asking, and on which side of the turn — not a state it read.
 *
 * `closing` is the close-event strip: the caller's event IS the closure, and
 * `applyTurnLabels` still reads the node open-or-closed itself at the write (#352),
 * because that read has to be the one made at the write.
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
 * the turn the caller stands on. See the header for why the two acts besides
 * `reconciling` cannot be dropped.
 */
export type TurnLabelAct =
  /** A run took the turn: its claim may be newer than anything a read has seen yet. */
  | "taking"
  /** The thread names a claim, and the caller has established that its run is over. */
  | "claim-over"
  /** The caller is handing the turn back: the word it just wrote may not be read yet. */
  | "giving-back"
  /** Nothing but the thread speaks: the labels should say what it says. */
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
 * What labels the node should wear, from the thread as it stands and the caller's act.
 *
 * Pure: the standing is the whole of the node's read, and nothing here makes a read of
 * its own. `undefined` is a path that made no read — the acts that bring their own side
 * do not need one, and the reconciling act cannot answer without it.
 *
 * The three acts that name their side always have a phase to move to, which is what the
 * first overload says: a caller handing the turn back or stripping a closed node applies
 * the phase without a stand-down branch of its own.
 */
export function projectTurnLabels(
  standing: ThreadStanding | undefined,
  act: "taking" | "giving-back" | "closing",
): Extract<TurnLabelMove, { readonly write: true }>;
export function projectTurnLabels(
  standing: ThreadStanding | undefined,
  act: TurnLabelAct,
  retry?: RestartFacts,
): TurnLabelMove;
export function projectTurnLabels(
  standing: ThreadStanding | undefined,
  act: TurnLabelAct,
  retry?: RestartFacts,
): TurnLabelMove {
  switch (act) {
    case "closing":
      // The caller's event is the closure. Whether the node is still open at the write is
      // `applyTurnLabels`' own read (#352): a strip on a node the read says is open writes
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
    case "reconciling":
      return reconciled(standing, retry);
    case "claim-over":
      // The caller's word that the claim's run is over.
      return stopped(standing, retry) ?? handedToPerson(standing, "the run that claimed the turn has finished, so nothing is working");
  }
}

/**
 * The labels the thread alone asks for.
 *
 * `closed` first, because a closed node's turn is nobody's and the labels come off
 * whatever the rest of the thread says (#352). Then the holder, which is the one field
 * that answers whose the ball is: a person's is the release, the machinery's and an
 * agent's are work in flight.
 */
function reconciled(standing: ThreadStanding | undefined, retry: RestartFacts | undefined): TurnLabelMove {
  if (standing === undefined) {
    return { write: false, why: "no read of the thread stands behind this move" };
  }
  if (standing.nodeClosed) {
    return { write: true, phase: "closed", why: "the node closed (#352), so neither turn label belongs on it" };
  }
  if (!standing.readable) {
    return { write: false, why: "the thread could not be read, so nobody can say whose turn this is" };
  }
  // No turn event and no open claim: nothing ever started on this node, so its empty
  // thread's "person" holder is not a hand-back. Decided here, before the holder, so no
  // caller carries a condition of its own.
  if (standing.newestTurnEvent === undefined && standing.openClaim === undefined) {
    return { write: true, phase: "untouched", why: "the thread holds no turn event, so Atomaton never started on this node" };
  }
  switch (standing.holder) {
    case "machine":
      // An ask nobody has claimed is a run on its way (#965), so the work is still in
      // flight: this is also the state a hand-off ending leaves, which is why a chain
      // that continues keeps the guard without a step naming the ending to it.
      return (
        stopped(standing, retry) ?? {
          write: true,
          phase: "running",
          why: "a request stands that no run has claimed yet, so a run is on its way (#965)",
        }
      );
    case "person":
      return handedToPerson(standing, "the thread's newest word leaves the turn with a person");
    case "agent":
      return claimed(standing, retry);
  }
}

/**
 * Work in flight while the run that took the turn is there; otherwise the one rule.
 *
 * The claim is the thread's word and the run's life is the infrastructure's, which is the
 * one fact #1122 bounded: a run killed by its budget, a lost runner or a timeout leaves
 * its claim standing and no comment inside the run says so. `runLiveness` carries that
 * answer, and a read that was not asked for, or could not be made, decides nothing —
 * standing down is how a label is not moved over a state nobody measured.
 */
function claimed(standing: Extract<ThreadStanding, { readonly readable: true }>, retry: RestartFacts | undefined): TurnLabelMove {
  const liveness = standing.runLiveness;
  if (liveness === undefined) {
    return { write: false, why: "the standing carries no word on the run holding the turn, so nothing can be decided" };
  }
  const claim = liveness.claim;
  if (claim === undefined) {
    return { write: false, why: "the thread holds a claim this read could not name a run for" };
  }
  if (!claim.read) {
    return { write: false, why: `the run holding the turn could not be read (${claim.why})` };
  }
  if (!claim.finished) {
    return { write: true, phase: "running", why: "the run that claimed the turn is still running" };
  }
  // A run that ended `failure` without an ending is one the patrol restarts: the caller passes
  // `retry` for exactly that state, and `stopped` answers what the next pass will do.
  return (
    stopped(standing, retry) ??
    handedToPerson(standing, "the run that claimed the turn has finished, so nothing is working and the turn is a person's")
  );
}

/**
 * Whether a request nobody has claimed is waiting for the patrol's restart.
 *
 * `retry` is the caller's word that the request is stranded (no run can take it up, or the
 * run that claimed it ended `failure` with no ending) and carries what the patrol judges that
 * on. A claimed turn whose run is still running is not here. It is
 * judged by `restartDecision`, the function the patrol acts on, so the label says exactly
 * what the next pass will do: a restart is `waiting-for-retry`, and everything else is left
 * to the caller's own reading, because `waiting-for-person` belongs only where a person is
 * really asked (the budget spent, a failure a restart cannot fix) or has already decided.
 * `undefined` when the caller made no such judgement.
 */
function stopped(standing: ThreadStanding | undefined, retry: RestartFacts | undefined): TurnLabelMove | undefined {
  if (retry === undefined) return undefined;
  const decision = restartDecision(retry);
  if (decision.action === "restart") {
    return { write: true, phase: "waiting-for-retry", why: "the turn is stopped and the patrol will restart it" };
  }
  return handedToPerson(
    standing,
    decision.action === "person"
      ? `the patrol will not restart it (${decision.why}), so a person is asked`
      : `the patrol leaves it (${decision.why}), so the turn is a person's`,
  );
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

/**
 * The one rule for the person's label. An open request for a person puts it on. Otherwise a
 * sub-issue or pull request still open under the node is work in flight (#1850, #2060), and
 * so is a request still waiting for somebody else — a pull request's checks, the agent a
 * hand-off named (#1868) — so both keep `running`. Anything else is a person's. A standing
 * with no read (or none readable) of one of the two decides nothing by it.
 */
function handedToPerson(
  standing: ThreadStanding | undefined,
  why: string,
): Extract<TurnLabelMove, { readonly write: true }> {
  const read = standing?.readable === true ? standing.request : undefined;
  const request = read?.read === true ? read.request : undefined;
  // `handed-over` is not waiting: the addressee took it, so whether work is in flight is
  // the claim's liveness, decided before this is reached.
  if (request?.state === "waiting" && request.to === "person") {
    return { write: true, phase: "with-person", why };
  }
  const held = heldByOpenWork(standing);
  if (held !== undefined) return held;
  // A hand-back to a person written after the request outranks it: a checks-wait expiry or a
  // validation failure that answers no ask (`answers=0`) leaves the request reading as open,
  // and the turn it gave away is still a person's (#1872).
  const newest = standing?.readable === true ? standing.newestTurnEvent : undefined;
  const handedBackSince = newest?.event === "returned" && request !== undefined && newest.id > request.ask;
  if (request?.state === "waiting" && !handedBackSince) {
    return { write: true, phase: "running", why: `the open request is for ${request.to}, not a person` };
  }
  return { write: true, phase: "with-person", why };
}
