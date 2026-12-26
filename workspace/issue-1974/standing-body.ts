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
  if (request?.to === "subtree" && request.state === "waiting") return judgeHandover(node, comments, request, nowMs);
  return PERSON;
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
          (later.ended?.verb === "waiting" && later.endedRun === undefined),
      );
    return closed ? [] : [claim.tookRun];
  });
  return [...new Set(open)];
}

/**
 * The newest request, without the commands of people who may not write. Permission is asked
 * only of a command that would otherwise be the request.
 */
function newestRequest(node: NodeSnapshot): { comments: readonly NodeComment[]; request: Request | undefined } {
  let comments = node.comments;
  for (;;) {
    const request = requestOf(comments);
    if (!request?.command) return { comments, request };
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
  if (ask.at === undefined || nowMs - Date.parse(ask.at) < ASK_UNSEEN_GRACE_SECONDS * 1000) return waiting;

  const runs = node.runsSince(ask.at);
  const live = runs.filter((run) => run.live);
  if (live.length > 0) return live.some((run) => run.workflow === "agent") ? machine("start") : waiting;
  // A run that ended without taking the request up is not started again: a person cancelled
  // it, or it failed in a way a second one repeats (#1956). A comment's router that succeeded
  // without a claim only passed the comment on.
  if (runs.some((run) => run.workflow === "agent" || (run.workflow === "router" && run.unsuccessful))) return PERSON;
  return askExpired(ask.at, nowMs) ? { turn: PERSON.turn, due: { kind: "redispatch", ask: ask.id } } : waiting;
}

/** The node was handed to its children: theirs while one is open, then the parent resumes. */
function judgeHandover(node: NodeSnapshot, comments: readonly NodeComment[], request: Request, nowMs: number): Judged {
  const children = node.children();
  const open = children.filter((child) => child.open).map((child) => child.number);
  if (open.length > 0) return { turn: { holder: "child", open }, due: NOTHING };

  const index = comments.findIndex((c) => c.id === request.ask);
  const handedAt = comments[index]!.at ?? "";
  // A child whose close time was not read counts as closed after the handover.
  const closed = children.filter((child) => child.closedAt === undefined || child.closedAt >= handedAt);
  if (closed.length > 0) {
    // `create_pr`'s waiting ending carries no agent tag; the last one that wrote is it.
    const agent = request.sender ?? comments.findLast((c) => c.agent !== undefined)?.agent;
    if (agent === undefined) return PERSON;
    const last = closed.map((child) => child.closedAt ?? handedAt).sort().at(-1)!;
    const overdue = nowMs - Date.parse(last) >= PARK_COLLECTION_MINUTES * 60_000;
    return overdue ? { turn: PERSON.turn, due: { kind: "resume", agent } } : machine("start");
  }

  // Only an issue has children to launch.
  const launched = node.isPullRequest ? -1 : comments.findLastIndex((c, i) => i >= index && c.launched);
  if (launched < 0 || comments.slice(launched + 1).some((c) => c.escalated)) return PERSON;
  return { turn: PERSON.turn, due: { kind: "notify", comment: comments[launched]!.id } };
}

/** Two agent runs executing on one node at once, which the patrol reports. */
export function twoRunsOf(runs: readonly RunRecord[]): readonly (number | undefined)[] | undefined {
  const running = runs.filter((run) => run.live && run.running && run.workflow === "agent");
  return running.length > 1 ? running.map((run) => run.id) : undefined;
}
