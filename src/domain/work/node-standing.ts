/**
 * node-standing.ts — whose turn a node is and what it waits for, assembled from one snapshot
 * of its thread, its tree and the run listing (#1974).
 *
 * Pure. `adapters/github/node-snapshot.ts` reads the snapshot. Labels are deliberately not in
 * it: the machinery's labels are output, and a person's label decides no turn.
 *
 * An `ended=waiting` ending decides nothing here (#2067, #2227): a node waits on children,
 * checks or its base only when those are there to be seen.
 */
import { requestOf, type Request, type RequestEntry } from "./request.ts";
import { askExpired } from "./stale-lock.ts";

export interface NodeComment extends RequestEntry {
  readonly isHuman: boolean;
  /** The run that claimed an ask with this comment. */
  readonly tookRun?: number;
  /** ISO-8601. */
  readonly at?: string;
  /** The agent a dispatch marker started. */
  readonly dispatchedAgent?: string;
  /** The machinery recorded that this node's children were started and its run ended. */
  readonly launched?: true;
  /** The machinery already told a person this node is stuck. */
  readonly escalated?: true;
  /** The human comment id `guard-comment-during-run.ts` kept for delivery after the run ends. */
  readonly pendingComment?: number;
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
  /**
   * `agent` takes a node's turn, `validation` runs its checks. A `router` passes a comment on,
   * and is the agent's run too when it then calls the runner: its claim names it.
   */
  readonly workflow: "agent" | "validation" | "router";
  readonly agent?: string;
  readonly live: boolean;
  /** A queued run is coming, not two runs at once. */
  readonly running: boolean;
  readonly createdAt: string;
  /** Finished, and not in success. */
  readonly unsuccessful?: true;
}

export interface PullRequestFacts {
  readonly headSha: string;
  readonly base: string;
  readonly conflicting: boolean;
  readonly checks: readonly { readonly name: string; readonly standing: "pending" | "passing" | "failing" | "absent" }[];
}

export interface NodeSnapshot {
  readonly open: boolean;
  /** Oldest first. */
  readonly comments: readonly NodeComment[];
  readonly children: readonly ChildNode[];
  readonly pullRequest?: PullRequestFacts;
  /** The runs of this node only. */
  readonly runs: readonly RunRecord[];
  /** The pull request stands in the merge queue. */
  readonly queued?: true;
  /** A launch of children waits for this commit's checks. */
  readonly heldLaunch?: { readonly sha: string };
}

export type SnapshotRead =
  | { readonly read: true; readonly node: NodeSnapshot }
  | { readonly read: false; readonly why: string };

export type Turn =
  | { readonly holder: "person" }
  | { readonly holder: "agent"; readonly agent?: string; readonly run: number | undefined }
  | { readonly holder: "machine"; readonly agent?: string; readonly ask?: number };

export type Wait =
  | { readonly on: "children"; readonly open: readonly number[] }
  | { readonly on: "checks"; readonly sha: string; readonly pending: readonly string[] }
  | { readonly on: "base"; readonly base: string; readonly why: "conflict" | "queued" };

/** A person's write that no run has read yet. */
export interface PendingRequest {
  readonly comment: number;
  /** The agent its `/<agent>` line names, decided as `requestOf` decides it. */
  readonly agent?: string;
}

export type Contradiction =
  | { readonly kind: "launched-nothing"; readonly comment: number }
  | { readonly kind: "two-runs"; readonly runs: readonly (number | undefined)[] };

export type Due =
  | { readonly kind: "nothing" }
  | { readonly kind: "deliver"; readonly request: PendingRequest }
  | { readonly kind: "resume"; readonly agent: string }
  | { readonly kind: "redispatch"; readonly ask: number };

export type Standing =
  | { readonly kind: "unreadable"; readonly why: string }
  | {
      readonly kind: "contradiction";
      readonly findings: readonly Contradiction[];
      readonly notified: boolean;
      readonly due: { readonly kind: "notify"; readonly finding: Contradiction } | { readonly kind: "nothing" };
    }
  | {
      readonly kind: "settled";
      readonly turn: Turn;
      readonly waitingOn: readonly Wait[];
      readonly pending: readonly PendingRequest[];
      readonly due: Due;
    };

const NOTHING = { kind: "nothing" } as const;

export function standNode(snapshot: SnapshotRead, nowMs: number): Standing {
  if (!snapshot.read) return { kind: "unreadable", why: snapshot.why };
  const node = snapshot.node;
  const claimed = new Set(node.comments.flatMap((comment) => (comment.tookRun === undefined ? [] : [comment.tookRun])));
  const runs = node.runs.map((run): RunRecord =>
    run.workflow === "router" && run.id !== undefined && claimed.has(run.id) ? { ...run, workflow: "agent" } : run,
  );
  const liveRuns = runs.filter((run) => run.live);
  const agentRun = liveRuns.find((run) => run.workflow === "agent");
  const agentTurn: Turn | undefined =
    agentRun === undefined
      ? undefined
      : { holder: "agent", ...(agentRun.agent === undefined ? {} : { agent: agentRun.agent }), run: agentRun.id };

  const contradiction = contradictionOf(node, runs);
  if (contradiction !== undefined) return contradiction;

  // On a closed node only a live run is anything moving: what was asked before the close
  // is not coming (#2096, #2061).
  if (!node.open) {
    return { kind: "settled", turn: agentTurn ?? { holder: "person" }, waitingOn: [], pending: [], due: NOTHING };
  }

  const request = requestOf(node.comments);
  const ask = underwayAsk(node.comments, request);
  const waitingOn = waitsOf(node, ask);
  const pending = pendingOf(node.comments);
  const settled = (turn: Turn, due: Due): Standing => ({ kind: "settled", turn, waitingOn, pending, due });

  if (agentTurn !== undefined) return settled(agentTurn, NOTHING);
  // A validation or a comment's router is still going: whatever is due, it is on its way.
  if (liveRuns.length > 0) return settled({ holder: "machine", ...agentOf(ask) }, NOTHING);

  // A person's command that arrived while a run held the node is handed on once it is over.
  const deliver = pending.findLast((write) => write.agent !== undefined);
  if (deliver !== undefined && (ask === undefined || pending.some((write) => write.comment === ask.ask))) {
    return settled({ holder: "machine", agent: deliver.agent!, ask: deliver.comment }, { kind: "deliver", request: deliver });
  }

  if (ask !== undefined) {
    const turn: Turn = { holder: "machine", ...agentOf(ask) };
    if (!askExpired(ask.at, nowMs) || waitingOn.some((wait) => wait.on === "checks")) return settled(turn, NOTHING);
    // A run that started since the ask and took nothing up is not started again: a person
    // cancelled it, or it failed in a way a second one repeats (#1956).
    // A router that failed or was cancelled may have died before its runner could claim; one
    // that succeeded without a claim only routed a comment.
    const ranSince = runs.some(
      (run) =>
        (run.workflow === "agent" || (run.workflow === "router" && run.unsuccessful)) && run.createdAt >= (ask.at ?? ""),
    );
    if (!ranSince) return settled(turn, { kind: "redispatch", ask: ask.ask });
  }

  if (waitingOn.some((wait) => wait.on !== "base" || wait.why === "queued")) {
    return settled({ holder: "machine" }, NOTHING);
  }

  const resume = resumeOf(node, request);
  if (resume !== undefined) return settled({ holder: "machine", agent: resume }, { kind: "resume", agent: resume });
  return settled({ holder: "person" }, NOTHING);
}

interface Ask {
  readonly ask: number;
  readonly agent?: string;
  /** When it was last asked for: the dispatch, when one followed the request. */
  readonly at?: string;
}

function agentOf(ask: Ask | undefined): { agent?: string; ask?: number } {
  return ask === undefined ? {} : { ...(ask.agent === undefined ? {} : { agent: ask.agent }), ask: ask.ask };
}

/**
 * The request for an agent that no run has taken up: the newest request record, or a later
 * dispatch marker that stands for none (a launched child's first run has no other record).
 */
function underwayAsk(comments: readonly NodeComment[], request: Request | undefined): Ask | undefined {
  const requestIndex = request === undefined ? -1 : comments.findIndex((c) => c.id === request.ask);
  const markerIndex = comments.findLastIndex((c) => c.dispatchedAgent !== undefined && c.dispatchedFor === undefined);
  const bare = markerIndex > requestIndex;
  const index = bare ? markerIndex : requestIndex;
  if (index < 0) return undefined;
  if (!bare && (request!.to !== "agent" || request!.state === "returned" || request!.state === "withdrawn")) {
    return undefined;
  }
  const id = comments[index]!.id;
  const later = comments.slice(index + 1);
  // A runner appends its claim to the dispatch marker itself (`claim-turn.ts`).
  if (comments[index]!.tookAsk === id) return undefined;
  if (later.some((c) => c.tookAsk !== undefined || c.wrappedAsk === id || c.ended?.answers === id)) return undefined;
  const agent = bare ? comments[index]!.dispatchedAgent : request!.addressee;
  const at = later.findLast((c) => c.dispatches || c.dispatchedFor === id)?.at ?? comments[index]!.at;
  return { ask: id, ...(agent === undefined ? {} : { agent }), ...(at === undefined ? {} : { at }) };
}

/**
 * People's writes made while a run held the node or was asked for, that no later run or
 * dispatch has taken. A claim takes them all (the run reads the thread as it starts).
 */
export function pendingOf(comments: readonly NodeComment[]): PendingRequest[] {
  let busy = false;
  let pending: PendingRequest[] = [];
  const humanById = new Map<number, PendingRequest>();
  const cleared = new Set<number>();
  for (const comment of comments) {
    const made = requestOf([comment]);
    if (comment.isHuman) {
      const entry: PendingRequest = {
        comment: comment.id,
        ...(made?.addressee === undefined ? {} : { agent: made.addressee }),
      };
      humanById.set(comment.id, entry);
      if (busy) pending.push(entry);
      busy ||= made !== undefined;
      continue;
    }
    if (comment.pendingComment !== undefined && !cleared.has(comment.pendingComment) && !pending.some((write) => write.comment === comment.pendingComment)) {
      const kept = humanById.get(comment.pendingComment);
      if (kept !== undefined) pending.push(kept);
    }
    const taken = comment.dispatchedFor;
    if (taken !== undefined) {
      pending = pending.filter((write) => write.comment > taken);
      for (const id of humanById.keys()) if (id <= taken) cleared.add(id);
    }
    if (comment.tookAsk !== undefined || comment.ended?.verb === "stopped") {
      pending = [];
      for (const id of humanById.keys()) cleared.add(id);
    }
    if (comment.tookAsk !== undefined || comment.dispatches || made?.to === "agent") busy = true;
    else if (comment.ended !== undefined || comment.wrappedAsk !== undefined) busy = false;
  }
  return pending;
}

function waitsOf(node: NodeSnapshot, ask: Ask | undefined): Wait[] {
  const waits: Wait[] = [];
  const open = node.children.filter((child) => child.open).map((child) => child.number);
  if (open.length > 0) waits.push({ on: "children", open });
  const pr = node.pullRequest;
  if (pr !== undefined) {
    const request = requestOf(node.comments);
    // The request may name a commit whose checks have not registered yet.
    const armed = ask !== undefined && request?.ask === ask.ask && request.when.kind === "checks";
    const pending = pr.checks
      .filter((check) => check.standing === "pending" || (armed && check.standing === "absent"))
      .map((check) => check.name);
    const validating = node.runs.some((run) => run.live && run.workflow === "validation");
    if (pending.length > 0 || validating) waits.push({ on: "checks", sha: pr.headSha, pending });
    if (pr.conflicting) waits.push({ on: "base", base: pr.base, why: "conflict" });
    else if (node.queued) waits.push({ on: "base", base: pr.base, why: "queued" });
  }
  if (node.heldLaunch !== undefined) waits.push({ on: "checks", sha: node.heldLaunch.sha, pending: [] });
  return waits;
}

/** The agent to start again: it parked on its children and every one of them has closed. */
function resumeOf(node: NodeSnapshot, request: Request | undefined): string | undefined {
  if (request === undefined || request.to !== "subtree" || request.state !== "waiting") return undefined;
  const parked = node.comments.find((c) => c.id === request.ask)!;
  if (node.children.some((child) => child.open) || !node.children.some((child) => closedSince(child, parked.at))) {
    return undefined;
  }
  // `create_pr`'s waiting ending carries no agent tag; the last one that wrote is it.
  return request.sender ?? node.comments.findLast((c) => c.agent !== undefined)?.agent;
}

/** A closed child whose time was not read counts, so an unread time raises no contradiction. */
function closedSince(child: ChildNode, at: string | undefined): boolean {
  return !child.open && (child.closedAt === undefined || child.closedAt >= (at ?? ""));
}

function contradictionOf(node: NodeSnapshot, runs: readonly RunRecord[]): Standing | undefined {
  const findings: Contradiction[] = [];
  /** When each finding came to be: a notice older than that was about something else. */
  const since: string[] = [];
  const running = runs.filter((run) => run.live && run.running && run.workflow === "agent");
  if (running.length > 1) {
    findings.push({ kind: "two-runs", runs: running.map((run) => run.id) });
    since.push(running.map((run) => run.createdAt).sort().at(-1)!);
  }
  const launch = node.comments.findLast((c) => c.launched);
  const coming = runs.some((run) => run.live);
  if (node.open && launch !== undefined && !coming && node.heldLaunch === undefined) {
    if (!node.children.some((child) => child.open || closedSince(child, launch.at))) {
      findings.push({ kind: "launched-nothing", comment: launch.id });
      since.push(launch.at ?? "");
    }
  }
  if (findings.length === 0) return undefined;
  const latest = since.sort().at(-1)!;
  const notified = node.comments.some((c) => c.escalated && (c.at ?? "") >= latest);
  return {
    kind: "contradiction",
    findings,
    notified,
    due: notified ? NOTHING : { kind: "notify", finding: findings[0]! },
  };
}
