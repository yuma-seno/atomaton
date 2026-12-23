import re
def resolve(path, choices):
    s=open(path).read()
    pat=re.compile(r"<<<<<<< HEAD\n(.*?)=======\n(.*?)>>>>>>> refs/remotes/origin/main\n",re.S)
    ms=list(pat.finditer(s))
    assert len(ms)==len(choices),(path,len(ms))
    it=iter(choices)
    def f(m):
        c=next(it)
        return m[1] if c=="ours" else m[2] if c=="theirs" else c
    open(path,"w").write(pat.sub(f,s))
doc=""" *   - no standing hold, and no validation's verdict on the head (`headVerdictWritten`),
 *     whatever CI did there, or the verdict's mirror disagreeing with CI's run (a Re-run);
 *   - nothing is still running on the head commit. CI that runs past `PATROL_STALL_MS` is
 *     a person's to look at.
"""
body="""  // Not `headStarted`: a validation cancelled after CI started leaves CI's checks green and
  // everything it does besides CI undone (#2203). A standing hold is restarted even over a
  // verdict: it says one was asked for and has not reported.
  const newestEvent = newestEventEntry(standing.comments, readers);
  const held = newestEvent !== undefined && readers.isMachineryHold(newestEvent.body);
  // A person's Re-run of CI changes nothing on the head but leaves the mirror behind.
  const mirrorBehind = pullRequest.checks.some((check) => check.stale);
  if (!pullRequest.isOpen || (!held && headVerdictWritten && !mirrorBehind)) {
    // Not an unvalidated head: the ordinary judgement (a standing handoff) is still owed.
    log(`#${number}: the head already carries a validation's verdict or the pull request is closed, so no validation is restarted`);
    return undefined;
  }

  // A push that just moved the head has not had its window yet. Without a standing hold
  // nothing dates the wait but the pull request's creation, which a later push does not move.
  let since = startedAt;
  if (!held) {
"""
resolve("src/entrypoints/machinery/patrol-turns.ts",["theirs","theirs","theirs",doc,body,"ours"])
