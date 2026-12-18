/**
 * abandoned-files.ts — sort the files a release no longer ships by what the past says.
 *
 * `leftoversOf` names tree paths the target release does not ship. The manifest holds
 * paths only, so a path alone cannot tell an abandoned template file from one the adopter
 * wrote. The history can: every release that was ever published carries the content it
 * shipped, and a tree file whose content is byte-for-byte one of those is the template's.
 *
 * - abandoned: once shipped, and the tree's copy equals a copy some release shipped —
 *   nobody has edited it, so removing it loses nothing.
 * - modified: once shipped, but the tree's copy equals none of them — possibly edited,
 *   so it is listed and left.
 * - neither: never shipped — the adopter's own, neither removed nor listed.
 *
 * A release that could not be read (`files: null`) contributes nothing. That cannot turn
 * a path into `abandoned`, which needs an exact content match from a release that WAS
 * read, so the undecidable direction never deletes; the cost is that a path only an
 * unreadable release shipped is treated as the adopter's own.
 *
 * Pure: leftovers, release contents and tree contents in, two lists out.
 */

/** One past release: its tag, and what it shipped as path → content, or null when unreadable. */
export interface ReleaseHistoryEntry {
  readonly tag: string;
  readonly files: ReadonlyMap<string, string> | null;
}

export interface ClassifiedLeftovers {
  readonly abandoned: string[];
  readonly modified: string[];
}

/**
 * @param leftovers   paths in the tree the target release does not ship
 * @param history     past releases, with the files each shipped
 * @param treeContent the tree's content of each leftover; a path absent here could not
 *                    be read and is never `abandoned`
 */
export function classifyLeftovers(
  leftovers: readonly string[],
  history: readonly ReleaseHistoryEntry[],
  treeContent: ReadonlyMap<string, string>,
): ClassifiedLeftovers {
  const abandoned: string[] = [];
  const modified: string[] = [];
  for (const path of leftovers) {
    const shippedCopies = history.flatMap((release) => {
      const content = release.files?.get(path);
      return content === undefined ? [] : [content];
    });
    if (shippedCopies.length === 0) continue;
    const here = treeContent.get(path);
    if (here !== undefined && shippedCopies.includes(here)) abandoned.push(path);
    else modified.push(path);
  }
  return { abandoned, modified };
}
