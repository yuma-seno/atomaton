/**
 * Return a sub-issue to its parent unfinished, to wait for another issue (`return_to_parent`).
 *
 * The close keeps the branch, so the work can be picked up once the other issue lands.
 * Every refusal is decided before the first write, and a read that fails refuses.
 */
import { dispatchOrchestratorIfSubIssueReady, type DispatchGateResult } from "../../../adapters/aggregation.ts";
import { postTurnCommentDetailed } from "../../../adapters/github/ending-comment.ts";
import { leftFrozen } from "../../../adapters/github/freeze-gate.ts";
import { gitRun, mustSucceed } from "../../../adapters/github/gh.ts";
import { issueLinks } from "../../../adapters/github/issue-links.ts";
import { closeIssue } from "../../../adapters/github/ops/issue.ts";
import { closePullRequest } from "../../../adapters/github/ops/pull-request.ts";
import { parentChain, parentIssueOf } from "../../../adapters/github/parent-issue.ts";
import { openSiblings } from "../../../adapters/github/sibling-check.ts";
import { reportSubIssueToParent } from "../../../adapters/github/sub-issue-report.ts";
import { UNFINISHED_TAG } from "../../../adapters/github/tags.ts";
import { readTargetState } from "../../../adapters/github/target-state.ts";
import { wasLaunchedByAgentOn } from "../../../adapters/github/thread.ts";
import { turnCommentBody } from "../../../adapters/github/turn-comment.ts";
import { endingIdentity, runAgent } from "./turn-identity.ts";

export interface ReturnRequest {
  readonly repo: string;
  /** The sub-issue being returned. */
  readonly issue: number;
  readonly needs: number;
  readonly summary: string;
  /** The pull request this run is on, when it is not on the issue itself. */
  readonly pr?: number;
}

export type ReturnResult =
  | { readonly outcome: "refused"; readonly message: string }
  | { readonly outcome: "returned"; readonly aggregation: DispatchGateResult };

/** Why `issue` may not be returned at all, or `undefined`. Throws when it cannot be read. */
function refusalForIssue(repo: string, issue: number): string | undefined {
  const parent = parentIssueOf(repo, issue);
  if (!parent.known) return parent.why;
  if (parent.parent === 0) {
    return `#${issue} is a root issue, with no parent to return to. To wait for another issue here, use wait_for_issue.`;
  }
  if (!wasLaunchedByAgentOn(repo, issue)) {
    return (
      `No agent launched #${issue}, so closing it would not wake its parent. ` +
      "Call the person this work belongs to, say what it needs, and end."
    );
  }

  const dirty = gitRun("status", "--porcelain");
  mustSucceed(dirty, "read the work tree");
  if (dirty.stdout.trim() !== "") return "There are uncommitted changes. Call commit_and_push first.";
  const pushed = gitRun("branch", "-r", "--contains", "HEAD");
  mustSucceed(pushed, "look for HEAD on the remote");
  if (pushed.stdout.trim() === "") return "There are commits that were not pushed. Call commit_and_push first.";

  if (openSiblings({ repo, parent: issue }).remaining > 0) {
    return `A sub-issue of #${issue} that was launched is still open. Return once it has finished.`;
  }
  return undefined;
}

/** The top of the tree `issue` is in. Throws when a parent cannot be read. */
function rootOf(repo: string, issue: number): number {
  let root = issue;
  for (const hop of parentChain(issue, (n) => ({ data: null, parent: parentIssueOf(repo, n) }))) {
    if (!hop.parent.known) throw new Error(hop.parent.why);
    root = hop.number;
  }
  return root;
}

/** Why `issue` cannot wait for `needs`, or `undefined`. Throws when it cannot be read. */
function refusalForNeeds(repo: string, issue: number, needs: number): string | undefined {
  const state = readTargetState(needs, repo);
  if (!state.known) return `Could not read #${needs}: ${state.why}`;
  if (state.kind === "pr") return `#${needs} is a pull request. \`needs\` is the issue that has to be done first.`;
  if (state.state === "abandoned") return `#${needs} was closed without being completed, so nothing will deliver it.`;
  const parent = parentIssueOf(repo, needs);
  if (!parent.known) return parent.why;
  if (parent.parent !== 0) return `#${needs} is a sub-issue of #${parent.parent}. \`needs\` has to be a root issue.`;
  if (needs === rootOf(repo, issue)) {
    return `#${needs} is the root of #${issue}'s own tree, which cannot be done before #${issue}.`;
  }
  return undefined;
}

export async function returnToParent(request: ReturnRequest): Promise<ReturnResult> {
  const { repo, issue, needs, summary, pr } = request;
  // Asked of the pull request when the run is on one: its chain runs through the issue.
  if (leftFrozen(repo, pr ?? issue, "returning")) {
    return { outcome: "refused", message: `#${issue} is under a freeze, so it was not returned. Nothing was written.` };
  }
  const refusal = refusalForIssue(repo, issue) ?? refusalForNeeds(repo, issue, needs);
  if (refusal !== undefined) return { outcome: "refused", message: `${refusal} Nothing was written.` };
  const links = issueLinks(repo, issue);
  if (links.unavailable !== undefined) {
    return { outcome: "refused", message: `Could not read the links of #${issue}: ${links.unavailable}. Nothing was written.` };
  }

  // The marker goes first: whatever fails after it, the issue already reads as unfinished
  // once it is closed, so nothing reopens it or deletes its work.
  const said = `Atomaton: this issue goes back to its parent unfinished. It needs #${needs} first, and its branch is kept.`;
  const ending = turnCommentBody({
    ended: "done",
    audience: "model",
    agent: runAgent(),
    // A pull request run holds no claim on the issue it delivers.
    ...(pr === undefined ? endingIdentity() : {}),
    mark: UNFINISHED_TAG.write(needs),
    body: `${said}\n\n${summary}`,
  });
  const posted = postTurnCommentDetailed({
    number: String(issue),
    repo,
    body: ending,
    sessionEnds: pr === undefined,
  });
  if (!posted.ok) throw new Error(`could not comment on #${issue}: ${posted.error}`);

  for (const open of links.pullRequests.filter((p) => p.state === "open")) {
    // No `--delete-branch`: the branch is what the work is picked up from.
    mustSucceed(closePullRequest(repo, open.number), `close pull request #${open.number}`);
  }
  mustSucceed(closeIssue(repo, issue, { reason: "not planned" }), `close issue #${issue}`);

  // Before the aggregation: it starts nobody while a run still holds a claim under the parent.
  if (pr !== undefined) {
    // Nothing will wake the pull request itself, so its own turn ends as done.
    postTurnCommentDetailed({
      number: String(pr),
      repo,
      body: turnCommentBody({
        ended: "done",
        audience: "model",
        agent: runAgent(),
        ...endingIdentity(),
        body: `Atomaton: the issue this pull request delivers (#${issue}) went back to its parent unfinished, needing #${needs}.`,
      }),
      sessionEnds: true,
    });
  }

  // The links were read before the pull requests were closed.
  const pullRequests = links.pullRequests.map((p) => (p.state === "open" ? { ...p, state: "abandoned" as const } : p));
  reportSubIssueToParent(repo, issue, summary, { ...links, pullRequests }, needs);
  // A close with the agent's token raises no event, so the aggregation is run here.
  const aggregation = await dispatchOrchestratorIfSubIssueReady(repo, issue, { links });

  return { outcome: "returned", aggregation };
}
