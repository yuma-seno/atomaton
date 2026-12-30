import { mustSucceed } from "../../../adapters/github/gh.ts";
import { closeIssue, readIssueAuthorOnce } from "../../../adapters/github/ops/issue.ts";
import { commentOnDetailed } from "../../../adapters/github/ops/comment.ts";
import { resolveNotify } from "../../../adapters/github/notify.ts";
import {
  describeGateResult,
  dispatchOrchestratorIfSubIssueReady,
  type DispatchGateResult,
} from "../../../adapters/aggregation.ts";
import { conclusionComment, type CloseAsk } from "../../../domain/work/close-request.ts";
import {
  blockedCloseMessage,
  forceCloseComment,
  unlaunchedChildrenMessage,
} from "../../../domain/work/close-readiness.ts";
import { issueLinks } from "../../../adapters/github/issue-links.ts";
import { describeUnfinished, unfinishedChildren, unfinishedRefusal } from "../../../adapters/github/unfinished.ts";
import type { IssueLinks } from "../../../domain/work/issue-links.ts";
import { siblingsHoldingClose } from "../../../adapters/github/sibling-check.ts";
import { remainingIssueBranches } from "../../../adapters/github/remaining-branches.ts";
import { actorOfIsBot } from "../../../adapters/github/actor.ts";
import { commentIdFromUrl } from "../../../adapters/github/ending-comment.ts";
import { turnCommentBody } from "../../../adapters/github/turn-comment.ts";
import { readTargetState } from "../../../adapters/github/target-state.ts";
import { reportSubIssueToParent } from "../../../adapters/github/sub-issue-report.ts";
import { endingIdentity } from "./turn-identity.ts";
import { resumeWaiters } from "../../machinery/resume-waiting-issue.ts";
import type { GhIssueAuthor } from "../../../adapters/github/wire-types.ts";

export interface ConcludeIssueResult {
  /**
   * What this call did about the issue, which is what its caller turns on.
   *
   * `"closed"` — the issue is closed: this call closed it, or it was already closed
   * when the person branch found it — and the parent's aggregation gate has been
   * asked. `"close-requested"` — it is open, its author is a person, and they were
   * asked on the thread to close it. `"state-unreadable"` — nobody could read it, so
   * nothing was asked and the comment says so. `"blocked"` — the branch gate refused
   * the close (#1156): the issue's branch holds work no merged pull request has
   * landed into the branch its work merges into, `message` says so, and the agent
   * that called keeps its turn.
   *
   * All of these except `"blocked"` are conclusions, and the caller ends the session
   * on any of them. `"blocked"` is not one: it is a refusal to act on, and it is what
   * hands the close back to the agent in charge of the branch. The distinction
   * otherwise exists because they leave the world differently — only a closed issue
   * wakes its parent — not because one of them failed. See
   * `domain/work/close-request.ts` for why the second is not a refusal, and for why
   * the third exists at all (#1054).
   */
  outcome: "closed" | "close-requested" | "state-unreadable" | "blocked";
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
   * (`mcp/lib/github/conclude.ts`), and a comment recorded as the run's ending while the run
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
 * Concludes the issue: closes an agent-opened one, and for a person-opened one says
 * what closing it now means — asks them to close an open issue, reports one that is
 * already closed, or says nobody could read it.
 *
 * The first three outcomes fail nothing, and the caller ends the session on them.
 * Who opened the issue is this function's question to ask, not its caller's to handle
 * — see `domain/work/close-request.ts` for the reports that came out of answering it
 * the other way, and for why the state is read before anything is written (#1054).
 *
 * `force` is the agent asking to close over a branch that is still there. It is
 * honoured only as far as #1156 allows: the branch gate still refuses to close, and
 * instead posts the warning that asks a person to decide. The no-force path through
 * the gate refuses outright and the run keeps its turn — the agent is the one caller
 * that can deliver the branch.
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
  const { code, stdout } = readIssueAuthorOnce(repo, issue);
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

  // The issue's own links, read once for every step below: the comments and the close
  // this function writes move neither its parent, its sub-issues nor its pull requests.
  const links = issueLinks(repo, issue);

  // Ahead of the branch gate and the author, so that neither `force` nor a request to a
  // person gets past an unfinished sub-issue. Throws when it cannot be read.
  const unfinished = unfinishedChildren(repo, issue, links);
  if (unfinished.length > 0) {
    console.error(`close blocked: issue=#${issue} (unfinished: ${describeUnfinished(unfinished)})`);
    return { outcome: "blocked", message: unfinishedRefusal(issue, unfinished, "It cannot be concluded") };
  }

  // The branch gate (#1156, #1760), before the author is asked about: an issue is closed
  // as complete only when its own branches are gone from the remote, and a merged branch
  // is deleted. Pull requests are not consulted — #1069 closed with six children's
  // pull requests merged into its branch and none out of it, and a branch that is still
  // there is that state however the pull requests read.
  //
  // Ahead of the person branch because asking a person to close an issue whose branch
  // is still there sends them to close the very thing the gate holds. A list that could
  // not be read counts as "still there": closing on a guess is the direction that loses
  // work.
  const left = remainingIssueBranches(repo, issue);
  if (left.remains) {
    if (force) {
      // Force is not a close either: it asks a person. The comment is the run's ending —
      // the run is over, the issue stays open, and the ball is with the reader.
      const request = forceCloseComment({
        notify: resolveNotify(repo, issue),
        issue,
        branches: left.branches,
        unreadable: left.unreadable,
        body,
      });
      const posted = commentOnDetailed(repo, issue, turnCommentBody({ ended: "done", audience: "person", body: request, ...endingIdentity() }));
      mustSucceed(posted, `comment on issue #${issue}`);
      console.error(`close held for a person: issue=#${issue} (branch remains, force asked)`);
      return { outcome: "close-requested", commentId: commentIdFromUrl(posted.stdout) };
    }
    // Returned, not thrown: the caller turns it into the tool error, without the
    // "Failed to conclude" prefix a thrown error would carry — this is the conclusion
    // being refused until the branch is gone, not a failure to conclude.
    console.error(`close blocked: issue=#${issue} (${left.unreadable ?? left.branches.join(", ")} remains)`);
    return {
      outcome: "blocked",
      message: blockedCloseMessage(issue, left.branches, left.unreadable),
    };
  }

  let commentId: string | undefined;

  if (!isBot) {
    // What closing this now means, decided from a state read immediately before the
    // comment is written. Reading it is the point of #1054: the request used to be
    // written over an issue that might have been closed by hand an hour earlier, and
    // the reader was asked to close something already closed.
    const { comment, ask } = conclusionComment({
      notify: resolveNotify(repo, issue, links.unavailable === undefined ? (links.parent?.number ?? 0) : undefined),
      body,
      // Read now, not taken from `links`: it is what decides whether there is anyone to ask.
      state: readTargetState(issue, repo),
      madeNothing: madeNothing(links),
    });
    // The request goes above the conclusion, not after it. It is the
    // only sentence in the comment addressed to the person reading it.
    //
    // `ended: "done"` because this IS the turn ending: the run is over and the ball is
    // with the person who was just asked to close it — or, when there is nothing to
    // ask, with nobody. Leaving it out left the node's last turn event as the `asked`
    // that started the run, so the guard read "the ball is with an agent" and DELETED
    // the person's next comment — which, on this path, is their agreement to close the
    // issue. The failure notice's half is #90's; this is the same defect here, in code
    // written to fix #90. See `turn-comment.ts`.
    const posted = commentOnDetailed(repo, issue, turnCommentBody({ ended: "done", audience: "person", body: comment, ...endingIdentity() }));
    mustSucceed(posted, `comment on issue #${issue}`);
    commentId = commentIdFromUrl(posted.stdout);
    // stderr, where the tool's own decisions belong. Putting it in the result is
    // what put it in the agent's report.
    console.error(describeCloseAsk(issue, ask));
    if (ask !== "already-closed") {
      return { outcome: ask === "asked" ? "close-requested" : "state-unreadable", commentId };
    }
    // Already closed, by someone else and before this call. Falling through rather
    // than returning: the issue is closed, so the parent is owed the report and its
    // aggregation gate is the one that decides whether it is now ready. Both are safe
    // on this path — a close that already ran the gate answers `already-aggregated`,
    // because the gate's marker is per closed sub-issue.
  } else {
    // The ordering gate (#1283): what a child delivers cannot be in this
    // issue's branch until that child has run. A close that lands while an open child
    // of this issue has no dispatch record is the parent finishing before its child:
    // palm #142 accepted its children's work with #144 unlaunched, concluded, and a
    // later run on the concluded parent then launched it, so the child ran behind the
    // acceptance and its close re-ran the aggregation on a parent with nothing left to
    // accept. `countOpenSiblings` cannot be the guard here — it must keep ignoring
    // unlaunched children, or the parent is never re-invoked to launch them — so the
    // read that names them is `siblingsHoldingClose`, and it throws on a list nobody
    // could read: closing on a guess about the children is the direction this refuses.
    //
    // `force` does not stand down here. It is the agent's judgement that undelivered
    // work is unwanted, and that judgement is taken above, against the branch. A child
    // nobody started is not a question about delivery: the way out is to start it, or
    // to close it if its work is not wanted, and the refusal says both.
    let held: { unlaunched: number[]; startedElsewhere: number[] };
    try {
      held = siblingsHoldingClose({ repo, parent: issue }, links);
    } catch (error) {
      throw new Error(
        `Could not read the sub-issues of issue #${issue}, so this cannot tell whether one of them is ` +
          `still open: ${(error as Error).message}`,
      );
    }
    if (held.unlaunched.length > 0 || held.startedElsewhere.length > 0) {
      console.error(
        `close blocked: issue=#${issue} (never launched: ${held.unlaunched.join(", ")}; ` +
          `started elsewhere: ${held.startedElsewhere.join(", ")})`,
      );
      return {
        outcome: "blocked",
        message: unlaunchedChildrenMessage(issue, held),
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
    mustSucceed(closeIssue(repo, issue), `close issue #${issue}`);
    resumeWaiters(repo, issue);
    commentId = commentIdFromUrl(posted.stdout);
    console.error(`closed: issue=#${issue} (bot-authored)`);
  }

  // The parent's thread, not this one, is where the agent about to be re-invoked reads
  // what happened here. Posted before the gate, so it is there whether the gate
  // dispatches the parent or stands down with an outcome a person has to resolve.
  // The summary as written: it is the whole of this run's conclusion, and it is
  // already written for the same reader.
  // A read that failed above is tried again by each of these rather than handed on.
  const read = links.unavailable === undefined ? links : undefined;
  reportSubIssueToParent(repo, issue, summary, read);
  const aggregation = await dispatchOrchestratorIfSubIssueReady(repo, issue, { links: read });
  console.error(describeGateResult(aggregation, issue));
  return { outcome: "closed", aggregation, commentId };
}

/**
 * Whether the thread visibly holds nothing: no pull request and no sub-issue (#1920).
 *
 * A commit is covered without being read: the issue's branch is still on the remote
 * (the gate above has already held the close) or its pull request merged and shows here.
 * An unreadable link list is not "nothing" — asserting it would be a claim nobody checked.
 */
function madeNothing(links: IssueLinks): boolean {
  if (links.unavailable !== undefined) return false;
  return links.children.length === 0 && links.pullRequests.length === 0;
}

/**
 * The run log's one line about what the person branch decided.
 *
 * stderr, where the tool's own decisions belong: putting this in the result is what
 * put it in the agent's report (#933), and the three cases are the tool's answer to a
 * question the agent did not ask.
 */
function describeCloseAsk(issue: number, ask: CloseAsk): string {
  if (ask === "asked") return `close requested: issue=#${issue} (opened by a person, left open for them)`;
  if (ask === "already-closed") return `close not requested: issue=#${issue} (already closed, no request written)`;
  return `close not requested: issue=#${issue} (its state could not be read, and the comment says so)`;
}
