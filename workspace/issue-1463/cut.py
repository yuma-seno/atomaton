import sys,re
def cut(path, start_pat, end_pat, keep_end=True, replacement=""):
    s=open(path).read()
    i=s.index(start_pat)
    j=s.index(end_pat,i)
    if not keep_end: j+=len(end_pat)
    s=s[:i]+replacement+s[j:]
    open(path,"w").write(s)
base="/home/runner/work/atomaton/atomaton/src/"
# pr-validation
p=base+"domain/work/pr-validation.ts"
cut(p," * `child-invalid` "," * `dispatch-refused`")
s=open(p).read(); s=s.replace('  | "child-invalid"\n',''); open(p,"w").write(s)
cut(p,"  /**\n   * Ways this pull request is not the definitions pull request","  /**\n   * Why the deliverable check did not run")
cut(p,"  // The child pull request's own history","  const deliverableProblems = input.deliverableProblems")
cut(p,"  // Red, and the update's own red while its definitions are still stacked","  if (handedOn) {\n    return { verdict: \"failed\", ...next")
# validate-pull-request
p=base+"entrypoints/machinery/validate-pull-request.ts"
cut(p,"  // The record the update's machinery wrote on the branch it stacked (#1435)","  // An unknown answer stops the run rather than")
s=open(p).read()
s=s.replace('import { childPullRequestProblems } from "./lib/child-pull-request.ts";\n','').replace('import { isUpdateBranch } from "./lib/update-branch.ts";\n','').replace('import { definitionsPendingOn } from "./lib/definitions-pending.ts";\n','')
s=s.replace(' || childProblems.length > 0','').replace('    childProblems,\n    definitionsPending,\n','').replace('[...machineryProblems, ...deliverableProblems, ...childProblems]','[...machineryProblems, ...deliverableProblems]')
s=s.replace('{ headRefOid?: string; baseRefName?: string; baseRefOid?: string }','{ headRefOid?: string; baseRefName?: string }').replace('["headRefOid", "baseRefName", "baseRefOid"]','["headRefOid", "baseRefName"]').replace('  const baseSha = prRead.known ? (prRead.value.baseRefOid ?? "") : "";\n','')
open(p,"w").write(s)
# expire-checks-wait
p=base+"entrypoints/machinery/expire-checks-wait.ts"
cut(p,"  /**\n   * The still-open pull request this branch's definitions are stacked on","}\n\n/**\n * What the expiry writes for this wait (#961)")
cut(p,"  // The update's own wait while its definitions are still being merged","  const anchor = waitAnchor(")
s=open(p).read()
s=s.replace('import { definitionsPendingOn } from "./lib/definitions-pending.ts";\n','').replace('import { isUpdateBranch } from "./lib/update-branch.ts";\n','').replace('    definitionsPending,\n','')
open(p,"w").write(s)
# patrol-turns
p=base+"entrypoints/machinery/patrol-turns.ts"
cut(p,"  // An update branch whose definitions are still on a stacked pull request (#1437)","  const standing = threadStandingOn(")
s=open(p).read(); s=s.replace('import { definitionsPendingOnPullRequest } from "./lib/definitions-pending.ts";\n',''); open(p,"w").write(s)
