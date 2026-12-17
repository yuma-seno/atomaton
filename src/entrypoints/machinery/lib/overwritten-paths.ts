/**
 * overwritten-paths.ts — what an update's overwrite replaced, recomputed from history.
 *
 * The update run knows this list: it is the plan it applied. This module does not take
 * its word for it, and does not read it off the pull request's body either. It answers
 * the question from the two things that cannot be edited after the fact:
 *
 *  - the commit that wrote the tree, which carries `Atomaton-Overwrite` (the release the
 *    tree became) and `Atomaton-From` (the release it came from);
 *  - the tree's own parent, which is this repository's content as it stood one commit
 *    before the overwrite — the only copy of it that survived.
 *
 * Compare those two and the replaced paths fall out: `planUpdate` against `Atomaton-From`
 * says, per path, whether this repository's copy differed from the release it came from,
 * and the parent tree says whether a copy was there at all.
 *
 * ## Why the parent commit rather than the old release
 *
 * The old release's asset is the same on every tree that took it, so it cannot answer
 * what THIS repository had. The difference between the two is the whole of what was
 * overwritten, and it exists exactly once, in the parent of the overwrite commit. A
 * shallow clone has neither — `atomaton-validate-pr.yml` checks the pull request's tree
 * out with `fetch-depth: 0` for the first-stage check, and this reads the same history.
 *
 * Nothing here writes to the tree, and nothing under it is executed.
 */
import { RELEASE_MANIFEST } from "../../../domain/machinery/machinery-layout.ts";
import { classifyLeftovers, type ReleaseHistoryEntry } from "../../../domain/machinery/abandoned-files.ts";
import { isOverwrittenByUpdate } from "../../../domain/machinery/machinery-code.ts";
import { leftoversOf, planUpdate, restrictPlan } from "../../../domain/machinery/update-plan.ts";
import type { OverwrittenPath } from "../../../domain/machinery/update-follow-up.ts";
import { FROM_TRAILER, OVERWRITE_TRAILER, REFUSED_TRAILER, git, gitOrFail, trailerOf, trailersOf } from "./git-read.ts";
import { releaseFiles, releaseHistory, type ReleaseFiles, type ReleaseLookup } from "./release-files.ts";

function log(message: string): void {
  console.error(`[overwritten-paths] ${message}`);
}

/** The overwrite commit and the two releases it names, once they have been read. */
export interface OverwriteTrail {
  readonly commit: string;
  /** `commit`'s parent: this repository's tree as it stood before the overwrite. */
  readonly parent: string;
  /** The release the tree became. */
  readonly tag: string;
  /** The release the tree came from: what the parent tree is compared with. */
  readonly from: string;
  /** Abandoned paths whose deletion the push refused, so the commit keeps them. */
  readonly refused: readonly string[];
}

/**
 * `lib/release-files.ts`'s answer, unwrapped.
 *
 * Both releases are read for their files alone; the archive's manifest is a fact this
 * needs only for the version it names, and that is checked where it is read.
 */
function downloadRelease(tag: string): ReleaseFiles | { why: string } {
  const read = releaseFiles(tag);
  return "why" in read ? read : read.files;
}

/**
 * The commit that last wrote this tree's release manifest, and what it says it did.
 *
 * The manifest is the anchor rather than the newest commit carrying the trailer: on a
 * branch cut from a base that was updated before, the base's overwrite commit carries
 * one too, and it is not this pull request's. The manifest is the file every overwrite
 * rewrites — `Atomaton-Overwrite` names the release whose value it now holds — so the
 * newest commit touching it is the last write, which on an update branch is the
 * overwrite itself.
 *
 * A commit that touched the manifest without the trailers is not an overwrite this can
 * read: it refuses and says which trailer is missing, because guessing `Atomaton-From`
 * would mean comparing against a release this repository may never have been on.
 */
export function overwriteTrail(root: string): { trail: OverwriteTrail } | { why: string } {
  const found = gitOrFail(
    root,
    ["log", "-1", "--format=%H", "--", RELEASE_MANIFEST],
    `find the commit that wrote ${RELEASE_MANIFEST}`,
  );
  if ("why" in found) return found;
  const commit = found.stdout.trim();
  if (commit === "") {
    return { why: `no commit in this tree's history touches ${RELEASE_MANIFEST}, so it carries no overwrite to read` };
  }

  const tag = trailerOf(root, commit, OVERWRITE_TRAILER);
  const from = trailerOf(root, commit, FROM_TRAILER);
  if (tag === "" || from === "") {
    const missing = [tag === "" ? OVERWRITE_TRAILER : "", from === "" ? FROM_TRAILER : ""].filter((key) => key !== "");
    return {
      why:
        `${commit.slice(0, 12)} wrote ${RELEASE_MANIFEST} and carries no \`${missing.join("` or `")}: <tag>\` ` +
        "trailer, so the release it came from is not something this tree can say",
    };
  }

  const parent = gitOrFail(root, ["rev-parse", `${commit}^`], `read ${commit.slice(0, 12)}'s parent`);
  if ("why" in parent) return parent;
  const parentCommit = parent.stdout.trim();
  if (parentCommit === "") return { why: `${commit.slice(0, 12)} has no parent, so there is no tree it replaced` };

  return { trail: { commit, parent: parentCommit, tag, from, refused: trailersOf(root, commit, REFUSED_TRAILER) } };
}

/**
 * One release's files, bound to the tag they were downloaded by.
 *
 * An asset naming another release is not a weaker answer, it is no answer: the whole
 * comparison is "this path differs from THAT release's copy", and a release that says it
 * is a different version is a copy of something else.
 */
function releaseAt(lookup: ReleaseLookup, tag: string): ReleaseFiles | { why: string } {
  const read = lookup(tag);
  if ("why" in read) return read;
  if (read.manifest.version !== tag) {
    return { why: `${tag}'s release asset says it is ${read.manifest.version}, so its files are not ${tag}'s` };
  }
  return read;
}

/**
 * Every requested path's content in `commit`'s tree, as git holds it.
 *
 * One `cat-file --batch` for the whole list rather than one spawn per path: the list is
 * a release's file list, and a few hundred processes to read a few hundred files is time
 * spent on the wrong thing in a job that is already waiting on CI. A path the commit does
 * not carry is simply absent from the map, which is what a deleted file is.
 *
 * Bytes are decoded because the release's own copy is a string — `lib/release-files.ts`
 * takes the asset as text and asserts it at publish time — and the two sides have to be
 * compared as the same kind of thing.
 */
function treeContents(root: string, commit: string, paths: readonly string[]): Map<string, string> | { why: string } {
  const contents = new Map<string, string>();
  if (paths.length === 0) return contents;
  const run = Bun.spawnSync({
    cmd: ["git", "-C", root, "cat-file", "--batch"],
    stdin: Buffer.from(`${paths.map((path) => `${commit}:${path}`).join("\n")}\n`, "utf8"),
    stdout: "pipe",
    stderr: "pipe",
  });
  if ((run.exitCode ?? 1) !== 0) {
    const stderr = run.stderr?.toString("utf8").trim() ?? "";
    return { why: `could not read ${commit.slice(0, 12)}'s tree: ${stderr || `git exited ${run.exitCode}`}` };
  }
  const out = run.stdout ?? Buffer.alloc(0);
  let cursor = 0;
  for (const path of paths) {
    const headerEnd = out.indexOf(0x0a, cursor);
    if (headerEnd < 0) break;
    const header = out.subarray(cursor, headerEnd).toString("utf8");
    cursor = headerEnd + 1;
    // `<sha> <type> <size>` — or `<request> missing`, which is the path being absent.
    const size = /^[0-9a-f]+ \w+ (\d+)$/.exec(header);
    const length = Number(size?.[1] ?? "");
    if (size === null || !Number.isFinite(length)) continue;
    contents.set(path, out.subarray(cursor, cursor + length).toString("utf8"));
    cursor += length + 1;
  }
  return contents;
}

export interface OverwrittenPathsInput {
  /** The pull request's tree: a checkout of its head branch, history included. */
  readonly root: string;
  readonly trail: OverwriteTrail;
  /** Where a release's files come from. Injected so the comparison is testable without a network. */
  readonly release?: ReleaseLookup;
}

/**
 * The paths this update replaced, each with what the release did to it and whether the
 * tree held a copy of its own.
 *
 * The list is `planUpdate`'s `localDifferences`, restricted to the paths the update
 * writes (`isOverwrittenByUpdate`) — the same answer the update run applied — with `inParentTree` added from the parent commit. Both halves are needed by the issue
 * this feeds: a path this repository edited is written back, and a path it deleted is
 * removed again, and telling those apart from the release's own change is not possible.
 */
export function overwrittenPaths(
  input: OverwrittenPathsInput,
): { differences: readonly OverwrittenPath[] } | { why: string } {
  const lookup = input.release ?? downloadRelease;
  const { trail } = input;

  const base = releaseAt(lookup, trail.from);
  if ("why" in base) return base;
  const target = releaseAt(lookup, trail.tag);
  if ("why" in target) return target;

  const paths = [...new Set([...base.files.keys(), ...target.files.keys()])].filter(isOverwrittenByUpdate).sort();
  const ours = treeContents(input.root, trail.parent, paths);
  if ("why" in ours) return ours;

  // Restricted the way the update run restricts its own plan: definitions are never
  // written by the update branch, so a definition that differs from the stock release
  // (every customised repository's does) was not overwritten and must not be listed.
  const plan = restrictPlan(
    planUpdate(trail.from, trail.tag, base.files, target.files, ours),
    isOverwrittenByUpdate,
  );
  return {
    differences: plan.localDifferences.map((entry) => ({
      path: entry.path,
      upstream: entry.upstream,
      inParentTree: ours.has(entry.path),
    })),
  };
}

/** The trail and the paths in one answer, for the caller that wants both or neither. */
export function overwrittenByTheUpdate(
  input: { readonly root: string; readonly release?: ReleaseLookup },
): { trail: OverwriteTrail; differences: readonly OverwrittenPath[] } | { why: string } {
  const read = overwriteTrail(input.root);
  if ("why" in read) return read;
  const differences = overwrittenPaths({ root: input.root, trail: read.trail, ...(input.release ? { release: input.release } : {}) });
  if ("why" in differences) return differences;
  return { trail: read.trail, differences: differences.differences };
}

/**
 * The paths the update left in place because the release no longer ships them and their
 * content matches no release that ever did: the ones a person has to delete.
 *
 * Read from the branch's head, not from the overwrite's parent. What the update removed
 * is gone from the head, so what is left of the leftovers there is exactly what it did
 * not remove, and a restoring commit that deletes one on the branch settles it. Any
 * release that cannot be read leaves a path `modified` rather than `abandoned`
 * (`classifyLeftovers`), which is the safe direction here: a path listed for a person
 * and never deleted.
 */
export function modifiedLeftovers(input: {
  readonly root: string;
  readonly trail: OverwriteTrail;
  readonly release?: ReleaseLookup;
  readonly history?: (target: string) => ReleaseHistoryEntry[];
}): { modified: readonly string[] } | { why: string } {
  const target = releaseAt(input.release ?? downloadRelease, input.trail.tag);
  if ("why" in target) return target;
  const listed = gitOrFail(input.root, ["ls-tree", "-r", "--name-only", "HEAD", ".github"], "list the head tree's .github files");
  if ("why" in listed) return listed;
  const leftovers = leftoversOf(target.manifest, listed.stdout.split("\n").filter((line) => line !== ""));
  if (leftovers.length === 0) return { modified: [] };
  const contents = treeContents(input.root, "HEAD", leftovers);
  if ("why" in contents) return contents;
  const history = (input.history ?? releaseHistory)(input.trail.tag);
  return { modified: classifyLeftovers(leftovers, history, contents).modified };
}
