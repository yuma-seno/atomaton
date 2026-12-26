/**
 * node-snapshot.ts — read everything `standNode` judges one node from (#1974).
 *
 * One build makes, apart from comment paging: the node's own object (1), its comments (1),
 * the turn workflows' run listings (4, reusable across nodes), and then for an open issue
 * its links (1 query and at most 3 history batches), for an open pull request its view, base
 * rules and check runs (3). Three reads depend on what is found: one per issue the node
 * waits for, one per queued run (does it have jobs), one per distinct person who wrote a
 * `/<agent>` line (may they write; kept for the process).
 */
import { CHECK_JOB_NAME } from "../../domain/delivery/required-check.ts";
import { standingVerdict, type ReportedCheckRun } from "../../domain/delivery/standing-verdict.ts";
import { approvalOn } from "../../domain/delivery/merge-queue.ts";
import { gateStanding } from "../../domain/work/launch-gate.ts";
import {
  standNode,
  type ChildNode,
  type NodeComment,
  type PullRequestFacts,
  type RunRecord,
  type SnapshotRead,
  type Standing,
} from "../../domain/work/node-standing.ts";
import { actorOfUserType } from "./actor.ts";
import { awaitedOn } from "./awaited-issues.ts";
import { readBranchRules } from "./branch-rules.ts";
import { listComments, type Comment } from "./comment-list.ts";
import { ghRead } from "./gh.ts";
import { issueLinks } from "./issue-links.ts";
import { gateEntries } from "./launch-gate-thread.ts";
import { queueThreadOf } from "./merge-queue-thread.ts";
import { readPullRequest } from "./pull-request.ts";
import { requestEntryOfBody } from "./request-thread.ts";
import { askingRunId, listLiveRuns, VALIDATION_WORKFLOW, type LiveRunListing } from "./run-status.ts";
import { DISPATCH_TAG, ENDED_TAG, isQuotation, LAUNCH_GATE_DONE_TAG, PATROL_ESCALATED, PATROL_TAG, PENDING_TAG, TOOK_TAG } from "./tags.ts";
import { readTargetState } from "./target-state.ts";

/** A `Standing` built just now. Only `restand` makes one, so a writer can ask for it by type. */
export type Fresh<T> = T & { readonly [fresh]: true };
declare const fresh: unique symbol;

/** Read the node again and judge it: what a writer calls right before it writes. */
export function restand(repo: string, number: number): Fresh<Standing> {
  return standNode(readNodeSnapshot(repo, number), Date.now()) as Fresh<Standing>;
}

/**
 * `listing` is the run listing already read, for a caller judging many nodes. The run asking
 * is left out of `runs`: it writes because it is ending, and what is due is what follows it.
 */
export function readNodeSnapshot(
  repo: string,
  number: number,
  listing?: LiveRunListing,
  prefetched?: Comment[],
): SnapshotRead {
  try {
    const target = readTargetState(number, repo);
    if (!target.known) return { read: false, why: `#${number} could not be read: ${target.why}` };
    const runs = listing ?? listLiveRuns(repo);
    if (!runs.read) return { read: false, why: `the runs could not be listed: ${runs.why}` };
    const listed = prefetched ?? listComments(repo, number);
    const comments = listed.map((comment) => nodeComment(repo, comment));
    const open = target.state === "open";
    const gate = gateStanding(gateEntries(listed));
    const node = {
      open,
      comments,
      runs: runsOf(runs, number),
      ...(gate === undefined || gate.done !== undefined ? {} : { heldLaunch: { sha: gate.record.sha } }),
    };
    // Nothing under or ahead of a closed node is coming, so none of it is read.
    if (!open) return { read: true, node: { ...node, children: [] } };

    const awaited = awaitedOn(repo, number, () => listed).map((issue): ChildNode => {
      const state = readTargetState(issue, repo);
      if (!state.known) throw new Error(`awaited issue #${issue} could not be read: ${state.why}`);
      return { number: issue, open: state.state === "open" };
    });
    if (target.kind === "pr") {
      const pullRequest = pullRequestFacts(repo, number);
      const queue = queueThreadOf(listed);
      const queued =
        approvalOn(queue.records, {
          head: pullRequest.headSha,
          base: pullRequest.base,
          turnTakenAt: queue.turnTakenAt,
        }) !== undefined;
      return { read: true, node: { ...node, children: awaited, pullRequest, ...(queued ? { queued: true as const } : {}) } };
    }
    const links = issueLinks(repo, number);
    if (links.unavailable !== undefined) return { read: false, why: links.unavailable };
    const linked = [...links.children, ...links.pullRequests].map((child): ChildNode => ({
      number: child.number,
      open: child.state === "open",
      ...(child.closedAt === undefined ? {} : { closedAt: child.closedAt }),
    }));
    return { read: true, node: { ...node, children: [...linked, ...awaited] } };
  } catch (error) {
    return { read: false, why: (error as Error).message };
  }
}

function nodeComment(repo: string, comment: Comment): NodeComment {
  const body = comment.body ?? "";
  const isHuman = actorOfUserType(comment.user?.type) === "person";
  const entry = requestEntryOfBody(comment.id, body, isHuman, comment.user?.login, repo);
  const at = comment.created_at === undefined ? {} : { at: comment.created_at };
  // A tag records something only where the machinery wrote it.
  if (isHuman || isQuotation(body)) return { ...entry, isHuman, ...at };
  const agent = entry.dispatches ? DISPATCH_TAG.readProse(body) : undefined;
  const launched =
    LAUNCH_GATE_DONE_TAG.readProse(body)?.outcome === "launched" ||
    // The line `launch_sub_agent` lists its children under. An `ended=waiting` without it
    // (a question, a pull request waiting for CI) started none.
    (ENDED_TAG.readProse(body)?.verb === "waiting" && body.includes("Atomaton: Launched sub-agent(s):"));
  const tookRun = TOOK_TAG.readProse(body)?.run;
  const pendingComment = PENDING_TAG.readProse(body);
  return {
    ...entry,
    isHuman,
    ...at,
    ...(tookRun === undefined ? {} : { tookRun }),
    ...(agent === undefined ? {} : { dispatchedAgent: agent }),
    ...(launched ? { launched: true as const } : {}),
    ...(PATROL_TAG.readProse(body) === PATROL_ESCALATED ? { escalated: true as const } : {}),
    ...(pendingComment === undefined ? {} : { pendingComment }),
  };
}

function runsOf(listing: Extract<LiveRunListing, { read: true }>, number: number): RunRecord[] {
  const workflowOf = (file: string): RunRecord["workflow"] =>
    file === VALIDATION_WORKFLOW ? "validation" : file === "atomaton-manual-comment.yml" ? "router" : "agent";
  const asking = askingRunId();
  const live = listing.runs
    .filter((run) => run.number === number && (run.id === undefined || run.id !== asking))
    .map((run): RunRecord => ({
      id: run.id,
      workflow: workflowOf(run.workflow),
      ...(run.agent === undefined ? {} : { agent: run.agent }),
      live: true,
      running: run.status === "in_progress",
      createdAt: run.createdAt,
    }));
  const ended = listing.ended
    .filter((run) => run.number === number)
    .map((run): RunRecord => ({
      id: undefined,
      workflow: workflowOf(run.workflow),
      live: false,
      running: false,
      createdAt: run.createdAt,
      ...(run.conclusion === "success" ? {} : { unsuccessful: true as const }),
    }));
  return [...live, ...ended];
}

function pullRequestFacts(repo: string, number: number): PullRequestFacts {
  const read = readPullRequest<{ headRefOid?: string; baseRefName?: string; mergeStateStatus?: string }>(
    repo,
    number,
    "headRefOid,baseRefName,mergeStateStatus",
  );
  if (!read.known) throw new Error(read.why);
  const headSha = read.value.headRefOid ?? "";
  const base = read.value.baseRefName ?? "";
  const rules = readBranchRules(repo, base);
  if (!rules.known) throw new Error(rules.why);
  const listed = ghRead("api", `repos/${repo}/commits/${headSha}/check-runs?filter=all&per_page=100`);
  if (listed.code !== 0) throw new Error(`the check runs on ${headSha} could not be read: ${listed.stderr.trim()}`);
  const checks = (JSON.parse(listed.stdout || "{}") as { check_runs?: ReportedCheckRun[] }).check_runs ?? [];
  return {
    headSha,
    base,
    // An answer GitHub has not computed yet is not read as a conflict: nothing here retries.
    conflicting: read.value.mergeStateStatus === "DIRTY",
    checks: (rules.contexts.length > 0 ? rules.contexts : [CHECK_JOB_NAME]).map((name) => {
      return { name, standing: standingVerdict(checks, name).standing };
    }),
  };
}
