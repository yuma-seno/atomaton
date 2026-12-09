import { gh, mustSucceed } from "../../../adapters/github/gh.ts";
import { commentOnDetailed } from "../../../adapters/github/comments.ts";
import { resolveNotify } from "../../../adapters/github/notify.ts";
import {
  describeGateResult,
  dispatchOrchestratorIfSubIssueReady,
  type DispatchGateResult,
} from "../../../adapters/aggregation.ts";
import { closeRequestComment } from "../../../domain/work/close-request.ts";
import {
  blockedCloseMessage,
  forceCloseComment,
} from "../../../domain/work/close-readiness.ts";
import {
  readDestinationBranch,
  readUndeliveredBranches,
} from "../../../adapters/github/branch-delivery.ts";
import { actorOfIsBot } from "../../../adapters/github/actor.ts";
import { commentIdFromUrl } from "../../../adapters/github/ending-comment.ts";
import { turnCommentBody } from "../../../adapters/github/turn-comment.ts";
import { reportSubIssueToParent } from "../../../adapters/github/sub-issue-report.ts";
import { endingIdentity } from "./turn-identity.ts";
import type { GhIssueAuthor } from "../../../adapters/github/wire-types.ts";

export interface ConcludeIssueResult {
  /**
   * Whether this closed the issue or asked its author to.
   *
   * Both are conclusions, and the caller ends the session on either. The
   * distinction exists because the two leave the world differently — only a
   * closed issue wakes its parent — not because one of them failed. See
   * `domain/work/close-request.ts` for why the second is not a refusal.
   */
  outcome: "closed" | "close-requested" | "blocked";
  /**
   * Why the close did not happen, when the outcome is `blocked`.
   *
   * The caller turns this into the tool error the agent reads, so the wording is
   * `close-readiness.ts`'s and this field only carries it.
   */
  message?: string;
  /**
   * The comment this conclusion went out as, when GitHub gave one back.
   *
   * Carried out rather than recorded here, because whether the session ends on
   * this call is the caller's answer — a `stalled` aggregation keeps it open
   * (`mcp/atomaton.ts`), and a comment recorded as the run's ending while the run
   * went on would put the result footer on a comment that is not the ending.
   * The caller records it through `recordEndingComment` on exactly the paths
   * where its own meta carries `session_ends`.
   */
  commentId?: string;
  /**
   * What the parent's aggregation gate did afterwards, when this closed a
   * sub-issue.
   *
   * Carried out rather than discarded. `request_close_issue` ends the
   * atomaton's session, so if the gate could not read what it needed and
   * refused to dispatch, nothing else is left to notice -- the parent simply
   * waits for a re-invocation that will never come.
   */
  aggregation?: DispatchGateResult;
}

/**
 * Concludes the issue: closes an agent-opened one, asks the author to close a
 * person-opened one.
 *
 * Neither branch fails, and the caller ends the session on both. Who opened the
 * issue is this function's question to ask, not its caller's to handle — see
 * `domain/work/close-request.ts` for the reports that came out of answering it
 * the other way.
 *
 * `force` is the agent asking to close over undelivered work. It is honoured
 * only as far as #1156 allows: the gate below still refuses to close, and
 * instead posts the warning that asks a person to decide. The no-force path
 * through the gate refuses outright and the run keeps its turn — the agent is
 * the one caller that can deliver the branch.
 */
export async function concludeIssue(
  issue: number,
  summary: string,
  force = false,
): Promise<ConcludeIssueResult> {
  const repo = process.env.GITHUB_REPOSITORY ?? "";
  // The exit code decides, not just the presence of output. An unread author is
  // not a human author: closing the issue outright and telling a person "this was
  // opened directly by a human" are different acts, and picking either one on a
  // failed lookup asserts something this did not determine. The same question is
  // asked fail-loud in `mcp/github.ts` via `ghJsonOrThrow`.
  const { code, stdout } = gh("issue", "view", String(issue), "--repo", repo, "--json", "author");
  if (code !== 0) {
    throw new Error(
      `Could not read the author of issue #${issue}, so this cannot tell whether closing it is yours to do.`,
    );
  }
  const authorInfo = stdout ? (JSON.parse(stdout) as GhIssueAuthor) : {};
  // Absent field still means "treat as a person", which is the cautious half of
  // the pair: it hands the decision to someone rather than taking it. The rule is
  // `domain/work/actor.ts`'s, shared with every other reader of the same fact.
  const isBot = actorOfIsBot(authorInfo.author?.is_bot) === "machinery";

  // The conclusion is the comment. It carried a one-line `reason` above the `summary`
  // until #15: the two said the same thing, and a reader had to decide which of them
  // was the report.
  const body = `Atomaton: the agent on this issue considers its work complete.\n\n${summary}`;

  if (!isBot) {
    // The request goes above the conclusion, not after it. It is the
    // only sentence in the comment addressed to the person reading it.
    //
    // `ended: "done"` because this IS the turn ending: the run is over, the issue stays
    // open, and the ball is with the person who was just asked to close it. Leaving it
    // out left the node's last turn event as the `asked` that started the run, so the
    // guard read "the ball is with an agent" and DELETED the person's next comment —
    // which, on this path, is their agreement to close the issue. The failure notice's
    // half is #90's; this is the same defect here, in code written to fix #90. See
    // `turn-comment.ts`.
    const request = closeRequestComment({ notify: resolveNotify(repo, issue), body });
    // A refused mutation throws rather than reporting success: this call ends the
    // session, so a comment that did not land leaves nobody to notice the person was
    // never asked to close anything — and a close that did not happen is what
    // `dispatchOrchestratorIfSubIssueReady` then counts the siblings against.
    const posted = commentOnDetailed(repo, issue, turnCommentBody({ ended: "done", audience: "person", body: request, ...endingIdentity() }));
    mustSucceed(posted, `comment on issue #${issue}`);
    // stderr, where the tool's own decisions belong. Putting it in the result is
    // what put it in the agent's report.
    console.error(`close requested: issue=#${issue} (opened by a person, left open for them)`);
    return { outcome: "close-requested", commentId: commentIdFromUrl(posted.stdout) };
  }

  // The delivery gate (#1156). An issue is closed as complete only when its own
  // branch has been taken in — a merged pull request from it has landed its
  // current tip into the branch its work merges into. #1069 closed without that
  // check and left main without every commit its branch held, six children's
  // pull requests having merged into it and none out of it. The gate lives on
  // the bot-authored path only: this is the point the machinery itself closes,
  // and the person-opened path never closes.
  //
  // A read that failed stops the close rather than answering it: closing an
  // issue on a guess about whether its work landed is the failure this exists
  // for, in the one direction that loses work.
  const delivery = readUndeliveredBranches(repo, issue);
  if (!delivery.known) {
    throw new Error(
      `Could not read the branches of issue #${issue}, so this cannot tell whether closing it ` +
        `would leave undelivered work behind: ${delivery.why}`,
    );
  }
  const undelivered = delivery.branches;
  if (undelivered.length > 0) {
    // The destination is read for the words, not for the verdict: the branch's
    // own delivery read is the verdict, and an unread destination only costs the
    // message its name.
    const destination = readDestinationBranch(repo, issue);
    const to = destination.known ? destination.branch : undefined;
    if (force) {
      // Force is not a close either (#1156): it asks a person. The comment is the
      // run's ending, as the person-opened path's is — the run is over, the issue
      // stays open, and the ball is with the reader.
      const request = forceCloseComment({
        notify: resolveNotify(repo, issue),
        issue,
        branches: undelivered,
        destination: to,
        body,
      });
      const posted = commentOnDetailed(repo, issue, turnCommentBody({ ended: "done", audience: "person", body: request, ...endingIdentity() }));
      mustSucceed(posted, `comment on issue #${issue}`);
      console.error(`close held for a person: issue=#${issue} (branch undelivered, force asked)`);
      return { outcome: "close-requested", commentId: commentIdFromUrl(posted.stdout) };
    }
    // Returned, not thrown: the caller turns it into the tool error, without the
    // "Failed to conclude" prefix a thrown error would carry — this is not a
    // failure to conclude, it is the conclusion being refused until the branch
    // is delivered.
    console.error(`close blocked: issue=#${issue} (${undelivered.join(", ")} undelivered)`);
    return {
      outcome: "blocked",
      message: blockedCloseMessage(issue, undelivered, to),
    };
  }

  // The conclusion itself. `audience: "model"` because this is what the parent agent
  // reads when it aggregates what its children found — the summary is written for that
  // reader, and was reaching it only because an untagged comment is included by
  // default rather than by anybody deciding.
  //
  // `ended: "done"` for the same reason as the branch above: this run is over and the
  // session ends on this call. It closes the issue just below, so the thread has an
  // answer either way — but a close is not an event to `domain/work/thread.ts`, and the
  // turn's ending has to be written down rather than inferred from one.
  const posted = commentOnDetailed(repo, issue, turnCommentBody({ ended: "done", audience: "model", body, ...endingIdentity() }));
  mustSucceed(posted, `comment on issue #${issue}`);
  mustSucceed(gh("issue", "close", String(issue), "--repo", repo), `close issue #${issue}`);
  console.error(`closed: issue=#${issue} (bot-authored)`);
  // The parent's thread, not this one, is where the agent about to be re-invoked reads
  // what happened here. Posted before the gate, so it is there whether the gate
  // dispatches the parent or stands down with an outcome a person has to resolve.
  // The summary as written: it is the whole of this run's conclusion, and it is
  // already written for the same reader.
  reportSubIssueToParent(repo, issue, summary);
  const aggregation = await dispatchOrchestratorIfSubIssueReady(repo, issue);
  console.error(describeGateResult(aggregation, issue));
  return { outcome: "closed", aggregation, commentId: commentIdFromUrl(posted.stdout) };
}
