/**
 * update-branch.ts — the branches an update for a tag lives on.
 *
 * One fact read by both halves of the update lane: the run creates and pushes it,
 * and the notice looks for a pull request standing on it so a release still waiting
 * is not dispatched again every hour. A branch name written twice is a name that
 * drifts once, and the drift is silent -- the notice would find no pull request and
 * start a run that then found one.
 *
 * There are two of them since #1434. The first takes the release onto this tree —
 * the machinery, replaced, and a pull request against the default branch. The second
 * stacks on it and carries the definitions, merged three ways; its name is an ordinal
 * because the machinery does not force-push a branch a check or a resolver has
 * already read (`lib/stacked-update.ts`), so a rebuild after the update branch moved
 * goes under the next number rather than over the old one.
 */

/** The branch the release's machinery is applied on. */
export function updateBranchFor(tag: string): string {
  return `atomaton/update-${tag}`;
}

/**
 * The branch the release's definitions are merged on, stacked on [`updateBranchFor`].
 *
 * `ordinal` 1 is the first one; every rebuild gets the next, and none is ever reused.
 */
export function definitionsBranchFor(tag: string, ordinal = 1): string {
  const first = `atomaton/update-${tag}-definitions`;
  return ordinal <= 1 ? first : `${first}-${ordinal}`;
}
