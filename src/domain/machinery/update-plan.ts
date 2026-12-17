/**
 * update-plan.ts — what taking a newer release onto this tree means, path by path.
 *
 * # The idea, and why nothing else had to be invented
 *
 * `.github/atomaton-release.json` records the release this tree came from. With that
 * release's files beside the target's and the tree's own, every path in either
 * release can be classified at once:
 *
 *     base    = the release the tree came from (its asset's files)
 *     ours    = the adopter's tree, as it stands
 *     target  = the release being taken (its asset's files)
 *
 * The update itself is an OVERWRITE (`lib/update-apply.ts`) of the machinery: those paths
 * become the target release's files, byte for byte. Definitions are not written, so a
 * caller reporting what was overwritten restricts the plan (`restrictPlan`) to the
 * machinery's paths. That makes this module the one
 * place the price of an overwrite can be named — `oursModified`, the paths where the
 * tree differs from the release it came from — because an overwrite cannot tell the
 * adopter's words from the release's, and those paths are exactly what it would
 * destroy. Everything else follows: a file the tree never touched takes the new
 * version silently, a path only the old release shipped goes, and a path in neither
 * release is never looked at.
 *
 * # What this module decides, and what it refuses to decide
 *
 * This is the classification layer. `merge` and `keep` are kinds of local difference
 * rather than strategies — why two releases and a tree disagree about a path — and
 * nothing here merges, keeps, or decides whether a difference may be overwritten. It
 * also never proposes touching a path that is in neither release: the adopter's own
 * files are outside this computation entirely, which is why the plan needs no
 * ownership table and no namespace rules. A layout change upstream needs no change
 * here.
 *
 * Pure: three content maps in, one plan out.
 */
import { noLongerShipped, type ReleaseManifest } from "./release-manifest.ts";

/** What upstream did to a path, read from the two releases' contents. */
export type UpstreamChange = "added" | "deleted" | "modified" | "unchanged";

/** What the plan proposes for a path. */
export type UpdateOutcome =
  /** Upstream changed it, the adopter did not: the new content goes in. */
  | "take"
  /** Upstream added it, nothing of the adopter's is in the way. */
  | "add"
  /** Upstream removed it, the adopter's copy still matches: removed here too. */
  | "delete"
  /** Both sides changed it — a difference the overwrite would replace. */
  | "merge"
  /** A difference the plan would not touch without a person: the adopter's words. */
  | "keep"
  /** Nothing to do. */
  | "skip";

export interface PlanEntry {
  readonly path: string;
  readonly upstream: UpstreamChange;
  /**
   * Whether the tree's copy of this path differs from the release it came from —
   * an edit, a deletion, or a file of the adopter's where the release ships nothing.
   * This is `localDifferences` and it is a different question from `inTheWay` below,
   * which asks whether the plan can act on the path at all.
   */
  readonly oursModified: boolean;
  readonly outcome: UpdateOutcome;
}

export interface UpdatePlan {
  /** The release the tree came from, as the tag names it. */
  readonly base: string;
  /** The release being taken, as the tag names it. */
  readonly target: string;
  /** Every path in either release's file list, sorted. */
  readonly entries: readonly PlanEntry[];
  readonly take: readonly string[];
  readonly add: readonly string[];
  readonly delete: readonly string[];
  /** Paths where both sides changed: a local difference upstream also moved. */
  readonly merge: readonly string[];
  /**
   * The `keep` entries, in the order a person meets them: an upstream addition
   * landing where the adopter's own file already stands, an upstream deletion the
   * adopter had edited, an upstream modification of a file the adopter deleted.
   */
  readonly kept: readonly PlanEntry[];
  /**
   * Where this tree differs from the release it came from — every entry whose
   * `oursModified` is set. An edit, a deletion, or a file of the adopter's standing
   * where the release now ships one: the paths an overwrite would replace with
   * something the adopter chose, which is what the update must not do silently.
   */
  readonly localDifferences: readonly PlanEntry[];
}

/**
 * The plan for moving a tree from its release to another one.
 *
 * `ours` answers "what does the adopter's tree hold at this path" for the paths
 * in either release — `undefined` is a path the tree does not have. Paths in
 * neither release are invisible here by construction; they are the adopter's.
 */
export function planUpdate(
  base: string,
  target: string,
  baseFiles: ReadonlyMap<string, string>,
  targetFiles: ReadonlyMap<string, string>,
  ours: ReadonlyMap<string, string>,
): UpdatePlan {
  const paths = new Set([...baseFiles.keys(), ...targetFiles.keys()]);
  const entries: PlanEntry[] = [];

  for (const path of [...paths].sort()) {
    const baseContent = baseFiles.get(path);
    const targetContent = targetFiles.get(path);
    const oursContent = ours.get(path);

    let upstream: UpstreamChange;
    if (baseContent === undefined && targetContent !== undefined) upstream = "added";
    else if (baseContent !== undefined && targetContent === undefined) upstream = "deleted";
    else if (baseContent === targetContent) upstream = "unchanged";
    else upstream = "modified";

    // Whether the tree's copy differs from the release it came from — `undefined`
    // against a file the release shipped is a deletion, and it counts: an overwrite
    // would put the file back, which is the adopter's decision undone.
    const differsFromBase = oursContent !== baseContent;

    // Whether something of the adopter's sits on this path that the base release
    // did not put there: an edit they made, or (for a path upstream adds) a file
    // of their own that was never part of any release. Narrower than the line above,
    // because a deletion is not something standing in the way of an addition.
    const inTheWay = oursContent !== undefined && oursContent !== baseContent;

    let outcome: UpdateOutcome;
    if (upstream === "added") {
      outcome = inTheWay ? "keep" : "add";
    } else if (upstream === "deleted") {
      outcome = oursContent === undefined ? "skip" : inTheWay ? "keep" : "delete";
    } else if (upstream === "unchanged") {
      outcome = "skip";
    } else {
      // modified. An adopter who deleted the path keeps it deleted -- upstream's
      // fix is not forced back onto a tree that chose to live without it.
      if (oursContent === undefined) outcome = "keep";
      else if (!inTheWay) outcome = "take";
      else if (oursContent === targetContent) outcome = "skip";
      else outcome = "merge";
    }

    entries.push({ path, upstream, oursModified: differsFromBase, outcome });
  }

  const by = (outcome: UpdateOutcome) => entries.filter((e) => e.outcome === outcome).map((e) => e.path);
  return {
    base,
    target,
    entries,
    take: by("take"),
    add: by("add"),
    delete: by("delete"),
    merge: by("merge"),
    kept: entries.filter((e) => e.outcome === "keep"),
    localDifferences: entries.filter((e) => e.oursModified),
  };
}

/**
 * The same plan, over the paths `keeps` accepts.
 *
 * An update used to act on every path a release ships, and acts on the machinery's
 * now: the definitions are the project's own, so the update branch neither writes nor
 * reports them; the pull request body shows their diff instead (`docs/setup/update.md`).
 * Everything the plan derives is derived here again from the surviving
 * entries, so a restricted plan is a plan rather than a plan with holes in it: the
 * apply step reads `entries` for its deletions and `localDifferences` for what it
 * replaced, and both have to answer for the same paths.
 */
export function restrictPlan(plan: UpdatePlan, keeps: (path: string) => boolean): UpdatePlan {
  const entries = plan.entries.filter((entry) => keeps(entry.path));
  const by = (outcome: UpdateOutcome) => entries.filter((e) => e.outcome === outcome).map((e) => e.path);
  return {
    base: plan.base,
    target: plan.target,
    entries,
    take: by("take"),
    add: by("add"),
    delete: by("delete"),
    merge: by("merge"),
    kept: entries.filter((e) => e.outcome === "keep"),
    localDifferences: entries.filter((e) => e.oursModified),
  };
}

/**
 * Paths present in the tree, under the paths the release owns, that the target
 * release does not ship.
 *
 * Broader than the plan's deletions: these include files inherited from releases
 * older than the base one, which no comparison of two releases can see. They are
 * reported, never acted on — the manifest cannot tell the adopter's own files
 * from abandoned template ones, so deleting on this list is how a person's
 * workflow vanishes. The notice names them; the update names them; a person
 * decides.
 */
export function leftoversOf(targetManifest: ReleaseManifest, treePaths: Iterable<string>): string[] {
  return noLongerShipped(targetManifest, treePaths);
}

/**
 * The one sentence a report leads with, before any list.
 *
 * `differenceCount` is the plan's `localDifferences`: the paths where this tree
 * differs from the release it came from. Zero is the only state in which an
 * overwrite replaces nothing of the adopter's, and therefore the state in which the
 * update may apply itself.
 */
export function verdictSentence(base: string, target: string, differenceCount: number): string {
  if (differenceCount === 0) {
    return `Nothing in this tree differs from ${base}: taking ${target} overwrites the delivery tree with the release's own files and loses nothing, so the update applies itself.`;
  }
  return (
    `Taking ${target} onto ${base} replaces ${differenceCount} path(s) where this tree differs from the ` +
    "release it came from: the release's copy stands there afterwards, and the follow-up issue the update " +
    "opens names each of them with its old content, so what was written here can be put back."
  );
}
