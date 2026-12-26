/**
 * node-snapshot.ts — the facts `standNode` judges (`domain/work/node-standing.ts`), read from
 * GitHub only when the thread makes them necessary.
 *
 * One GraphQL query gives the node's state and its thread. The rest is read when `standNode`
 * asks: a claim's run, the runs since an unstarted request, the children after a handover,
 * and whether the author of a command may write.
 */
import { approvalOn } from "../../domain/delivery/merge-queue.ts";
import { gateStanding } from "../../domain/work/launch-gate.ts";
import {
  standNode,
  type ChildNode,
  type NodeComment,
  type NodeSnapshot,
  type RunRecord,
  type SnapshotRead,
  type Standing,
} from "../../domain/work/node-standing.ts";
import { parseRunTitle } from "../../domain/work/run-title.ts";
import { actorOfUserType } from "./actor.ts";
import { authorCanWrite } from "./author-can-write.ts";
import { awaitedOn } from "./awaited-issues.ts";
import type { Comment } from "./comment-list.ts";
import { ghRead, graphqlArgs, splitConcatenatedJson } from "./gh.ts";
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
  RUNNER_WORKFLOW,
  VALIDATION_WORKFLOW,
} from "./run-status.ts";
import { DISPATCH_TAG, ENDED_TAG, isQuotation, LAUNCH_GATE_DONE_TAG, PATROL_ESCALATED, PATROL_TAG, TOOK_TAG } from "./tags.ts";
import { readTargetState } from "./target-state.ts";

/** A standing read after the caller's last write: what may move a label or start a run. */
export type Fresh<T> = T & { readonly fresh: true };

export interface SnapshotOptions {
  /** Judge only the comments written before this one. */
  readonly before?: number;
  /** Leave this comment out: one being taken down, which asks for nothing. */
  readonly without?: number;
}

export function restand(repo: string, number: number, options: SnapshotOptions = {}): Fresh<Standing> {
  return { ...standNode(readNodeSnapshot(repo, number, options), Date.now()), fresh: true };
}

export function readNodeSnapshot(repo: string, number: number, options: SnapshotOptions = {}): SnapshotRead {
  try {
    return { read: true, node: nodeOf(repo, number, options) };
  } catch (error) {
    return { read: false, why: (error as Error).message };
  }
}

const COMMENTS = `comments(first:100, after:$endCursor) {
  pageInfo { hasNextPage endCursor }
  nodes { fullDatabaseId body createdAt author { __typename login } }
}`;

const QUERY = `
query NodeThread($owner:String!, $name:String!, $number:Int!, $endCursor:String) {
  repository(owner:$owner, name:$name) {
    issueOrPullRequest(number:$number) {
      __typename
      ... on Issue { issueState: state ${COMMENTS} }
      ... on PullRequest { prState: state headRefOid baseRefName ${COMMENTS} }
    }
  }
}`;

interface GqlComment {
  fullDatabaseId: string;
  body: string;
  createdAt: string;
  author: { __typename: string; login: string } | null;
}

interface GqlNode {
  __typename: string;
  issueState?: string;
  prState?: string;
  headRefOid?: string;
  baseRefName?: string;
  comments: { nodes: GqlComment[] };
}

/** The node and its thread, the comments in the shape the REST list gives them. */
function readThread(repo: string, number: number): { node: GqlNode; comments: Comment[] } {
  const [owner = "", name = ""] = repo.split("/");
  const read = ghRead(...graphqlArgs(QUERY, { owner, name, number }), "--paginate");
  if (read.code !== 0) throw new Error(`#${number} could not be read: ${(read.stderr || read.stdout).trim()}`);
  const pages = (splitConcatenatedJson(read.stdout) as { data?: { repository?: { issueOrPullRequest?: GqlNode | null } } }[]).map(
    (page) => page.data?.repository?.issueOrPullRequest,
  );
  const node = pages[0];
  if (!node) throw new Error(`#${number} could not be read: no issue or pull request came back`);
  const comments = pages.flatMap((page) => page!.comments.nodes).map((comment): Comment => {
    const bot = comment.author?.__typename === "Bot";
    return {
      id: Number(comment.fullDatabaseId),
      body: comment.body,
      created_at: comment.createdAt,
      ...(comment.author === null
        ? {}
        : // GraphQL names a bot without the `[bot]` suffix that REST, and every reader of a login, has.
          { user: { login: bot ? `${comment.author.login}[bot]` : comment.author.login, type: comment.author.__typename } }),
    };
  });
  return { node, comments };
}

function nodeOf(repo: string, number: number, { before, without }: SnapshotOptions): NodeSnapshot {
  const { node, comments: thread } = readThread(repo, number);
  const listed = thread.filter((comment) => comment.id !== without && (before === undefined || comment.id < before));
  const isPullRequest = node.__typename === "PullRequest";
  const gate = gateStanding(gateEntries(listed));
  return {
    open: (isPullRequest ? node.prState : node.issueState) === "OPEN",
    isPullRequest,
    comments: listed.map(nodeComment),
    ...(gate === undefined || gate.done !== undefined ? {} : { heldLaunch: { sha: gate.record.sha } }),
    ...(isPullRequest && isQueued(listed, node) ? { queued: true as const } : {}),
    liveRun: (runs) => liveRun(repo, runs),
    runsSince: (at) => runsSince(repo, number, at),
    children: () => children(repo, number, isPullRequest, listed),
    canWrite: (login) => authorCanWrite(repo, login),
  };
}

function isQueued(comments: readonly Comment[], node: GqlNode): boolean {
  const queue = queueThreadOf(comments);
  const standing = { head: node.headRefOid ?? "", base: node.baseRefName ?? "", turnTakenAt: queue.turnTakenAt };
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
  const launched =
    LAUNCH_GATE_DONE_TAG.readProse(body)?.outcome === "launched" ||
    // The line `launch_sub_agent` lists its children under. An `ended=waiting` without it
    // (a question, a pull request waiting for CI) started none.
    (ended?.verb === "waiting" && body.includes("Atomaton: Launched sub-agent(s):"));
  return {
    ...entry,
    ...(tookRun === undefined ? {} : { tookRun }),
    ...(ended === undefined || !ended.run ? {} : { endedRun: ended.run }),
    ...(agent === undefined ? {} : { dispatchedAgent: agent }),
    ...(launched ? { launched: true as const } : {}),
    ...(PATROL_TAG.readProse(body) === PATROL_ESCALATED ? { escalated: true as const } : {}),
  };
}

function readJson<T>(path: string, ...flags: string[]): T[] {
  const read = ghRead("api", path, ...flags);
  if (read.code !== 0) throw new Error(`${path} could not be read: ${(read.stderr || read.stdout).trim()}`);
  return splitConcatenatedJson(read.stdout) as T[];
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
function runsSince(repo: string, number: number, at: string): RunRecord[] {
  const since = encodeURIComponent(`>=${at}`);
  const pages = readJson<{ workflow_runs: WireRun[] }>(`repos/${repo}/actions/runs?created=${since}&per_page=100`, "--paginate");
  const asking = askingRunId();
  return pages.flatMap((page) => page.workflow_runs).flatMap((run): RunRecord[] => {
    const workflow = WORKFLOWS[(run.path ?? "").split("/").at(-1)!.split("@")[0]!];
    if (workflow === undefined || run.id === asking || parseRunTitle(run.display_title)?.number !== number) return [];
    const status = run.status ?? "";
    const createdAt = run.created_at ?? "";
    const live = !runFinished(status);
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
function children(repo: string, number: number, isPullRequest: boolean, listed: Comment[]): ChildNode[] {
  const awaited = awaitedOn(repo, number, () => listed).map((issue): ChildNode => {
    const state = readTargetState(issue, repo);
    if (!state.known) throw new Error(`awaited issue #${issue} could not be read: ${state.why}`);
    return { number: issue, open: state.state === "open" };
  });
  if (isPullRequest) return awaited;
  const links = issueLinks(repo, number);
  if (links.unavailable !== undefined) throw new Error(links.unavailable);
  const linked = [...links.children, ...links.pullRequests].map((child): ChildNode => ({
    number: child.number,
    open: child.state === "open",
    ...(child.closedAt === undefined ? {} : { closedAt: child.closedAt }),
  }));
  return [...linked, ...awaited];
}
