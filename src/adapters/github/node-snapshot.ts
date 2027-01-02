/**
 * node-snapshot.ts — the facts `standNode` judges (`domain/work/node-standing.ts`), read from
 * GitHub only when the thread makes them necessary.
 *
 * One GraphQL query gives the state and the thread of one node, or of several (a whole work
 * tree). The rest is read when `standNode` asks: a claim's run, the runs since an unstarted
 * request, the children after a handover, and whether the author of a command may write. A
 * caller that already holds one of those facts hands it in.
 */
import { approvalOn } from "../../domain/delivery/merge-queue.ts";
import { gateStanding } from "../../domain/work/launch-gate.ts";
import {
  standNode,
  type ChildNode,
  type NodeComment,
  type NodeSnapshot,
  type RunRecord,
  type Standing,
} from "../../domain/work/node-standing.ts";
import type { IssueLinks } from "../../domain/work/issue-links.ts";
import type { LiveRunListing } from "./run-status.ts";
import { parseRunTitle } from "../../domain/work/run-title.ts";
import { actorOfIsBot, actorOfUserType } from "./actor.ts";
import type { ActorKind } from "../../domain/work/actor.ts";
import { authorCanWrite } from "./author-can-write.ts";
import { awaitedOn } from "./awaited-issues.ts";
import { listComments, type Comment } from "./comment-list.ts";
import type { Fresh, NodeRef } from "./fresh.ts";
import { ghRead, graphqlArgs, splitConcatenatedJson } from "./gh.ts";
import type { GhIssueAuthor } from "./wire-types.ts";
import { issueLinks } from "./issue-links.ts";
import { gateEntries } from "./launch-gate-thread.ts";
import { queueThreadOf } from "./merge-queue-thread.ts";
import { commandNamedBy, requestFieldsOf } from "./request-fields.ts";
import {
  askingRunId,
  judgeRun,
  readRunState,
  runFinished,
  runHasJobs,
  VALIDATION_WORKFLOW,
} from "./run-status.ts";
import { AGGREGATED_TAG, AWAITS_TAG, DISPATCH_TAG, ENDED_TAG, isQuotation, LAUNCH_GATE_DONE_TAG, MERGED_DIRECTIVE_OPENING, PATROL_ESCALATED, PATROL_TAG, TOOK_TAG } from "./tags.ts";
import { RUNNER_WORKFLOW } from "../../domain/delivery/shipped-workflows.ts";
import { readTargetState } from "./target-state.ts";
import type { TargetState } from "../../domain/work/closed-target.ts";

export type { Fresh };

/** A node's comments, read now. */
export interface NodeThread extends NodeRef {
  readonly comments: Comment[];
}

/** `listComments`, as a view a write may be decided from. Throws where it does. */
export function restandThread(repo: string, number: string | number): Fresh<NodeThread> {
  return { repo, number: String(number), comments: listComments(repo, number), fresh: true };
}

/** What a turn-label write is decided from: whether the node is open, and what it wears. */
export interface NodeWear {
  /** Empty for the repository of the checkout `gh` runs in. */
  readonly repo: string;
  readonly number: string;
  readonly state: TargetState;
}

/**
 * `NodeWear`, read now. Not `restand`: a label write brings its own side of the turn, so it
 * needs no thread and no judgment, and this costs the one read the writer made itself.
 */
export function restandWear(repo: string, number: string | number): Fresh<NodeWear> {
  return { repo, number: String(number), state: readTargetState(number, repo), fresh: true };
}

/** Who opened the node, read now: what closing it or asking its author to is decided from. Throws when unreadable. */
export function restandAuthor(repo: string, number: number): Fresh<NodeRef & { readonly actor: ActorKind }> {
  const view = ghRead("issue", "view", String(number), "--repo", repo, "--json", "author");
  if (view.code) throw new Error(view.stderr || view.stdout);
  const author = view.stdout ? (JSON.parse(view.stdout) as GhIssueAuthor) : undefined;
  return { repo, number: String(number), actor: actorOfIsBot(author?.author?.is_bot), fresh: true };
}

/** One of `runs` that is not over, if any. Throws when that cannot be read. */
export type LiveRun = NodeSnapshot["liveRun"];

export interface SnapshotOptions {
  /** Judge only the comments written before this one. */
  readonly before?: number;
  /** Leave this comment out: one being taken down, which asks for nothing. */
  readonly without?: number;
  /** This node's runs since `at`, when the caller already holds a listing. */
  readonly runsSince?: (at: string) => readonly RunRecord[];
  /** The reading of runs to use, when the caller shares one (`rememberingRuns`). */
  readonly liveRun?: LiveRun;
  /** GitHub's links of this node, when the caller has already read them. */
  readonly links?: IssueLinks;
  /** The run whose ending is being handled. It counts as a run that is over, not as one that is coming. */
  readonly endingRun?: number;
}

/** A node as the one query gives it. */
export interface NodeRead {
  readonly number: number;
  readonly isPullRequest: boolean;
  readonly open: boolean;
  readonly merged: boolean;
  /** An issue's `stateReason`. */
  readonly stateReason?: string;
  readonly body: string;
  /** Who opened it. */
  readonly author?: { readonly login: string; readonly type: string };
  /** A pull request's head and base. */
  readonly head: string;
  readonly base: string;
  /** Oldest first, in the shape the REST list gives them. */
  readonly thread: Comment[];
}

/** What `standNode` judges, with the read it was made from for a caller that needs more of it. */
export type NodeSnapshotRead =
  | { readonly read: true; readonly node: NodeSnapshot; readonly found: NodeRead }
  | { readonly read: false; readonly why: string };

export function restand(repo: string, number: number, options: SnapshotOptions = {}): Fresh<Standing> {
  return { ...standNode(readNodeSnapshot(repo, number, options), Date.now()), fresh: true };
}

/** `restand`, keeping the read it judged. */
export function restandNode(
  repo: string,
  number: number,
): Fresh<NodeRef & { readonly read: NodeSnapshotRead; readonly standing: Standing }> {
  const read = readNodeSnapshot(repo, number);
  return { repo, number: String(number), read, standing: standNode(read, Date.now()), fresh: true };
}

/** One node's read as `readThreads` gives it, as a view a write may be decided from. */
export function restandFound(repo: string, number: number): Fresh<NodeRef & { readonly read: NodeRead | { why: string } }> {
  return { repo, number: String(number), read: readThreads(repo, [number]).get(number)!, fresh: true };
}

/** `readNodeSnapshot`, as a view a write may be decided from. */
export function restandSnapshot(
  repo: string,
  number: number,
  options: SnapshotOptions = {},
): Fresh<NodeRef & { readonly read: NodeSnapshotRead }> {
  return { repo, number: String(number), read: readNodeSnapshot(repo, number, options), fresh: true };
}

export function readNodeSnapshot(repo: string, number: number, options: SnapshotOptions = {}): NodeSnapshotRead {
  try {
    const found = readThread(repo, number);
    return { read: true, node: snapshotOf(repo, found, options), found };
  } catch (error) {
    return { read: false, why: (error as Error).message };
  }
}

const COMMENT_FIELDS = `pageInfo { hasNextPage endCursor }
  nodes { fullDatabaseId body createdAt author { __typename login } }`;

/** The fields of one node, `comments` paged by `page`. */
const nodeFields = (page: string) => `__typename
  ... on Issue { issueState: state stateReason body author { __typename login } comments(${page}) { ${COMMENT_FIELDS} } }
  ... on PullRequest { prState: state merged headRefOid baseRefName body author { __typename login } comments(${page}) { ${COMMENT_FIELDS} } }`;

const QUERY = `
query NodeThread($owner:String!, $name:String!, $number:Int!, $endCursor:String) {
  repository(owner:$owner, name:$name) {
    issueOrPullRequest(number:$number) {
      ${nodeFields("first:100, after:$endCursor")}
    }
  }
}`;

/** The first page of every node's thread. A longer one is read on from where it stops. */
const manyQuery = (numbers: readonly number[]) => `
query NodeThreads($owner:String!, $name:String!) {
  repository(owner:$owner, name:$name) {
    ${numbers.map((number) => `n${number}: issueOrPullRequest(number:${number}) { ${nodeFields("first:100")} }`).join("\n    ")}
  }
}`;

/** How many threads one query asks for: each may bring a hundred comments. */
const PER_QUERY = 20;

interface GqlAuthor {
  __typename: string;
  login: string;
}

interface GqlComment {
  fullDatabaseId: string;
  body: string;
  createdAt: string;
  author: GqlAuthor | null;
}

interface GqlNode {
  __typename: string;
  issueState?: string;
  stateReason?: string | null;
  prState?: string;
  merged?: boolean;
  headRefOid?: string;
  baseRefName?: string;
  body?: string;
  author?: GqlAuthor | null;
  comments: { pageInfo?: { hasNextPage: boolean; endCursor: string | null }; nodes: GqlComment[] };
}

/** GraphQL names a bot without the `[bot]` suffix that REST, and every reader of a login, has. */
function userOf(author: GqlAuthor): { login: string; type: string } {
  return { login: author.__typename === "Bot" ? `${author.login}[bot]` : author.login, type: author.__typename };
}

function commentOf(comment: GqlComment): Comment {
  return {
    id: Number(comment.fullDatabaseId),
    body: comment.body,
    created_at: comment.createdAt,
    ...(comment.author === null ? {} : { user: userOf(comment.author) }),
  };
}

function nodeRead(number: number, node: GqlNode, comments: readonly GqlComment[]): NodeRead {
  const isPullRequest = node.__typename === "PullRequest";
  const state = isPullRequest ? node.prState : node.issueState;
  if (state === undefined) throw new Error(`#${number} could not be read: it reported no state`);
  return {
    number,
    isPullRequest,
    open: state === "OPEN",
    merged: node.merged === true,
    ...(node.stateReason ? { stateReason: node.stateReason } : {}),
    body: node.body ?? "",
    ...(node.author ? { author: userOf(node.author) } : {}),
    head: node.headRefOid ?? "",
    base: node.baseRefName ?? "",
    thread: comments.map(commentOf),
  };
}

function graphql(what: string, query: string, variables: Record<string, string | number>, ...flags: string[]): unknown[] {
  const read = ghRead(...graphqlArgs(query, variables), ...flags);
  if (read.code !== 0) throw new Error(`${what} could not be read: ${(read.stderr || read.stdout).trim()}`);
  return splitConcatenatedJson(read.stdout);
}

/** The pages of one node's thread, from the start or from `after`. */
function threadPages(repo: string, number: number, after?: string): GqlNode[] {
  const [owner = "", name = ""] = repo.split("/");
  const variables = { owner, name, number, ...(after === undefined ? {} : { endCursor: after }) };
  const pages = graphql(`#${number}`, QUERY, variables, "--paginate") as {
    data?: { repository?: { issueOrPullRequest?: GqlNode | null } };
  }[];
  return pages.map((page) => {
    const node = page.data?.repository?.issueOrPullRequest;
    if (!node) throw new Error(`#${number} could not be read: no issue or pull request came back`);
    return node;
  });
}

/** One node and its thread. Throws when it could not be read. */
function readThread(repo: string, number: number): NodeRead {
  const pages = threadPages(repo, number);
  if (pages.length === 0) throw new Error(`#${number} could not be read: nothing came back`);
  return nodeRead(number, pages[0]!, pages.flatMap((page) => page.comments.nodes));
}

/** Several nodes and their threads, in as few queries as they fit. A node that was not read says why. */
export function readThreads(repo: string, numbers: readonly number[]): Map<number, NodeRead | { why: string }> {
  const [owner = "", name = ""] = repo.split("/");
  const found = new Map<number, NodeRead | { why: string }>();
  // One node is read by the single query, which pages its whole thread itself.
  if (numbers.length === 1) {
    try {
      found.set(numbers[0]!, readThread(repo, numbers[0]!));
    } catch (error) {
      found.set(numbers[0]!, { why: (error as Error).message });
    }
    return found;
  }
  for (let from = 0; from < numbers.length; from += PER_QUERY) {
    const chunk = numbers.slice(from, from + PER_QUERY);
    let nodes: Record<string, GqlNode | null> = {};
    let failed: string | undefined;
    try {
      const [page] = graphql(chunk.map((number) => `#${number}`).join(", "), manyQuery(chunk), { owner, name }) as {
        data?: { repository?: Record<string, GqlNode | null> };
      }[];
      nodes = page?.data?.repository ?? {};
    } catch (error) {
      failed = (error as Error).message;
    }
    for (const number of chunk) {
      try {
        const node = nodes[`n${number}`];
        if (!node) throw new Error(failed ?? `#${number} could not be read: no issue or pull request came back`);
        const { pageInfo } = node.comments;
        const rest = pageInfo?.hasNextPage ? threadPages(repo, number, pageInfo.endCursor ?? "") : [];
        found.set(number, nodeRead(number, node, [node, ...rest].flatMap((page) => page.comments.nodes)));
      } catch (error) {
        found.set(number, { why: (error as Error).message });
      }
    }
  }
  return found;
}

/** The standing of each node `readThreads` answered for. */
export function standFound(repo: string, found: NodeRead | { why: string }, options: SnapshotOptions = {}): Standing {
  if ("why" in found) return standNode({ read: false, why: found.why }, Date.now());
  try {
    return standNode({ read: true, node: snapshotOf(repo, found, options) }, Date.now());
  } catch (error) {
    return standNode({ read: false, why: (error as Error).message }, Date.now());
  }
}

function snapshotOf(repo: string, found: NodeRead, options: SnapshotOptions = {}): NodeSnapshot {
  const { before, without, links, endingRun } = options;
  const live = options.liveRun ?? ((runs: readonly number[]) => liveRun(repo, runs));
  const { number, isPullRequest } = found;
  const listed = found.thread.filter(
    (comment) => comment.id !== without && (before === undefined || comment.id < before),
  );
  const gate = gateStanding(gateEntries(listed));
  return {
    open: found.open,
    isPullRequest,
    comments: listed.map(nodeComment),
    ...(gate === undefined || gate.done !== undefined ? {} : { heldLaunch: { sha: gate.record.sha } }),
    ...(isPullRequest && found.open && isQueued(listed, found) ? { queued: true as const } : {}),
    ...(endingRun === undefined ? {} : { endingRun }),
    liveRun: (runs) => {
      const others = runs.filter((run) => run !== endingRun);
      return others.length === 0 ? undefined : live(others);
    },
    runsSince: options.runsSince ?? ((at) => runsSince(repo, number, at, endingRun)),
    children: () => children(repo, number, isPullRequest, listed, links),
    canWrite: (login) => authorCanWrite(repo, login),
  };
}

/**
 * A reading of runs that does not ask again about one it has an answer for. A finished run
 * stays finished, so that answer is always kept. `"every-answer"` keeps a live one too, for a
 * process that reads the same node twice within seconds: the thread is read afresh, and a
 * run that ended in between has closed its claim there.
 */
export function rememberingRuns(repo: string, keep: "finished" | "every-answer"): LiveRun {
  const finished = new Set<number>();
  const live = new Set<number>();
  return (runs) => {
    const unknown = runs.filter((run) => !finished.has(run));
    const known = unknown.find((run) => live.has(run));
    if (known !== undefined) return known;
    if (unknown.length === 0) return undefined;
    const found = liveRun(repo, unknown);
    if (found === undefined) for (const run of unknown) finished.add(run);
    else if (keep === "every-answer") live.add(found);
    return found;
  };
}

function isQueued(comments: readonly Comment[], node: NodeRead): boolean {
  const queue = queueThreadOf(comments);
  const standing = { head: node.head, base: node.base, turnTakenAt: queue.turnTakenAt };
  return approvalOn(queue.records, standing) !== undefined;
}

function nodeComment(comment: Comment): NodeComment {
  const body = comment.body ?? "";
  const isHuman = actorOfUserType(comment.user?.type) === "person";
  const common = {
    id: comment.id,
    isHuman,
    ...(comment.user?.login === undefined ? {} : { author: comment.user.login }),
    ...(comment.created_at === undefined ? {} : { at: comment.created_at }),
  };
  if (isHuman) {
    const command = commandNamedBy(body);
    return { ...common, ...(command === undefined ? {} : { command }) };
  }
  const entry = { ...common, ...requestFieldsOf(body) };
  // A tag records something only where the machinery wrote it.
  if (isQuotation(body)) return entry;
  const ended = ENDED_TAG.readProse(body);
  const tookRun = TOOK_TAG.readProse(body)?.run;
  const agent = entry.dispatches ? DISPATCH_TAG.readProse(body) : undefined;
  const launchedChildren =
    LAUNCH_GATE_DONE_TAG.readProse(body)?.outcome === "launched" ||
    // The line `launch_sub_agent` lists its children under. A partial launch keeps the session
    // open and writes no ending.
    ((ended === undefined || ended.verb === "waiting" || ended.verb === "launched") &&
      body.includes("Atomaton: Launched sub-agent(s):"));
  const launched = launchedChildren || ended?.verb === "launched";
  // The aggregation gate's marker, written once no child an agent launched is left. It loses
  // its dispatch tag when the parent was closed, and then collects nothing.
  const aggregated = AGGREGATED_TAG.hasProse(body) && DISPATCH_TAG.readProse(body) !== undefined;
  const mergeCollected = DISPATCH_TAG.readProse(body) !== undefined && body.includes(MERGED_DIRECTIVE_OPENING);
  return {
    ...entry,
    ...(tookRun === undefined ? {} : { tookRun }),
    ...(ended === undefined || !ended.run ? {} : { endedRun: ended.run }),
    ...(agent === undefined ? {} : { dispatchedAgent: agent }),
    ...(launched ? { launched: true as const } : {}),
    ...(launchedChildren ? { launchedChildren: true as const } : {}),
    ...(aggregated ? { aggregated: true as const } : {}),
    ...(mergeCollected ? { mergeCollected: true as const } : {}),
    ...(AWAITS_TAG.readProse(body) === undefined ? {} : { awaits: true as const }),
    ...(PATROL_TAG.readProse(body) === PATROL_ESCALATED ? { escalated: true as const } : {}),
  };
}

function readJson<T>(path: string, ...flags: string[]): T[] {
  const read = ghRead("api", path, ...flags);
  if (read.code !== 0) throw new Error(`${path} could not be read: ${(read.stderr || read.stdout).trim()}`);
  return splitConcatenatedJson(read.stdout) as T[];
}

/**
 * `runsSince` and `liveRun` answered from the one listing a pass shares. The listing holds only
 * the newest runs of each workflow, so a run it does not carry is asked about itself and never
 * read as finished. An unreadable listing throws, which makes the standing unreadable.
 */
export function runsFromListing(
  repo: string,
  number: number,
  listing: () => LiveRunListing,
  remembered: LiveRun,
): Required<Pick<SnapshotOptions, "runsSince" | "liveRun">> {
  const read = () => {
    const listed = listing();
    if (!listed.read) throw new Error(`the run listing did not answer: ${listed.why}`);
    return listed;
  };
  return {
    liveRun: (runs) => {
      const { runs: live, ended } = read();
      const going = runs.find((id) => live.some((run) => run.id === id));
      if (going !== undefined) return going;
      const unlisted = runs.filter((id) => !ended.some((run) => run.id === id));
      return unlisted.length === 0 ? undefined : remembered(unlisted);
    },
    runsSince: (at) => {
      const { runs: live, ended } = read();
      // The listing dates a run to the second.
      const since = Math.floor(Date.parse(at) / 1000) * 1000;
      const mine = (run: { number: number | undefined; createdAt: string }) => run.number === number && Date.parse(run.createdAt) >= since;
      return [
        ...live.filter(mine).map((run): RunRecord => ({
          id: run.id,
          workflow: WORKFLOWS[run.workflow]!,
          live: true,
          running: run.status === "in_progress",
          createdAt: run.createdAt,
        })),
        ...ended.filter((run) => mine(run) && run.conclusion !== "skipped").map((run): RunRecord => ({
          id: run.id,
          workflow: WORKFLOWS[run.workflow]!,
          live: false,
          running: false,
          createdAt: run.createdAt,
          ...(run.conclusion === "success" ? {} : { unsuccessful: true as const }),
        })),
      ];
    },
  };
}

/** One of `runs` that is not over. One run is asked about itself; several share one listing. */
function liveRun(repo: string, runs: readonly number[]): number | undefined {
  if (runs.length === 1) {
    const state = readRunState(repo, runs[0]!);
    if (!state.read) throw new Error(`run ${runs[0]} could not be read: ${state.why}`);
    return runFinished(state.status) ? undefined : runs[0];
  }
  const pages = readJson<{ workflow_runs: { id: number }[] }>(`repos/${repo}/actions/runs?status=in_progress&per_page=100`, "--paginate");
  const going = new Set(pages.flatMap((page) => page.workflow_runs).map((run) => run.id));
  return runs.find((run) => going.has(run));
}

interface WireRun {
  id: number;
  display_title?: string;
  status?: string;
  conclusion?: string | null;
  created_at?: string;
  path?: string;
}

const WORKFLOWS: Readonly<Record<string, RunRecord["workflow"]>> = {
  [RUNNER_WORKFLOW]: "agent",
  "atomaton-entry.yml": "agent",
  "atomaton-manual-comment.yml": "router",
  [VALIDATION_WORKFLOW]: "validation",
};

/**
 * The runs of this node's turn workflows created since `at`. The run asking is left out: it
 * writes because it is ending, and what follows it is what is asked about. So is a queued run
 * GitHub gave no job, which never starts and cannot be cancelled.
 */
function runsSince(repo: string, number: number, at: string, endingRun: number | undefined): RunRecord[] {
  const since = encodeURIComponent(`>=${at}`);
  const pages = readJson<{ workflow_runs: WireRun[] }>(`repos/${repo}/actions/runs?created=${since}&per_page=100`, "--paginate");
  const asking = askingRunId();
  return pages.flatMap((page) => page.workflow_runs).flatMap((run): RunRecord[] => {
    const workflow = WORKFLOWS[(run.path ?? "").split("/").at(-1)!.split("@")[0]!];
    if (workflow === undefined || (run.id === asking && run.id !== endingRun) || parseRunTitle(run.display_title)?.number !== number) return [];
    // A skipped run never ran a job, so it neither takes a request up nor fails one.
    if (run.conclusion === "skipped") return [];
    const status = run.status ?? "";
    const createdAt = run.created_at ?? "";
    const live = run.id !== endingRun && !runFinished(status);
    if (status === "queued" && judgeRun({ status, conclusion: "", createdAt }, () => runHasJobs(repo, run.id)).kind === "dead") {
      return [];
    }
    return [
      {
        id: run.id,
        workflow,
        live,
        running: status === "in_progress",
        createdAt,
        ...(live || run.conclusion === "success" ? {} : { unsuccessful: true as const }),
      },
    ];
  });
}

/** The sub-issues, linked pull requests and awaited issues. A pull request has only the last. */
function children(
  repo: string,
  number: number,
  isPullRequest: boolean,
  listed: Comment[],
  known: IssueLinks | undefined,
): ChildNode[] {
  const awaited = awaitedOn(repo, number, () => listed).map((issue): ChildNode => {
    const state = readTargetState(issue, repo);
    if (!state.known) throw new Error(`awaited issue #${issue} could not be read: ${state.why}`);
    return { number: issue, open: state.state === "open" };
  });
  if (isPullRequest) return awaited;
  const links = known ?? issueLinks(repo, number);
  if (links.unavailable !== undefined) throw new Error(links.unavailable);
  const linked = [...links.children, ...links.pullRequests].map((child): ChildNode => ({
    number: child.number,
    open: child.state === "open",
    ...(child.closedAt === undefined ? {} : { closedAt: child.closedAt }),
  }));
  return [...linked, ...awaited];
}
