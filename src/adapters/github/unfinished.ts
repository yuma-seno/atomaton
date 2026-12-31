/**
 * Which sub-issues are unfinished: returned to their parent to wait for another issue, or
 * closed by a `!stop`.
 *
 * The one judgment every reader shares. An issue is unfinished when it is closed without
 * being completed and its last `atomaton:unfinished` marker has neither been lifted nor
 * been followed by a reopen. Every read that fails throws: "could not tell" must never read
 * as "none unfinished"; an unreadable timeline keeps the marker.
 */
import { actorOfUserType } from "./actor.ts";
import { listComments } from "./comment-list.ts";
import { issueLinks } from "./issue-links.ts";
import { reopenedAfter } from "./reopened.ts";
import { UNFINISHED_LIFTED_TAG, UNFINISHED_TAG, isQuotation } from "./tags.ts";
import { readTargetState } from "./target-state.ts";

/** The `needs` of a sub-issue `!stop` closed: it waits for a person, not for an issue. */
export const STOPPED = 0;

export interface UnfinishedChild {
  readonly child: number;
  /** The issue that has to be done first, or `STOPPED`. */
  readonly needs: number;
}

/**
 * The issue named by the marker standing on `issue`'s thread. Only for a caller that has
 * already read the issue as closed without being completed.
 */
export function standingUnfinishedMarker(repo: string, issue: number): number | undefined {
  let needs: number | undefined;
  let markedAt = "";
  for (const { body = "", user, created_at = "" } of listComments(repo, issue)) {
    // A marker counts only where the machinery wrote it.
    if (actorOfUserType(user?.type) === "person" || isQuotation(body)) continue;
    if (UNFINISHED_LIFTED_TAG.readProse(body) !== undefined) needs = undefined;
    const marked = UNFINISHED_TAG.readProse(body);
    if (marked !== undefined) [needs, markedAt] = [marked, created_at];
  }
  if (needs === undefined) return undefined;
  // A person who reopened it by hand wrote no marker saying so.
  return markedAt !== "" && reopenedAfter(repo, issue, markedAt) ? undefined : needs;
}

/** What `issue` needs when it is unfinished, else `undefined`. */
export function unfinishedNeeds(repo: string, issue: number): number | undefined {
  const state = readTargetState(issue, repo);
  if (!state.known) throw new Error(`could not read the state of #${issue}: ${state.why}`);
  return state.state === "abandoned" ? standingUnfinishedMarker(repo, issue) : undefined;
}

/** The unfinished ones among children already read as closed without being completed. */
export function unfinishedAmong(repo: string, abandoned: readonly number[]): UnfinishedChild[] {
  return abandoned.flatMap((child) => {
    const needs = standingUnfinishedMarker(repo, child);
    return needs === undefined ? [] : [{ child, needs }];
  });
}

export function unfinishedChildren(repo: string, parent: number, links = issueLinks(repo, parent)): UnfinishedChild[] {
  if (links.unavailable !== undefined) {
    throw new Error(`could not read the sub-issues of #${parent}: ${links.unavailable}`);
  }
  return unfinishedAmong(repo, links.children.filter((c) => c.state === "abandoned").map((c) => c.number));
}

export function describeNeeds(needs: number): string {
  return needs === STOPPED ? "stopped" : `needs #${needs}`;
}

export function describeUnfinished(unfinished: readonly UnfinishedChild[]): string {
  return unfinished.map(({ child, needs }) => `#${child} (${describeNeeds(needs)})`).join(", ");
}

/** Why a parent with unfinished children may not do `what`, and the way out. */
export function unfinishedRefusal(parent: number, unfinished: readonly UnfinishedChild[], what: string): string {
  return (
    `#${parent} has unfinished sub-issue(s): ${describeUnfinished(unfinished)}. ${what} while one stands. ` +
    "To go on with a sub-issue, launch it with `reopen_note`; to give its work up, call `close_sub_issue` on it with the reason."
  );
}
