p="src/entrypoints/machinery/update-atomaton.ts"
s=open(p).read()
def cut(a,b,rep=""):
    global s
    i=s.index(a); j=s.index(b,i)
    s=s[:i]+rep+s[j:]
def rep(a,b):
    global s
    assert s.count(a)==1,(a,s.count(a))
    s=s.replace(a,b)
rep("resolve what a resolver left, and ","resolve what is left on it, and ")
rep("That is a resolver's commit on the branch, or an application","That is somebody's commit on the branch, or an application")
rep("""`force` is off for the stacked branch and on for the update branch. The update
 * branch is this run's own plan from a base it computed alone — two runs for one
 * release produce the same tree, and the stand-down above already refused the case
 * where it does not. The stacked branch may carry a resolver's commit, and a forced
 * push would take it out from under the check that read it, so it is not forced
 * (`lib/stacked-update.ts`).""","""The push is forced: the branch is this run's own plan from a base it computed
 * alone — two runs for one release produce the same tree, and the stand-down above
 * already refused the case where it does not.""")
rep("function pushBranch(branch: string, token: UpdateToken, force = true)","function pushBranch(branch: string, token: UpdateToken)")
rep("pushArgs(origin.stdout.trim(), token, branch, force)","pushArgs(origin.stdout.trim(), token, branch)")
rep("export function pushArgs(url: string, token: UpdateToken, branch: string, force = true): string[]","export function pushArgs(url: string, token: UpdateToken, branch: string): string[]")
rep('if (!github) return ["push", ...(force ? ["--force"] : []), url,','if (!github) return ["push", "--force", url,')
rep('"push", ...(force ? ["--force"] : []), `https','"push", "--force", `https')
# remoteBranchTree: tree only
rep("): { tree: string | null; head: string | null } | { fail: string } {","): { tree: string | null } | { fail: string } {")
rep("return { tree: null, head: null };","return { tree: null };")
cut("  // The commit as well as its tree: the stacked","}\n\n/** The repository's default branch","  return { tree: tree.stdout.trim() };\n")
rep("  if (\"fail\" in tree) return tree;\n  return { tree","  if (\"fail\" in tree) return tree;\n  return { tree")
# headCommit
cut("/** The commit `HEAD` names, or","/** `git` failing is a red run","")
# main: definitions
cut("  // Two answers from the same three sides.","  // No proposal AND","  // `plan` is the machinery's: what this branch writes, and what it replaced. The\n  // definitions are never written, only shown: the diff between the two releases.\n  const plan = restrictPlan(\n    planUpdate(local.manifest.version, targetTag, baseRelease.files.files, targetRelease.files.files, tree),\n    isOverwrittenByUpdate,\n  );\n  const definitionsDiff = definitionDiff(baseRelease.files.files, targetRelease.files.files);\n")
rep("""  // No proposal AND no local difference AND nothing to merge: with a difference the
  // overwrite has something to say even where it would write the same bytes, and a
  // definition the release moved has a branch of its own to land on.
  if (
    plan.take.length + plan.add.length + plan.delete.length + plan.merge.length === 0 &&
    plan.localDifferences.length === 0 &&
    mergeChangesNothing(definitions)
  ) {""","""  // No proposal AND no local difference: with a difference the overwrite has something
  // to say even where it would write the same bytes.
  if (
    plan.take.length + plan.add.length + plan.delete.length + plan.merge.length === 0 &&
    plan.localDifferences.length === 0
  ) {""")
rep("""  // The machinery, and only the machinery. Handing `applyPlan` the whole release would
  // write the definitions over this tree's own — which is the thing the stacked branch
  // exists to avoid — so both sides""","""  // The machinery, and only the machinery. Handing `applyPlan` the whole release would
  // write the definitions over this tree's own, so both sides""")
rep(" The definitions this release \"+\n          `brings are not overwritten here: they are merged on the pull request stacked on this one.`,"," ") if False else None
rep("""`${overwritten.length} path(s) written, ${removed.length} removed. The definitions this release ` +
          `brings are not overwritten here: they are merged on the pull request stacked on this one.`,""","""`${overwritten.length} path(s) written, ${removed.length} removed. The definitions are not touched.`,""")
cut("  /** The commit the update branch holds once this block is done","  if (remote.tree === null) {","")
rep("""      console.error(`::error::${pushed.fail}. The commit exists locally as ${branch}; nothing has been opened upstream.`);
      process.exit(1);
    }
    updateHead = headCommit();
    if (updateHead === "") {
      console.error(`::error::could not read the commit just pushed to ${branch}; nothing has been opened upstream.`);
      process.exit(1);
    }
""","""      console.error(`::error::${pushed.fail}. The commit exists locally as ${branch}; nothing has been opened upstream.`);
      process.exit(1);
    }
""")
rep("""      // The head is the OTHER run's commit, which is the one the branch — and so the
      // definitions stacked on it — has to be based on.
      updateHead = remote.head ?? "";
""","")
rep("      // A resolver's committed work, or an application","      // Somebody's committed work, or an application")
cut("  // The definitions' half, and it comes before","  const base = defaultBranch(repo);","")
rep("const report: UpdateReport = { plan, overwritten, removed, leftovers, checks, definitions: stacked };","const report: UpdateReport = { plan, overwritten, removed, leftovers, checks, definitionsDiff };")
rep("""  // The one window where no event can start this pull request's check: the release that
  // adds `atomaton-pr-entry.yml`. Asked here, and again after the definitions' merge below,
  // because that merge moves this pull request's head exactly as a push does.
""","""  // The one window where no event can start this pull request's check: the release that
  // adds `atomaton-pr-entry.yml`.
""")
cut("  //\n  // One input is not the verdict's: the definitions","  const decision =","")
rep("""  const definitionsMerge = landDefinitions({ repo, token, parentBranch: branch, stacked });
  // The merge moved this branch's head, so the check this pull request is judged on has to
  // be written again — the app's own push starts it, except in the window below.
  if (definitionsMerge.merged) startValidationIfNoEntryWould(repo, prNumber, branch);
  let merging = false;
  if (!definitionsMerge.landed) {
    log(`#${prNumber} stands unmerged: ${definitionsMerge.why}`);
  } else if (!decision.merge) {""","""  let merging = false;
  if (!decision.merge) {""")
rep("doneComment(plan, prNumber, merging, checks, stacked)","doneComment(plan, prNumber, merging, checks)")
cut("  //\n  // A stacked pull request is the same kind of news","  if (!merging && (plan","")
rep("(plan.localDifferences.length > 0 || !definitionsMerge.landed) &&","plan.localDifferences.length > 0 &&")
rep(""" *
 * Asked twice in a run, for one reason: merging the definitions into the update branch
 * moves this pull request's head exactly as a push does, so in this window the check on the
 * new head has no more of a start than the first one did.""","")
open(p,"w").write(s)
