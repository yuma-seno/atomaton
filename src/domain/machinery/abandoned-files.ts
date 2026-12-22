/**
 * abandoned-files.ts — sort the files a release no longer ships by what the tree came from.
 *
 * `leftoversOf` names tree paths the target release does not ship. The manifest holds
 * paths only, so a path alone cannot tell an abandoned template file from one the adopter
 * wrote. The release the tree came from can, for what it shipped itself:
 *
 * - abandoned: it shipped the path, and the tree's copy equals its copy — nobody has
 *   edited it, so removing it loses nothing.
 * - modified: it shipped the path, but the tree's copy differs — edited, or left over
 *   from an older version, so it is not called abandoned.
 * - neither: it did not ship the path — neither removed nor listed.
 *
 * Only that one release, not every release ever published: reading them all cost one
 * download per release on every update (#2035). The price is that a file left behind
 * from before the release the tree came from is not detected.
 *
 * Pure: leftovers, release contents and tree contents in, two lists out.
 */

export interface ClassifiedLeftovers {
  readonly abandoned: string[];
  readonly modified: string[];
}

/**
 * @param leftovers   paths in the tree the target release does not ship
 * @param base        what the release the tree came from shipped, path → content
 * @param treeContent the tree's content of each leftover; a path absent here could not
 *                    be read and is never `abandoned`
 */
export function classifyLeftovers(
  leftovers: readonly string[],
  base: ReadonlyMap<string, string>,
  treeContent: ReadonlyMap<string, string>,
): ClassifiedLeftovers {
  const abandoned: string[] = [];
  const modified: string[] = [];
  for (const path of leftovers) {
    const shipped = base.get(path);
    if (shipped === undefined) continue;
    if (treeContent.get(path) === shipped) abandoned.push(path);
    else modified.push(path);
  }
  return { abandoned, modified };
}
