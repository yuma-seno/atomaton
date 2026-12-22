/**
 * update-follow-up.ts — the issue an update opens for the paths it overwrote.
 *
 * ## Why an issue, and why not the update run itself
 *
 * An update overwrites the delivery tree with the release's files, and a path this
 * repository had changed is a path that overwrite replaced. Before this, the update
 * refused to apply at all when any such path existed: a tree holding one stopped
 * untouched, because the alternative was an overwrite nobody had agreed to.
 *
 * The stop is the wrong end of the trade: an adopter's tree that stopped could not
 * take a release at all until a person sat down with it, which made the release that
 * fixed the update path the one the update path could not deliver. The overwrite
 * applies, and what it replaced is written down instead — here, in an issue that says
 * which paths those are, what this repository had at each of them, and where the old
 * content still is.
 *
 * ## Why the list is recomputed rather than copied
 *
 * The update run knows the list: the plan it applied is exactly the difference. This
 * module does not take its word for it. A body claiming a set of paths that the
 * branch's history does not contain is worse than no issue at all — the restoring
 * agent would write paths that were never there, and the ones that were would stay
 * overwritten. So the caller recomputes the difference from the overwrite commit's
 * own parent (`Atomaton-From` in `update-atomaton.ts`) against the release that tag
 * names, and this module renders the result. See `scripts/validate-pull-request.ts`,
 * which is the one place the first-stage verdict is known to be green.
 *
 * ## The marker
 *
 * The body opens with an HTML comment naming the branch and the release, and that is
 * what keeps the issue to one per update: the validate script searches for it before
 * opening anything, and an open issue wearing it is the issue this run would have
 * written. A closed one is deliberately not: a follow-up somebody closed without
 * doing the work is a decision to leave the paths as the release wrote them, and a
 * branch that comes back needs a new issue rather than a reopened argument — which is
 * the state "the marker is on an open issue" answers, and "an issue ever wore it" does
 * not.
 *
 * Pure: what to say, given what was found. The searching, the opening and the
 * dispatch are GitHub's, and live in `adapters/github/` and `adapters/actions/`.
 */
import type { UpstreamChange } from "./update-plan.ts";

/**
 * One path the overwrite replaced, as the plan classified it.
 *
 * `inParentTree` is the half the plan cannot know: it says whether the tree the
 * overwrite replaced actually held a file of its own there. A path this repository
 * deleted and one it edited are both `oursModified`, and the restore is different for
 * each — one is written back, the other removed again — so the difference is carried
 * here rather than guessed at from `upstream`.
 */
export interface OverwrittenPath {
  readonly path: string;
  /** What the release being taken did to this path. */
  readonly upstream: UpstreamChange;
  /** Whether the tree as it stood before the overwrite held its own copy of `path`. */
  readonly inParentTree: boolean;
}

/** The marker every follow-up issue's body opens with, up to the branch it names. */
export const FOLLOW_UP_MARKER_PREFIX = "<!-- atomaton:follow-up:";

/**
 * What makes this update's follow-up issue findable, and keeps it to one.
 *
 * A comment rather than a label, for `notice-issue.ts`'s reason: labels are the
 * project's to name and this is not. The branch is in it because two update branches
 * can be open for one release — a closed pull request and the run that tried again —
 * and each branch's overwrite replaced its own set of paths.
 */
export function followUpMarker(branch: string, tag: string): string {
  return `${FOLLOW_UP_MARKER_PREFIX}${branch}@${tag} -->`;
}

/** What every update branch's name starts with: `atomaton/update-<tag>`. */
export const UPDATE_BRANCH_PREFIX = "atomaton/update-";

/** Whether a branch name is an update branch. */
export function isUpdateBranch(name: string): boolean {
  return name.startsWith(UPDATE_BRANCH_PREFIX);
}

/**
 * The update branch a follow-up issue's body names, or "" when it names none.
 *
 * The inverse of `followUpMarker`, and the only reader of it that wants the branch back.
 * An issue body can be written by anybody, and this answer becomes a branch a run
 * checks out and pushes to, so a name that is not an update branch's is refused here
 * rather than trusted: the marker proves the body claims to be a follow-up, not that
 * the branch it names is one a follow-up may write to. The tag is not checked — only
 * the branch is used.
 */
export function followUpBranchOf(body: string): string {
  if (!body.startsWith(FOLLOW_UP_MARKER_PREFIX)) return "";
  const end = body.indexOf(" -->");
  if (end < 0) return "";
  const named = body.slice(FOLLOW_UP_MARKER_PREFIX.length, end);
  const at = named.lastIndexOf("@");
  const branch = at < 0 ? "" : named.slice(0, at);
  return isUpdateBranch(branch) && !/\s/.test(branch) ? branch : "";
}

/**
 * What the issue is called.
 *
 * The release and not the branch: a person scanning issues is asking which update
 * cost them something, and the branch is in the marker and in the body for the reader
 * who needs it. It is also what the search is asked for, since title words are
 * certainly indexed and a hidden HTML comment is not — see `followUpTitleQuery`.
 */
export function followUpTitle(tag: string): string {
  return `Restore the local changes ${tag} overwrote`;
}

/**
 * The search that finds the issues this one would be a duplicate of.
 *
 * The title's own words, never the marker: the same reasoning `notice-issue.ts`
 * records — a query the index does not match would open a fresh issue on every
 * re-validation, and that is the failure that compounds. The marker is then checked in
 * each candidate's body, which is what makes the other direction safe: an issue whose
 * title happens to match and which no update wrote is not counted.
 */
export function followUpTitleQuery(tag: string): string {
  return `"${followUpTitle(tag)}" in:title`;
}

/** Everything the body is rendered from. */
export interface FollowUpRequest {
  /** The update pull request whose overwrite replaced these paths. */
  readonly pullRequest: number;
  /** That pull request's head branch: where the restoring commits go. */
  readonly branch: string;
  /** The release this update took. */
  readonly tag: string;
  /** The release the tree came from, which is what the old contents are compared with. */
  readonly from: string;
  /** The commit the release was written over the tree in, whose trailer named `from`. */
  readonly overwriteCommit: string;
  /** That commit's parent: the tree as it stood before the overwrite. */
  readonly parentCommit: string;
  readonly differences: readonly OverwrittenPath[];
  /**
   * Paths the release no longer ships that the release the tree came from did, whose
   * content differs from its copy: left in the tree because deleting a file somebody may have edited is
   * not the update's call. Empty when there are none.
   */
  readonly modified: readonly string[];
  /**
   * Abandoned paths the update tried to delete and the push refused because the token
   * lacked the `workflow` scope, so they stand on the branch. Empty when none were.
   */
  readonly refused: readonly string[];
}

/**
 * What this repository had on one path, in the words of a restore instruction.
 *
 * Four shapes and four sentences, because the work differs: a file written back, a
 * file removed again, a file the release dropped (so keeping it is now a choice), and
 * a path that needs nothing because the release itself removed it.
 */
function restoreHint(difference: OverwrittenPath, tag: string): string {
  if (!difference.inParentTree) {
    return difference.upstream === "deleted"
      ? `nothing — ${tag} dropped this path too`
      : "remove it again — this repository had deleted it";
  }
  return difference.upstream === "deleted"
    ? `keep it — ${tag} no longer ships this path`
    : `write this repository's copy back, over ${tag}'s`;
}

/** How the release treated a path, as the table's column says it. */
function upstreamWords(upstream: UpstreamChange): string {
  switch (upstream) {
    case "added":
      return "added it";
    case "modified":
      return "changed it";
    case "deleted":
      return "dropped it";
    case "unchanged":
      return "left it unchanged";
  }
}

/**
 * The issue's body: the marker, then what was replaced, where it still is, and what
 * finishing means.
 *
 * The three paragraphs the work needs are the three questions a reader has. What is
 * there to restore, and where is the old content — a table row each, with the parent
 * commit's own path in it, because that is the copy the overwrite did not destroy. How
 * the work lands — on the update pull request's branch, which is the only place these
 * commits may go, with the reason (the pull request is already in review, and its
 * first-stage verdict is pinned to the overwrite commit, so a commit on top of that
 * branch does not turn it red). And what "done" means — the ordinary checks and the
 * reviewer, on that same pull request.
 *
 * Every path is listed. A cap here would make the count a lie and hide exactly the
 * paths nobody would notice were missing.
 */
export function followUpBody(request: FollowUpRequest): string {
  const { tag, from, branch, pullRequest, parentCommit, overwriteCommit, differences, modified, refused } = request;
  const refusedOnly = refused.filter((path) => !modified.includes(path));
  const short = overwriteCommit.slice(0, 12);
  const rows = differences.map((difference) => {
    const had = difference.inParentTree ? `\`${parentCommit.slice(0, 12)}:${difference.path}\`` : "nothing — removed here";
    return `| \`${difference.path}\` | ${upstreamWords(difference.upstream)} | ${had} | ${restoreHint(difference, tag)} |`;
  });
  const overwritten: string[] =
    differences.length === 0
      ? []
      : [
          `\`${tag}\` was taken onto this repository by overwriting the delivery tree with that release's ` +
            `own files, and ${differences.length} path(s) differed from \`${from}\`, the release the tree came ` +
            `from. Those are paths this repository had written itself, and #${pullRequest} carries \`${tag}\`'s ` +
            "copy of each rather than theirs.",
          "",
          "## What was overwritten",
          "",
          "| path | what the release did | what this repository had | what to do |",
          "| --- | --- | --- | --- |",
          ...rows,
          "",
          "`what this repository had` is a path inside this repository's history, at the commit the " +
            `overwrite was made on top of — \`git show ${parentCommit.slice(0, 12)}:<path>\` from any clone ` +
            "carrying the update branch. Those bytes were in the tree until the overwrite replaced them, and " +
            "they are the copy to restore.",
          "",
          `The other side of every difference is \`${from}\`'s own release asset, at the same path: ` +
            `\`gh release download ${from} --pattern atomaton-delivery.zip\`, then the member the path names. ` +
            `That is what this repository had edited, deleted or shadowed, and \`${tag}\`'s version of the same ` +
            "path is what stands on the branch now. Nothing here is unrecoverable; what is missing is the " +
            "decision, per path, which of the two this repository wants.",
          "",
        ];
  const toDelete: string[] =
    modified.length === 0 && refusedOnly.length === 0
      ? []
      : [
          "## Delete these (ここを消してください)",
          "",
          ...(modified.length === 0
            ? []
            : [
                `\`${tag}\` no longer ships the paths below, and \`${from}\` did. The update did not delete ` +
                  "them because their content differs from that release's copy — somebody may have edited " +
                  "them, and a deletion on that guess could lose work. If nothing here is needed any more, delete each " +
                  `one in a commit on \`${branch}\` (\`git rm <path>\`); if one is, keep it and say so here.`,
                "",
              ]),
          ...(refusedOnly.length === 0
            ? []
            : [
                `\`${tag}\` no longer ships the paths marked 権限 below, and the update meant to delete them: their ` +
                  "content is an unedited copy of the file your release shipped. The push was refused because the update " +
                  "token's `workflow` scope was missing, so they stand on the branch. Delete each one in a commit on " +
                  `\`${branch}\` (\`git rm <path>\`) with a token that has the scope.`,
                "",
              ]),
          ...modified.map((path) => `- \`${path}\``),
          ...refusedOnly.map((path) => `- \`${path}\` — 権限 (the token's \`workflow\` scope was missing)`),
          "",
        ];
  const lines: string[] = [
    followUpMarker(branch, tag),
    "",
    ...overwritten,
    ...toDelete,
    "## Where the work goes",
    "",
    `Commit straight onto \`${branch}\`, the branch #${pullRequest} is on: \`git switch ${branch}\`, ` +
      "restore the paths above, commit and push. Not a branch of its own and not a second pull request — " +
      "the update is already in review on that one, and splitting the restore away from it leaves the " +
      "reviewer judging a tree nobody described.",
    "",
    `The first-stage verdict on #${pullRequest} is pinned to the overwrite commit \`${short}\`, not to the ` +
      "branch's head, so a commit on top of it does not turn that check red: the exemption says the " +
      "update wrote the release's machinery, and it goes on saying it however many follow-up commits " +
      "land above it. Push and let the checks run on the result.",
    "",
    "## Done when",
    "",
    `#${pullRequest} carries the restored paths${modified.length > 0 || refusedOnly.length > 0 ? " and the deletions above" : ""} and passes the ordinary CI and the reviewer like any other ` +
      "pull request. Nothing else judges this work: the follow-up commits are the last thing between an " +
      "update that replaced these paths and an update that did not lose them.",
  ];
  return `${lines.join("\n").trimEnd()}\n`;
}
