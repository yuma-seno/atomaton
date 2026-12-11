/**
 * merged-node.ts — what the node that was just merged says about the handoff after it
 * (#1149).
 *
 * The post-merge handoff needs three things: which issue the merged pull request delivers,
 * which agent opened it, and who to notify. All three are written into the pull request's
 * body when it is opened — `atomaton:parent-issue`, `atomaton:origin-agent`, `atomaton:notify`
 * — and the two paths that decide the handoff each read them their own way: the workflow
 * out of the `PR_BODY` its event carried, and the merge tool out of a fresh read of the
 * body alone.
 *
 * The payload is a copy, taken when the event fired, and a body is one place a tag can
 * stand rather than the node's whole word. So the answer is read from the node itself, at
 * the moment of the decision: its thread, newest first, and then the statement it was
 * opened with.
 *
 * ## Why the opening statement counts as the thread
 *
 * A node's comments are what its thread SAYS now, and the body is what it said to open
 * with — both are the node as GitHub holds it now, which is the point. The tags live in the
 * body because that is where `create_pr` writes them, and a reader that refused the body
 * would refuse every pull request this machinery opens. What is gone is the payload's copy.
 *
 * ## Whose word it is
 *
 * Only the machinery's comments and the pull request's own statement. A person's comment
 * is not a statement about the handoff, and this word decides which issue is closed and
 * which agent is started on it — see `bodiesOn`.
 *
 * ## What is deliberately not read
 *
 * The `/agent` line a pull request carries names the agent it was handed to — the reviewer
 * — not the agent that opened it, so it is not an origin agent and re-invoking it after the
 * merge would ask the wrong run to judge the delivery. The tag is the record of who opened
 * it; where no tag exists, the handoff closes the issue itself rather than guessing
 * (`domain/work/handoff.ts`).
 */
import { readPullRequest } from "./pull-request.ts";
import { NOTIFY_TAG, ORIGIN_AGENT_TAG, PARENT_ISSUE_TAG } from "./tags.ts";
import { actorOfUserType } from "./actor.ts";
import { listComments, type Comment } from "./thread.ts";

/** The handoff's three answers, each as the newest body that carries it. */
export interface MergedNodeWord {
  /** The issue the merged pull request delivers, from `atomaton:parent-issue`. */
  readonly parentIssue?: number;
  /** The agent that opened it, from `atomaton:origin-agent`, unresolved against the roster. */
  readonly originAgent?: string;
  /** Who the post-merge dispatch should tell, from `atomaton:notify`. */
  readonly notify?: string;
}

/**
 * Read the merged node's word.
 *
 * The pull request's own statement is the one read whose failure ends the call: a node
 * whose body nobody could read may carry every one of the three tags, and a handoff decided
 * on a failed read would close an issue nobody judged. The thread is the softer half — a
 * comment read that fails is logged, and the statement still answers — because every tag
 * this machinery writes for a pull request is in the body, so the thread holds refinements
 * rather than the record.
 */
export function mergedNodeOn(
  repo: string,
  number: number,
  throwOnFailure: (message: string) => never,
): MergedNodeWord {
  const pr = readPullRequest<{ body?: string }>(repo, number, ["body"]);
  if (!pr.known) return throwOnFailure(pr.why);
  return mergedNodeWord(bodiesOn(repo, number, pr.value.body ?? ""));
}

/**
 * The machinery's comments, newest first, then the statement the node was opened with.
 *
 * A person's comment is not one of them, and that is the whole point of reading the
 * thread through `listComments` rather than taking every body: what the fold answers with
 * decides which issue is closed and which agent is started on it (`merge_pr`) or told about
 * it (`dispatch-post-merge.ts`), so a stranger with comment access could otherwise set
 * `atomaton:parent-issue` and have the machinery close that issue. The pull request body is
 * the author's, and the machinery's own comments are the machinery's; those two are the
 * node's word about its handoff. `reportedChildren` reads the parent's thread by the same
 * rule.
 *
 * A quotation is already harmless: a comment quoting a tag fences it, and `readProse`
 * skips a fenced sample (#304).
 */
function bodiesOn(repo: string, number: number, statement: string): string[] {
  try {
    return handoffBodies(listComments(repo, number), statement);
  } catch (error) {
    console.error(
      `::warning::could not read the thread on #${number}, so its handoff is read from the pull ` +
        `request alone: ${(error as Error).message}`,
    );
    return handoffBodies([], statement);
  }
}

/**
 * The bodies the fold reads, from a thread and the statement it was opened with: the
 * machinery's comments newest first, then the statement.
 *
 * Separated from the read so the rule about WHOSE word counts is testable without a `gh`
 * in the loop, which is where the harm is — see `bodiesOn`.
 */
export function handoffBodies(comments: readonly Comment[], statement: string): string[] {
  return [
    ...comments
      .filter((comment) => actorOfUserType(comment.user?.type) !== "person")
      .map((comment) => comment.body ?? "")
      .reverse(),
    statement,
  ];
}

/**
 * The three answers, out of the node's bodies in the order they stand.
 *
 * `bodies` is newest first and the opening statement last, so each answer is the newest
 * place it was written: a tag posted on the thread after the pull request was opened is a
 * later word about the same node, and the statement is what it was opened with. `readProse`
 * is the same reader each tag has always had, so a body quoting one in a fenced sample is
 * still not carrying it (#304) — this changes where the tag is read from, not what reading
 * one means.
 */
export function mergedNodeWord(bodies: readonly string[]): MergedNodeWord {
  let parentIssue: number | undefined;
  let originAgent: string | undefined;
  let notify: string | undefined;
  for (const body of bodies) {
    parentIssue ??= PARENT_ISSUE_TAG.readProse(body);
    originAgent ??= ORIGIN_AGENT_TAG.readProse(body);
    notify ??= NOTIFY_TAG.readProse(body);
    if (parentIssue !== undefined && originAgent !== undefined && notify !== undefined) break;
  }
  return {
    ...(parentIssue !== undefined ? { parentIssue } : {}),
    ...(originAgent !== undefined ? { originAgent } : {}),
    ...(notify !== undefined ? { notify } : {}),
  };
}
