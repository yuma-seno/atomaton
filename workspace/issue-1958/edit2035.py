import re
def sub(path, old, new, count=1):
    s = open(path).read()
    assert s.count(old) >= 1, (path, old)
    open(path, "w").write(s.replace(old, new, count))

def cut(path, start, end, new):
    s = open(path).read()
    a = s.index(start); b = s.index(end, a) if end else len(s)
    open(path, "w").write(s[:a] + new + s[b:])

d = "src/domain/machinery/abandoned-files.ts"
open(d, "w").write('''/**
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
''')

open("src/domain/machinery/abandoned-files.test.ts", "w").write('''import { describe, expect, test } from "bun:test";
import { classifyLeftovers } from "./abandoned-files.ts";

const base = new Map([[".github/a.yml", "one\\n"]]);

describe("classifyLeftovers", () => {
  test("a file still holding what the tree's release shipped is abandoned", () => {
    const tree = new Map([[".github/a.yml", "one\\n"]]);
    expect(classifyLeftovers([".github/a.yml"], base, tree)).toEqual({ abandoned: [".github/a.yml"], modified: [] });
  });

  test("a shipped file with other content is modified, not abandoned", () => {
    const tree = new Map([[".github/a.yml", "edited\\n"]]);
    expect(classifyLeftovers([".github/a.yml"], base, tree)).toEqual({ abandoned: [], modified: [".github/a.yml"] });
  });

  test("a file the tree's release did not ship is in neither list", () => {
    const tree = new Map([[".github/theirs.yml", "mine\\n"]]);
    expect(classifyLeftovers([".github/theirs.yml"], base, tree)).toEqual({ abandoned: [], modified: [] });
  });

  test("a leftover the tree could not be read for is never abandoned", () => {
    expect(classifyLeftovers([".github/a.yml"], base, new Map())).toEqual({ abandoned: [], modified: [".github/a.yml"] });
  });
});
''')

r = "src/entrypoints/machinery/lib/release-files.ts"
s = open(r).read()
s = s[:s.index("/**\n * Every published release's tag, or null")].rstrip() + "\n"
s = re.sub(r'import type \{ ReleaseHistoryEntry \} from "[^"]+";\n', "", s)
open(r, "w").write(s)

u = "src/entrypoints/machinery/update-atomaton.ts"
sub(u, "  releaseHistory,\n", "")
sub(u, "/** Paths the target no longer ships that an earlier release shipped with this very content: removed (and in `removed`). */",
       "/** Paths the target no longer ships that still hold what the tree's release shipped: removed (and in `removed`). */")
sub(u, "/** Paths an earlier release shipped, now with other content: left in place, for a person. */",
       "/** Paths the tree's release shipped, now with other content and not removed by the plan: for a person. */")
sub(u, "unedited copy of a past release's file", "unedited copy of the file this tree's release shipped")
sub(u, "content matches no release that shipped it; possibly edited", "differs from this tree's release's copy; possibly edited")
sub(u, "an earlier release shipped each with exactly this content.", "the release this tree came from shipped each with exactly this content.")
sub(u, "an earlier release shipped each, but the content here differs from every release's.", "the release this tree came from shipped each, but the content here differs from its copy.")
s = open(u).read()
a = s.index("  // Leftovers are sorted by the past"); b = s.index("  const notice = findOpenNotice(repo);", a)
s = s[:a] + '''  // Leftovers are sorted by the release the tree came from: what it shipped and the tree
  // still holds unedited is removed with the rest; the paths are `.github/` ones, workflows
  // included. Its files are already read, so this downloads nothing.
  const leftovers = leftoversOf(targetRelease.files.manifest, treePaths());
  const { abandoned, modified } = classifyLeftovers(leftovers, baseRelease.files.files, readTreeFiles(leftovers));
''' + s[b:]
# An edited machinery path the release dropped is removed by the plan's overwrite: it is
# in the follow-up's differences, and must not also be reported as left in place.
s = s.replace("    modified,\n    checks", "    modified: modified.filter((path) => !removed.includes(path)),\n    checks")
if "modified.filter" not in s:
    s = s.replace("    modified,\n", "    modified: modified.filter((path) => !removed.includes(path)),\n", 1)
open(u, "w").write(s)

o = "src/entrypoints/machinery/lib/overwritten-paths.ts"
sub(o, "classifyLeftovers, type ReleaseHistoryEntry }", "classifyLeftovers }")
sub(o, "releaseFiles, releaseHistory, type", "releaseFiles, type")
sub(o, '''  input: OverwrittenPathsInput,
): { differences: readonly OverwrittenPath[] } | { why: string } {''', '''  input: OverwrittenPathsInput,
): { differences: readonly OverwrittenPath[]; base: ReleaseFiles; target: ReleaseFiles } | { why: string } {''')
sub(o, '''      inParentTree: ours.has(entry.path),
    })),
  };''', '''      inParentTree: ours.has(entry.path),
    })),
    base,
    target,
  };''')
cut(o, "/** The trail and the paths in one answer", None, '''/** The trail and the paths in one answer, for the caller that wants both or neither. */
export function overwrittenByTheUpdate(
  input: { readonly root: string; readonly release?: ReleaseLookup },
): { trail: OverwriteTrail; differences: readonly OverwrittenPath[]; base: ReleaseFiles; target: ReleaseFiles } | { why: string } {
  const read = overwriteTrail(input.root);
  if ("why" in read) return read;
  const replaced = overwrittenPaths({ root: input.root, trail: read.trail, ...(input.release ? { release: input.release } : {}) });
  if ("why" in replaced) return replaced;
  return { trail: read.trail, ...replaced };
}

/**
 * The paths the update left in place because the release no longer ships them and their
 * content differs from what the release the tree came from shipped: the ones a person has
 * to delete.
 *
 * Read from the branch's head, not from the overwrite's parent. What the update removed
 * is gone from the head, so what is left of the leftovers there is exactly what it did
 * not remove, and a restoring commit that deletes one on the branch settles it.
 *
 * The two releases are the ones `overwrittenByTheUpdate` read, taken as arguments so that
 * filing one follow-up downloads each of them once (#2035).
 */
export function modifiedLeftovers(input: {
  readonly root: string;
  readonly base: ReleaseFiles;
  readonly target: ReleaseFiles;
}): { modified: readonly string[] } | { why: string } {
  const listed = gitOrFail(input.root, ["ls-tree", "-r", "--name-only", "HEAD", ".github"], "list the head tree's .github files");
  if ("why" in listed) return listed;
  const leftovers = leftoversOf(input.target.manifest, listed.stdout.split("\\n").filter((line) => line !== ""));
  if (leftovers.length === 0) return { modified: [] };
  const contents = treeContents(input.root, "HEAD", leftovers);
  if ("why" in contents) return contents;
  return { modified: classifyLeftovers(leftovers, input.base.files, contents).modified };
}
''')

f = "src/entrypoints/machinery/lib/update-follow-up.ts"
sub(f, 'import type { ReleaseHistoryEntry } from "../../../domain/machinery/abandoned-files.ts";\n', "")
sub(f, '''  /** Every other release's files, for telling an edited leftover from an abandoned one. Injected for the same reason. */
  readonly history?: (target: string) => ReleaseHistoryEntry[];
''', "")
sub(f, '''  const left = modifiedLeftovers({
    root: filing.headTree,
    trail: read.trail,
    ...(filing.release ? { release: filing.release } : {}),
    ...(filing.history ? { history: filing.history } : {}),
  });''', '''  const left = modifiedLeftovers({ root: filing.headTree, base: read.base, target: read.target });''')

sub("docs/setup/update.md", '''that the new release no longer ships is deleted by the update when an earlier release
shipped exactly that content, since nobody had edited it. One whose content matches no
release is kept:''', '''that the new release no longer ships is compared with the release you are updating from.
If that release shipped it and yours is the same, the update deletes it, since nobody had
edited it. If yours differs, a definition is kept (a machinery file is overwritten like
any other, above):''')
sub("docs/setup/update.md", "Paths no release ever shipped are not looked at.", "Paths the release you are updating from did not ship are not looked at, so a file left behind\nby an older release stays.")
