/**
 * thaw-events.ts — what the machinery did nothing about while a tree was frozen, judged
 * against GitHub as it stands when the freeze is lifted: merges and closes people made,
 * and the validations and merge queue its pull requests were waiting on.
 */
import { describeGateResult, dispatchOrchestratorIfReady, needsAttention } from "../../../adapters/aggregation.ts";
import { dispatchMergeQueue, dispatchPrValidation } from "../../../adapters/actions/dispatch-targets.ts";
import { listComments } from "../../../adapters/github/comment-list.ts";
import { ghRead } from "../../../adapters/github/gh.ts";
import { deleteBranchOfMergedPullRequest } from "../../../adapters/github/merged-branch.ts";
import { readPullRequest } from "../../../adapters/github/pull-request.ts";
import { requestEntryOf } from "../../../adapters/github/request-thread.ts";
import { readStartChain } from "../../../adapters/github/start-chain.ts";
import { handOffAfterMerge } from "../../../adapters/post-merge.ts";
import { requestOf } from "../../../domain/work/request.ts";
import { startBlocker } from "../../../domain/work/start-blocker.ts";
import type { WorkNode } from "../../../domain/work/work-tree.ts";
import { resumeWaiters } from "../resume-waiting-issue.ts";

interface Closing {
  readonly at: string;
  readonly merged: boolean;
}

/** When a node was closed, or undefined when it is open. Throws when it cannot be read. */
function closingOf(repo: string, number: number): Closing | undefined {
  const read = ghRead("api", `repos/${repo}/issues/${number}`);
  if (read.code !== 0) throw new Error((read.stderr || read.stdout).trim());
  const raw = JSON.parse(read.stdout) as { closed_at?: string | null; pull_request?: { merged_at?: string | null } };
  return raw.closed_at ? { at: raw.closed_at, merged: Boolean(raw.pull_request?.merged_at) } : undefined;
}

/** A merge or close made while frozen: the post-merge judgement, or the parent's aggregation. */
async function judgeClosing(repo: string, node: WorkNode, parent: number, closing: Closing): Promise<void> {
  if (startBlocker(readStartChain(repo, parent), Number.NEGATIVE_INFINITY).kind === "blocked") return;
  // Anything started on the parent since has seen the close.
  const seen = listComments(repo, parent).some(
    (comment) => Date.parse(comment.created_at ?? "") > Date.parse(closing.at) && requestEntryOf(comment).dispatches,
  );
  if (seen) return;
  if (closing.merged) {
    await handOffAfterMerge({ repo, number: node.number, ending: {}, onClosed: (issue) => resumeWaiters(repo, issue) });
    return;
  }
  // A pull request closed unmerged delivers nothing, so there is nothing to aggregate.
  if (node.kind === "pr") return;
  resumeWaiters(repo, node.number);
  const result = dispatchOrchestratorIfReady({ repo, parent, closedNum: node.number });
  if (needsAttention(result)) throw new Error(describeGateResult(result, node.number, parent));
}

/** The validation an open pull request was waiting for, and the queue of its base. */
function rejudgePullRequest(repo: string, number: number, bases: Set<string>): void {
  if (startBlocker(readStartChain(repo, number), Number.NEGATIVE_INFINITY).kind === "blocked") return;
  const pr = readPullRequest<{ headRefName: string; baseRefName: string }>(repo, number, ["headRefName", "baseRefName"]);
  if (!pr.known) throw new Error(pr.why);
  const request = requestOf(listComments(repo, number).map(requestEntryOf));
  if (request?.state === "waiting" && request.when.kind === "checks") {
    if (!dispatchPrValidation(repo, number, pr.value.headRefName, { askedByPerson: false })) {
      throw new Error(`the validation of #${number} was not started`);
    }
  }
  if (bases.has(pr.value.baseRefName)) return;
  bases.add(pr.value.baseRefName);
  if (!dispatchMergeQueue(repo, pr.value.baseRefName, number)) throw new Error(`the merge queue of ${pr.value.baseRefName} was not walked`);
}

/** The nodes that could not be judged, which typing `!unfreeze` again retries. */
export async function judgeAfterThaw(repo: string, root: number, nodes: readonly WorkNode[], freeze: number): Promise<number[]> {
  const frozenAt = listComments(repo, root).find((comment) => comment.id === freeze)?.created_at ?? "";
  const bases = new Set<string>();
  const failed: number[] = [];
  for (const node of nodes) {
    try {
      if (node.state === "open") {
        if (node.kind === "pr") rejudgePullRequest(repo, node.number, bases);
        continue;
      }
      const closing = closingOf(repo, node.number);
      if (closing === undefined || !(Date.parse(closing.at) > Date.parse(frozenAt))) continue;
      // Ahead of the judgement, which may have nothing left to do: the branch is still there.
      if (node.kind === "pr" && closing.merged) deleteBranchOfMergedPullRequest(repo, node.number);
      const parent = node.parent ?? readStartChain(repo, node.number)[1]?.number;
      if (!parent) continue;
      await judgeClosing(repo, node, parent, closing);
    } catch (error) {
      console.error(`::warning::#${node.number}: ${(error as Error).message}`);
      failed.push(node.number);
    }
  }
  return failed;
}
