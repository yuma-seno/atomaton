/**
 * Which sub-issues are unfinished: returned to their parent to wait for another issue.
 *
 * The one judgment every reader shares. An issue is unfinished when it is closed without
 * being completed and its last `atomaton:unfinished` marker has not been lifted. Every
 * read that fails throws: "could not tell" must never read as "none unfinished".
 */
import { actorOfUserType } from "./actor.ts";
import { listComments } from "./comment-list.ts";
import { issueLinks } from "./issue-links.ts";
import { UNFINISHED_LIFTED_TAG, UNFINISHED_TAG, isQuotation } from "./tags.ts";
import { readTargetState } from "./target-state.ts";

export interface UnfinishedChild {
  readonly child: number;
  /** The issue that has to be done first. */
  readonly needs: number;
}

/**
 * The issue named by the marker standing on `issue`'s thread. Only for a caller that has
 * already read the issue as closed without being completed.
 */
export function standingUnfinishedMarker(repo: string, issue: number): number | undefined {
  let needs: number | undefined;
  for (const { body = "", user } of listComments(repo, issue)) {
    // A marker counts only where the machinery wrote it.
    if (actorOfUserType(user?.type) === "person" || isQuotation(body)) continue;
    if (UNFINISHED_LIFTED_TAG.readProse(body) !== undefined) needs = undefined;
    needs = UNFINISHED_TAG.readProse(body) ?? needs;
  }
  return needs;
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

export function describeUnfinished(unfinished: readonly UnfinishedChild[]): string {
  return unfinished.map(({ child, needs }) => `#${child} (needs #${needs})`).join(", ");
}

/** Why a parent with unfinished children may not do `what`, and the way out. */
export function unfinishedRefusal(parent: number, unfinished: readonly UnfinishedChild[], what: string): string {
  return (
    `#${parent} has unfinished sub-issue(s): ${describeUnfinished(unfinished)}. ${what} while one stands. ` +
    "To give a sub-issue's work up, call `close_sub_issue` on it with the reason."
  );
}
