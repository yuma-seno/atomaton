/**
 * close-readiness.ts — an issue is not closed as complete while its own branch is
 * still on the remote (#1156, #1760), or while it holds a child nobody ever started
 * (#1283).
 *
 * #1069 is the shape the first rule answers: six children's pull requests merged
 * into `atomaton/issue-1069`, none out of it, and the issue closed as complete
 * with a comment promising the parent the aggregation — while every commit the
 * branch held stayed off main. A merged branch is deleted, so the read that decides
 * is whether any branch is left (`adapters/github/remaining-branches.ts`); a branch
 * that is, or a list that could not be read, holds the close.
 *
 * The second rule is `unlaunchedChildrenMessage` below: palm #142 accepted its
 * children's work and concluded while a child it had never started was still
 * open, and a later run on the concluded parent launched that child (#144), so
 * the parent had finished before its child began. The read that decides lives in
 * `adapters/github/sibling-check.ts` (`siblingsHoldingClose`), which answers with
 * the open children that carry no dispatch record, or one started by someone other than
 * the parent; the close is held until each is settled or unlinked.
 *
 * This module is the wording, so the close paths cannot word either refusal
 * differently or forget it.
 *
 * Pure: the caller makes the reads and passes what it read.
 */
import { mentionPrefix } from "./mention.ts";

/**
 * The refusal for a close that would leave a child behind (#1283, #1703).
 *
 * A tool error like `blockedCloseMessage`, and for the same reason: the agent that
 * asked is the one caller that can act on it. Two groups hold the close, and each has its
 * own way out. A child nobody started is launched (`launch_sub_agent`) or unlinked. A child
 * somebody else started is waited for or unlinked, and its end does not wake this issue
 * (#1283), so the agent is told to ask again itself. No tool unlinks a sub-issue, so
 * unlinking is asked of a person.
 */
export function unlaunchedChildrenMessage(
  issue: number,
  held: { unlaunched: readonly number[]; startedElsewhere: readonly number[] },
): string {
  const name = (children: readonly number[]) => children.map((child) => `#${child}`).join(", ");
  const lines = [`Issue #${issue} is not closed: it still has open sub-issues.`];
  if (held.unlaunched.length > 0) {
    const plural = held.unlaunched.length > 1;
    lines.push(
      "",
      `No run was ever started on ${name(held.unlaunched)}. Start ${plural ? "each" : "it"} — launch_sub_agent — ` +
        `and request this close again once ${plural ? "they have" : "it has"} finished, or ask a person to ` +
        `unlink ${plural ? "them" : "it"} from this issue if the work is not wanted.`,
    );
  }
  if (held.startedElsewhere.length > 0) {
    const plural = held.startedElsewhere.length > 1;
    lines.push(
      "",
      `${name(held.startedElsewhere)} ${plural ? "were" : "was"} started by someone other than this issue and ` +
        `${plural ? "are" : "is"} not finished. Decide whether to wait for ${plural ? "them" : "it"} or ask a ` +
        `person to unlink ${plural ? "them" : "it"}. Their end does not wake this issue, so request this ` +
        "close again yourself once they have finished.",
    );
  }
  return lines.join("\n");
}

/** The sentence naming what holds the close: the branches left, or the read that failed. */
function heldClause(branches: readonly string[], unreadable: string | undefined): string {
  if (branches.length === 0) {
    return `its branches could not be listed (${unreadable ?? "no reason given"}), so whether any is left is unknown`;
  }
  const held = branches.map((name) => `\`${name}\``).join(", ");
  return `its branch${branches.length > 1 ? "es" : ""} ${held} ${branches.length > 1 ? "are" : "is"} still on the remote, so the work has not been merged`;
}

/** The way out for the person, written once so both refusals offer the same one. */
const CLOSE_WITH_REMOVE_BRANCH =
  "To close it anyway, comment `!close_with_remove_branch` on the issue: that deletes the branch and closes it.";

/**
 * The comment that reopens an issue closed while its branch is still on the remote.
 *
 * Written for the person, not the agent: the close it undoes may have been theirs, so it
 * says why it was undone and the two ways out — merge the branch (and have it deleted),
 * or `!close_with_remove_branch`. The automatic-deletion pointer is there because a branch
 * a person merged by hand and left behind reads exactly like an unmerged one.
 */
export function reopenedNotice(
  login: string,
  issue: number,
  branches: readonly string[],
  unreadable?: string,
): string {
  return [
    `${login ? `@${login} ` : ""}Issue #${issue} was closed and has been reopened: ${heldClause(branches, unreadable)}.`,
    "",
    "If the branch was merged, delete it and close this issue again. Turning on \"Automatically delete head branches\" " +
      "in the repository settings does that after every merge.",
    CLOSE_WITH_REMOVE_BRANCH,
  ].join("\n");
}

/**
 * The refusal handed back to the agent that asked for the close.
 *
 * It is a tool error, so the run keeps its turn: the agent is the one caller that
 * can deliver the branch — `create_pr` from it — and then ask again. The last
 * paragraph names the force flag, because an agent that has just been told
 * "not yet" needs to know the deliberate way past this exists and that using it
 * still does not close the issue.
 */
export function blockedCloseMessage(
  issue: number,
  branches: readonly string[],
  unreadable?: string,
): string {
  return [
    `Issue #${issue} is not closed: ${heldClause(branches, unreadable)}.`,
    "",
    "Deliver the branch first: open its pull request with create_pr, and request this close again once it has merged " +
      "and the branch is gone.",
    "If the work is unwanted, or has landed another way, call this again with force: true — that still does not " +
      "close the issue; it warns a person on the issue and asks them to decide.",
    CLOSE_WITH_REMOVE_BRANCH,
  ].join("\n");
}

/**
 * The warning posted on the issue when a close was asked for with force.
 *
 * The mention leads, because the person it names is the one being asked to
 * decide. The first sentence is the fact; the rest is what the decision is.
 * `body` underneath is the agent's own conclusion — the person judging whether
 * to close over the branch reads it too.
 */
export function forceCloseComment(request: {
  /** The login to ask, empty when nobody could be resolved. See `close-request.ts`. */
  notify?: string;
  issue: number;
  branches: readonly string[];
  /** Why the branches could not be listed, when `branches` is empty for that reason. */
  unreadable?: string;
  /** The agent's conclusion, posted underneath the warning. */
  body: string;
}): string {
  const mention = mentionPrefix(request.notify);
  return [
    `${mention}**This issue was not closed: ${heldClause(request.branches, request.unreadable)}.**`,
    "",
    "The agent asked for the close to be forced, and that is still not a close: this asks you instead, " +
      "because the branch may still hold work that is missing.",
    "",
    "Close the issue yourself only if that work is unwanted, or has landed another way; " +
      "otherwise the branch still needs its pull request upward.",
    CLOSE_WITH_REMOVE_BRANCH,
    "",
    request.body,
  ].join("\n");
}

/**
 * The receipt for `!close_with_remove_branch`: the branches that were deleted, named, and
 * what happens next. Posted before the close, so a reader of the thread sees what was
 * thrown away even when the close that follows fails.
 */
export function branchesRemovedNotice(issue: number, branches: readonly string[]): string {
  const named =
    branches.length === 0
      ? `Neither #${issue} nor anything under it had a branch left on the remote, so none was deleted.`
      : `Deleted ${branches.length === 1 ? "this branch" : "these branches"}, whose work was not merged: ` +
        `${branches.map((name) => `\`${name}\``).join(", ")}.`;
  return `${named}\n\nClosing #${issue} as not planned.`;
}

/**
 * Why `!close_with_remove_branch` did nothing. Nothing was deleted and nothing was closed,
 * and each reason names its own way forward.
 */
export function closeWithRemoveBranchRefusal(
  issue: number,
  why:
    | { readonly kind: "pull-request" }
    | { readonly kind: "running"; readonly nodes: readonly number[] }
    | { readonly kind: "frozen"; readonly nodes: readonly number[] }
    | { readonly kind: "unreadable"; readonly detail: string }
    | { readonly kind: "not-deleted"; readonly branches: readonly string[]; readonly deleted: readonly string[] },
): string {
  const head = "`!close_with_remove_branch` did nothing";
  switch (why.kind) {
    case "pull-request":
      return `${head}: it acts on an issue, and #${issue} is a pull request. Comment it on the issue the pull request belongs to.`;
    case "running":
      return (
        `${head}: a run is working on ${why.nodes.map((n) => `#${n}`).join(", ")}, and a branch deleted under a running ` +
        "agent is created again by its next push. Comment `!stop` on the issue first, then `!close_with_remove_branch` again."
      );
    case "frozen":
      return (
        `${head}: ${why.nodes.map((n) => `#${n}`).join(", ")} is under a freeze, and nothing in a frozen tree is changed. ` +
        "Comment it again once the freeze is lifted."
      );
    case "unreadable":
      return `${head}: ${why.detail}. Nothing was deleted and #${issue} is still open. Comment it again to retry.`;
    case "not-deleted": {
      const left = why.branches.map((name) => `\`${name}\``).join(", ");
      const gone = why.deleted.length > 0 ? ` Already deleted: ${why.deleted.map((name) => `\`${name}\``).join(", ")}.` : "";
      return `${head} to the end: could not delete ${left}.${gone} #${issue} is still open. Comment it again to retry.`;
    }
  }
}
