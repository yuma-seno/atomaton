def sub(path, old, new):
    s = open(path).read(); assert old in s, (path, old); open(path, "w").write(s.replace(old, new, 1))
d = "src/domain/machinery/update-follow-up.ts"
sub(d, '''   * Paths the release no longer ships that an earlier release did, whose content matches
   * none of them:''', '''   * Paths the release no longer ships that the release the tree came from did, whose
   * content differs from its copy:''')
sub(d, "no longer ships the paths below, and an earlier release did.", "no longer ships the paths below, and \\\\`${from}\\\\` did.")
sub(d, '"them because their content matches no release that ever shipped them — somebody may have edited "', '"them because their content differs from that release\'s copy — somebody may have edited "')
sub(d, "content is an unedited copy of a past release's file.", "content is an unedited copy of the file your release shipped.")
a = "src/entrypoints/machinery/lib/update-apply.ts"
sub(a, "`abandoned` is paths the target no longer ships that earlier releases did and whose\n * content is still theirs", "`abandoned` is paths the target no longer ships that the tree's own release did and whose\n * content is still its copy")
sub(a, '''  // `abandoned` joins them: leftovers whose content a past release shipped, which the
  // two-release plan cannot see. They pass through''', '''  // `abandoned` joins them: unedited leftovers, including definitions, which the plan
  // (restricted to the machinery) does not carry. They pass through''')
w = "src/entrypoints/machinery/lib/wait-for-required-check.ts"
s = open(w).read()
a0 = s.index(" * The same wait was written twice"); b0 = s.index(" * ## Why the bounds come from the environment")
s = s[:a0] + ''' * `release.yml`'s merge step is the one caller, through the CLI over this function. The
 * update does not wait: its `auto-merge` job starts once the validation is green
 * (`atomaton-validate-pr.wac.ts`).
 *
''' + s[b0:]
open(w, "w").write(s)
y = "src/workflows/atomaton-update.wac.ts"
sub(y, '''// script (`update-atomaton.ts`), which plans, applies, opens its pull request and
// either merges it once the repository's checks have passed or stops at it.''', '''// script (`update-atomaton.ts`), which plans, applies and opens its pull request. It
// does not wait for the checks: a pull request that may merge itself is marked, and the
// `auto-merge` job of the validation workflow merges it once that validation is green.''')
