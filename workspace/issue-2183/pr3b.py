def sub(p,old,new):
    s=open(p).read()
    assert s.count(old)==1,(p,old,s.count(old))
    open(p,'w').write(s.replace(old,new))
F='src/entrypoints/machinery/validate-pull-request.ts'
sub(F,'UPDATE_WORKFLOW,\n  MERGE_QUEUE_WORKFLOW, type','UPDATE_WORKFLOW, type') if 'UPDATE_WORKFLOW,\n  MERGE_QUEUE_WORKFLOW, type' in open(F).read() else None
sub(F,'  let outcome = decideValidationOutcome(decisionInput);\n  if (outcome.repair !== undefined) {','''  // A head the merge queue holds (#2190): the queue decides what follows, on green and on
  // red, so this run starts nobody and lifts no wait. A person's command still gets its own
  // answer, and a verdict with no conclusion is nothing the queue can act on.
  const queued =
    conclusion !== "" &&
    !isTrue(values["asked-by-person"]) &&
    queueHolds(repo, Number(values.number), baseRef, headSha);
  let outcome = decideValidationOutcome(decisionInput);
  if (outcome.repair !== undefined && !queued) {''')
sub(F,'  if (autoMerge) {\n    const { next','  if (autoMerge || queued) {\n    const { next')
sub(F,'    owedToPerson(outcome, hold) && hold.kind === "parked"','    !queued && owedToPerson(outcome, hold) && hold.kind === "parked"')
sub(F,'''  const brief =
    outcome.handOver === undefined
      ? outcome.summary''','''  const brief = queued
    ? "CI did not pass on an approved head. The merge queue decides what happens next."
    : outcome.handOver === undefined
      ? outcome.summary''')
sub(F,'  writeStepOutput({\n    next_agent: outcome.next','''  // Last, because the queue reads the check runs and the holds written above.
  const queueNotStarted = queued && !dispatchMergeQueue(repo, baseRef);

  writeStepOutput({
    next_agent: outcome.next''')
sub(F,'    hand_to_person: !autoMerge && handsToPerson(outcome, hold),','    hand_to_person: queueNotStarted || (!autoMerge && !queued && handsToPerson(outcome, hold)),')
s=open(F).read()
s=s.replace('import { resolveNotify } from "../../adapters/github/notify.ts";\n','import { resolveNotify } from "../../adapters/github/notify.ts";\nimport { queueHolds } from "./lib/merge-queue-ports.ts";\n',1)
open(F,'w').write(s)
