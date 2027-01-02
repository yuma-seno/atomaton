/**
 * request.ts — the request a node's thread currently holds: who it is for, under what
 * condition, how far it has got, and who made it.
 *
 * Pure. The tag formats live in `adapters/github/tags.ts`; a caller decodes each comment
 * into a `RequestEntry` and this module only folds them.
 *
 * A request is made by an ending comment carrying `to=`, or by a person's `/<agent>` comment. Its state then moves only on
 * later comments that point at that comment's id with `answers=`: a dispatch marker or a claim hands it over, a
 * `refused` or `done` ending gives it back, a `stopped` ending withdraws it.
 */

/** Who the request is for. */
export type RequestTarget = "agent" | "person";

/** When the request may be acted on: at once, or once the checks of one commit are in. */
export type RequestCondition = { readonly kind: "none" } | { readonly kind: "checks"; readonly sha: string };

/** How far the request has got. */
export type RequestState = "waiting" | "handed-over" | "returned" | "withdrawn";

export interface Request {
  readonly to: RequestTarget;
  /** The agent named, when `to` is `agent` and the thread names one (`next=`). */
  readonly addressee?: string;
  /** The agent to start instead when the checks are red (`next-on-red=`). */
  readonly onRed?: string;
  readonly when: RequestCondition;
  readonly state: RequestState;
  /** The agent that wrote the ending comment, when it carries an agent tag. */
  readonly sender?: string;
  /** A person's `/<agent>` comment made it. No ending starts such a request. */
  readonly command?: true;
  /** The id of the ending comment that made the request: what later comments answer. */
  readonly ask: number;
}

/** One comment of the thread, already decoded by the adapter. */
export interface RequestEntry {
  readonly id: number;
  /** `atomaton:agent` — the agent that wrote the comment. */
  readonly agent?: string;
  /** The agent a person's `/<agent>` comment names, when that person may start a run. */
  readonly command?: string;
  /** `atomaton:next` — the agent a hand-off names. */
  readonly next?: string;
  /** `atomaton:next-on-red` — the agent a request names for red checks. */
  readonly nextOnRed?: string;
  readonly ended?: {
    readonly verb: string;
    readonly answers: number;
    readonly to?: RequestTarget;
    readonly checksSha?: string;
  };
  /** `atomaton:dispatch`, without its take-back: an agent was asked to run on this node. */
  readonly dispatches?: true;
  /** The comment id an `atomaton:dispatches` marker says it dispatched for. */
  readonly dispatchedFor?: number;
  /** The command comment `atomaton:frozen-command` says a freeze did not accept. */
  readonly frozenCommand?: number;
  /** The ask an `atomaton:took` claim took up. */
  readonly tookAsk?: number;
  /** The ask an `atomaton:handover` record says its run died without claiming (#847). */
  readonly wrappedAsk?: number;
}

/**
 * The newest request on the thread, or undefined when no comment makes one.
 * `entries` are oldest first.
 */
export function requestOf(entries: readonly RequestEntry[]): Request | undefined {
  // A command a freeze did not accept is no request, or it would hide the wait before it.
  const notAccepted = new Set(entries.map((entry) => entry.frozenCommand));
  let index = -1;
  for (let i = entries.length - 1; i >= 0; i--) {
    if (makesRequest(entries[i]!) && !notAccepted.has(entries[i]!.id)) {
      index = i;
      break;
    }
  }
  if (index < 0) return undefined;

  const entry = entries[index]!;
  const { command } = entry;
  const ended = entry.ended;
  const to = command !== undefined ? "agent" : ended!.to!;
  const addressee = command ?? entry.next;
  let state: RequestState = "waiting";
  for (const later of entries.slice(index + 1)) {
    const next = stateAfter(later, entry.id, ended?.answers ?? 0);
    if (next !== undefined) state = next;
  }
  return {
    to,
    ...(to === "agent" && addressee !== undefined ? { addressee } : {}),
    ...(to === "agent" && command === undefined && entry.nextOnRed !== undefined ? { onRed: entry.nextOnRed } : {}),
    when: ended?.checksSha === undefined ? { kind: "none" } : { kind: "checks", sha: ended.checksSha },
    state,
    ...(command === undefined ? {} : { command: true as const }),
    ...(entry.agent === undefined ? {} : { sender: entry.agent }),
    ask: entry.id,
  };
}

function makesRequest(entry: RequestEntry): boolean {
  return entry.command !== undefined || entry.ended?.to !== undefined;
}

/** The state a comment moves the request `ask` to, or undefined when it does not answer it. */
function stateAfter(entry: RequestEntry, ask: number, answered: number): RequestState | undefined {
  if (entry.dispatchedFor === ask || entry.tookAsk === ask) return "handed-over";
  if (entry.wrappedAsk === ask) return "returned";
  // A release written over a parked wait names the claim the parking run still holds, which
  // is the ask the waiting ending answered, not the ending itself.
  // `answers=0` names no ask: the machinery hands the node back with no claim to point at,
  // and a request left waiting under that notice would be started again.
  const released = entry.ended?.answers;
  // `launched` and an old `waiting` are a run that ended, like `done`.
  if (["done", "launched", "waiting"].includes(entry.ended?.verb ?? "") && (released === 0 || released === ask || (answered > 0 && released === answered))) {
    return "returned";
  }
  if (entry.ended?.answers === ask) {
    if (entry.ended.verb === "refused") return "returned";
    if (entry.ended.verb === "stopped") return "withdrawn";
  }
  return undefined;
}

/**
 * The request, when it is still waiting for the checks of `headSha`.
 *
 * The condition names a commit, so a request written for an older head is not this
 * commit's to advance. Either sha may be abbreviated; one that is a prefix of the other
 * names the same commit.
 */
export function waitingForChecks(request: Request | undefined, headSha: string): Request | undefined {
  if (request === undefined || request.state !== "waiting" || request.when.kind !== "checks") return undefined;
  const { sha } = request.when;
  return headSha.startsWith(sha) || sha.startsWith(headSha) ? request : undefined;
}
