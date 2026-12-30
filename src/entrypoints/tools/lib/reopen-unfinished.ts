/**
 * Open an unfinished sub-issue again, on the branch it kept, to be started (`reopen_note`).
 *
 * The child is opened only immediately before its start, so one that is held for CI or
 * refused stays closed, and one whose start fails is put back as unfinished.
 */
import { cutPlanOf, startOf } from "../../../adapters/github/branch-placement.ts";
import { leftFrozen } from "../../../adapters/github/freeze-gate.ts";
import { commentOn } from "../../../adapters/github/ops/comment.ts";
import { closeIssue, reopenIssueByCommand } from "../../../adapters/github/ops/issue.ts";
import { isContained } from "../../../adapters/github/git-tags.ts";
import { issueLinks } from "../../../adapters/github/issue-links.ts";
import { readPullRequestObject } from "../../../adapters/github/pull-request.ts";
import { UNFINISHED_LIFTED_TAG, UNFINISHED_TAG, withLLMContext, withoutTags } from "../../../adapters/github/tags.ts";
import { readTargetState } from "../../../adapters/github/target-state.ts";
import { STOPPED, describeNeeds, unfinishedNeeds } from "../../../adapters/github/unfinished.ts";
import { getBaseBranch } from "../../../adapters/runner/config.ts";

export type ReopenJudgement =
  /** Not unfinished and no note: an ordinary launch. */
  | { readonly kind: "plain" }
  /** Unfinished, with a note, and nothing stands against opening it. */
  | { readonly kind: "reopen"; readonly needs: number }
  | { readonly kind: "refused"; readonly why: string };

/** Whether `issue` may be launched with this `reopen_note`, or without one. Throws when unreadable. */
export function judgeReopen(repo: string, issue: number, note: string | undefined): ReopenJudgement {
  const refused = (why: string): ReopenJudgement => ({ kind: "refused", why });
  const needs = unfinishedNeeds(repo, issue);
  if (needs === undefined) {
    if (note === undefined) return { kind: "plain" };
    return refused(
      "it is not an unfinished sub-issue, and `reopen_note` is only for one. If an earlier call already " +
        "reopened it, pass this task again without `reopen_note`.",
    );
  }
  if (note === undefined) {
    return refused(
      `it is unfinished (${describeNeeds(needs)}). Pass \`reopen_note\` (what changed, and what to continue from) to open it again.`,
    );
  }
  // A stopped one waits for no other issue.
  const why = needs === STOPPED ? undefined : whyStillWaiting(repo, issue, needs);
  return why === undefined ? { kind: "reopen", needs } : refused(why);
}

/** Why `needs` does not let `issue` go on yet, or `undefined`. One closed uncompleted does. */
function whyStillWaiting(repo: string, issue: number, needs: number): string | undefined {
  const state = readTargetState(needs, repo);
  if (!state.known) return `could not read #${needs}: ${state.why}`;
  if (state.state === "open") return `#${needs}, which it needs, is still open`;
  if (state.state === "abandoned") return undefined;

  const links = issueLinks(repo, needs);
  if (links.unavailable !== undefined) return `could not read the pull requests of #${needs}: ${links.unavailable}`;
  const merged = links.pullRequests.filter((pr) => pr.state === "done");
  if (merged.length === 0) return undefined;

  // The branch the child's run takes in from: its parent's, or where that was delivered.
  const start = startOf(cutPlanOf(repo, issue));
  if (start.kind === "unknown") return `could not tell which branch it takes in from: ${start.why}`;
  const branch = start.kind === "branch" ? start.name : getBaseBranch();
  if (branch === "") return "could not tell which branch it takes in from";
  for (const pr of merged) {
    const read = readPullRequestObject<{ merge_commit_sha?: string }>(repo, pr.number);
    const commit = read.known ? read.value.merge_commit_sha : undefined;
    const contained = commit ? isContained(repo, branch, commit) : null;
    if (contained === null) return `could not tell whether pull request #${pr.number} is in \`${branch}\``;
    if (!contained) {
      return (
        `pull request #${pr.number}, which completed #${needs}, is not in \`${branch}\` yet. ` +
        "Call `merge_base_into_branch` first, then launch this again."
      );
    }
  }
  return undefined;
}

/**
 * Opens `issue`, lifts its unfinished mark, and runs `start`. Whatever fails after the
 * open puts the issue back as unfinished, and the error says so.
 */
export function startReopened(repo: string, issue: number, needs: number, note: string, start: () => void): void {
  // Ahead of the open: a refused start would otherwise be followed by closing it again.
  if (leftFrozen(repo, issue, "reopening")) throw new Error(`#${issue} is under a freeze, so it was not reopened`);
  const opened = reopenIssueByCommand(repo, issue);
  if (opened.code !== 0) throw new Error(`could not reopen #${issue}: ${(opened.stderr || opened.stdout).trim()}`);
  try {
    confirmOpen(repo, issue);
    const body = withLLMContext(
      "include",
      `${UNFINISHED_LIFTED_TAG.write("reopened")}\nAtomaton: reopened to go on, on the same branch.\n\n${withoutTags(note)}`,
    );
    if (!commentOn(repo, issue, body)) throw new Error(`could not write the reopen note on #${issue}`);
    start();
  } catch (error) {
    throw new Error(`${(error as Error).message}. ${putBack(repo, issue, needs)}`);
  }
}

/** A read right after a reopen may still answer "closed", and a start would be refused over it. */
function confirmOpen(repo: string, issue: number): void {
  for (let attempt = 1; ; attempt += 1) {
    const state = readTargetState(issue, repo);
    if (state.known && state.state === "open") return;
    if (attempt === 4) throw new Error(`#${issue} did not read as open after it was reopened`);
    Bun.sleepSync(attempt * 500);
  }
}

/** Marks `issue` unfinished and closes it again; says what became of it. */
function putBack(repo: string, issue: number, needs: number): string {
  // The mark goes first: a closed issue without it reads as given up.
  const marked = commentOn(
    repo,
    issue,
    withLLMContext("exclude", `${UNFINISHED_TAG.write(needs)}\nAtomaton: not started, so it is unfinished again (${describeNeeds(needs)}).`),
  );
  const closed = marked && closeIssue(repo, issue, { reason: "not planned" }).code === 0;
  return closed
    ? `#${issue} was closed again and is still unfinished.`
    : `#${issue} could NOT be closed again and is still open.`;
}
