import re,sys
p="src/entrypoints/machinery/patrol-turns.ts"
s=open(p).read()
def rep(a,b):
    global s
    assert s.count(a)==1,(a,s.count(a))
    s=s.replace(a,b)
# doc hunk
a=s.index("<<<<<<< HEAD\n *   nothing running on its head")
b=s.index(">>>>>>> refs/remotes/origin/main\n",a)+len(">>>>>>> refs/remotes/origin/main\n")
s=s[:a]+""" *   nothing running on its head: that is a validation whose result never arrived, and the
 *   patrol starts it again (`patrolUnvalidatedHead`), and so it does a validation that
 *   stopped to wait for CI and was not resumed (`patrolParkedValidation`).
"""+s[b:]
# body hunk
a=s.index("<<<<<<< HEAD\n  // A concluded head behind")
b=s.index(">>>>>>> refs/remotes/origin/main\n",a)+len(">>>>>>> refs/remotes/origin/main\n")
s=s[:a]+"  const entryFailure = startupFailedEntryRun(repo, branch);\n"+s[b:]
rep("""  return restartValidation(repo, number, standing, refs.headRefName, { head: refs.headRefOid });
}""","""  // A concluded head behind its mirror has nothing to wait for.
  const running =
    !(concluded && mirrorBehind) &&
    (pullRequest.activeRuns.length > 0 || pullRequest.checks.some((check) => check.standing === "pending"));
  const overdue = running && Date.now() - since >= PATROL_STALL_MS;
  if (running && !overdue) {
    log(`#${number}: something is still running on the head commit, so no validation is restarted`);
    return undefined;
  }

  return restartValidation(repo, number, standing, refs.headRefName, { head: refs.headRefOid }, overdue);
}""")
rep("""  options: { head: string; ciRun?: number; ask?: string; askedByPerson?: boolean },
): Verdict | undefined {""","""  options: { head: string; ciRun?: number; ask?: string; askedByPerson?: boolean },
  /** CI on the head is unfinished past the stall limit, so a person is told without a restart. */
  overdue = false,
): Verdict | undefined {""")
open(p,"w").write(s)
