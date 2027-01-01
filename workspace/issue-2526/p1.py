def sub(p, old, new, count=1):
    s=open(p).read()
    assert s.count(old)==count, (p, old[:80], s.count(old))
    open(p,'w').write(s.replace(old,new))
p='src/domain/work/pr-validation.ts'
sub(p,'''  readonly addressee?: Addressee;
}

/**
 * Who this verdict''','''  readonly addressee?: Addressee;
  /** Present when the request names a second agent for red checks; `undefined` inside when nothing defines it. */
  readonly onRed?: Addressee | undefined;
  /** The request waited for an older commit's checks, so it starts nobody here. */
  readonly staleSha?: string;
}

/**
 * Who this verdict''')
sub(p,'''function notStartedBecause(request: ValidationRequest | undefined): string {
  return request === undefined''','''function notStartedBecause(request: ValidationRequest | undefined): string {
  if (request?.staleSha !== undefined) {
    return `the request on the thread waited for the checks of ${request.staleSha.slice(0, 7)}, and a newer commit has arrived since`;
  }
  return request === undefined''')
sub(p,'''  // The request this validation advances is the only thing it may start anybody for, and
  // it starts the agent it names whether CI is green or red (#2211).
  const next = handTo(request, request?.to === "agent" ? request.addressee : undefined);''','''  // The request this validation advances is the only thing it may start anybody for. Which
  // agent is the sender's own choice: `onRed` where the request names one and the checks did
  // not pass, and otherwise the same agent on green and red (#2211). A broken deliverable
  // leaves no conclusion, and counts as not passed.
  const wanted = request?.onRed !== undefined || (request && "onRed" in request) ? "onRed" : "addressee";
  const chosen = conclusionPassed(conclusion) || wanted === "addressee" ? request?.addressee : request?.onRed;
  const next = handTo(request, request?.to === "agent" ? chosen : undefined);''')
sub(p,'''  const wanted = request?.onRed !== undefined || (request && "onRed" in request) ? "onRed" : "addressee";
  const chosen = conclusionPassed(conclusion) || wanted === "addressee" ? request?.addressee : request?.onRed;''','''  const split = request !== undefined && "onRed" in request;
  const chosen = split && !conclusionPassed(conclusion) ? request?.onRed : request?.addressee;''')
sub(p,'''  if (!normalised) {
    const lead = noConclusionLead(input.ciRunStatus ?? "");
    // A named agent is started whatever CI answered, and reads it for itself (#1872).
    if (handedOn) return { verdict: "no-conclusion", ...next, summary: lead };
    const clause''','''  // A run that never concluded, or was cancelled, judged nothing: neither side of the
  // request applies to it, so a person takes the turn.
  const cancelled = normalised === "cancelled";
  if (!normalised || cancelled) {
    const lead = cancelled ? "CI was cancelled, so it judged nothing." : noConclusionLead(input.ciRunStatus ?? "");
    const clause''')
sub(p,'''    return {
      verdict: "no-conclusion",
      handOver: { lead, clause },''','''    return {
      verdict: cancelled ? "failed" : "no-conclusion",
      handOver: { lead, clause },''')

p='src/entrypoints/machinery/validate-pull-request.ts'
sub(p,'''    ...(addressee === undefined ? {} : { addressee }),
  };
}''','''    ...(addressee === undefined ? {} : { addressee }),
    ...(request.onRed === undefined ? {} : { onRed: addresseeOf(resolve(request.onRed)) }),
  };
}''')
sub(p,'''  const request = requestToStart(
    waiting === undefined ? undefined : validationRequestOf(waiting, resolver),''','''  // A request still waiting for an older commit's checks: nothing will answer it now, so the
  // person is told why, unless something newer is waiting to be started.
  const stale: ValidationRequest | undefined =
    waiting === undefined && asked?.state === "waiting" && asked.when.kind === "checks" && asked.to === "agent"
      ? { claim: { kind: "comment", id: asked.ask }, to: "agent", staleSha: asked.when.sha }
      : undefined;
  const current = requestToStart(
    waiting === undefined ? undefined : validationRequestOf(waiting, resolver),''')
sub(p,'''    latest?.hold ?? { kind: "unreadable" },
  );
  // Degraded''','''    latest?.hold ?? { kind: "unreadable" },
  );
  const request = current ?? stale;
  // Degraded''')

p='src/adapters/actions/ci-run.ts'
sub(p,'''export function findReusableCiRun(runs: CiRun[], workflow: string, headSha: string): RunRef | undefined {''','''export function findReusableCiRun(
  runs: CiRun[],
  workflow: string,
  headSha: string,
  /** Take a failed run as the answer too: the sender has already named who starts on red. */
  adoptFailure = false,
): RunRef | undefined {''')
sub(p,'''    newest(onThisCommit.filter(waitable));
  return run ?''','''    newest(onThisCommit.filter(waitable)) ??
    (adoptFailure ? newest(onThisCommit.filter((candidate) => ciRunJudged(candidate))) : undefined);
  return run ?''')
