/**
 * release-manifest.ts — what a release says about itself.
 *
 * # Two questions an adopted repository could not answer
 *
 * **"Which release am I on?"** `docs/runtime/tasks/move-to-a-newer-release.md` tells an adopter to name a
 * version rather than `latest`, and to record which one they took, because that is
 * what makes the next diff readable. It never gave them anywhere to record it, and
 * nothing in `.github/atomaton/` said. So the answer was memory, or downloading a zip
 * and diffing.
 *
 * **"What did upstream delete?"** The documented upgrade is `unzip -o` over the
 * tree, and that only ever overwrites. A file we removed stays in their repository
 * forever, and this is not cosmetic: a release deleted `atoma-auto-trigger.yml` and
 * `atoma-pr-review.yml` because work should start only when somebody asks. An
 * adopter who upgrades keeps both files, keeps the triggers, and keeps the
 * behaviour we removed — with nothing anywhere saying so.
 *
 * # What this is
 *
 * One JSON file in the release, carrying the version and every path the release
 * ships. The version answers the first question. The list answers the second:
 * anything under the paths we own that is not in the list is something upstream no
 * longer ships.
 *
 * It is data rather than a program on purpose. An adopter with a shell can answer
 * both questions from it, and so can we -- and neither has to trust a tool that
 * would have to be upgraded to be believed.
 */

import { RELEASE_MANIFEST, RELEASE_VERIFY_ENTRY } from "./machinery-layout.ts";

export interface ReleaseManifest {
  /** The release this tree came from, as the tag names it: `v0.1.77`. */
  version: string;
  /**
   * The program in this release that judges a tree's `.github/atomaton/`, if it ships one
   * (#1375).
   *
   * ## Why the release names it rather than the machinery knowing it
   *
   * The second-stage update check runs the NEW release's own validator against a tree that
   * has taken it, and the release doing the judging is not the one the default branch was
   * built from. A path spelled in the checking code would be right for one release and
   * quietly wrong from the next move onwards — and "quietly" is the shape of the failure: a
   * validator that no longer exists is a check that did not run, and a check that did not
   * run reads as a clean one unless something else is watching.
   *
   * So the release says where its own verifier is, and the machinery reads the field.
   *
   * ## The interface that comes with the field
   *
   * A named entry is a program, and a program needs an interface fixed across versions or
   * the field only moves the problem. The interface is `validate-deliverable.ts`'s, which is
   * already the shape of a deliverable check in this tree (#1185): started from the tree's
   * root,
   *
   *     <entry> --root . --report FILE --cannot-check FILE
   *
   * exit 0 = the definitions are consistent, 1 = problems, written to `--report` one per
   * line, 2 = the check could not be performed, with the reason in `--cannot-check`. Anything
   * else is read as "did not run", which is never a pass. `verify-followed-definitions.ts`
   * is the caller that relies on this.
   *
   * ## Optional, and why
   *
   * A release that does not ship the program says nothing instead of naming a path it does
   * not carry: `verify-release-archive.ts` compares the manifest's list with the archive's
   * entries, so a field naming an absent path would make every release unbuildable rather
   * than making the absence visible where it matters. The absence is answered for by the
   * reader: a tree from a release that names no entry cannot have its definitions judged,
   * and the second stage refuses rather than passing (#1375).
   */
  verify?: string;
  /** Every path the release ships, repository-relative, sorted. */
  files: string[];
}

/**
 * The manifest for a version and a set of paths.
 *
 * Sorted, because the file is meant to be diffed between releases: two manifests
 * whose entries are in filesystem-walk order differ wherever the walk did, which
 * would bury the change that matters.
 *
 * The manifest names itself. That is not a curiosity: an adopter comparing their
 * tree against the list would otherwise find the manifest itself in the tree and
 * not in the list, and conclude that upstream had deleted it.
 */
export function buildManifest(version: string, files: Iterable<string>): ReleaseManifest {
  const all = new Set([...files].map((path) => path.replace(/\\/g, "/")));
  all.add(RELEASE_MANIFEST);
  const listed = [...all].sort();
  // The verification entry only when the tree this describes carries one, so the manifest
  // never names a path its own release does not ship — see `ReleaseManifest.verify`.
  return all.has(RELEASE_VERIFY_ENTRY)
    ? { version, verify: RELEASE_VERIFY_ENTRY, files: listed }
    : { version, files: listed };
}

/**
 * Paths present in a tree and not in the release: what upstream no longer ships.
 *
 * `tree` is what the adopter has under the paths the release owns. Only those:
 * asking about `.github/workflows/their-own-ci.yml` would report every file they
 * wrote themselves as deleted upstream, which is how a warning gets ignored.
 */
export function noLongerShipped(manifest: ReleaseManifest, tree: Iterable<string>): string[] {
  const shipped = new Set(manifest.files);
  return [...tree].map((path) => path.replace(/\\/g, "/")).filter((path) => !shipped.has(path)).sort();
}
