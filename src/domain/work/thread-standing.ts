/**
 * thread-standing.ts — the thread as it stands at the moment of the act (#1066).
 *
 * ## The question
 *
 * Every person-ward handover — an expiry, a run's own ending, a refusal's label move,
 * a stop's stranded ask — tells a person "this node's turn is yours now, and nothing is
 * running or queued". That sentence is true only of the thread as it reads at the
 * moment the handover writes, and the reads each path made on the way there are
 * seconds old by then: a snapshot taken at the top of the script, a read the caller
 * folded into its own shape, or the caller's word about what it had just written.
 *
 * So one entry reads what the judgment needs, when the judgment is asked, and folds it
 * once — `readThreadStanding`. The reads are injected (`ThreadStandingReads`) because
 * this layer is pure and the adapters own the wire, but the entry MAKES them, so a read
 * happens at the call and not at whatever moment the caller first looked.
 *
 * ## What it says
 *
 * "What the thread says now" is the shaping's own vocabulary (`thread.ts`), read once:
 *
 *   - `holder` — whose the ball is: an agent's, the machinery's, or a person's;
 *   - `openClaim` — the ask no ending has answered yet, and the run that took it;
 *   - `newestTurnEvent` — the newest comment that is a turn event, and which event;
 *   - `machineryHold` — the newest comment carrying the machinery's own hold;
 *   - `standingStop` — the stop a person asked for that nothing has taken the turn
 *     since (#1232);
 *   - `newestWord` — the newest comment that is a quotation's opposite: the thread's
 *     latest word as it was written, folded once so no group walks the comments again;
 *   - `nodeClosed` — whether the node closed, read only where closure is the
 *     handover's stand-down (a path whose closed case is its own label bend, #352,
 *     asks nothing and reads `false`);
 *   - `checks` — the head's required checks, read only where a verdict flow stands
 *     behind the hand-off, and `undefined` when they could not be read.
 *
 * ## The stop that stands (#1232)
 *
 * A `!stop` leaves the machinery's `atomaton:stop=requested` receipt on the thread, and it
 * is deliberately NOT a turn event. A stop a live run honours ends with that run's own
 * ending, which is the event; a stop that no run is left to honour takes no turn either —
 * the claim the stopped run took stays open, because only an ending answers a claim, so
 * the shaping still says the ball is an agent's.
 *
 * `standingStop` is what the thread says about it instead: the newest stop with nothing
 * after it that took the turn — no ending, no claim, no request. That is the window a stop
 * leaves when nothing is there to honour it (a `!stop` that lands after the run exited
 * `0`, measured on #1175): the thread reads "a run holds this node" while nothing is
 * running. What reacts there is the run-side decision — `domain/work/reask-decision.ts`
 * refuses the second turn on this fact. The scheduled pass does not read this field:
 * `patrol-turns.ts` cancels a run that is still going under an old stop, and otherwise a
 * stop leaves the node going on to the dispatch hold, which reads the claimed ask as
 * `fresh` and stands down there.
 *
 * A stop followed by anything that took the turn is not standing. The thread has moved on,
 * and whether that ending honoured the stop is not a question this fold can answer.
 *
 * ## The facts beside the thread (#1144)
 *
 * The groups that decide on a standing need more than the thread's own words, and none
 * of what they need is in it: whether the run a claim names is still alive, whether the
 * node has a session on the ledger, what the pull request says of itself at this moment,
 * and how the children stand. Each is an optional read of its own — the thread is read
 * once, and so is each of these, at the call and not at the caller's top. Each answer
 * carries where it came from, so a judgment cannot mistake a run's status for the
 * thread's word: `runLiveness` says `source: "run-infrastructure"`, and the same marker
 * is on the other three.
 *
 * They are read over the thread's folded facts and only once the thread could be read:
 * every one of them is a question about something the thread names — the run a claim
 * points at, the children of this node — so a judgment whose thread was unreadable has
 * already stood down before it reaches them.
 *
 * ## What a failed read is
 *
 * A fact, not an exception: `thread` answers `undefined`, the entry returns
 * `readable: false`, and the judgment stands down on it — nobody can tell whether the
 * handover is still the thread's newest word. The node's closure and the checks travel
 * beside it, because a failed thread read does not un-close a node. A fact beside the
 * thread answers its own `read: false` when it could not be made, which is the same
 * rule one level down: a run nobody could ask about is not a run that has stopped, and
 * a judgment that cannot tell stands down.
 */
import {
  eventOf,
  shapedThread,
  type IdentifiedComment,
  type TurnEvent,
  type TurnReaders,
} from "./thread.ts";
import type { ThreadHolder } from "./handover.ts";
import type { RunPresenceRead, RunStatusRead } from "./stale-lock.ts";
import type { NodeState } from "./work-tree.ts";

/**
 * What a judgment reads of one required check — `delivery`'s `StandingVerdict` is a
 * superset of it. A separate shape rather than an import, because the layering this
 * repository declares runs `work → work` only: `delivery` depends on `work`, so the
 * arrow cannot turn back here.
 *
 * `name` is required because a verdict without its context answers no question a
 * required check asks: the ruleset requires NAMES, and a judgment that must say which
 * one stands in the way cannot get it back from a word about "a check" (#1149). The
 * three fields below it are the evidence a refusal quotes, and each is optional because
 * a caller may hold the rule without the words behind it.
 */
export interface CheckStanding {
  /** The context the ruleset requires. */
  readonly name: string;
  readonly standing: "pending" | "passing" | "failing" | "absent";
  /** The run's own words, for a refusal to quote. */
  readonly evidence?: { readonly status?: string; readonly conclusion?: string | null };
  /** Where a reader can see the run — carried by the mirror's verdict when it has one. */
  readonly detailsUrl?: string;
  /** Whether this verdict is older than CI's own run of the same name (#807). */
  readonly stale?: boolean;
}

/**
 * Whether a run is still doing something — the run infrastructure's answer, never the
 * thread's (#1144).
 *
 * A claim says who TOOK a turn and nothing about who is still there: a run killed by
 * its context budget, a lost runner or a timeout leaves the claim standing, and no word
 * inside the run can say so. That answer exists only outside the thread, and `source`
 * says so in the type, so a judgment that reads a run's status as the thread's own word
 * has to spell the two together itself rather than confusing them.
 *
 * Both reads answer their own `read: false` when they could not be made, never a guess
 * (`domain/work/stale-lock.ts`'s two shapes): a run nobody could ask about is not a run
 * that has stopped, and a judgment that cannot tell stands down.
 */
export interface RunLiveness {
  /** Which question this answers: the run infrastructure's, not the thread's. */
  readonly source: "run-infrastructure";
  /**
   * The claim's own run, or why it could not be read. Absent when the standing leaves no
   * claim open — and that absence is the THREAD's answer rather than the run's: the
   * thread named the claim, the run answered about it.
   */
  readonly claim?: RunStatusRead;
  /** Whether GitHub lists a run for this node that has not finished, or why it could not be read. */
  readonly node: RunPresenceRead;
}

/**
 * The session ledger's references for a node — what is there, never what it says (#1144).
 *
 * A session is a run's own memory. Reading its content here would put somebody else's
 * transcript in front of a judgment about the thread, so this carries pointers and
 * nothing else: `refs` empty under `read: true` is "no session", and `read: false` is
 * "nobody could look", which is a different answer and not an empty one.
 */
export type SessionLedger =
  | { readonly source: "session-store"; readonly read: true; readonly refs: readonly string[] }
  | { readonly source: "session-store"; readonly read: false; readonly why: string };

/**
 * `delivery`'s `MergeVerdict`, re-spelled for the reason `CheckStanding` is.
 *
 * The words are the same ones and the spellings must stay in step; only the import
 * cannot exist, because `delivery` depends on `work` and the arrow may not turn back.
 */
export type MergeStandingVerdict =
  | "clear"
  | "unrequired-failure"
  | "draft"
  | "conflicting"
  | "behind"
  | "blocked"
  | "unknown";

/** `delivery`'s `ActiveRun`, spelled so an adapter's value passes without a mapping. */
export interface ActiveRunStanding {
  readonly name: string;
  readonly evidence: { readonly status: string };
}

/**
 * What a merge judgment reads off a pull request at the standing's moment (#1144).
 *
 * `MergeSignals` minus everything that is not a read: the project's own configuration —
 * `merge.policy`, `merge.gates`, the governed paths — does not go stale with the thread
 * and stays where it is decided. What is here is what GitHub said about the pull request
 * and its head commit, read at the same call as the thread so a judgment cannot act on
 * one taken seconds after the other.
 *
 * Re-spelled rather than imported for the reason `CheckStanding` is: `delivery` depends on
 * `work`, so the arrow cannot turn back, and `MergeSignals` carries the project's own
 * configuration beside the facts read from GitHub.
 */
export interface MergeStanding {
  /** What the forge's computed merge state came to, against the active ruleset. */
  readonly verdict: MergeStandingVerdict;
  /** Whether the pull request is still open. A closed one is not mergeable. */
  readonly isOpen: boolean;
  readonly isDraft: boolean;
  readonly authoredByAgent: boolean;
  /** What stands for every name the head commit carries a run of. */
  readonly checks: readonly CheckStanding[];
  /** Workflow runs on the head commit that have not finished, of any workflow. */
  readonly activeRuns: readonly ActiveRunStanding[];
  /**
   * Whether anything was ever started for this head commit (#1229).
   *
   * `activeRuns` above cannot answer it: what has concluded drops out of that list, and
   * a concluded run is exactly the evidence that a dispatch would not be a duplicate.
   */
  readonly headStarted: boolean;
  /**
   * Whether a validation of this pull request was dispatched and has not concluded.
   *
   * No read of the head answers it: a validation runs at the default branch, so between
   * the dispatch and the CI run it starts there is a window in which nothing on the
   * commit says it was asked for. The pull request's hold marker is that window's only
   * record — and a second dispatch inside it CANCELS the first, because the validation
   * workflow runs one per pull request with `cancel-in-progress`.
   */
  readonly validationInFlight: boolean;
  /**
   * How many commits the base branch holds that the head does not, measured by comparing
   * the two — or absent when that could not be read.
   *
   * `verdict: "behind"` is GitHub's own answer and only exists where a ruleset requires a
   * current branch; this is the same fact read directly, so a repository without rulesets
   * and a pull request into a parent's work branch (which no ruleset covers) are asked too.
   */
  readonly behindBy?: number;
  /** The contexts the base branch's ruleset requires. */
  readonly requiredChecks: readonly string[];
  /** Whether GitHub will refuse a merge on this repository's behalf at all. */
  readonly requiredChecksEnforceable: boolean;
  /** The labels the pull request carries — its own attribute, not a computed verdict. */
  readonly labels: readonly string[];
}

/**
 * The merge facts a standing carries, or why the pull request could not be read.
 *
 * A failed read is its own `read: false` rather than an empty `signals`: a pull request
 * nobody could read is not one with no checks.
 */
export type MergeSignalsRead =
  | { readonly source: "merge-signals"; readonly read: true; readonly signals: MergeStanding }
  | { readonly source: "merge-signals"; readonly read: false; readonly why: string };

/** One child of this node, as the tree and this node's thread say it stands (#1144). */
export interface SiblingStanding {
  readonly number: number;
  /** How the work there stands, in the tree's own vocabulary. */
  readonly state: NodeState;
  /**
   * Whether an AGENT started a run on this child (`wasLaunchedByAgentOn`, #1283).
   *
   * A run a person started by hand is theirs: the parent does not wait for it, and its
   * close does not wake the parent. A child nothing started at all is neither.
   */
  readonly launched: boolean;
  /** Whether that child's completion report stands on this node's thread. */
  readonly reported: boolean;
  /** Whether the child's own pull request merged. */
  readonly merged: boolean;
}

/**
 * Whether an open child is work its parent still waits for (#1278).
 *
 * One definition, because two readers ask it of the same child and must not answer
 * differently: the park's read (`domain/work/turn-standing.ts`, `launchedOpenUnder`) and
 * the aggregation gate that re-invokes the parent (`adapters/github/sibling-check.ts`).
 *
 * A child no agent started is not work in progress — a later phase of a plan sits
 * unlaunched until the phase before it finishes, and no run and no aggregation
 * re-invocation is coming for it (#1278); a child a person started is running on their
 * account, and is not the parent's to wait for (#1283). A child that posted its
 * completion report, or whose own pull request merged, is finished whatever its state
 * still says.
 */
export function childStillWorking(
  child: Pick<SiblingStanding, "launched" | "reported" | "merged">,
): boolean {
  return child.launched && !child.reported && !child.merged;
}

/**
 * A pull request opened against this node, and how it stands.
 *
 * Its own shape rather than a `SiblingStanding`, because a pull request posts no
 * completion report: it closes, and that is the whole of what it says.
 */
export interface LinkedPullStanding {
  readonly number: number;
  readonly state: NodeState;
}

/**
 * What is attached under this node — children, and pull requests (#1144).
 *
 * Both lists, because a turn parks on either: `launch_sub_agent` starts an issue under
 * this node and waits for it, and `create_pr` waits on the pull request it just opened.
 * A leaf issue has no children at all, so a read that carried only children would call
 * that park "nothing is open under this node" and release a node a reviewer is working
 * (#1145 review — the reader this replaces counted both, `openUnderOf`).
 *
 * The children's second fact — whether each has posted its report here — is beside it in
 * `SiblingStanding` because only children report: GitHub's sub-issue links say how a child
 * stands, and the parent's own comments say whether that child's report reached it. A
 * report nobody could look for is not a missing report, so that failure is this read's
 * `read: false` rather than `reported: false` on a child.
 */
export type SiblingsRead =
  | {
      readonly source: "issue-tree";
      readonly read: true;
      readonly children: readonly SiblingStanding[];
      readonly pullRequests: readonly LinkedPullStanding[];
    }
  | { readonly source: "issue-tree"; readonly read: false; readonly why: string };

/**
 * The claim the walk leaves open: the unanswered ask and the run that holds it.
 *
 * Named because the reads beside the thread are given the thread's facts and read this one
 * out of them: a run's liveness is a question about this claim, so the pointer travels in
 * the fold rather than being re-read from the thread by whoever wired the read.
 */
export interface OpenClaim {
  readonly ask: number;
  readonly run: number;
}

/**
 * How the canonical read gets its facts.
 *
 * The entry makes these reads when it is called, not when the caller happened to look
 * first: a caller that read at the top of its script and handed the snapshot over is
 * how a judgment came to answer about a thread that had already moved (#998's residue).
 */
export interface ThreadStandingReads {
  /**
   * The node's comments, oldest first, as `readRunWatchThread`'s entries — or
   * `undefined` when the read failed. A thread nobody can read is not a thread whose
   * newest word is the handover.
   */
  readonly thread: () => readonly IdentifiedComment[] | undefined;
  /** The vocabulary the thread is read through; `adapters/github/thread.ts` exports one. */
  readonly readers: TurnReaders;
  /**
   * Whether the node closed. Left out by a path whose closed case is its own label
   * bend: `applyTurnLabels` strips both labels off a closed target (#352), so standing
   * that path's handover down over closure would leave the guard on a node nobody will
   * ever work. An unreadable state is not a closed one.
   */
  readonly nodeClosed?: () => boolean;
  /**
   * The head's required checks, or `undefined` when they could not be read. Left out
   * by a path with nothing machinery-side standing behind them: a verdict flow owns no
   * hand-off there, so the reads would be ones the judgment cannot use.
   */
  readonly checks?: () => readonly CheckStanding[] | undefined;
  /**
   * Whether a run is still doing something — the run infrastructure's answer about the
   * claim this thread leaves open (#1144). Asked with the thread's folded facts because
   * the claim is the thread's: the pointer comes from the thread, the liveness never
   * does. Left out by a path that does not gate an act on a run's life.
   */
  readonly runLiveness?: (facts: ThreadFacts) => RunLiveness;
  /** The session ledger's references for this node, content unread (#1144). */
  readonly sessions?: (facts: ThreadFacts) => SessionLedger;
  /** What the pull request says of itself and its head, read now (#1144). */
  readonly mergeSignals?: (facts: ThreadFacts) => MergeSignalsRead;
  /** This node's children, and whether each posted its completion report here (#1144). */
  readonly siblings?: (facts: ThreadFacts) => SiblingsRead;
  /**
   * Whether a body is a stop a person asked for (#1232) — `STOP_TAG`'s receipt.
   *
   * Its own reader rather than a `TurnReaders` entry, because a stop is not a turn event:
   * see `ThreadFacts.standingStop`. Left out by a caller with no question about a stop,
   * which reads as one never standing.
   */
  readonly stopRequested?: (body: string) => boolean;
}

/** The thread's own facts, from the one walk the shaping takes. */
export interface ThreadFacts {
  /** The comments that survive the guard's shaping, oldest first. */
  readonly comments: readonly IdentifiedComment[];
  /** The vocabulary the comments are read through. */
  readonly readers: TurnReaders;
  /** Whose the ball is, from the shaping's three answers. */
  readonly holder: ThreadHolder;
  /** The claim the walk leaves open: the unanswered ask and the run that holds it. */
  readonly openClaim?: OpenClaim;
  /** The newest comment that is a turn event, and which event it is. */
  readonly newestTurnEvent?: { readonly id: number; readonly event: TurnEvent };
  /** The newest comment carrying the machinery's own hold, when one does. */
  readonly machineryHold?: number;
  /**
   * A stop a person asked for that nothing has taken the turn since (#1232).
   *
   * Set when a stop is the newest word that could take the turn: no ending, no claim and
   * no request came after it. That is a stop nothing is left to honour — the claim it was
   * aimed at stays open and no run is watching — which is how a judgment can refuse to act
   * for a run a person has already stopped.
   *
   * Absent when the path supplied no `stopRequested` reader: a caller with no question
   * about a stop reads no stop.
   */
  readonly standingStop?: { readonly id: number };
  /**
   * The newest comment that is not a quotation, as it was written.
   *
   * A pointer and not a reading: whether it is a person's command, a machinery marker or
   * an ordinary remark stays with the judgment that asked for it, and both the id and the
   * body are here so that judgment need not walk the comments to find the one it is about.
   */
  readonly newestWord?: { readonly id: number; readonly body: string; readonly isHuman: boolean };
}

/**
 * The facts beside the thread — each read over the thread's own facts, at the same call,
 * and none of them the thread's word.
 *
 * `undefined` means the path did not ask. A read that was asked and could not be made is
 * the field's own "could not be read" answer, because that is a fact too — and one every
 * judgment over these has to stand down on rather than read as a value.
 */
export interface OutsideFacts {
  readonly runLiveness: RunLiveness | undefined;
  readonly sessions: SessionLedger | undefined;
  readonly mergeSignals: MergeSignalsRead | undefined;
  readonly siblings: SiblingsRead | undefined;
}

/**
 * The thread as it stands, read once at the moment the judgment is asked.
 *
 * A union rather than a flat shape with defaults: a thread nobody could read has no
 * holder, no newest word and no comments, and saying `person` there would be an answer
 * nothing measured. Every driver checks `readable` first, which is the judgment's rule 1.
 */
export type ThreadStanding =
  | ({
      readonly readable: true;
      /** Whether the node closed; `false` when it is open or closure was not asked. */
      readonly nodeClosed: boolean;
      /** The head's required checks; `undefined` when unread, not asked, or not read. */
      readonly checks: readonly CheckStanding[] | undefined;
    } & ThreadFacts &
      OutsideFacts)
  | {
      readonly readable: false;
      /** Read even when the thread could not be: a failed thread read does not un-close a node. */
      readonly nodeClosed: boolean;
      readonly checks: readonly CheckStanding[] | undefined;
    };

/**
 * The thread as it stands where the read succeeded — what a caller holds after it has
 * narrowed `readable`, and what a helper asked about one fact (a hold, a comment's
 * position) can be typed on.
 */
export type ReadableStanding = Extract<ThreadStanding, { readonly readable: true }>;

/**
 * The thread as it stands, with every read made now.
 *
 * The order is the reads' own: the thread first (it decides whether anything else can be
 * judged), then the node's closure, then the checks; the thread is then folded once, and
 * the facts beside it are read over that fold in the order they are declared. A failed
 * thread read is carried as a fact rather than thrown, so a caller that needs the closure
 * for a write of its own still gets it — and the facts beside the thread are not read at
 * all, because every one of them is a question about something the thread names.
 */
export function readThreadStanding(reads: ThreadStandingReads): ThreadStanding {
  const thread = reads.thread();
  const nodeClosed = readOrFalse(reads.nodeClosed);
  const checks = readOrUndefined(reads.checks);
  if (thread === undefined) return { readable: false, nodeClosed, checks };
  const facts = foldThread(thread, reads);
  const runLiveness = readOrUnreadable(reads.runLiveness, unreadableLiveness, facts);
  const sessions = readOrUnreadable(reads.sessions, unreadableSessions, facts);
  const mergeSignals = readOrUnreadable(reads.mergeSignals, unreadableMergeSignals, facts);
  const siblings = readOrUnreadable(reads.siblings, unreadableSiblings, facts);
  return {
    readable: true,
    ...facts,
    nodeClosed,
    checks,
    runLiveness,
    sessions,
    mergeSignals,
    siblings,
  };
}

/**
 * The same standing, with facts beside the thread read now over the fold already made.
 *
 * For a path that learns from the thread itself whether it needs a fact beside it: whose
 * the ball is decides whether a run's life is a question at all, and only a hand-back
 * asks after the children. Reading those up front costs a run listing and the link reads
 * on every call, most of which never consult them. The thread is not read again — the
 * standing is the one read the caller judged on — and each fact asked is read the way
 * `readThreadStanding` reads it: a read that throws is that fact's own "could not be
 * read". A fact not asked keeps whatever the standing already carried.
 */
export function withFactsBeside(
  standing: ReadableStanding,
  reads: Pick<ThreadStandingReads, "runLiveness" | "siblings">,
): ReadableStanding {
  return {
    ...standing,
    ...(reads.runLiveness !== undefined
      ? { runLiveness: readOrUnreadable(reads.runLiveness, unreadableLiveness, standing) }
      : {}),
    ...(reads.siblings !== undefined ? { siblings: readOrUnreadable(reads.siblings, unreadableSiblings, standing) } : {}),
  };
}

/** The thread's own facts, from the one walk the shaping takes. */
function foldThread(thread: readonly IdentifiedComment[], reads: ThreadStandingReads): ThreadFacts {
  const readers = reads.readers;
  const shaped = shapedThread(thread, readers);
  const newest = newestTurnEvent(shaped.comments, readers);
  const hold = newestHold(shaped.comments, readers);
  const stop = standingStop(shaped.comments, reads);
  const word = newestWord(shaped.comments);
  return {
    comments: shaped.comments,
    readers,
    holder: shaped.holder,
    ...(shaped.openClaim !== undefined ? { openClaim: shaped.openClaim } : {}),
    ...(newest !== undefined ? { newestTurnEvent: newest } : {}),
    ...(hold !== undefined ? { machineryHold: hold } : {}),
    ...(stop !== undefined ? { standingStop: stop } : {}),
    ...(word !== undefined ? { newestWord: word } : {}),
  };
}

/** The newest comment that is not a quotation, as it was written. */
function newestWord(
  comments: readonly IdentifiedComment[],
): { readonly id: number; readonly body: string; readonly isHuman: boolean } | undefined {
  for (let index = comments.length - 1; index >= 0; index -= 1) {
    const entry = comments[index]!;
    if (entry.quoted) continue;
    return { id: entry.id, body: entry.body, isHuman: entry.isHuman };
  }
  return undefined;
}

/** The newest comment that is a turn event, and which event it is — one backward walk. */
function newestTurnEvent(
  comments: readonly IdentifiedComment[],
  readers: TurnReaders,
): { readonly id: number; readonly event: TurnEvent } | undefined {
  for (let index = comments.length - 1; index >= 0; index -= 1) {
    const entry = comments[index]!;
    const event = eventOf(entry, readers);
    if (event !== undefined) return { id: entry.id, event };
  }
  return undefined;
}

/** The newest comment carrying the machinery's hold, quotations stepped over. */
function newestHold(comments: readonly IdentifiedComment[], readers: TurnReaders): number | undefined {
  for (let index = comments.length - 1; index >= 0; index -= 1) {
    const entry = comments[index]!;
    if (entry.quoted) continue;
    if (readers.isMachineryHold(entry.body)) return entry.id;
  }
  return undefined;
}

/**
 * The stop a person asked for that nothing has taken the turn since (#1232).
 *
 * One backward walk, and it answers nothing the moment it meets a word that owns the turn
 * now: an ending, or any other turn event, or a claim — `atomaton:took`, which is how a run
 * that started AFTER the stop makes it moot, since the watcher honours only stops written
 * since its own start. What it finds is therefore a stop at the end of the thread's
 * history rather than one anywhere in it.
 *
 * A quotation is NOT stepped over, and this is the one walk here where that is right. The
 * receipt for a `!stop` that carried another command preserves the removed comment, so the
 * body carries `atomaton:quotes` and the shaping reads it as somebody else's words — while
 * the stop on it is the machinery's own prose, written above the fence. `stopRequested`
 * reads prose only, so the tag inside the preserved fence stays invisible and the
 * machinery's tag is read; skipping the quotation whole would lose the one word that says
 * the person asked, which is `watch-for-stop.ts`'s rule for the same body (#297).
 */
function standingStop(
  comments: readonly IdentifiedComment[],
  reads: ThreadStandingReads,
): { readonly id: number } | undefined {
  const stop = reads.stopRequested;
  if (stop === undefined) return undefined;
  for (let index = comments.length - 1; index >= 0; index -= 1) {
    const entry = comments[index]!;
    if (eventOf(entry, reads.readers) !== undefined) return undefined;
    if (reads.readers.claim(entry.body) !== undefined) return undefined;
    if (stop(entry.body)) return { id: entry.id };
  }
  return undefined;
}

/** A read whose failure is the caller's declared default, not an exception. */
function readOrFalse(read: (() => boolean) | undefined): boolean {
  if (read === undefined) return false;
  try {
    return read();
  } catch {
    return false;
  }
}

/** A read whose failure is "could not be read", which the judgment treats as not concluded. */
function readOrUndefined(read: (() => readonly CheckStanding[] | undefined) | undefined): readonly CheckStanding[] | undefined {
  if (read === undefined) return undefined;
  try {
    return read();
  } catch {
    return undefined;
  }
}

/**
 * A fact beside the thread, read over the thread's own facts — or the answer it could not
 * give.
 *
 * `undefined` is "this path did not ask". A read that was asked and threw comes back as
 * its own `read: false`, the same rule `readOrFalse`/`readOrUndefined` above follow one
 * level up: a judgment stands down on a failed read, and it cannot do that if the failure
 * arrives as a missing field.
 */
function readOrUnreadable<T>(
  read: ((facts: ThreadFacts) => T) | undefined,
  unreadable: (why: string) => T,
  facts: ThreadFacts,
): T | undefined {
  if (read === undefined) return undefined;
  try {
    return read(facts);
  } catch (error) {
    return unreadable(whyOf(error));
  }
}

/** What a thrown read has to say for itself, with an answer when it said nothing. */
function whyOf(error: unknown): string {
  const why = error instanceof Error ? error.message : String(error);
  return why === "" ? "the read threw nothing it could say" : why;
}

/** Neither question could be asked, so neither is answered: "unknown", not "no run". */
function unreadableLiveness(why: string): RunLiveness {
  return { source: "run-infrastructure", claim: { read: false, why }, node: { read: false, why } };
}

function unreadableSessions(why: string): SessionLedger {
  return { source: "session-store", read: false, why };
}

function unreadableMergeSignals(why: string): MergeSignalsRead {
  return { source: "merge-signals", read: false, why };
}

function unreadableSiblings(why: string): SiblingsRead {
  return { source: "issue-tree", read: false, why };
}

/**
 * The shaped comments, or none when the thread could not be read.
 *
 * For a path that reads one body off the standing — an ending's own tag, a take-down
 * notice — without first narrowing `readable`: an unreadable thread has no comments, and
 * the judgment asked beside it stands down on that fact rather than on this answer.
 */
export function standingComments(standing: ThreadStanding): readonly IdentifiedComment[] {
  return standing.readable ? standing.comments : [];
}

/**
 * The machinery hold this caller itself armed, or `undefined` (#1046).
 *
 * A park's ending anchors on the hold its own tool wrote rather than on the ask: the
 * hold is newer than the ask by construction, and it did not move the turn — the
 * machinery is holding the node for the verdict a tool just dispatched, and the park's
 * sentence ("nothing runs here until that verdict speaks") is true of it.
 *
 * `standing.machineryHold` is the NEWEST hold on the thread, which is a different
 * question. A turn that resumed after this run — a person's stop ended the park, a newer
 * ask was claimed, that run armed a validation of its own — leaves ITS hold newest, and
 * a park that adopted it would be anchoring on a word it did not write. The judgment
 * would then find the thread's newest event to be "this run's own" hold and post
 * "nothing is running on this node" over a run that has just started.
 *
 * So a hold counts only while nothing between the ask this run claimed and it moved the
 * turn: no request, no ending, no claim but this run's own.
 */
export function ownHold(standing: ThreadStanding, ask: number, run: number): number | undefined {
  if (!standing.readable) return undefined;
  const hold = standing.machineryHold;
  if (hold === undefined) return undefined;
  const { comments, readers } = standing;
  const from = comments.findIndex((entry) => entry.id === ask);
  const to = comments.findIndex((entry) => entry.id === hold);
  if (from < 0 || to <= from) return undefined;
  for (const entry of comments.slice(from + 1, to)) {
    if (entry.quoted) continue;
    const claim = readers.claim(entry.body);
    if (claim !== undefined) {
      if (claim.run !== run) return undefined;
      continue;
    }
    // A request or an ending is another turn's word. A hold is not: it is the machinery
    // holding the node, which is the same state this caller is in — and a run that armed
    // one hold and then another still writes both under its own ask.
    if (eventOf(entry, readers) !== undefined && !readers.isMachineryHold(entry.body)) return undefined;
  }
  return hold;
}
