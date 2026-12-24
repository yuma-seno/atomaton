import re
def edit(p, a, b, n=1):
    s=open(p).read()
    assert s.count(a)==n,(p,a,s.count(a))
    open(p,'w').write(s.replace(a,b))
p='src/domain/work/pr-validation.ts'
edit(p,'''  /** The ending comment that made the request: what the dispatch claims. */
  readonly ask: number;
''','''  /** What made the request, and what the dispatch claims: a comment, or the node's body. */
  readonly claim: RequestClaim;
''')
edit(p,'''claim: { kind: "comment", id: request.ask } } };
}
''','''claim: request.claim } };
}

/**
 * The one request a verdict starts.
 *
 * `recorded` is the request the machinery wrote on the thread. A `/<agent>` line a person or
 * the pull request's body wrote is in no record, so it arrives as `written`: it is taken when
 * there is no record, or when it is a comment newer than the record. `written` counts only
 * while the thread has not moved past it (`hold`): a line older than a hand-back was overruled
 * by it, and one under a working run is that run's to answer.
 */
export function requestToStart(
  recorded: ValidationRequest | undefined,
  written: ResolvedRequest | undefined,
  hold: ThreadHold,
): ValidationRequest | undefined {
  if (written === undefined || (hold.kind !== "free" && hold.kind !== "parked")) return recorded;
  const newer =
    recorded === undefined ||
    (written.claim.kind === "comment" && recorded.claim.kind === "comment" && written.claim.id > recorded.claim.id);
  return newer ? { claim: written.claim, to: "agent", addressee: written.agent } : recorded;
}
''')
edit(p,'import type { RequestClaim } from "./thread.ts";','import type { RequestClaim, ResolvedRequest, ThreadHold } from "./thread.ts";')
edit(p,''' * (`waitingForChecks`): whatever CI answered — green, red or nothing — it starts the agent
 * the request names. With no such request -- none at all, one for another commit, or one already handed over or given back -- nothing is
 * dispatched, and nothing is posted on the verdict either.
''',''' * (`waitingForChecks`), or for a `/<agent>` line nothing has answered yet (`requestToStart`):
 * whatever CI answered — green, red or nothing — it starts the agent the request names. With
 * no such request nothing is dispatched.
''')
p='src/entrypoints/machinery/validate-pull-request.ts'
edit(p,'''  return {
    ask: request.ask,
    to: request.to,''','''  return {
    claim: { kind: "comment", id: request.ask },
    to: request.to,''')
edit(p,'''  // Degraded rather than fatal, unlike the reads above: by this point CI has run and the
  // verdict is mostly decided, and an empty read only means''','''  // The `/<agent>` line a person or the body wrote, which no record carries.
  let written: ThreadRequest | undefined;
  try {
    written = latestRequestOn(repo, values.number ?? "", resolver);
  } catch (e) {
    log(`could not read the thread for a command this verdict would start: ${(e as Error).message}`);
  }
  const request = requestToStart(
    waiting === undefined ? undefined : validationRequestOf(waiting, resolver),
    written?.newestRequest,
    written?.hold ?? { kind: "unreadable" },
  );
  // Degraded rather than fatal, unlike the reads above: by this point CI has run and the
  // verdict is mostly decided, and an empty read only means''')
edit(p,'''    ...(waiting === undefined ? {} : { request: validationRequestOf(waiting, resolver) }),
''','''    ...(request === undefined ? {} : { request }),
''')
edit(p,'import { listComments } from "../../adapters/github/thread.ts";','import { latestRequestOn, listComments, type ThreadRequest } from "../../adapters/github/thread.ts";')
edit(p,'  handsToPerson,\n','  handsToPerson,\n  requestToStart,\n')
p='src/domain/work/pr-validation.test.ts'
s=open(p).read()
s=s.replace('  ask: 1,\n','  claim: { kind: "comment", id: 1 },\n',1)
s=re.sub(r'\{ ask: (\d+), ',r'{ claim: { kind: "comment", id: \1 }, ',s)
open(p,'w').write(s)
