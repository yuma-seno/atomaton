/**
 * post-merge.ts — what follows a merge for the tree: the issue the merged pull request
 * delivers is judged by the agent that started it, or closed.
 *
 * Deleting the branch and starting the deploy are not done here. For an agent's merge
 * both belong to the merge itself (`github/merge-execution.ts`); for a person's, the
 * caller deletes the branch (`github/merged-branch.ts`) before it gets here. Call this
 * only for a pull request that has merged.
 *
 * At the layer's root beside `aggregation.ts` because it reaches across `github/`,
 * `actions/` and `runner/`, and outside the MCP server so that a workflow step can do
 * the same handoff an agent's `merge_pr` does.
 */

import { dispatchPostMergeAgent } from "./actions/dispatch-targets.ts";
import { describeGateResult, dispatchOrchestratorIfSubIssueReady, needsAttention } from "./aggregation.ts";
import { actorOfIsBot } from "./github/actor.ts";
import { commentOnDetailed } from "./github/ops/comment.ts";
import { closeIssue as closeOnGitHub, readIssueAuthorOnce } from "./github/ops/issue.ts";
import { handoffBodies, mergedNodeOn, mergedNodeWord } from "./github/merged-node.ts";
import type { Comment } from "./github/comment-list.ts";
import { resolveNotify } from "./github/notify.ts";
import { remainingIssueBranches } from "./github/remaining-branches.ts";
import { reportSubIssueToParent } from "./github/sub-issue-report.ts";
import { readTargetState } from "./github/target-state.ts";
import { turnCommentBody } from "./github/turn-comment.ts";
import type { GhIssueAuthor } from "./github/wire-types.ts";
import { agentResolver } from "./runner/agent-definitions.ts";
import { logOp } from "./runner/ops-log.ts";
import { acceptedAddressee, addresseeName } from "../domain/work/addressee.ts";
import { conclusionComment } from "../domain/work/close-request.ts";
import { decidePostMergeHandoff } from "../domain/work/handoff.ts";

function log(message: string): void {
  console.error(`[atomaton-post-merge] ${message}`);
}

export interface PostMergeRequest {
  repo: string;
  /** The pull request that was just merged. */
  number: number;
  /**
   * The turn that a close request written here ends: its ask and run ids. The caller's
   * to say, since only it knows whether it is a run that holds a turn.
   */
  ending: { answers?: number; run?: number };
  /**
   * Called once this has closed an issue: resumes whoever waits for it, which no
   * `issues: closed` event will do for a close made with a run's token. Passed in because
   * the module that does it is an entrypoint, which an adapter may not import.
   */
  onClosed: (issue: number) => void;
  /**
   * The pull request's body and comments, from a caller that read them to decide the merge
   * it has just made. The hand-off's tags are written when the pull request is opened and
   * handed over, not in the seconds a merge takes. Absent, they are read here.
   */
  read?: { body: string; comments: readonly Comment[] };
}

/** What became of the parent issue. `parent_outcome` names which happened. */
export interface PostMergeOutcome {
  closed_issue: number | null;
  parent_issue?: number;
  parent_outcome:
    | "no-parent"
    | "already-closed"
    | "reinvoked"
    | "held"
    | "busy"
    | "unreadable"
    | "not-started"
    | "closed"
    | "branch-remains"
    | "close-requested"
    | "close-failed";
  reinvoked_agent?: string;
  note?: string;
}

/** Throws when the merged node cannot be read: closing on a failed read is a decision nobody made. */
export async function handOffAfterMerge(request: PostMergeRequest): Promise<PostMergeOutcome> {
  const { repo, number } = request;

  // The node that was just merged — its thread, then the statement it was opened with
  // (#1149). Both tags are read out of the prose (#304).
  const word = request.read
    ? mergedNodeWord(handoffBodies(request.read.comments, request.read.body))
    : mergedNodeOn(repo, number, (why) => {
        throw new Error(why);
      });

  const parentState = word.parentIssue === undefined ? undefined : readTargetState(word.parentIssue, repo);
  const handoff = decidePostMergeHandoff({
    parentIssue: word.parentIssue,
    parentAlreadyClosed: parentState?.known === true && parentState.state !== "open",
    // Resolved here, where the tag is read: the decision re-invokes a destination, and
    // a tag naming an agent with no definition re-invokes nobody (the close-directly
    // fallback below, the same route an absent tag takes).
    originAgent: acceptedAddressee(agentResolver()(word.originAgent ?? "")),
  });

  switch (handoff.kind) {
    case "no-parent":
      // Four different things used to serialise to the identical
      // `{merged: true, closed_issue: null}`: no parent, the parent was already
      // closed, the close failed, and the re-invocation was dispatched instead.
      // Only one of those leaves an issue open that should not be, and it was
      // the one the agent could not see -- the failure went to stderr.
      return { closed_issue: null, parent_outcome: "no-parent" };
    case "already-closed":
      log(`parent issue #${handoff.parentIssue} already closed -- skipping post-merge re-invocation`);
      return {
        closed_issue: null,
        parent_issue: handoff.parentIssue,
        parent_outcome: "already-closed",
        note: "GitHub closed the parent itself, from a \"Closes #N\" line. Nothing further was needed.",
      };
    case "reinvoke-origin-agent": {
      const agent = addresseeName(handoff.agent);
      const outcome = dispatchPostMergeAgent(repo, handoff.parentIssue, agent, word.notify);
      if (outcome === "dispatched") {
        return { closed_issue: null, parent_issue: handoff.parentIssue, parent_outcome: "reinvoked", reinvoked_agent: agent };
      }
      // Sub-issues are still working there (#2073). Not a failed hand-off: closing the
      // issue instead would close the work under it.
      if (outcome === "refused-working-children") {
        return {
          closed_issue: null,
          parent_issue: handoff.parentIssue,
          parent_outcome: "held",
          note: `No agent was started on #${handoff.parentIssue}, because sub-issues there are still working. It is not closed; it is taken up when they finish.`,
        };
      }
      // Nothing judged the merge, so closing here would complete an issue nobody looked at.
      const [parentOutcome, why] =
        outcome === "refused-busy"
          ? (["busy", "work under it is running, it is waiting for an environment issue, or one of those could not be read. The reason is on its thread."] as const)
          : outcome === "refused-unreadable"
            ? (["unreadable", "its state could not be read. How to start it is on its thread, unless that write failed too."] as const)
            : (["not-started", `the start answered \`${outcome}\`. Say so in your report, because the write to its thread may have failed too.`] as const);
      log(`${agent} was not started on #${handoff.parentIssue} (${outcome}), so it was left open`);
      return {
        closed_issue: null,
        parent_issue: handoff.parentIssue,
        parent_outcome: parentOutcome,
        note: `#${handoff.parentIssue} was left open and ${agent} was not started on it: ${why}`,
      };
    }
    case "close-directly":
      return closeAndReport(request, handoff.parentIssue);
  }
}

/**
 * `"already-closed"` is not one of these, and that is the difference from the domain's
 * `CloseAsk`: an issue found closed is closed, so it is answered `"closed"` and the
 * caller goes on to tell the parent. The comment is simply not written.
 */
type CloseOutcome = "closed" | "asked" | "state-unreadable" | "branch-remains";

/**
 * Close the issue, or ask the person who opened it to.
 *
 * The github server's close used to answer a person-opened issue with a tool
 * ERROR -- "Refusing to close issue #N: opened by a human, not a bot" -- and
 * post nothing. Two things were wrong with that, and
 * `domain/work/close-request.ts` holds the measurement: the error arrived at the
 * moment the agent had decided it was finished, so it went into the report as a
 * paragraph about tools; and because an error posts no comment, nobody was ever
 * asked to close anything. The issue just stayed open with a merged pull request
 * against it.
 *
 * `request_close_issue` settled the shape for the same question, and this
 * path follows it: the close decides, it does not fail, and it leaves
 * the request where a person will read it. It is only for after a merge -- an agent
 * concludes its own issue with `request_close_issue`.
 *
 * It reads the issue's state before writing anything, the way `concludeIssue` does,
 * and for the same reason (#1054): a merge can land against an issue a person closed
 * themselves, and asking them to close it then is a sentence about a state nobody
 * looked at. Already closed is the one outcome with no comment at all -- the comment
 * here exists only to ask for a close, and there is nothing to ask.
 */
function closeIssue(request: PostMergeRequest, num: number): CloseOutcome {
  const { repo, ending } = request;
  log(`closeIssue: #${num}`);
  // The same branch gate `request_close_issue` applies (#1760), ahead of the author: a
  // branch that is still there, or a list nobody could read, means the work may not be
  // taken in, and neither closing nor asking a person to close is right.
  const left = remainingIssueBranches(repo, num);
  if (left.remains) {
    log(`closeIssue: #${num} not closed, ${left.unreadable ?? left.branches.join(", ")} remains`);
    logOp("close_issue", { number: num, closed: false, branch_remains: true });
    return "branch-remains";
  }
  // NOTE: `gh issue view --json author` returns {id, is_bot, login, name} --
  // there is NO `.type` field (that only exists on the REST
  // `gh api repos/OWNER/REPO/issues/N` endpoint, as `.user.type`). Use the
  // reliable `.author.is_bot` boolean instead.
  const view = readIssueAuthorOnce(repo, num);
  if (view.code) throw new Error(view.stderr || view.stdout);
  const author = view.stdout ? (JSON.parse(view.stdout) as GhIssueAuthor) : undefined;
  const isBot = actorOfIsBot(author?.author?.is_bot) === "machinery";
  log(`closeIssue: author.is_bot=${isBot}`);
  if (!isBot) {
    const { comment, ask } = conclusionComment({
      notify: resolveNotify(repo, num),
      body: "Atomaton: an agent finished the work on this issue and asked for it to be closed.",
      state: readTargetState(num, repo),
    });
    if (ask === "already-closed") {
      // Nothing is posted. On this path the comment is the request and nothing else,
      // and a request for something done is what #1054 reported.
      log(`closeIssue: #${num} is already closed, nothing to ask`);
      logOp("close_issue", { number: num, closed: true });
      return "closed";
    }
    // `ended: "done"`, `audience: "person"`: this is the turn ending (the run is over and
    // the issue stays open for the person who was just asked, or nobody could tell it was
    // not), and it is addressed to that person rather than to the model. Both used to be
    // missing — the `exclude` tag was written by hand and the ending was not written at
    // all — and the missing ending is what let the guard delete the person's agreement to
    // close the issue. See `conclude-issue.ts`, which has the same bug, and
    // `turn-comment.ts`.
    const posted = commentOnDetailed(
      repo, num,
      turnCommentBody({ ended: "done", audience: "person", body: comment, ...ending }),
    );
    // The one failure still worth an error. Saying nothing here would leave an
    // issue that nobody has been asked to close and an agent that believes
    // somebody has -- which is the defect above with the comment removed.
    if (!posted.ok) throw new Error(`Could not ask for issue #${num} to be closed: ${posted.stderr || posted.stdout}`);
    logOp("close_issue", { number: num, closed: false, close_request: ask });
    return ask;
  }
  const { code, stdout, stderr } = closeOnGitHub(repo, num);
  if (code) throw new Error(stderr || stdout);
  logOp("close_issue", { number: num, closed: true });
  request.onClosed(num);
  return "closed";
}

/**
 * Close the parent, and once it is closed report to its own parent and run the
 * phase-gating/aggregation check, so those fire however the issue came to be closed.
 *
 * The check is skipped when the close was only requested, or when nobody could read
 * whether it was needed: aggregation asks whether every sibling is closed, and on those
 * paths this one is not known to be.
 */
async function closeAndReport(request: PostMergeRequest, parentIssue: number): Promise<PostMergeOutcome> {
  const { repo } = request;
  const stillOpen = { closed_issue: null, parent_issue: parentIssue };
  try {
    const closed = closeIssue(request, parentIssue);
    if (closed === "branch-remains") {
      return {
        ...stillOpen,
        parent_outcome: "branch-remains",
        note: `The pull request merged. Issue #${parentIssue} was not closed: its branch is still on the remote, or the branch list could not be read. Delete the branch and close the issue, or use \`!close_with_remove_branch\`.`,
      };
    }
    if (closed !== "closed") {
      // Which of the two the thread says, not one sentence for both: the author was
      // asked only when the issue was read as open, and on the other path nobody
      // knows whether there was anything to close (#1054).
      return {
        ...stillOpen,
        parent_outcome: "close-requested",
        note: `The pull request merged. Issue #${parentIssue} was opened by a person, so it was not closed -- ${
          closed === "asked"
            ? "they have been asked on the thread to close it"
            : "whether it is still open could not be read, and the comment on the thread says so"
        }. Nothing further is needed from you.`,
      };
    }

    // The parent's thread is where the agent about to be re-invoked reads what happened
    // here, and this path has no summary to carry: the issue was closed by the merge's
    // handoff because no origin agent was tagged on the pull request, so no run wrote one
    // down. What the report carries instead is what GitHub links to the issue.
    reportSubIssueToParent(repo, parentIssue, "");

    try {
      // `continuesChain`, because closing here is the same conclusion as the
      // re-invocation it replaces: the merge closed this run's own issue, and the
      // aggregation dispatch that may follow is that conclusion continuing -- not work
      // started under the pull request. See `RunnerDispatch.continuesChain`.
      const aggregation = await dispatchOrchestratorIfSubIssueReady(repo, parentIssue, { continuesChain: true });
      if (needsAttention(aggregation)) log(describeGateResult(aggregation, parentIssue));
    } catch (e) {
      log(`aggregation check failed for #${parentIssue}: ${(e as Error).message ?? String(e)}`);
    }
    return { closed_issue: parentIssue, parent_issue: parentIssue, parent_outcome: "closed" };
  } catch (e) {
    const why = (e as Error).message ?? String(e);
    log(`could not close parent issue #${parentIssue}: ${why}`);
    // The one outcome that leaves work undone. The merge happened, the parent
    // is still open, and nothing is scheduled to close it -- so the caller is
    // told, rather than being handed the same shape as "there was no parent".
    return {
      ...stillOpen,
      parent_outcome: "close-failed",
      note: `The pull request merged, but issue #${parentIssue} could not be closed: ${why}. It is still open and nothing will retry. Close it with request_close_issue, or report it.`,
    };
  }
}
