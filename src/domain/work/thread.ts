/**
 * thread.ts — a node's thread: the events in it, whose turn they leave it with, and
 * the agent it asks for.
 *
 * ## The question
 *
 * One node holds one turn. A person asks for an agent, the agent works, and the agent
 * either hands the node to another agent or gives it back. Between those moments the
 * node is the agent's, and a comment a person makes then would reach the agent
 * mid-turn as though it had been part of the conversation all along.
 *
 * `guard-comment-during-run.ts` is what acts on the answer. It used to read the
 * `atomaton/in-progress` label, which the runner sets — so between a person's command
 * and the runner starting, the label is absent and the guard is off. That window is
 * minutes long on a pull request, where a command goes through validation and CI
 * before any agent starts.
 *
 * ## Why the thread answers it
 *
 * The label is a cache of this answer, written late. The thread is the answer itself,
 * and it is written at the moment the turn changes:
 *
 *   - a person's `/agent` command, a pull request body naming a reviewer, or a
 *     dispatch onto a sub-issue is the node being handed to an agent
 *   - an agent's result comment that handed off is the same thing one turn later
 *   - an agent's result comment that did not is the node coming back
 *
 * So the last of those events decides, and the label is left to do what it is good at
 * — showing a person, at a glance, that a run is going.
 *
 * ## Pure
 *
 * The tag formats live in `adapters/github/tags.ts` and the command syntax in
 * `parse-comment-command.ts`; both reach here as readers, so this module is a fold
 * over strings and nothing else.
 */
import { holderOf, type HandoverState, type ThreadHolder } from "./handover.ts";
import type { Addressee } from "./addressee.ts";
import { requestOf, type RequestEntry } from "./request.ts";
import { ASK_RUN_GRACE_MINUTES } from "./stale-lock.ts";

/**
 * One thing that happened on a node, as far as this question is concerned: where the
 * node's turn went, and why it moved.
 *
 * The coarsest of the three layers that say this — the others are `Ending` in
 * `turn.ts` and the `atomaton:ended` verb on the comment — because the walk below only
 * needs to know whose turn it is now. `docs/reference/glossary.md` holds the three against each
 * other in one table.
 */
export type TurnEvent =
  /**
   * Destination: an agent. Why: the node was handed to an agent — a `/agent` command,
   * or a dispatch — and the run it names has not ended.
   */
  | "asked"
  /**
   * Destination: an agent. Why: an agent handed the node to another agent, which runs
   * on THIS node.
   */
  | "handed-off"
  /**
   * Destination: the machinery. Why: an agent finished by starting work UNDER this
   * node, and the node is held until that work is collected.
   *
   * `launch_sub_agent` files children and `create_pr` opens a pull request; the run
   * ends inside that call, so no result comment follows. This event is how that
   * ending reaches the thread.
   *
   * Distinct from `handed-off`, which is the next agent taking THIS node. Here the
   * next work is on a child, and the node's own turn is PARKED, not over (#208):
   * the ball stays with the machinery until the aggregation re-invokes the node,
   * which is why `whoseTurn` reads it as the agent's and the guard removes a
   * person's comment made during the wait. What keeps it off `requestOutstanding`
   * is the other half: the aggregation re-invocation is the collection of a parked
   * turn, not the start of a new one, so reading it as an unclaimed request would
   * refuse the parent it exists to wake.
   */
  | "waiting"
  /**
   * Destination: a person. Why: a handover that never completed — no run took the ask,
   * and the machinery said so (`domain/work/handover.ts`,
   * `atomaton:handover=wrapped-up`).
   *
   * The ball is a PERSON's — no turn was taken, so nothing is in flight and nothing is
   * coming — and that is the whole of what this event says to the readers below. It is
   * its own event rather than a `returned` because `returned` means an agent finished,
   * which is the one thing that did not happen: a reader that needs to tell "a run
   * handed back" from "no run ever took it" has the difference here rather than in a
   * guess.
   */
  | "wrapped-up"
  /** Destination: a person. Why: an agent finished and gave the node back. */
  | "returned";

/**
 * Who holds a node's turn, from the event rule `whoseTurn` answers.
 *
 * Two values where `handover.ts`'s `ThreadHolder` has three, and the fold of `machine`
 * into `agent` is deliberate rather than a loss (#965): this type answers "is a run
 * working, or coming", and an ask nobody has claimed yet and a claimed turn are the
 * same answer to that. A question about WHOSE the ball is — the guard's removal rule,
 * the notice naming who a person waits for — asks `ThreadHolder` instead, which keeps
 * the machinery's window its own value.
 */
export type TurnHolder = "agent" | "person";

/**
 * How to read the events out of a body.
 *
 * ## Why the ending, and not "is this a result comment"
 *
 * The event a body is used to be derived from `isAgentResult` -- an `atomaton:agent`
 * tag meant `returned` or `handed-off`, and nothing else could be either. That put the
 * result comment in charge of "how the turn ended", and there are bodies that end a
 * turn and are NOT result comments: the failure notice (`post-result-comment.ts`'s
 * `failed` arm) gives the node back to a person, and `launch_sub_agent`/`create_pr`
 * leave it waiting on a child. Neither carries `atomaton:agent` (tagging them as
 * results would file a failure with the runs that reported), so neither was read as an
 * event at all, and the node's last event stayed the `asked` that started the run.
 *
 * `ending` is the tag that means "how this run ended" -- `atomaton:ended`, written on
 * every body that ends a turn -- so it is what decides. A body with no ending is not
 * an ending, whatever else it carries.
 *
 * `requestedAgent` stays a separate reader because a request is the one event that is
 * not an ending: a person's `/agent` command, or the machinery's dispatch marker.
 */
export interface TurnReaders {
  /**
   * What a machinery comment says about a request (`requestOf`'s fields, without the id).
   * A person's comment makes none and never reaches this.
   */
  request: (body: string) => Omit<RequestEntry, "id">;
  /** The clock, in epoch milliseconds: the stale-ask grace is measured against it. */
  now: () => number;
  /**
   * How this body ended the turn, or "" when it is not an ending.
   *
   * One of `returned`, `handed-off`, `waiting` -- the same three `TurnEvent`s an ending
   * can be, said in the vocabulary of the tag rather than of the fold, so a reader that
   * has the tag does not have to guess which event it implies.
   */
  ending: (body: string) => "returned" | "handed-off" | "waiting" | "";
  /**
   * Whether a body is a handover that never completed (#847) — `atomaton:handover`.
   *
   * This is not an ending and is read as its own event (`wrapped-up`): the run that was
   * to claim the ask is over and claimed nothing, so no turn ended — but the ball is a
   * person's all the same. Folding it as `returned` would say an agent finished, and
   * leaving it out would leave the newest word on the thread the `asked` the dead run
   * was dispatched for, which every reader that honours an open request reads as "a run
   * is coming" — forever, because no run is.
   */
  wrappedUp: (body: string) => boolean;
  /**
   * The agent a body asks for, or "" when it asks for none.
   *
   * One reader, not two. It used to be paired with an `asksForAgent` that answered
   * "does this body ask?" — but that is the same question as "is this name non-empty",
   * so the two parsed every body twice to answer one thing. A body asks for an agent
   * exactly when this returns a name.
   */
  requestedAgent: (body: string) => string;
  /**
   * Whether a body is a dispatch marker the machinery wrote.
   *
   * Distinct from `requestedAgent`, which answers for a person's `/agent` command too.
   * This is the narrower question "did the machinery start a run here", and it is what
   * `wasLaunched` asks.
   */
  isDispatchMarker: (body: string) => boolean;
  /**
   * The claim of a turn a body carries, when it is one (#285).
   *
   * `atomaton:took=<ask> run=<run>` is the runner saying "I took up this ask" — the
   * fact the shaping asks of every comment it walks: a claim opens the turn's
   * claimed-and-unanswered state, which is what makes the ball the agent's. A body
   * with no claim moves nothing.
   */
  claim: (body: string) => { ask: number; run: number } | undefined;
  /**
   * Whether a body is the machinery's own hold on the turn — `atomaton:hold=validation`
   * (#965).
   *
   * Deliberately its own reader, not folded into `isDispatchMarker` or
   * `requestedAgent`: those two answer the questions a dispatch asks (is a run coming,
   * is an ask outstanding, has this ask been superseded by a newer one), and a hold
   * marker is none of them. Read through them it would change the answers those
   * questions give about a push ask, which is the identity `commit_and_push` re-validates
   * against. The one question it answers is the turn's: the machinery holds this node
   * for a verdict that is coming, so a person's comment here races a run.
   */
  isMachineryHold: (body: string) => boolean;
  /**
   * The turn a machinery hold was written by, when the marker names one (#1318).
   *
   * A hold is posted from inside the run that started the validation, so it lands after
   * that run's own claim and is a turn event newer than the run's last word. Read as the
   * thread having moved, it stood the run's own ending down — so the marker now carries
   * `ask=<n> run=<n>`, and this reader is what lets a handover step over its OWN hold
   * (`domain/work/handback.ts`) while a hold nothing ties to it still stands it down.
   *
   * `undefined` for a body that is not a hold, and for a hold with no identity — every
   * marker written before the identity existed, and one written outside a run. A hold
   * the thread cannot name a taker for is somebody else's word, which is the answer
   * those deserve: the conservative one, unchanged from before this identity.
   */
  machineryHold: (body: string) => { readonly ask: number; readonly run: number } | undefined;
  /**
   * The ask id a body's ending answers, when it answers one (#285).
   *
   * The close side of `claim`: an ending whose `answers` names the open claim's ask
   * ends that claim, and the ball goes back per the ending's verb. `undefined` for a
   * body that is not an ending and for one that answers no ask (`answers=0`, the
   * record for a turn that claimed no comment).
   */
  answeredAsk: (body: string) => number | undefined;
  /**
   * The ask a body records as SUPERSEDED, when it is the take-down notice that closed
   * it (#827).
   *
   * `claim` and `answeredAsk` are the two records an ask's life can leave while a run
   * owns it. This is the third: the machinery removed a person's command because a
   * newer claim took the turn, and the notice replacing that command names the ask it
   * closed. `undefined` for a body that records no supersession.
   *
   * The record rides on a body that is ALSO a quotation (`QUOTES_TAG`, the preserved
   * text of the removed command), so a reader collecting it does so before the
   * `quoted` skip — and reads it through `readProse`, which keeps a tag quoted inside
   * the preserved text from counting.
   */
  supersededAsk: (body: string) => number | undefined;
  /**
   * The agent an ending's result tag names, or "" when it names none (#285).
   *
   * The attribution one comparison needs: an answers-request dispatch asking "has the
   * verdict I would commission already been written" compares the answering ending's
   * agent with the agent it would start. A machinery notice (`ended=done` with no
   * result tag) names nobody, and the comparison treats that as the dispatched
   * agent's own — the same reading the failure notice's closure has always had.
   */
  endingAgent: (body: string) => string;
  /**
   * The request a dispatch marker records having dispatched, or `undefined` when the
   * body is not a marker or is an older one carrying no link (#1299).
   *
   * Read only by `latestRequest`, and only on a marker the MACHINERY wrote: the tag is
   * the record of a dispatch, and a person's comment that happens to carry one is
   * prose. What the walk does with the link — see `latestRequest` — is check it
   * against the thread before believing it.
   */
  dispatches: (body: string) => DispatchedRequest | undefined;
}

/**
 * One entry in a node's thread, as the shaping needs it.
 *
 * `isHuman` is the one thing a body's text cannot answer, and the shaping cannot do
 * without: the guard deletes a PERSON's comment made while the ball is with an agent,
 * and the machinery's own comments are not that. A dispatch marker is the machinery
 * taking up a request; an agent's result is the turn ending. Only a person can race a
 * run, so only a person's comment is the one that disappears.
 */
export interface ThreadEntry {
  body: string;
  /** Whether a person wrote it, rather than the machinery. */
  isHuman: boolean;
  /**
   * Whether this body is a quotation of somebody else's words.
   *
   * The machinery's notice that preserves a removed person's comment carries the
   * removed text verbatim inside a `<details>` block (`atomaton:quotes`, read by the
   * adapter). The words in it are the REMOVED author's, not the machinery's, and
   * nothing in this fold may take them for the machinery speaking: read as the
   * machinery's, a `/agent` line in the quoted text would name the next agent and a
   * tag the quoted text carries would end the turn -- which hands the deleted comment
   * back the power its deletion existed to take away.
   *
   * Read from the tag, and only on a NON-human comment: a person writing the same tag
   * in their own text is prose about the machinery, and their commands stay theirs.
   */
  quoted?: boolean;
  /**
   * The login of the person who wrote it, for the callers that decide whether that person
   * could start a run here: `/resume`, the aggregation and the scheduled patrol ask
   * `adapters/github/author-can-write.ts` about it. Carried as a name rather than an answer
   * because the shaping is synchronous and embedded in many scripts, and the answer is an
   * API call. Absent when the read did not carry it, and an absent login cannot write: see
   * `domain/work/author-membership.ts` for that direction.
   */
  authorLogin?: string;
  /** The comment's GitHub id; what a request's answers name. Absent in a fold over bodies alone. */
  id?: number;
  /** When it was written, as GitHub's `created_at`. Absent when the read had none. */
  at?: string;
}

/**
 * A node's comments as the guard will leave them, and the events they are.
 *
 * Both halves come out of one walk, because the walk needs the events to decide what
 * to remove and the callers need them to answer their questions. Returning only the
 * comments would make every caller fold the events a second time to ask anything.
 *
 * Generic in the entry, so a caller that carries an id alongside the body gets its own
 * entries back rather than having to match them up again.
 */
export interface ShapedThread<T extends ThreadEntry = ThreadEntry> {
  /** The comments that survive the shaping, oldest first. */
  comments: T[];
  /** The turn-changing events those comments are, oldest first. */
  events: TurnEvent[];
  /**
   * Whether a person's comment arriving after the whole thread would be removed: a claim is
   * open, or `requestOf` says the newest request waits for an agent within the stale-ask
   * grace. Nothing but those two decides the guard.
   */
  agentTurn: boolean;
  /**
   * The comment id of the newest request when `requestOf` says it waits for an agent inside
   * the stale-ask grace — the claim-free half of `agentTurn`, and what a dispatch asks before
   * it starts a run: a request somebody made and nobody has handed over, withdrawn or given
   * back. The id is there so a dispatch can tell the request it is serving from another one.
   */
  waitingAsk: number | undefined;
  /**
   * Who holds the turn when the walk ends: the agent while a claim is open, the
   * machinery while a request of its own stands unclaimed, and the person after an
   * ending handed the node back (#965).
   *
   * A claim — `atomaton:took` — is a run saying "I took up this ask", and the ending
   * that answers it hands the ball back. Between them, and only between them, the
   * ball is with an agent.
   *
   * The machinery's half is the window #965 corrects: a request nobody has claimed —
   * a person's command whose dispatch went out, a marker the machinery posted, the
   * hold it takes for a validation — is a run that has been asked for and has not
   * started. A person's comment there is an interruption of a turn that is coming, and
   * it is removed with a notice saying whose the turn is. Before #965 this read as the
   * person's, and the comment was kept with no run to reach.
   *
   * The guard is the reader of this answer (`commentWouldBeRemoved`), and the answer is
   * the whole rule: a comment is removed exactly when the holder is not a person. The
   * claim outranks the newest event — a claim still open under an ending that answered
   * another ask is the agent's — and the event rule decides the rest.
   *
   * One ending does not hand the ball back while answering: `waiting` PARKS the
   * turn on the agents working under this node (#208), so the claim it answers
   * stays open across the park and the holder stays the agent until the
   * aggregation re-invokes the node or a `/stop` ends the park.
   *
   * Read from `holderOf` over the handover the walk leaves (#829): the three states
   * `domain/work/handover.ts` names are what answers it here, not a mapping of its own.
   * `unclaimed` has two halves and the event rule separates them — a request nobody has
   * taken up is the machinery's, and one an ending answered is the person's — so the
   * question this field asks is the same one the walk asked of every comment above.
   */
  holder: ThreadHolder;
  /**
   * The claim the walk leaves open, when one is — its ask and the run that took
   * it (#208). The stop receipt reads this to end a PARK: the claim a `waiting`
   * ending holds open has no run left to answer it, and the person's stop is what
   * returns the turn. Undefined on a person's turn.
   */
  openClaim?: { ask: number; run: number };
}

/**
 * The turn-changing event a body is, or nothing.
 *
 * One definition, used by both the fold below and the shaping: a body that is neither
 * an ending nor a request for one is not an event, and reading it as though it were
 * would hand the node back to a person every time somebody said anything.
 *
 * A quotation is read BEFORE the ending, and is never one: the quoted text is verbatim,
 * so if it quotes machinery output it carries the tags machinery output carries, and an
 * ending read first would take the notice for the turn the quoted text names. The
 * ending is read next, because an ending's body may quote a command in its report and
 * the ending is the stronger claim about what the body is. See `TurnReaders`.
 */
export function eventOf(entry: Pick<ThreadEntry, "body" | "quoted">, readers: TurnReaders): TurnEvent | undefined {
  if (entry.quoted) return undefined;
  const ending = readers.ending(entry.body);
  if (ending !== "") return ending;
  // A handover that never completed moves the ball to a person without a turn ending:
  // see `TurnReaders.wrappedUp`. Read after the ending, because an ending is the
  // stronger claim about what a body is, and before the request, because the record
  // spends the request it names.
  if (readers.wrappedUp(entry.body)) return "wrapped-up";
  if (readers.requestedAgent(entry.body) !== "") return "asked";
  // The machinery's own hold (#965): a validation is running and its verdict decides
  // what happens next. Spelled `asked` because that is what it is — a request the
  // machinery put down for a run, which the verdict takes up — and every reader of the
  // turn vocabulary already answers correctly for it: the turn is the machinery's, and
  // a person's comment here is an interruption.
  if (readers.isMachineryHold(entry.body)) return "asked";
  return undefined;
}

/**
 * The turn-changing events in a thread, oldest first.
 *
 * A body that is neither an agent's result nor a request for one is not an event:
 * ordinary discussion does not move the turn, and reading it as though it did would
 * hand the node back to a person every time somebody said anything.
 */
export function turnEvents(bodies: readonly string[], readers: TurnReaders): TurnEvent[] {
  const events: TurnEvent[] = [];
  for (const body of bodies) {
    const event = eventOf({ body }, readers);
    if (event !== undefined) events.push(event);
  }
  return events;
}

/**
 * The newest comment that is a turn event, or nothing.
 *
 * `shapedThread`'s events say what happened and in what order, but not whose each one
 * was — the fold reduces a comment to its event and the source is dropped. Callers
 * that must attribute an event walk the surviving comments with this and read the fact
 * they need off the entry it names: the newest event's source is the newest comment
 * that folds to one, so one backward walk finds it. An answers-request dispatch reads
 * it to attribute a `returned` verdict to the agent that wrote it (#283), and an
 * `asked` request to a person rather than the machinery's dispatch marker — the
 * questions about a thread the events alone cannot answer.
 */
export function newestEventEntry<T extends Pick<ThreadEntry, "body" | "quoted">>(
  entries: readonly T[],
  readers: TurnReaders,
): T | undefined {
  for (let i = entries.length - 1; i >= 0; i--) {
    const entry = entries[i];
    if (entry === undefined) break;
    if (eventOf(entry, readers) !== undefined) return entry;
  }
  return undefined;
}

/** The body of the newest comment that is a turn event, or nothing. */
export function newestEventBody(
  entries: readonly (Pick<ThreadEntry, "body" | "quoted">)[],
  readers: TurnReaders,
): string | undefined {
  return newestEventEntry(entries, readers)?.body;
}

/**
 * The handover an event leaves standing, or nothing when the event leaves none.
 *
 * `asked` and `handed-off` put a request down that nobody has claimed yet — the machinery
 * holds the ball until a run takes it (`unclaimed`); `waiting` is a claim still open,
 * parked on work under the node (`claimed`); and `wrapped-up` is the settlement itself
 * (`domain/work/handover.ts`). `returned` leaves none: the handover it completed has been
 * answered, and a thread with no event on it never had one.
 *
 * This is the one place a turn event is said in the handover's terms, so that the question
 * below asks `holderOf` for the holder instead of mapping the events itself.
 */
function handoverAfter(event: TurnEvent | undefined): HandoverState | undefined {
  switch (event) {
    case "asked":
    case "handed-off":
      return "unclaimed";
    case "waiting":
      return "claimed";
    case "wrapped-up":
      return "wrapped-up";
    default:
      return undefined;
  }
}

/**
 * Whose turn the events leave a node in — the EVENT rule, kept for the two questions
 * that are not the guard's (#285).
 *
 * The last event decides. An empty thread is a person's: nothing has been asked for,
 * so there is nothing for an agent to be doing.
 *
 * The guard asks this together with the shaping's holder (#965): `holder` answers for
 * the claim, which outranks the newest event — a claim still open under an ending that
 * answered another ask is the agent's — and this rule answers for the machinery's half,
 * where no claim is open and the newest word is an ask nobody has taken up yet. What
 * still asks the event rule ALONE is "is a run working OR COMING" (`runInFlight`: a
 * request nobody has claimed yet is a run on its way, and a stop must reach it), and the
 * label's release rule, which reads one ending's meaning.
 *
 * `waiting` is the agent's turn (#208): a parked turn is not a returned one. The
 * node's own run ended inside a child-starting call, and the ball sits with the
 * machinery until the aggregation re-invokes the node — so a person's comment made
 * during the wait is an interruption the guard removes, with a notice saying when to
 * come back, rather than a turn the person holds.
 *
 * `wrapped-up` is a person's, and it is the one event here that no run produced: a
 * handover that never completed took no turn, so nothing is working and nothing is
 * coming (#847). It falls through beside `returned` deliberately — the two differ in
 * what they say about a run, not about whose the ball is, and whose it is comes from
 * `holderOf` rather than from a second mapping written here.
 */
export function whoseTurn(events: readonly TurnEvent[]): TurnHolder {
  const handover = handoverAfter(events[events.length - 1]);
  // No handover standing is a person's turn. A standing one is whoever `holderOf` names —
  // and for THIS question the machinery counts as the agent, because an ask nobody has
  // claimed yet is a run on its way.
  if (handover === undefined) return "person";
  return holderOf(handover) === "person" ? "person" : "agent";
}

/**
 * Whether a request for an agent is outstanding — asked for, and not yet taken up.
 *
 * This is the question a dispatch asks before it starts a run, and it is narrower than
 * `whoseTurn` in one place that matters. A hand-off is the node being handed to the
 * next agent, so `whoseTurn` reads it as the agent's — but the dispatch that follows a
 * hand-off IS that hand-off being taken up, so it is not an outstanding request. Only
 * `asked` is: a person's command, or a marker from a dispatch that already went out.
 *
 * `waiting` is not outstanding either, and that is the point of it. The `asked` that
 * started the run is still in the thread, but the run took it up and ended inside a
 * child-starting tool — so the request is spent, and the aggregation gate may start
 * the parent again. Reading the old `asked` as outstanding was what refused the
 * parent with `parent-busy` after every orchestrated subtree finished.
 *
 * Read from comments alone, never the node's body. A pull request body naming a
 * reviewer is the request the validation dispatch exists to fulfil, so counting it
 * would refuse the one dispatch that should happen.
 */
export function requestOutstanding(events: readonly TurnEvent[]): boolean {
  return events[events.length - 1] === "asked";
}

/**
 * Whether a body is a request on this node: a person's `/<agent>` command, or a marker
 * from a dispatch that already went out.
 *
 * The one spelling of the pair. Every question about "somebody asked here" asks it —
 * `latestRequest` by the command alone, `askSuperseded` and `askStanding` by both,
 * and the standing-ask read (#985) to find the newest one — so a reader that needs it
 * reaches for this instead of writing the pair a fourth time. The two are read together
 * because they are the same event to every reader: a dispatch marker IS a request, which
 * is why `requestOutstanding` counts either as `asked`.
 */
export function isRequest(
  body: string,
  readers: Pick<TurnReaders, "requestedAgent" | "isDispatchMarker">,
): boolean {
  return readers.requestedAgent(body) !== "" || readers.isDispatchMarker(body);
}

/**
 * One comment as the ask check reads it: a body, whose it is, and its GitHub id.
 *
 * `createdAt` is GitHub's `created_at`, and it is optional because most answers do not
 * need it: a comment's identity is its id, and a walk that only asks "which comment said
 * this" never reads the clock. The readers that do need it are the ones comparing a
 * comment against an event outside the thread — the aggregation marker against the
 * child's last reopen (#1196) — and an absent time there is a fact the reader has to
 * handle rather than a zero.
 */
export type IdentifiedComment = ThreadEntry & {
  readonly id: number;
  readonly createdAt?: string;
};

/**
 * How a thread carries the request it names (#1230).
 *
 * Two carriers, and the difference is the whole reason this type exists: a comment has
 * an id on the thread, and the node's body does not. A dispatch that answers either one
 * has to say which, and the empty `ask` every caller used to be able to pass spelled
 * "no request" and "a request the thread cannot name" the same way.
 */
export type RequestClaim =
  /** A comment — a person's command, a hand-off, a dispatch marker, a hold. */
  | { readonly kind: "comment"; readonly id: number }
  /** The node's own body, whose `/<agent>` line is the oldest request in its thread. */
  | { readonly kind: "body"; readonly agent: string };

/** The newest request on a node: the agent it asks for, and what carries the ask. */
export interface LatestRequest {
  readonly agent: string;
  readonly claim: RequestClaim;
}

/**
 * The request a dispatch marker records having dispatched (#1299).
 *
 * A marker is the record of a dispatch, and the dispatch was made for a REQUEST — the
 * hand-off comment whose `/agent` line named the successor, a person's command, the
 * node's own body. The run the marker starts claims the marker, never that request, so
 * without this record the request itself keeps no evidence of having been served, and
 * every reader saw it standing (`latestRequest` inferred "spent" from a newer marker
 * for the same agent, which is what a dedicated field replaces).
 *
 * Three values, and what each spends is where they part: `comment` spends that comment,
 * `body` spends the node's own `/<agent>` line (#1402), and `self` spends nothing older
 * than the marker — the caller wrote the directive it also dispatched. A marker with NO
 * link is an older thread's, and consumes nothing either — the cost of the rewrite,
 * accepted in #1299.
 */
export type DispatchedRequest =
  /** A comment on the thread, older than the marker, asking for the marker's agent. */
  | { readonly kind: "comment"; readonly id: number }
  /** The node's own body — a run with no ask comment, which mints its own marker (#636). */
  | { readonly kind: "body" }
  /** The marker's own comment: the caller wrote the directive it also dispatches. */
  | { readonly kind: "self" };

/** A request whose name a roster has resolved, as a reader hands it on. */
export interface ResolvedRequest {
  readonly agent: Addressee;
  readonly claim: RequestClaim;
}

/**
 * Whether the ask an answers-request dispatch quotes has already been answered or
 * superseded — the comparison that replaced the wait's shape-and-time guess (#285).
 *
 * The dispatch names the ask it fulfils (a person's command, the hand-off a reload
 * just wrote, the `waiting` ending that opened a pull request), and this asks one
 * thing of the thread as it stands NOW, at the end of however long the dispatch
 * waited: does that ask still need this delivery? Three comparisons, each on ids the
 * thread itself carries:
 *
 *   - An ending answers the quoted ask with `handed-off` or `waiting` — the ball
 *     moved to a run that delivers, or is delivering, the answer. This dispatch
 *     would deliver it a second time (#283's reviewer, dispatched by a hand-off
 *     while validation still polled CI). Superseded.
 *   - An ending answers the quoted ask and it is the DISPATCHED AGENT'S OWN verdict
 *     — the judgement this dispatch would commission is already on the thread
 *     (#282's second review of one head). A verdict that names no agent is treated
 *     as the dispatched agent's own, which keeps the failure notice's closure: the
 *     ask it answered was answered with "did not finish", not with work. What the
 *     CALLER judged decides whether that verdict still stands — `verdictPassed:
 *     false` is CI refuting it, and the retry goes; unsupplied reads as unrefuted.
 *     Another agent's `returned` never lands here: the fix push that answers a
 *     reviewer's directive is the engineer's verdict on the engineer's own ask, and
 *     the reviewer this dispatch would start has not spoken on that work at all.
 *   - An ask NEWER than the quoted one is still open — no ending answers it, and no run
 *     has claimed it. Someone else's request is live (a marker from a dispatch that
 *     went out mid-wait, a command posted during it), and answering the older ask now
 *     would act on a request the thread has moved past. Superseded.
 *   - An ask NEWER than the quoted one a run has CLAIMED and not answered. The turn is
 *     taken, and a claim no ending answers may be the dead turn `holdHealed` frees and
 *     `claim-turn` retakes (#1207), so this dispatch is refused without settling the
 *     older ask's fate — `newer-claimed-ask`, the one reason the caller does not close
 *     (#1299). Closing it there removed the request whose turn the dead claim held.
 *
 * Not a supersession: an ending answers the quoted ask with the engineer's own
 * `returned` while this dispatch starts the reviewer — the fix cycle. The ask was
 * answered by delivered WORK, and what this dispatch delivers (a verdict on it) is
 * still owed.
 *
 * Read from the SHAPED comments: a comment the guard is removing is on its way out
 * and is not the answer's basis, the same rule `readLastTurnEvent` held. Pure:
 * comments in, one answer out.
 */
export function askSuperseded(
  comments: readonly IdentifiedComment[],
  readers: TurnReaders,
  /** The ask comment id the dispatch quotes as the one it fulfils. */
  askId: number,
  /** The agent the dispatch would start — whose prior verdict would make it a re-delivery. */
  agent: string,
  /** What the caller's own verdict said about the work; `undefined` when it supplies none. */
  verdictPassed?: boolean,
): "run-coming" | "handed-off" | "waiting" | "own-verdict" | "newer-open-ask" | "newer-claimed-ask" | undefined {
  let answeredHere: "returned" | "handed-off" | "waiting" | undefined;
  let answeredBy = "";
  const answeredAsks = new Set<number>();
  const claimedAsks = new Set<number>();
  const asks: { id: number; marker: boolean }[] = [];
  for (const entry of comments) {
    if (entry.quoted) continue;
    if (isRequest(entry.body, readers)) {
      asks.push({ id: entry.id, marker: readers.isDispatchMarker(entry.body) });
    }
    const claim = readers.claim(entry.body);
    if (claim !== undefined) claimedAsks.add(claim.ask);
    const answer = readers.answeredAsk(entry.body);
    if (answer !== undefined && answer > 0) {
      answeredAsks.add(answer);
      if (answer === askId) {
        answeredHere = readers.ending(entry.body) || undefined;
        answeredBy = readers.endingAgent(entry.body);
      }
    }
  }
  // The quoted ask is the machinery's own unclaimed marker: the dispatch that posted
  // it has a run on its way (per-node concurrency queues it, the runner claims it at
  // start), and a second dispatch for the same ask would be a second run on one
  // node. A CLAIMED marker does not land here — its run took the turn, and whether
  // the dispatch is superseded is decided by the ask's answer below, which is what
  // keeps the fix cycle (the engineer's claimed-and-answered marker) going.
  const quoted = asks.find((ask) => ask.id === askId);
  if (quoted?.marker === true && !claimedAsks.has(askId)) return "run-coming";

  if (answeredHere === "handed-off") return "handed-off";
  if (answeredHere === "waiting") return "waiting";
  if (answeredHere === "returned") {
    const own = answeredBy === "" || answeredBy === agent;
    if (own && verdictPassed !== false) return "own-verdict";
  }
  for (let index = asks.length - 1; index >= 0; index -= 1) {
    const ask = asks[index]!;
    if (ask.id <= askId) break;
    if (answeredAsks.has(ask.id)) continue;
    // A newer ask a run has taken up and not answered yet is not an OPEN request, and
    // the older ask's fate is not this dispatch's to settle (#1299). The claim may be
    // the dead turn `holdHealed` frees and `claim-turn` retakes (#1207): closing the
    // older ask here removed the one request that turn could still be re-started for.
    if (claimedAsks.has(ask.id)) return "newer-claimed-ask";
    return "newer-open-ask";
  }
  return undefined;
}

/**
 * Whether a request was taken up, answered, or left standing where nobody will claim
 * it — the question the machinery asks when it closes a person's command (#822).
 *
 * ## The residue this answers
 *
 * Two commands seconds apart: the older one's validation is cancelled by the newer
 * one's (`cancel-in-progress` on one pull request), or runs to a verdict that
 * dispatches nobody, or finds the thread already moved on by the time it dispatches.
 * Three paths, one outcome — nothing took that comment up and nothing ever will, and
 * it sits on the thread looking exactly like a request still waiting for its turn.
 * Every reader then reads it as one: `latestRequest` routes to it, and a
 * later dispatch refuses itself because an "open" request is in front of it.
 *
 * So the ask is closed, and what decides is the thread's own record of what happened to
 * it. Whether the comment goes with the closing is the closer's (`removed-comment.ts`),
 * because a newer command taking the turn leaves it where its author wrote it (#1289):
 *
 *   - `claimed` — a run said `atomaton:took=<ask>`. It took the request; whatever it
 *     did next is on the thread, and removing the comment would delete the record of
 *     work that happened.
 *   - `answered` — an ending names the ask as the one it answers. Same.
 *   - `superseded` — a notice records that a newer command took the turn from this
 *     ask (#827, #1289). This is a WRITE, not the re-derivation below: the site that
 *     closed the ask said so on its notice. It outranks `newer-ask`/`moved-past` for
 *     that reason — and it is what keeps a comment left on the thread from reading as
 *     a request still waiting — and loses to `claimed`/`answered` because those name
 *     work that actually happened to this ask.
 *   - `newest` — nothing in the thread came after it, so it is still the live
 *     request and a run may yet claim it. Whether one will is not a fact about the
 *     thread; a caller that knows otherwise (a validation that concluded without
 *     dispatching, a closed target) says so itself.
 *   - `newer-ask` — a newer request on the same node is the one the machinery is
 *     working with, and this one is behind it.
 *   - `moved-past` — no newer request, but the machinery acted on something else
 *     afterwards: a claim, an answer, an ending. The turn went by without it.
 *
 * `newer-ask` and `moved-past` are the two DERIVED dead answers, and the difference is
 * only what the notice tells the author: that a newer command took the turn, or that
 * the thread had moved on by the time this one could have been acted on. A command
 * closed by a claim reads `superseded` instead, because that claim wrote the closing
 * down.
 *
 * Read from the SHAPED comments, like `askSuperseded` and for the same reason: a
 * quotation carries the removed author's tags verbatim, so the notice preserving a
 * deleted `/reviewer` would otherwise read as a live request (see
 * `ThreadEntry.quoted`). Pure: comments in, one answer out.
 */
export type AskStanding = "claimed" | "answered" | "superseded" | "newest" | "newer-ask" | "moved-past";

export function askStanding(
  comments: readonly IdentifiedComment[],
  readers: TurnReaders,
  /** The ask comment id whose fate is being read. */
  askId: number,
): AskStanding {
  // Claims and answers are collected first: an ask is claimed by a comment that
  // necessarily comes after it, so deciding in one pass would call a claimed ask
  // unclaimed for as long as the walk had not reached its claim.
  const claimedAsks = new Set<number>();
  const answeredAsks = new Set<number>();
  const supersededAsks = new Set<number>();
  for (const entry of comments) {
    // BEFORE the quotation skip below: the supersession record rides on the take-down
    // notice, and that notice is itself a quotation of the removed command. The
    // reader reads prose only, so a tag inside the preserved text (a fence) is not
    // taken for the machinery speaking.
    const superseded = readers.supersededAsk(entry.body);
    if (superseded !== undefined) supersededAsks.add(superseded);
    if (entry.quoted) continue;
    const claim = readers.claim(entry.body);
    if (claim !== undefined) claimedAsks.add(claim.ask);
    const answer = readers.answeredAsk(entry.body);
    if (answer !== undefined && answer > 0) answeredAsks.add(answer);
  }
  if (claimedAsks.has(askId)) return "claimed";
  if (answeredAsks.has(askId)) return "answered";
  if (supersededAsks.has(askId)) return "superseded";

  let newerAsk = false;
  let actedOnSomethingElse = false;
  for (const entry of comments) {
    if (entry.quoted || entry.id <= askId) continue;
    // A request the machinery would read: a person's `/<agent>` command, or a
    // dispatch marker. Both are the same event to this question — somebody asked, and
    // that asking is what the machinery has been working with since.
    if (isRequest(entry.body, readers)) {
      newerAsk = true;
      continue;
    }
    if (
      readers.claim(entry.body) !== undefined ||
      readers.answeredAsk(entry.body) !== undefined ||
      readers.ending(entry.body) !== ""
    ) {
      actedOnSomethingElse = true;
    }
  }
  if (newerAsk) return "newer-ask";
  return actedOnSomethingElse ? "moved-past" : "newest";
}

/**
 * The thread as it will read once the guard has finished with it.
 *
 * ## Why this exists
 *
 * The guard deletes a person's comment made while the ball is with an agent, and the
 * deletion is not instant: it is a `gh api DELETE` that may fail, and even when it
 * succeeds the comment is on the page until GitHub processes it. Every reader that
 * runs in that window — the guard's own next turn, the validation that resolves who a
 * pull request asks for, the dispatch that checks for a request already outstanding —
 * would otherwise see a comment that is on its way out and read it as though it were
 * staying.
 *
 * So the shaping is one function, and every reader uses it. A comment the guard would
 * remove is removed here too, so no two readers disagree about what the thread says.
 *
 * ## What it removes
 *
 * A person's comment that arrived while the turn was NOT a person's — a claim the walk
 * has open, or an event rule that names the agent (#965) — the guard's rule, applied to
 * the whole thread in order: walk it oldest first, and drop each such comment as it is
 * reached. It is any human comment, not only a command: a person's remark made mid-turn
 * would otherwise sit unseen until the turn finished, and the guard removes it for the
 * same reason it removes a command.
 *
 * The machinery's half of that rule is #965's: a request nobody has claimed yet — a
 * command whose dispatch went out, a marker, the hold a validation takes — is the ball
 * in the machinery's hands, and a comment landing there races a run that is starting.
 * The person's half is a returned ending, a failed handover, and the empty thread: a
 * comment there is the request that starts the next turn, or an ordinary remark that
 * moves nothing.
 *
 * The machinery's own comments are never removed, whatever they say: a dispatch marker
 * is the machinery taking up a request, and an agent's result is the turn ending.
 * Neither is a person racing a run.
 *
 * ## Comments only, never the node's body
 *
 * The body is not a comment and cannot race a run, so it is not an entry here. It is
 * the node's opening statement, and it is read as a request source by
 * `latestRequest` — but it does not move the turn, which is why a person's
 * later comment wins over it.
 */
export function shapedThread<T extends ThreadEntry>(
  comments: readonly T[],
  readers: TurnReaders,
  /**
   * The lock the thread leaves standing is dead (`holdHealed`), so no person's comment raced
   * a turn and none is dropped. The guard already keeps such a comment; a reader that shaped
   * without this saw the thread as it was before the lock was judged and lost the command.
   */
  lockReleased = false,
): ShapedThread<T> {
  const kept: T[] = [];
  const events: TurnEvent[] = [];
  const nowMs = readers.now();
  const requests: RequestEntry[] = [];
  const ats = new Map<number, string>();
  // The ask id of the newest claim not yet answered — the claimed-and-unanswered
  // state. Undefined is the ball not being a run's, whatever the events say: the claim
  // is what makes the ball the agent's (#285), and the event rule decides the rest.
  let openClaim: number | undefined;
  let openClaimRun: number | undefined;
  for (const entry of comments) {
    // The comment's own arrival decides it: a claim the walk has open, or a request that
    // still waits for an agent inside the stale-ask grace (`requestOf`, the one reading of
    // requests). Its own event is not pushed yet, which is what keeps a person's own
    // command — the request that starts the turn.
    if (entry.isHuman && !lockReleased && (openClaim !== undefined || agentRequestWaiting(requests, ats, nowMs))) continue;
    kept.push(entry);
    if (!entry.quoted) {
      const id = entry.id ?? kept.length;
      requests.push({ id, ...(entry.isHuman ? {} : readers.request(entry.body)) });
      ats.set(id, entry.at ?? "");
      // Claims and their answers move the state in the same walk that shapes the
      // thread, so a reader of the shaped comments and the holder can never
      // disagree about where the ball was. A quotation carries neither: the tags in
      // it are the removed author's words, not the thread's own (see
      // `ThreadEntry.quoted`).
      const event = eventOf(entry, readers);
      const claim = readers.claim(entry.body);
      if (claim !== undefined) {
        openClaim = claim.ask;
        openClaimRun = claim.run;
      } else if (openClaim !== undefined) {
        const answered = readers.answeredAsk(entry.body);
        // A `waiting` ending does not close the claim it answers (#208): it PARKS
        // the turn on the agents working under this node, and the ball does not
        // come back until the aggregation re-invokes the parent. Keeping the claim
        // open across the park is what makes a person's comment during the wait an
        // interruption the shaping excludes -- and the guard removes -- instead of
        // a turn the person holds. Any OTHER ending naming the ask closes it: the
        // re-invoked run answering the parked ask, a `/stop` ending the park, and the
        // expiry's hand-back when the wait ran out (`expire-checks-wait.ts` writes
        // `done answers=<ask>`, #1265).
        if (answered !== undefined && answered === openClaim && event !== "waiting") openClaim = undefined;
      }
      if (event !== undefined) events.push(event);
    }
  }
  // The handover this walk leaves standing (#829): a claim still open is `claimed`; with
  // none open the ball is not an agent's, and the newest word decides only between the two
  // ways that can be — a settlement is `wrapped-up`, and everything else is an ask.
  const handover: HandoverState =
    openClaim !== undefined ? "claimed" : events[events.length - 1] === "wrapped-up" ? "wrapped-up" : "unclaimed";
  const holding = holderOf(handover);
  const waitingAsk = agentRequestWaiting(requests, ats, nowMs);
  return {
    comments: kept,
    events,
    // Still the event rule's answer: the readers that have not moved to `requestOf` read it.
    // The guard does not — it reads `agentTurn`.
    holder: holding === "machine" && whoseTurn(events) === "person" ? "person" : holding,
    // The guard's answer for a comment arriving now: a claim is open, or the newest request
    // waits for an agent inside the grace.
    agentTurn: openClaim !== undefined || waitingAsk !== undefined,
    waitingAsk,
    ...(openClaim !== undefined ? { openClaim: { ask: openClaim, run: openClaimRun ?? 0 } } : {}),
  };
}

/**
 * The id of the newest request when it waits for an agent and is still inside the stale-ask
 * grace (`ASK_RUN_GRACE_MINUTES`), else undefined. An ask whose time cannot be read counts
 * as in time, as `askFreshness` never calls it stale.
 */
function agentRequestWaiting(
  requests: readonly RequestEntry[],
  ats: ReadonlyMap<number, string>,
  nowMs: number,
): number | undefined {
  const request = requestOf(requests);
  if (request === undefined || request.state !== "waiting" || request.to !== "agent") return undefined;
  const written = Date.parse(ats.get(request.ask) ?? "");
  return !Number.isFinite(written) || nowMs - written < ASK_RUN_GRACE_MINUTES * 60_000 ? request.ask : undefined;
}

/**
 * The agent the node asks for, and what carries that request.
 *
 * The newest request is the current one, so this reads newest-first. The node's BODY
 * is the oldest entry in its own thread — it is what the node was opened asking for —
 * so it is the fallback: a person's later `/reviewer` comment wins over the
 * `/engineer` line the body was opened with, which is the whole point.
 *
 * Read from the SHAPED thread, so a comment the guard is removing does not get to name
 * the next agent in the window before it disappears.
 *
 * Quotations are skipped: the notice preserving a removed comment carries the removed
 * text verbatim, and reading a `/agent` line out of it would make the deleted comment
 * name the next agent after all -- the power the guard removed it to take away,
 * handed back through the message that replaced it.
 *
 * The CLAIM rides with the name (#1230), and is why this returns a pair rather than a
 * string. A request is carried by a comment -- a person's command, a hand-off, a
 * dispatch marker -- or by the node's own body, which is not a comment and has no id.
 * The dispatch that fulfils the request has to name the request it answers, and the
 * body case had nothing to name: an empty `ask` that every reader then treated as "no
 * request at all". Making the two answers one value is what removes that state.
 *
 * A request the thread has SPENT is not a standing request (#1299). Two records spend
 * one:
 *
 *   - an ending ANSWERS it — a run took the request up and delivered its turn.
 *   - a dispatch marker names it as the request it DISPATCHED — `atomaton:dispatches`
 *     (#1299). The run that marker starts claims the marker and ends answering it, so
 *     the request itself keeps no record of the run that served it; the marker says so
 *     on the dispatcher's own word, which is the only place that fact exists. A
 *     hand-off left standing this way is a successor dispatched twice, the second run
 *     redoing work the first had already finished.
 *
 * The link is believed only where the thread bears it out — see `dispatchedComments` —
 * and a marker that carries none (every marker written before the field existed) spends
 * nothing beyond its own answer. That is the accepted cost of dropping the inference
 * this replaced: the thread says which request a dispatch served, or nobody knows.
 *
 * A CLAIM spends nothing: a claim no ending answers is the dead turn `holdHealed` frees
 * and `claim-turn` retakes, so that request is still what a run must be started for
 * (#1207). The scan falls past what is spent to the next request older — a person's
 * command, or a request no run has reached.
 *
 * The BODY is spent by the same record, and the rule is the one that governs every
 * other call here: a call is made once (#1402). A run started for the body's
 * `/<agent>` line has no ask comment to claim, so it mints its own marker at claim time
 * with `atomaton:dispatches=0` (#636) — that marker is the record, and the line is
 * answered from the first run on.
 *
 * The cost is deliberate, and it is what the rule is for: the second green verdict on a
 * pull request then starts nobody unless a COMMENT asks for someone, so a fix cycle that
 * needs another turn needs a run to hand the turn on. A body line that could be served
 * again was that cycle driving itself, and it dispatched a reviewer over a run whose own
 * report had given the turn back to a person.
 *
 * `undefined` when nothing in the thread asks for an agent.
 */
export function latestRequest(
  body: string,
  comments: readonly IdentifiedComment[],
  readers: TurnReaders,
  lockReleased = false,
): LatestRequest | undefined {
  const { comments: kept } = shapedThread(comments, readers, lockReleased);
  // What the thread has already spent, from the shaped comments: the asks an ending
  // answered, and the requests a dispatch marker recorded dispatching. Machinery writes
  // both records, and the shaping keeps machinery comments, so the record of a request
  // is always inside `kept` with it.
  const answered = new Set<number>();
  for (const entry of kept) {
    if (entry.quoted) continue;
    const answer = readers.answeredAsk(entry.body);
    if (answer !== undefined && answer > 0) answered.add(answer);
  }
  // The body's own line, read once: it is what a body-starved dispatch records having
  // served, and the fallback below when nothing on the thread asks.
  const bodyAgent = readers.requestedAgent(body);
  const dispatched = dispatchedComments(kept, readers, bodyAgent);
  for (let index = kept.length - 1; index >= 0; index -= 1) {
    const entry = kept[index]!;
    if (entry.quoted) continue;
    const agent = readers.requestedAgent(entry.body);
    if (agent === "") continue;
    // A COMMENT request is spent by the ending that answers it, or by a later marker that
    // records having dispatched it (#1299). A dispatch marker is a request like any other
    // here, and that second record is what spends it: a dead claim is settled with a
    // `wrapped-up` record and never with `answers`, so only the link can say the patrol's
    // pass served it (#986/#1207) — without it the old marker stood again once that
    // pass's run ended, and a parked verdict started its agent a second time for one ask.
    if (answered.has(entry.id) || dispatched.comments.has(entry.id)) continue;
    return { agent, claim: { kind: "comment", id: entry.id } };
  }
  // The body is spent by the dispatch that served it (#1402). A run started for the
  // body's `/<agent>` line has no ask comment to claim, so it mints a marker at claim time
  // recording exactly that (`atomaton:dispatches=0`, #636) — that marker is the record,
  // and the line is answered from that run's claim on. The agent is matched for the reason
  // the comment link is: a line rewritten to name somebody else is a request no run has
  // served.
  if (bodyAgent === "" || dispatched.body) return undefined;
  return { agent: bodyAgent, claim: { kind: "body", agent: bodyAgent } };
}

/**
 * The comments the thread's dispatch markers record having dispatched, checked against
 * the thread itself (#1299).
 *
 * A marker's `atomaton:dispatches` is the dispatcher's own claim about which request it
 * went out for, and a claim about a request is believed only where the thread bears it
 * out. Three facts, and a link that fails any of them is DROPPED — never repaired from
 * the shape of the thread, which is the inference this field replaced:
 *
 *   - the comment IS a dispatch marker the machinery wrote — a person's prose, a result
 *     comment, a hand-over record and a quotation all carry tags without being a
 *     dispatch — and it names an agent;
 *   - the linked comment is on this thread, OLDER than the marker, and asks for that
 *     same agent — a dispatch serves the request in front of it, for the agent it
 *     starts, never a later one or another agent's.
 *
 * `self` spends nothing, and that is not a gap: it names the marker's own comment, which
 * the ending answering it spends and this walk already reads. `body` names the node's
 * `/<agent>` line, which is not a comment and so is answered separately — by the marker
 * naming the agent that line asks for (#1402), which is the same "for the agent it
 * starts" check, read off the body because there is no id to compare.
 */
function dispatchedComments(
  kept: readonly IdentifiedComment[],
  readers: TurnReaders,
  bodyAgent: string,
): { comments: Set<number>; body: boolean } {
  const comments = new Set<number>();
  let body = false;
  // The requests in front of the marker being read, as id -> agent. Built in the same
  // walk, so "older" is the shaped thread's own order rather than a comparison of ids
  // that a removed comment would break.
  const before = new Map<number, string>();
  for (const entry of kept) {
    if (entry.quoted) continue;
    const agent = readers.requestedAgent(entry.body);
    // The link is a DISPATCH record, so only a dispatch marker carries one: a person's
    // comment is prose, a result comment or a hand-over record that quotes the tag is
    // reporting on it, and reading either as a record spends a request the thread still
    // holds. Both stay in `before` as targets — a person's command is the request a
    // dispatch most often serves.
    const link =
      entry.isHuman || !readers.isDispatchMarker(entry.body) ? undefined : readers.dispatches(entry.body);
    if (link !== undefined && link.kind === "comment" && agent !== "" && before.get(link.id) === agent) {
      comments.add(link.id);
    }
    if (link !== undefined && link.kind === "body" && agent !== "" && agent === bodyAgent) body = true;
    before.set(entry.id, agent);
  }
  return { comments, body };
}

/**
 * Where the ball sits when a validation's verdict lands, as `threadHold` answers it.
 *
 * The question the verdict's dispatch gates on: machinery may hand work to an agent
 * only where a CALL is waiting for it. Everything else starts nothing.
 */
export type ThreadHold =
  /**
   * Nothing has happened on this node, or the newest event is a request nobody has
   * taken up -- a person's command, or the standing line the node was opened with.
   * A dispatch here is fulfilling that request, which is the one case machinery
   * may start.
   */
  | { kind: "free" }
  /**
   * The newest event is a `waiting` ending: a run parked the turn on work under
   * this node, and the machinery is the promised collector of it. Validation
   * finishing is exactly that collection when the park was `create_pr`'s.
   */
  | { kind: "parked" }
  /**
   * A run holds an open claim and has not reported, or the newest event is a hand-off
   * whose successor is on its way. Starting another run would race the one that is
   * working; its own report is the thread's next word.
   */
  | { kind: "in-flight" }
  /**
   * The newest event handed the node back to a person -- `returned`, which covers
   * an ordinary finish as much as a stop or a limit. The handback IS the decision:
   * the run said its piece and gave the turn away, and machinery reviving the
   * standing request behind the run's back is what deciding for the person means.
   *
   * `wrapped-up` — a handover that never completed (#847) — lands here too: no run
   * took the turn, so nothing is in flight and nothing is coming.
   */
  | { kind: "with-person" }
  /**
   * The thread could not be read. The dispatch that would auto-start must not
   * guess, and the conservative answer when nobody can tell is the one that
   * starts nothing -- the same rule the guard and the stop poster hold.
   */
  | { kind: "unreadable" };

/**
 * Where the ball sits, from the one walk the shaping already took.
 *
 * `events` in the order the walk produced them (oldest first) and `openClaim` as
 * `shapedThread` left it. A claim survives a `waiting` ending on purpose (#208) --
 * the park holds the turn -- so the park is read off the NEWEST EVENT, and only a
 * claim without one under it means a run is working right now.
 *
 * Pure: shaped-thread facts in, one answer out. The thread read that feeds it is
 * the caller's, so a read that failed never reaches here -- the caller answers
 * `unreadable` for itself.
 */
export function threadHold(events: readonly TurnEvent[], openClaim: { ask: number; run: number } | undefined): ThreadHold {
  const newest = events[events.length - 1];
  if (openClaim !== undefined) {
    return newest === "waiting" ? { kind: "parked" } : { kind: "in-flight" };
  }
  if (newest === undefined || newest === "asked") return { kind: "free" };
  if (newest === "waiting") return { kind: "parked" };
  if (newest === "handed-off") return { kind: "in-flight" };
  // `returned` and `wrapped-up`: the ball is a person's. The ending says so for a run that
  // finished, and `holderOf` says so for a settlement (#847) — no run took the turn, so
  // nothing is in flight and machinery reviving the node would decide for the person.
  return { kind: "with-person" };
}

/**
 * Whether an agent was ever dispatched onto this node, from its thread.
 *
 * The `atomaton/launched` label used to answer this, and it was written BEFORE the
 * dispatch was attempted -- so a dispatch that was refused (a closed target, a request
 * already outstanding) left the label saying "launched" while nothing had been. The
 * dispatch marker is written by `dispatchRunner` itself, and only when it is about to
 * start a run, so the thread is the accurate record.
 *
 * Read from the shaped thread, which is safe because a dispatch marker is the
 * machinery's own comment and the guard never removes one -- so shaping cannot change
 * the answer.
 */
export function wasLaunched(comments: readonly ThreadEntry[], readers: TurnReaders): boolean {
  return comments.some((entry) => readers.isDispatchMarker(entry.body));
}
