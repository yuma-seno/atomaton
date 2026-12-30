/**
 * node-standing.ts — whose turn a node is, judged from its thread and from the facts the
 * thread makes necessary (#1974).
 *
 * Pure but for the reads `NodeSnapshot` hands in: `adapters/github/node-snapshot.ts` makes
 * them, and only the ones a thread needs are called. Labels are deliberately not among
 * them: the machinery's labels are output, and a person's label decides no turn.
 *
 * No answer here says anything about the API ("not read yet"): a fact that cannot be read
 * makes the whole answer `unreadable`.
 */
import { requestOf, type Request, type RequestEntry } from "./request.ts";
import { askExpired, ASK_UNSEEN_GRACE_SECONDS, PARK_COLLECTION_MINUTES } from "./stale-lock.ts";

export interface NodeComment extends RequestEntry {
  readonly isHuman: boolean;
  /** Who wrote it, for the permission a person's command needs. */
  readonly author?: string;
  /** ISO-8601. */
  readonly at?: string;
  /** The run that claimed an ask with this comment. */
  readonly tookRun?: number;
  /** The run whose end mark this comment is. */
  readonly endedRun?: number;
  /** The agent a dispatch marker started. */
  readonly dispatchedAgent?: string;
  /** The machinery recorded that this node's children were started and its run ended. */
  readonly launched?: true;
  /** That record is of child issues only, not of a pull request. */
  readonly launchedChildren?: true;
  /** The machinery collected the finished children and asked for the parent's agent. */
  readonly aggregated?: true;
  /** The machinery asked for an agent because a pull request of this issue merged. */
  readonly mergeCollected?: true;
  /** The comment records an environment issue the node waits for. */
  readonly awaits?: true;
  /** The machinery already told a person this node is stuck. */
  readonly escalated?: true;
}

/** A sub-issue, linked pull request or awaited issue. */
export interface ChildNode {
  readonly number: number;
  readonly open: boolean;
  /** ISO-8601; absent while open, or when the read carries no time. */
  readonly closedAt?: string;
}

export interface RunRecord {
  readonly id: number | undefined;
  /** `agent` takes a node's turn, `validation` runs its checks, a `router` passes a comment on. */
  readonly workflow: "agent" | "validation" | "router";
  readonly live: boolean;
  /** A queued run is coming, not two runs at once. */
  readonly running: boolean;
  readonly createdAt: string;
  /** Finished, and not in success. */
  readonly unsuccessful?: true;
}

/**
 * The facts about one node. The four functions read GitHub when called and throw when it
 * does not answer.
 */
export interface NodeSnapshot {
  readonly open: boolean;
  readonly isPullRequest: boolean;
  /** Oldest first. A person's `command` is as written: `canWrite` has not been asked. */
  readonly comments: readonly NodeComment[];
  /** A launch of children waits for this commit's checks. */
  readonly heldLaunch?: { readonly sha: string };
  /** The pull request stands in the merge queue. */
  readonly queued?: true;
  /** The run whose ending is being handled, listed by `runsSince` as one that is over. */
  readonly endingRun?: number;
  /** One of these runs that is not over, if any. */
  readonly liveRun: (runs: readonly number[]) => number | undefined;
  /** This node's runs created at or after `at`. */
  readonly runsSince: (at: string) => readonly RunRecord[];
  readonly children: () => readonly ChildNode[];
  readonly canWrite: (login: string | undefined) => boolean;
}

export type SnapshotRead =
  | { readonly read: true; readonly node: NodeSnapshot }
  | { readonly read: false; readonly why: string };

export type Turn =
  | { readonly holder: "person" }
  | { readonly holder: "child"; readonly open: readonly number[] }
  /** `run`: a claim's run is alive. `start`: a run is coming. `checks`: only CI or the merge queue. */
  | { readonly holder: "machine"; readonly on: "run" | "start" | "checks" };

export type Due =
  | { readonly kind: "nothing" }
  | { readonly kind: "resume"; readonly agent: string }
  | { readonly kind: "redispatch"; readonly ask: number }
  /** The thread records children as launched, and there are none. */
  | { readonly kind: "notify"; readonly comment: number };

export type Standing =
  | { readonly kind: "unreadable"; readonly why: string }
  | { readonly kind: "settled"; readonly turn: Turn; readonly due: Due };

export function standNode(snapshot: SnapshotRead, nowMs: number): Standing {
  if (!snapshot.read) return { kind: "unreadable", why: snapshot.why };
  try {
    return { kind: "settled", ...judge(snapshot.node, nowMs) };
  } catch (error) {
    return { kind: "unreadable", why: (error as Error).message };
  }
}

interface Judged {
  readonly turn: Turn;
  readonly due: Due;
}

const NOTHING: Due = { kind: "nothing" };
const PERSON: Judged = { turn: { holder: "person" }, due: NOTHING };
/** No run is answering the request and nothing ended it. Whether to start it again is `restartDecision`'s. */
const stranded = (ask: number): Judged => ({ turn: PERSON.turn, due: { kind: "redispatch", ask } });
const machine = (on: "run" | "start" | "checks"): Judged => ({ turn: { holder: "machine", on }, due: NOTHING });

function judge(node: NodeSnapshot, nowMs: number): Judged {
  const claimed = openClaimRuns(node.comments);
  if (claimed.length > 0 && node.liveRun(claimed) !== undefined) return machine("run");
  // On a closed node only a live run is anything moving: what was asked before the close
  // is not coming (#2096, #2061).
  if (!node.open) return PERSON;

  const { comments, request } = newestRequest(node);
  const ask = unstartedAsk(comments, request);
  if (ask !== undefined) return judgeAsk(node, ask, nowMs);
  // Before the children: a launch that waits for CI has none yet.
  if (node.heldLaunch !== undefined || node.queued) return machine("checks");
  // A pull request has no children to wait for.
  const handed = node.isPullRequest ? -1 : handedBelow(comments);
  const handover = handed < 0 ? undefined : judgeHandover(node, comments, handed, nowMs);
  if (handover !== undefined) return handover;
  // The open claim's run is over, or the request was closed by a record that answers for none.
  const last = comments.findLast((c) => c.tookAsk !== undefined && c.tookRun !== undefined);
  if (last !== undefined && claimed.includes(last.tookRun!) && (request === undefined || request.state === "handed-over")) {
    return stranded(last.tookAsk!);
  }
  if (request?.to === "agent" && wrappedOnly(comments, request.ask)) return stranded(request.ask);
  return PERSON;
}

/** Closed by a `wrapped-up` record alone: no run claimed the request and none reported on it. */
function wrappedOnly(comments: readonly NodeComment[], ask: number): boolean {
  const later = comments.slice(comments.findIndex((c) => c.id === ask) + 1);
  return later.some((c) => c.wrappedAsk === ask) && !later.some((c) => c.tookAsk === ask || c.ended !== undefined);
}

/**
 * The runs of the claims nothing has closed. A run's end mark closes its claim even while the
 * run is still tidying up. A waiting ending written without a run number closes them all.
 */
function openClaimRuns(comments: readonly NodeComment[]): number[] {
  const open = comments.flatMap((claim, index) => {
    if (claim.tookRun === undefined) return [];
    const closed = comments
      .slice(index + 1)
      .some(
        (later) =>
          later.endedRun === claim.tookRun ||
          later.wrappedAsk === claim.tookAsk ||
          later.ended?.answers === claim.tookAsk ||
          (later.ended !== undefined && recordsWorkBelow(later) && later.endedRun === undefined),
      );
    return closed ? [] : [claim.tookRun];
  });
  return [...new Set(open)];
}

/**
 * The newest request, without the commands of people who may not write. Permission is asked
 * only of a command that would otherwise be the request and that no run was started for.
 */
function newestRequest(node: NodeSnapshot): { comments: readonly NodeComment[]; request: Request | undefined } {
  let comments = node.comments;
  for (;;) {
    const request = requestOf(comments);
    if (!request?.command || comments.some((c) => c.tookAsk === request.ask)) return { comments, request };
    const at = comments.findIndex((c) => c.id === request.ask);
    if (node.canWrite(comments[at]!.author)) return { comments, request };
    const { command: _refused, ...rest } = comments[at]!;
    comments = comments.with(at, rest);
  }
}

interface Ask {
  readonly id: number;
  /** When it was last asked for: the start mark, when one followed the request. */
  readonly at?: string;
  /** A start mark says a run was asked of GitHub. */
  readonly marked: boolean;
}

/**
 * The request for an agent that no run has taken up: the newest request, or a later dispatch
 * marker that stands for none (a launched child's first run has no other record).
 */
function unstartedAsk(comments: readonly NodeComment[], request: Request | undefined): Ask | undefined {
  const requestIndex = request === undefined ? -1 : comments.findIndex((c) => c.id === request.ask);
  const markerIndex = comments.findLastIndex((c) => c.dispatchedAgent !== undefined && c.dispatchedFor === undefined);
  const bare = markerIndex > requestIndex;
  const index = bare ? markerIndex : requestIndex;
  if (index < 0) return undefined;
  if (!bare && (request!.to !== "agent" || request!.state === "returned" || request!.state === "withdrawn")) return undefined;

  const { id, tookAsk, at } = comments[index]!;
  const later = comments.slice(index + 1);
  // A runner appends its claim to the dispatch marker itself (`claim-turn.ts`).
  if (tookAsk === id || later.some((c) => c.tookAsk !== undefined || c.wrappedAsk === id || c.ended?.answers === id)) {
    return undefined;
  }
  const mark = later.findLast((c) => c.dispatches || c.dispatchedFor === id);
  const since = mark?.at ?? at;
  return { id, ...(since === undefined ? {} : { at: since }), marked: bare || mark !== undefined };
}

function judgeAsk(node: NodeSnapshot, ask: Ask, nowMs: number): Judged {
  // A pull request's request goes through CI, until the start mark.
  const waiting = machine(node.isPullRequest && !ask.marked ? "checks" : "start");
  // A run for a request this young may not be listed yet.
  if (ask.at === undefined) return waiting;
  const young = nowMs - Date.parse(ask.at) < ASK_UNSEEN_GRACE_SECONDS * 1000;
  if (young && node.endingRun === undefined) return waiting;

  const runs = node.runsSince(ask.at);
  // An ending run made since the request is the run that was for it, so none is on its way.
  // An older one says nothing about a request written while it was finishing.
  if (young && !runs.some((run) => run.id === node.endingRun && run.workflow === "agent")) return waiting;
  const live = runs.filter((run) => run.live);
  if (live.length > 0) return live.some((run) => run.workflow === "agent") ? machine("start") : waiting;
  // A run that ended without taking the request up leaves nobody working on it. A comment's
  // router that succeeded without a claim only passed the comment on.
  if (runs.some((run) => run.workflow === "agent" || (run.workflow === "router" && run.unsuccessful))) return stranded(ask.id);
  return askExpired(ask.at, nowMs) ? stranded(ask.id) : waiting;
}

/** A tool recorded that it left work to wait for under the node. */
const recordsWorkBelow = (comment: NodeComment): boolean => comment.launched === true || comment.awaits === true;

/**
 * An old `waiting` says only that a run ended, so its links are asked while it is the newest
 * record on the thread. One with a later ask, claim or ending is superseded: every such node
 * would cost a read of its links for as long as it stays open.
 */
function newestIsOldWaiting(comments: readonly NodeComment[]): number {
  const index = comments.findLastIndex((c) => c.tookAsk !== undefined || c.ended !== undefined || c.command !== undefined || c.dispatches === true);
  return comments[index]?.ended?.verb === "waiting" ? index : -1;
}

/** Whether this ending says the node went somewhere else than the work under it. */
function takesBack({ ended, endedRun }: NodeComment): boolean {
  if (ended === undefined || ended.verb === "waiting") return false;
  // `answers=0 done` with no run is the machinery handing the node back. A run that claimed
  // nothing writes `answers=0` too, and it gives nothing back.
  const handedBack = ended.verb === "done" && ended.answers === 0 && endedRun === undefined;
  return ended.to !== undefined || ["handoff", "stopped", "refused"].includes(ended.verb) || handedBack;
}

/**
 * The newest record of work under the node that still stands, or -1. A later run's claim does
 * not remove it: that run may end with the work still open and write only `done`. So only the
 * endings since the newest claim can take the node back.
 */
export function handedBelow(comments: readonly NodeComment[]): number {
  // What the machinery collected is not waited for again: children by their aggregation, a
  // pull request (`create_pr`'s record) by the directive that follows its merge. Neither
  // collects the other's.
  const aggregated = comments.findLastIndex((c) => c.aggregated === true);
  const merged = comments.findLastIndex((c) => c.mergeCollected === true);
  const collected = (c: NodeComment, i: number) => !c.awaits && i < (c.launchedChildren === true ? aggregated : merged);
  const record = comments.findLastIndex((c, i) => recordsWorkBelow(c) && !collected(c, i));
  const index = Math.max(record, newestIsOldWaiting(comments));
  if (index < 0) return -1;
  const since = Math.max(index, comments.findLastIndex((c) => c.tookAsk !== undefined));
  // The record itself may be such an ending (`awaits` written with no claim), so only later ones count.
  return comments.slice(since + 1).some((c) => !recordsWorkBelow(c) && takesBack(c)) ? -1 : index;
}

/**
 * The node was handed to the work under it: the children's while one is open, then the parent
 * resumes. Undefined when the links show nothing was handed over.
 */
function judgeHandover(node: NodeSnapshot, comments: readonly NodeComment[], index: number, nowMs: number): Judged | undefined {
  const children = node.children();
  const open = children.filter((child) => child.open).map((child) => child.number);
  if (open.length > 0) return { turn: { holder: "child", open }, due: NOTHING };

  // A run that claimed the node since has seen what closed before it.
  const claimed = comments.findLastIndex((c, i) => i > index && c.tookAsk !== undefined);
  const handedAt = comments[claimed < 0 ? index : claimed]!.at ?? "";
  // A child whose close time was not read counts as closed after the handover.
  const closed = children.filter((child) => child.closedAt === undefined || child.closedAt >= handedAt);
  if (closed.length > 0) {
    const agent = comments[index]!.agent ?? comments.findLast((c) => c.agent !== undefined)?.agent;
    if (agent === undefined) return PERSON;
    const last = closed.map((child) => child.closedAt ?? handedAt).sort().at(-1)!;
    const overdue = nowMs - Date.parse(last) >= PARK_COLLECTION_MINUTES * 60_000;
    return overdue ? { turn: PERSON.turn, due: { kind: "resume", agent } } : machine("start");
  }

  const launched = comments.findLastIndex((c, i) => i >= index && c.launched);
  if (launched < 0 || launched < claimed) return undefined;
  if (comments.slice(launched + 1).some((c) => c.escalated)) return PERSON;
  return { turn: PERSON.turn, due: { kind: "notify", comment: comments[launched]!.id } };
}

/** Two agent runs executing on one node at once, which the patrol reports. */
export function twoRunsOf(runs: readonly RunRecord[]): readonly (number | undefined)[] | undefined {
  const running = runs.filter((run) => run.live && run.running && run.workflow === "agent");
  return running.length > 1 ? running.map((run) => run.id) : undefined;
}
