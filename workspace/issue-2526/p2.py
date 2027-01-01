def sub(p, old, new, count=1):
    s=open(p).read()
    assert s.count(old)==count, (p, old[:80], s.count(old))
    open(p,'w').write(s.replace(old,new))
p='src/entrypoints/machinery/validate-pull-request.ts'
sub(p,'''  ciRunId: number,
): CiWait {''','''  ciRunId: number,
  adoptFailure: boolean,
): CiWait {''')
sub(p,'''findReusableCiRun(listRuns(), workflow, headSha);''','''findReusableCiRun(listRuns(), workflow, headSha, adoptFailure);''')
sub(p,'''          Number((values["ci-run"] ?? "").trim()) || 0,
        );''','''          Number((values["ci-run"] ?? "").trim()) || 0,
          namesRedAgent(repo, values.number ?? "", headSha),
        );''')
sub(p,'''/** Why this run fails; `main` reports it on the pull request. */''','''/**
 * Whether the request waiting for this commit names who starts on red. A red run that
 * finished before the request was written then answers it, and CI is not run again: the
 * sender chose what follows that red, not a second reading of it.
 */
function namesRedAgent(repo: string, number: string, headSha: string): boolean {
  try {
    return waitingForChecks(readRequest(repo, number), headSha)?.onRed !== undefined;
  } catch (e) {
    log(`could not read the thread for the request, so a failed CI run is not reused: ${(e as Error).message}`);
    return false;
  }
}

/** Why this run fails; `main` reports it on the pull request. */''')
sub(p,'''    if (standing.readable && standing.machineryHold !== undefined && standing.newestTurnEvent?.id === standing.machineryHold) {
      const released = commentOnWithIdDetailed(repo, values.number ?? "", holdReleasedRecord());''','''    // A stale request is closed here by name, or every later push would report it again.
    const answers = request === stale && standing.readable && standing.openClaim === undefined ? asked?.ask : undefined;
    const holding =
      standing.readable && standing.machineryHold !== undefined && standing.newestTurnEvent?.id === standing.machineryHold;
    if (holding || answers !== undefined) {
      const released = commentOnWithIdDetailed(repo, values.number ?? "", holdReleasedRecord(answers));''')
sub(p,'''      runLabel,
      owner,
    );
  }

  // The last thing this run does''','''      runLabel,
      owner,
    );
  } else if (request !== undefined && request === stale && outcome.next === undefined) {
    // Green, and the request it would have answered was for an older commit: without a
    // comment nothing on the thread says why the agent it named did not start.
    let owner = "";
    try {
      owner = resolveNotify(repo, Number(values.number));
    } catch (error) {
      log(`WARN could not resolve who to notify: ${(error as Error).message}`);
    }
    reportFailure(repo, values.number ?? "", headSha, runUrl, outcome.summary, [], runLabel, owner);
  }

  // The last thing this run does''')
