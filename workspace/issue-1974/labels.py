def sub(p, start, end, new):
    s=open(p).read()
    a=s.index(start); b=s.index(end,a) if end else len(s)
    open(p,'w').write(s[:a]+new+s[b:])
def rep(p, old, new):
    s=open(p).read()
    assert s.count(old)==1, (p,old,s.count(old))
    open(p,'w').write(s.replace(old,new))
d='src/domain/work/turn-labels.ts'
sub(d,' * So the answer is one function over one read.',' * ## What the projection leaves to the applier', ''' * So the labels copy one answer: `standNode`'s (`labelPhase`). The labels the node is wearing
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
 * `closing` is the close-event strip: the caller's event IS the closure, and
 * `applyTurnLabels` still reads the node open-or-closed itself at the write (#352),
 * because that read has to be the one made at the write.
 *
''')
sub(d,'/**\n * What the caller is doing at the moment it asks.', '/** The labels the node should wear, or why', '''/**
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

''')
sub(d,'/**\n * What labels the node should wear, from the thread as it stands', None, '''/**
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
   * called while a run is alive.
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
  const facts = turn.holder === "machine" && turn.on === "run" ? undefined : args.retry?.(turn, due);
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
''')
rep(d,'import { openUnder, type ThreadStanding } from "./thread-standing.ts";','import { openUnder, type ThreadStanding } from "./thread-standing.ts";\nimport type { Due, Standing, Turn } from "./node-standing.ts";')

p='src/entrypoints/machinery/patrol-turns.ts'
sub(p,'/** The labels a standing asks for; `undefined` when it says nothing. */','/** The turn labels the listing says', '''/** The labels a standing asks for; `undefined` when it says nothing. */
function patrolPhase(patrolled: Patrolled, verdict: Verdict, runs: () => LiveRunListing): TurnLabelPhase | undefined {
  const { standing, found, thread } = patrolled;
  const records = patrolRecords(thread.comments);
  const move = labelPhase({
    open: found.open,
    standing,
    thread,
    escalated: records.escalated,
    held: verdict === "waiting-on-children" || holdInForce(patrolled),
    retry: (turn, due) =>
      turn.holder === "person" && due.kind === "redispatch" && !records.escalated
        ? restartFacts(found.thread, false, found.number, due.ask, records, runs)
        : undefined,
  });
  return move.write ? move.phase : undefined;
}

''')
rep(p,'let phase = labelPhase(patrolled, verdict, runs);','let phase = patrolPhase(patrolled, verdict, runs);')
rep(p,'import { projectTurnLabels, type TurnLabelPhase }','import { labelPhase, projectTurnLabels, type TurnLabelPhase }')

p='src/entrypoints/machinery/manage-turn-labels.ts'
sub(p,'  // The read, once, at the call (#1066)','  if (act === "giving-back" && askId > 0 && standing', '''  if (act === "reconciling") {
    const move = copiedFromStanding(repo, Number(number), askId, Number(values["run-id"] ?? 0) || 0, values.cancelled === "true");
    if (move.write) applyTurnLabels(move.phase, values.repo ?? "", number);
    else console.error(`the label move on #${number} stands down: ${move.why}`);
    return;
  }

  // The read, once, at the call (#1066): the hand-back's labels and its judgment answer
  // about the same moment.
  const standing =
    act === "giving-back"
      ? threadStandingOn({
          repo,
          number,
          // Closure is `applyTurnLabels`' bend at the write (#352).
          nodeClosed: false,
          // Open work under the node keeps it running (#1850, #2060).
          siblings: true,
        })
      : undefined;
  const move = projectTurnLabels(standing, act);

''')
rep(p,'function main(): void {','''/**
 * `standNode`'s answer for the node, as labels. A caller that names the request it was
 * started for (`ask`) may be a run still inside its failing job: the patrol will restart
 * that request unless a person decided otherwise, so it is judged by the same
 * `restartDecision`.
 */
function copiedFromStanding(repo: string, number: number, ask: number, runId: number, cancelled: boolean): TurnLabelMove {
  const { standing, turn } = recordAndTurnOn({ repo, number }, runId);
  if (!standing.readable) return { write: false, why: "the thread could not be read, so nobody can say whose turn this is" };
  const move = labelPhase({
    open: !standing.nodeClosed,
    standing: turn,
    thread: standing,
    escalated: patrolRecords(standing.comments).escalated,
    retry: (_, due) => {
      const stopped = ask > 0 ? ask : due.kind === "redispatch" ? due.ask : 0;
      return restartFactsForAsk(repo, number, standing, stopped, cancelled);
    },
  });
  if (!move.write || move.phase !== "with-person") return move;
  return projectTurnLabels(standingBeside(standing, { repo, number, siblings: true }), "giving-back");
}

function main(): void {''')
rep(p,'import { threadStandingOn } from "./lib/thread-standing.ts";','import { recordAndTurnOn, standingBeside, threadStandingOn } from "./lib/thread-standing.ts";\nimport { patrolRecords } from "../../domain/work/patrol-restart.ts";')
rep(p,'import { projectTurnLabels, type TurnLabelAct }','import { labelPhase, projectTurnLabels, type TurnLabelAct, type TurnLabelMove }')

p='src/entrypoints/machinery/reconcile-run-ending.ts'
sub(p,'/**\n * The labels for a watch that wrote nothing.','if (import.meta.main) main();', '''/** The labels for a watch that wrote nothing: `standNode`'s answer, the watched run counting as over. */
function reconciledMove(
  repo: string,
  number: number,
  watchRunId: number,
  standing: ReadableStanding,
  turn: () => Standing,
  runs: () => LiveRunListing,
): TurnLabelMove {
  const move = labelPhase({
    open: !standing.nodeClosed,
    standing: turn(),
    thread: standing,
    escalated: patrolRecords(standing.comments).escalated,
    retry: () => strandedRetryFacts(repo, number, watchRunId, standing, turn, runs),
  });
  if (!move.write || move.phase !== "with-person") return move;
  return projectTurnLabels(standingBeside(standing, { repo, number, siblings: true }), "giving-back");
}

''')
rep(p,'else console.error(`reconcile-run-ending: the labels','else console.error(`reconcile-run-ending: the labels') 
