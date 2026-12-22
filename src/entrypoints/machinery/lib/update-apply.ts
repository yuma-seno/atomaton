/**
 * update-apply.ts — put an update plan onto a tree, by overwriting it.
 *
 * The release IS a tree: `build-dist.ts` produces the delivery tree and the archive
 * carries it, so taking a release means the tree becomes the target release's files
 * — every path of it, byte for byte — and a path only the release the tree came from
 * shipped is removed. There is nothing to reconcile per path and nothing to merge:
 * everything is a copy.
 *
 * ## What is reported, and why it is not a refusal
 *
 * The plan (`domain/machinery/update-plan.ts`) already says where the tree differs
 * from its release, and this module carries that answer out in `localDifferences`
 * rather than acting on it. It used to stop here instead — an overwrite cannot tell
 * the adopter's words from the release's, so a difference stopped the whole plan and
 * the release stayed untaken until a person sat down with it. That is the trade that
 * made every adopting tree stuck on the update that was meant to fix its update path.
 *
 * So the overwrite happens and the paths are named: the pull request says what it
 * replaced, and the follow-up issue opened once the first-stage check is green says
 * what stood there and where it still is. Nothing in this module decides that — it
 * copies, and it reports.
 *
 * ## Every refusal is decided before anything is written
 *
 * A plan that half-applies is worse than one that refuses outright: the tree would
 * then say something no release ever shipped. So everything this module can refuse
 * over — a path escaping the tree, a kind change the releases do
 * not account for — is decided before the first deletion or write, and a refusal
 * leaves the tree exactly as it found it. The one thing that can still stop it
 * half-way is the filesystem refusing a removal, and the message names that path.
 *
 * `treeRoot` is a directory this call writes into — in production the repository
 * checkout the workflow runs in, in tests a temp tree. Every path it touches comes
 * from the release's own manifest; anything else in the tree is the adopter's, and
 * this module never lists it, walks it, or writes beside it.
 */
import { mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, resolve, sep } from "node:path";
import type { UpdatePlan } from "../../../domain/machinery/update-plan.ts";

/** What applying a plan did, as the pull request and the notices render it. */
export interface ApplyResult {
  /** Every path the target release carries: written with its content, byte for byte. */
  readonly overwritten: readonly string[];
  /** Every path only the base release carried: removed, so the tree is the release's. */
  readonly removed: readonly string[];
  /**
   * Where the tree differs from the release it came from — the paths this overwrite
   * replaced with the release's copy. Reported, never acted on: the pull request and
   * the follow-up issue are what carry the paths back.
   */
  readonly localDifferences: readonly string[];
}

/** Every path refuses together: no `why` means the tree holds the whole plan. */
export type Applied = { result: ApplyResult } | { why: string };

/**
 * Where `path` lands inside the tree at `treeRoot`, or null when it would escape it.
 *
 * The one path check both writers make. `applyPlan` below writes a release's files
 * whole, and `writeDefinitions` in `update-atomaton.ts` writes the merged definitions;
 * neither may be the place a release's manifest turns a relative path into one outside
 * the checkout. A prefix test over the path alone does not answer this — `.github/atomaton/skills/../../..`
 * is a definition path to `isDefinitionPath`, which answers which side of the update a
 * path belongs to rather than where it lands — so the check is made on the resolved
 * destination, here, where both callers reach it.
 */
export function insideTree(treeRoot: string, path: string): string | null {
  const root = resolve(treeRoot);
  const destination = resolve(join(root, path));
  if (destination !== root && !destination.startsWith(root + sep)) return null;
  return destination;
}

/**
 * Apply `plan` to the tree at `treeRoot`, overwriting it with `target`.
 *
 * `abandoned` is paths the target no longer ships that the tree's own release did and whose
 * content is still its copy (`domain/machinery/abandoned-files.ts`); they are removed too.
 * `target` is the release being taken, as its archive carries it. Writes are
 * whole-file, because that is what an overwrite of a distribution tree is: the tree
 * becomes the release, not a sequence of patches against what was there.
 */
export function applyPlan(
  treeRoot: string,
  plan: UpdatePlan,
  target: ReadonlyMap<string, string>,
  abandoned: readonly string[] = [],
): Applied {
  const root = resolve(treeRoot);
  /** Where `path` lands inside the tree, or null when it would escape it. */
  const inside = (path: string): string | null => insideTree(treeRoot, path);

  const overwritten = [...target.keys()].sort();
  // What the target release does not have and the tree may: the plan's `deleted`
  // entries are base paths the target dropped. A path the adopter had already
  // removed is on that list too, and removing it again is a no-op.
  // `abandoned` joins them: unedited leftovers, including definitions, which the plan
  // (restricted to the machinery) does not carry. They pass through `inside()` below like every other path.
  const removed = [
    ...new Set([...plan.entries.filter((entry) => entry.upstream === "deleted").map((entry) => entry.path), ...abandoned]),
  ];
  const dropped = new Set(removed);

  // Every path is validated before anything runs: an escaping path is a refusal that
  // costs nothing, and refusing late — at the write loop — would leave a tree holding
  // half a plan. The paths come from the release's own manifest and archive, so this
  // is the boundary a malformed release is caught at.
  const landing = new Map<string, string>();
  for (const path of [...overwritten, ...removed]) {
    const destination = inside(path);
    if (destination === null) return { why: `\`${path}\` resolves outside the tree` };
    landing.set(path, destination);
  }
  /** Where one path lands. Every path above is in the map. */
  const at = (path: string): string => landing.get(path) ?? resolve(join(root, path));
  /**
   * Whether there is a file / a directory at `destination`.
   *
   * Not `statSync(..., { throwIfNoEntry: false })`: that suppresses only ENOENT, and a
   * kind change puts a path under a parent that is still a FILE — a path that will be
   * read as nothing until the deletion lands, which is exactly what these answer.
   */
  const isFileAt = (destination: string): boolean => {
    try {
      return statSync(destination).isFile();
    } catch {
      return false;
    }
  };
  const isDirectoryAt = (destination: string): boolean => {
    try {
      return statSync(destination).isDirectory();
    } catch {
      return false;
    }
  };
  /** Every file under `absolute`, as tree-relative paths under `prefix`. */
  const filesUnder = (absolute: string, prefix: string): string[] =>
    readdirSync(absolute, { withFileTypes: true }).flatMap((entry) =>
      entry.isDirectory()
        ? filesUnder(join(absolute, entry.name), `${prefix}/${entry.name}`)
        : [`${prefix}/${entry.name}`],
    );

  // Named, not acted on. Every one of these is a path whose local content this call is
  // about to replace with the release's, which is the whole of what the caller has to
  // report — see the module header.
  const localDifferences = plan.localDifferences.map((entry) => entry.path);

  // A path that changes kind between releases — `x` was a file and the target ships
  // `x/y`, or `x` was a directory and the target ships `x` — is why the order below is
  // deletions first: nothing can be created over what is still there. Both directions
  // are decided HERE, before the first deletion, because a refusal has to be total: the
  // deletions are already on disk by the time the write loop runs.
  //
  // Every parent a write needs and the tree holds as a FILE must be a path this run
  // removes; one that is not is a refusal rather than a deletion nobody asked for.
  for (const path of overwritten) {
    let parent = dirname(path);
    while (parent !== "." && parent !== "/") {
      if (isFileAt(resolve(join(root, parent))) && !dropped.has(parent)) {
        return {
          why: `\`${path}\` needs \`${parent}\` to be a directory, but the tree holds a file there that no release owns`,
        };
      }
      parent = dirname(parent);
    }
  }

  // The other direction: a path the tree holds as a directory and the release ships as
  // a file. Everything under it must be a path this run removes — the release's own
  // files — and a file of the adopter's under it is a refusal, because replacing the
  // directory would delete what no release put there.
  for (const path of overwritten) {
    const destination = at(path);
    if (!isDirectoryAt(destination)) continue;
    const stray = filesUnder(destination, path).find((file) => !dropped.has(file));
    if (stray !== undefined) {
      return {
        why: `\`${path}\` is a file in the release and a directory here, holding \`${stray}\`, which no release ships`,
      };
    }
  }

  // Then act, deletions before writes for the reason above. A deletion of a path the
  // tree does not have is a no-op (`force`), which is the ordinary case for a path
  // the adopter had already removed.
  for (const path of removed) {
    try {
      rmSync(at(path), { force: true });
    } catch (error) {
      return { why: `could not remove \`${path}\`: ${(error as Error).message}` };
    }
  }
  for (const path of overwritten) {
    const content = target.get(path);
    // Unreachable: the list came from the map's own keys. Kept for the type.
    if (content === undefined) return { why: `the target release does not carry \`${path}\`` };
    const destination = at(path);
    mkdirSync(dirname(destination), { recursive: true });
    // A directory where the release ships a file: everything in it was a path this run
    // removed, so nothing of the adopter's is under it, and the recursive delete only
    // takes the directories those removals emptied.
    if (isDirectoryAt(destination)) rmSync(destination, { recursive: true });
    writeFileSync(destination, content);
  }

  return { result: { overwritten, removed, localDifferences } };
}
