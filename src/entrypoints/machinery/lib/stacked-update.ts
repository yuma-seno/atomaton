/**
 * stacked-update.ts — the definitions an update takes, on a branch stacked on the
 * update's own.
 *
 * An update pull request replaces the machinery and nothing else. The definitions —
 * the config, the agent definitions, the delegates, the skills, the prompt template,
 * the ruleset, the README ([`isDefinitionPath`]) — are a project's words, so they are
 * merged three ways instead of replaced: `mergeDefinitions` against the release the
 * tree was on, and the result lands on a branch cut from the update branch's head.
 * See `docs/runtime/update-boundary.md`.
 *
 * ## Why the conflict list is a commit trailer
 *
 * Two readers need the list of paths a merge could not settle: the check on the
 * stacked pull request, and the agent started to resolve them. It has to survive
 * until both have read it. A pull request body is editable, and a file on the branch
 * is replaced by the first resolving commit; a commit message is not — commits below
 * the head stay whatever lands on top. So the list goes in the trailer of the FIRST
 * commit of the stacked branch, the one whose parent is the update branch's head,
 * which is the machinery's own by construction.
 *
 * The shape, in full:
 *
 *     Atomaton-Merge-Base: <the release the tree was on before this update>
 *     Atomaton-Conflicts: <one path per line, one line per path>
 *
 * A clean merge says so — `Atomaton-Conflicts: none` — and that is not decoration: a
 * message carrying no `Atomaton-Conflicts` line at all is a broken record rather
 * than a clean merge, and the reader fails on it (#1435). The reader and this writer
 * share the constants and the parse below, so the two cannot drift into agreeing
 * about a shape that is not there.
 *
 * ## Which branch, and never over one that is already read
 *
 * The machinery pushes the stacked branch and does not force it: what is on it may be
 * a resolver's work, and a forced push would take a commit out from under the check
 * that just read it. So a second run has three answers rather than one — nothing to
 * do when the branch already sits on this head, stand down when a pull request stands
 * on a branch built on an older head, and build under the next ordinal otherwise
 * ([`planStackedBranch`]). Building under a new name is what makes "rebuild from the
 * head, trailer included" possible without rewriting history.
 */
import { mergeDefinitions } from "./definition-merge.ts";
import { isDefinitionPath } from "../../../domain/machinery/machinery-code.ts";

/**
 * The trailer naming the release this tree was on: the three-way merge's base.
 *
 * Written once per stacked branch's first commit, and read by the child pull request's
 * validation. Empty or absent is a broken record.
 */
export const MERGE_BASE_TRAILER = "Atomaton-Merge-Base";

/**
 * The trailer naming the definitions the merge could not settle.
 *
 * One line per path, sorted, or a single [`NO_CONFLICTS`] line for a clean merge.
 */
export const CONFLICTS_TRAILER = "Atomaton-Conflicts";

/** The value [`CONFLICTS_TRAILER`] carries when the merge conflicted nowhere. */
export const NO_CONFLICTS = "none";

/**
 * Who the machinery's commits are from.
 *
 * Here rather than in `update-atomaton.ts` because a second reader now depends on it:
 * the child pull request's validation refuses a stacked branch whose first commit was
 * not written by the machinery, and that check compares this identity (#1435).
 */
export const MACHINERY_COMMIT_NAME = "atomaton[bot]";
export const MACHINERY_COMMIT_EMAIL = "atomaton[bot]@users.noreply.github.com";

/** The definitions among a release's or a tree's files, in sorted path order. */
export function definitionsOf(files: ReadonlyMap<string, string>): Map<string, string> {
  const definitions = new Map<string, string>();
  for (const path of [...files.keys()].sort()) {
    if (!isDefinitionPath(path)) continue;
    const content = files.get(path);
    if (content !== undefined) definitions.set(path, content);
  }
  return definitions;
}

/** What merging a release's definitions into this tree's own amounts to. */
export interface StackedMerge {
  /** Paths to write on the stacked branch, with the bytes to write. */
  readonly files: ReadonlyMap<string, string>;
  /** Paths this tree holds and the merged tree does not: to remove. */
  readonly removed: readonly string[];
  /** Paths carrying conflict markers, sorted. */
  readonly conflicts: readonly string[];
}

/**
 * The definitions of the two releases and this tree, merged three ways.
 *
 * `base` is the release the tree came from, `ours` the tree's own files (machinery
 * included — this filters them out), `theirs` the release being taken. Restricted to
 * [`isDefinitionPath`] before anything is merged: the machinery is replaced on the
 * update branch and must never be a merge input, and the release ledger names a
 * version no merge could pick.
 */
export function mergeForUpdate(
  base: ReadonlyMap<string, string>,
  ours: ReadonlyMap<string, string>,
  theirs: ReadonlyMap<string, string>,
): StackedMerge {
  return mergeDefinitions(definitionsOf(base), definitionsOf(ours), definitionsOf(theirs));
}

/**
 * Whether the merge leaves this tree exactly as it is.
 *
 * The whole reason there is no stacked pull request to open: a pull request whose base
 * and head are the same tree is one GitHub refuses to create, and there is nothing for
 * anyone to read in it either.
 */
export function mergeChangesNothing(merged: StackedMerge): boolean {
  return merged.files.size === 0 && merged.removed.length === 0;
}

/** The title of the stacked pull request, and of its first commit's subject. */
export function stackedTitle(target: string): string {
  return `Merge ${target}'s definitions into this tree`;
}

/**
 * The message of the stacked branch's first commit — the commit the trailers ride on.
 *
 * The trailer paragraph is last and is one paragraph of its own, which is what makes
 * git read it as trailers rather than as prose; the two lines are the whole record a
 * later reader has of what the merge did and what it left for a person.
 */
export function stackedCommitMessage(request: {
  readonly target: string;
  readonly mergeBase: string;
  readonly merged: StackedMerge;
}): string {
  const { merged } = request;
  const counted =
    `${merged.files.size} path(s) written, ${merged.removed.length} removed` +
    (merged.conflicts.length > 0
      ? `, ${merged.conflicts.length} left conflicting`
      : ", none conflicting");
  return [
    stackedTitle(request.target),
    "",
    `The definitions this project edits, merged three ways against ${request.mergeBase} — the ` +
      `release this tree was on — with this tree's own copy: ${counted}.`,
    "",
    ...conflictTrailerLines(merged.conflicts),
    `${MERGE_BASE_TRAILER}: ${request.mergeBase}`,
  ].join("\n");
}

/**
 * The `Atomaton-Conflicts` lines for `conflicts`.
 *
 * One line per path so the list reads as a list, and the explicit [`NO_CONFLICTS`]
 * line for an empty one so "clean" is written down rather than inferred from a line
 * that is not there.
 */
export function conflictTrailerLines(conflicts: readonly string[]): string[] {
  const sorted = [...conflicts].sort();
  if (sorted.length === 0) return [`${CONFLICTS_TRAILER}: ${NO_CONFLICTS}`];
  return sorted.map((path) => `${CONFLICTS_TRAILER}: ${path}`);
}

/** What a stacked branch's first commit says about the merge that made it. */
export interface ChildTrailers {
  /** The release this tree was on: the three-way merge's base. */
  readonly mergeBase: string;
  /** The paths the merge left conflicting; empty for a clean merge. */
  readonly conflicts: readonly string[];
}

/**
 * Read [`ChildTrailers`] out of a commit message, or null when the record is broken.
 *
 * Null covers every way it can be broken, because the reader's only safe direction is
 * "refuse": no merge-base line, no conflicts line, an empty value on either, and a
 * `none` line standing beside real paths. The caller turns a null into a red check;
 * it must never turn one into "clean merge".
 */
export function readChildTrailers(message: string): ChildTrailers | null {
  let mergeBase = "";
  const conflicts: string[] = [];
  for (const line of message.split("\n")) {
    const merge = /^Atomaton-Merge-Base:[ \t]*(\S.*)$/.exec(line);
    if (merge?.[1] !== undefined) {
      mergeBase = merge[1].trim();
      continue;
    }
    const conflict = /^Atomaton-Conflicts:[ \t]*(.*)$/.exec(line);
    if (conflict !== null) conflicts.push((conflict[1] ?? "").trim());
  }
  if (mergeBase === "" || conflicts.length === 0) return null;
  if (conflicts.includes(NO_CONFLICTS)) {
    return conflicts.length === 1 ? { mergeBase, conflicts: [] } : null;
  }
  if (conflicts.some((path) => path === "")) return null;
  return { mergeBase, conflicts: [...new Set(conflicts)].sort() };
}

/** One stacked branch an earlier run of this update left on the origin. */
export interface ExistingChild {
  /** Which name it has: `definitionsBranchFor(tag, ordinal)`. */
  readonly ordinal: number;
  /**
   * The head its first own commit sits on — that commit's parent — or null when the
   * branch has no commit of its own above the update branch.
   */
  readonly stackedOn: string | null;
  /** Whether a pull request stands open on it. */
  readonly pullRequestOpen: boolean;
}

/** What this run is to do about the stacked branch. */
export type StackedBranchPlan =
  /** A branch already sits on this update branch's head: nothing to do. */
  | { readonly kind: "current"; readonly ordinal: number; readonly pullRequestOpen: boolean }
  /** It sits on an older head and a pull request stands on it: leave it alone. */
  | { readonly kind: "stand-down"; readonly ordinal: number }
  /** Build a branch of this ordinal from the update branch's head. */
  | { readonly kind: "build"; readonly ordinal: number };

/**
 * Which stacked branch this run builds, if any.
 *
 * The update is re-dispatched for as long as its release is untaken, so this is the
 * ordinary second run rather than the exception:
 *
 * - the newest branch already sits on this head — the merge it holds is the one this
 *   run would make, so nothing is written, pushed or opened;
 * - it sits on an older head and a pull request stands on it — the machinery does not
 *   force a branch a check has read, and it does not rewrite a pull request somebody
 *   may be resolving, so this one stands;
 * - it sits on an older head with nothing on it — the head moved under it (a person's
 *   or an agent's commit on the update branch), so the branch is rebuilt, first commit
 *   and trailers included, under the next ordinal.
 */
export function planStackedBranch(
  existing: readonly ExistingChild[],
  parentHead: string,
): StackedBranchPlan {
  const newest = [...existing].sort((left, right) => right.ordinal - left.ordinal)[0];
  if (newest === undefined) return { kind: "build", ordinal: 1 };
  if (newest.stackedOn === parentHead) {
    return { kind: "current", ordinal: newest.ordinal, pullRequestOpen: newest.pullRequestOpen };
  }
  if (newest.pullRequestOpen) return { kind: "stand-down", ordinal: newest.ordinal };
  return { kind: "build", ordinal: newest.ordinal + 1 };
}

/**
 * The request the machinery writes for the agent that resolves the conflicts.
 *
 * Three things, and each is a way the resolution goes wrong when it is missing: which
 * files conflicted, what "resolved" means here (the tree's intent kept AND the
 * release's change taken in — resolving one side is how a customization disappears or
 * an upgrade is silently dropped), and which paths are not the resolver's to touch at
 * all. The last one is not a style rule: the machinery's paths on this branch are the
 * release's, byte for byte, and a check reads them that way (#1435).
 */
export function conflictDirective(request: {
  readonly target: string;
  readonly mergeBase: string;
  readonly conflicts: readonly string[];
}): string {
  const paths = [...request.conflicts].sort();
  return [
    `Atomaton: this branch carries ${request.target}'s definition files, merged three ways against ` +
      `${request.mergeBase} — the release this tree was on — and ${paths.length} of them conflicted. ` +
      "The markers are committed as they stand: everything between `<<<<<<< ours` and `=======` is this " +
      "tree's own words, and everything between `=======` and `>>>>>>> theirs` is the release's.",
    "",
    "The conflicted files:",
    "",
    ...paths.map((path) => `- \`${path}\``),
    "",
    "Resolve each of them on THIS branch, and commit here — not on a branch of your own and not on the " +
      "update branch below this one. A resolution keeps both intents: this tree's wording stays where it " +
      "was deliberate, and the release's change is taken in beside it. Deleting the markers without " +
      "deciding which of the two survives is not a resolution, and neither is keeping one side and " +
      "dropping the other.",
    "",
    "Nothing outside `.github/atomaton/` is yours to touch. `.github/atomaton-runtime/` and " +
      "`.github/workflows/` on this branch are the release's own files, checked byte for byte, and " +
      "`.github/atomaton-release.json` is the version ledger: a commit that moves any of them turns the " +
      "check on this pull request red.",
    "",
    "When the markers are gone and the push is on this branch, end your run with a line naming " +
      "`reviewer`.",
  ].join("\n");
}
