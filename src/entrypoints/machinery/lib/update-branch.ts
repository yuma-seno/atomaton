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

/**
 * Which ordinal of the definitions branch `branch` is on `update` — the two writers above
 * read backwards, and `undefined` where `branch` is not one of theirs.
 *
 * The reverse direction exists because a reader holding a branch name has to answer
 * whether an update's definitions are still on a branch of their own (#1437), and the
 * answer must come from the same two names the update creates rather than from a second
 * spelling of them. A branch that is not `update`'s, and an `update` that is not an
 * update branch at all, are both `undefined`: a pull request into a sub-issue's branch
 * carries no definitions sibling, and reading one there would suppress a real dispatch.
 */
export function definitionsOrdinalOn(update: string, branch: string): number | undefined {
  if (!isUpdateBranch(update)) return undefined;
  const first = `${update}-definitions`;
  if (branch === first) return 1;
  const rest = branch.startsWith(`${first}-`) ? branch.slice(first.length + 1) : "";
  return /^\d+$/.test(rest) ? Number(rest) : undefined;
}

/**
 * Whether `branch` is an update branch itself — the first of the two names above.
 *
 * The check on the child pull request hangs on this (#1435): the pull request into an
 * update branch is the definitions one, and its first commit's record is the machinery's
 * to demand. Every other pull request — a sub-issue's, whose base is its parent's issue
 * branch — carries no such record and must not be asked for one.
 *
 * Read BACKWARDS from the two names, which is the direction a reader of them needs: the
 * suffix test is what keeps a definitions branch, and a rebuild of one, from reading as an
 * update branch. It is a naming convention rather than a fact about a checkout, and the
 * two writers above are the only thing that produces either name.
 */
export function isUpdateBranch(branch: string): boolean {
  return branch.startsWith("atomaton/update-") && !/-definitions(?:-\d+)?$/.test(branch);
}
