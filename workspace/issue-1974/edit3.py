import re,sys
def sub(path, old, new, count=1):
    s=open(path).read()
    n=s.count(old)
    if n!=count: sys.exit(f"{path}: expected {count} of {old[:80]!r}, got {n}")
    open(path,'w').write(s.replace(old,new))
p='adapters/actions/dispatch.ts'

# claim verification returns the read the dispatch goes by
sub(p,'function verifyClaim(d: RunnerDispatch, claim: RequestClaim): "superseded" | "unidentified" | undefined {',
'function verifyClaim(d: RunnerDispatch, claim: RequestClaim): "superseded" | "unidentified" | Fresh<NodeRef> {')
sub(p,'function verifyCommentClaim(d: RunnerDispatch, askId: number): "superseded" | undefined {','function verifyCommentClaim(d: RunnerDispatch, askId: number): "superseded" | Fresh<NodeRef> {')
sub(p,'''  let read:
    | { superseded: ReturnType<typeof isAskSuperseded>["superseded"]; probeVisible: boolean | undefined }
    | undefined;''','''  let read: ReturnType<typeof restandAskState> | undefined;''')
sub(p,'read = isAskSuperseded(repoPath,','read = restandAskState(repoPath,')
sub(p,'if (why === undefined) return undefined;\n  log(\n    `${d.context}: the ask this','if (why === undefined) return read;\n  log(\n    `${d.context}: the ask this')
sub(p,'function verifyBodyClaim(d: RunnerDispatch, claim: { kind: "body"; agent: string }): "superseded" | "unidentified" | undefined {',
'function verifyBodyClaim(d: RunnerDispatch, claim: { kind: "body"; agent: string }): "superseded" | "unidentified" | Fresh<NodeRef> {')
sub(p,'let read: ReturnType<typeof readThreadRequest>;','let read: ReturnType<typeof restandThreadRequest>;')
sub(p,'read = readThreadRequest(repo, d.number);','read = restandThreadRequest(repo, d.number);')
sub(p,'if (read.hold.kind === "free" || read.hold.kind === "parked") return undefined;','if (read.hold.kind === "free" || read.hold.kind === "parked") return read;')

# startRun takes the read it is started on, and aims at that node
sub(p,'function startRun(d: RunnerDispatch, args: string[]): StartRun {','function startRun(seen: Fresh<NodeRef>, d: RunnerDispatch, ask: number | string | undefined): StartRun {')
s=open(p).read()
a=s.index('  const args = [\n    ...(d.repo ? ["--repo", d.repo] : []),')
b=s.index('  const start = startRun(d, args);')
args=s[a:b]
s=s[:a]+s[b:]
args=args.replace('`number=${d.number}`','`number=${seen.number}`')
anchor='  let maybeStarted = false;\n  const result = dispatchWorkflowRetrying'
assert s.count(anchor)==1
s=s.replace(anchor,'  let maybeStarted = false;\n'+args+'  const result = dispatchWorkflowRetrying')
open(p,'w').write(s)
sub(p,'const start = startRun(d, args);','const start = startRun(seen, d, ask);')

# the runner
sub(p,'const chain = readStartChain(repoOf(d), target);','const started = restandStartChain(repoOf(d), target);\n  const { chain } = started;')
sub(p,'return refuseClosedTarget(d, { known: false, why: verdict.why }, undefined, commandedByPerson);','return refuseClosedTarget(d, started, { known: false, why: verdict.why }, undefined, commandedByPerson);')
sub(p,'return refuseClosedTarget(d, state, verdict, commandedByPerson);','return refuseClosedTarget(d, started, state, verdict, commandedByPerson);')
sub(p,'refuseWhileChildrenWork(d, chain, commandedByPerson, readLinks);','refuseWhileChildrenWork(d, started, commandedByPerson, readLinks);')
sub(p,'return refuseBusyTarget(d, under, commandedByPerson);','return refuseBusyTarget(d, started, under, commandedByPerson);')
sub(p,'''  let markerId: string | undefined;
  if (d.claim !== undefined) {''','''  let markerId: string | undefined;
  let seen: Fresh<NodeRef>;
  if (d.claim !== undefined) {''')
sub(p,'''    const refusal = verifyClaim(d, d.claim);
    if (refusal !== undefined) return refusal;
    markerId = postDispatchMarker(d);''','''    const verified = verifyClaim(d, d.claim);
    if (typeof verified === "string") return verified;
    seen = verified;
    markerId = postDispatchMarker(seen, d);''')
sub(p,'''    markerId = provided === "" ? postDispatchMarker(d) : provided;
    const refusal = refuseOutstandingRequest(d, markerId, provided === "");
    if (refusal !== undefined) return refusal;
    ask''','''    markerId = provided === "" ? postDispatchMarker(started, d) : provided;
    const checked = refuseOutstandingRequest(d, markerId, provided === "", started);
    if (typeof checked === "string") return checked;
    seen = checked;
    ask''')

# sub-issues still working
sub(p,'''  chain: readonly ChainNode[],
  commandedByPerson: boolean,
  readLinks: ReturnType<typeof issueLinksOnce>,
): DispatchOutcome | undefined {''','''  seen: ReturnType<typeof restandStartChain>,
  commandedByPerson: boolean,
  readLinks: ReturnType<typeof issueLinksOnce>,
): DispatchOutcome | undefined {
  const { chain } = seen;''')
sub(p,'return refuseClosedTarget(d, { known: false, why }, undefined, false);','return refuseClosedTarget(d, seen, { known: false, why }, undefined, false);')
sub(p,'gh("api", "--method", "DELETE", `repos/${repoOf(d)}/issues/comments/${d.markerCommentId}`);','deleteCommentFromView(seen, d.markerCommentId);')

# the handover record
sub(p,'function settleHandover(d: RunnerDispatch, ending: RefusalEnding): WrapUp | undefined {','function settleHandover(d: RunnerDispatch, ending: RefusalEnding): { seen: Fresh<NodeRef>; wrapUp: WrapUp } | undefined {')
sub(p,'''  try {
    return wrapUpHandover({''','''  try {
    const seen = restandThread(repoOf(d), d.number);
    const wrapUp = wrapUpHandover({''')
sub(p,'bodies: listComments(repoOf(d), d.number).map(','bodies: seen.comments.map(')
sub(p,'''      taker: { read: true, finished: true },
    });
  } catch (e) {''','''      taker: { read: true, finished: true },
    });
    return { seen, wrapUp };
  } catch (e) {''')
sub(p,'const settlement = settleHandover(d, ending);','const settled = settleHandover(d, ending);\n  const settlement = settled?.wrapUp;')
sub(p,'''  const body = settlement?.write === true ? handoverRecordBody(settlement.record, notice) : withLLMContext("exclude", notice);
  gh("issue", "comment", String(d.number), ...(d.repo ? ["--repo", d.repo] : []), "--body", body);''','''  if (settled?.wrapUp.write === true) {
    postRefusal(settled.seen, d, handoverRecordBody(settled.wrapUp.record, notice));
  } else {
    // No record to write, so no view decides this one: it reports that the call failed.
    gh("issue", "comment", String(d.number), ...(d.repo ? ["--repo", d.repo] : []), "--body", withLLMContext("exclude", notice));
  }''')

s=open(p).read()
s=s.replace('import { readStartChain } from "../../adapters/github/start-chain.ts";','import { restandStartChain } from "../../adapters/github/start-chain.ts";\nimport type { Fresh, NodeRef } from "../../adapters/github/fresh.ts";\nimport { commentFromViewWithId, deleteCommentFromView, updateCommentFromView } from "../../adapters/github/comments.ts";')
open(p,'w').write(s)
