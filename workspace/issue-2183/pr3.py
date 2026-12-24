def sub(p,old,new):
    s=open(p).read()
    assert s.count(old)==1,(p,old,s.count(old))
    open(p,'w').write(s.replace(old,new))
S='src/domain/delivery/shipped-workflows.ts'
sub(S,'/** The update machinery, started by','''/**
 * The approval merge queue of one base branch (#2190). Nothing on GitHub tells it that an
 * approved head got its verdict, so validation starts it by name.
 */
export const MERGE_QUEUE_WORKFLOW = dispatchableWorkflow("atomaton-merge-queue.yml");

/** The update machinery, started by''')
D='src/adapters/actions/dispatch-targets.ts'
sub(D,' * | `dispatchIssueClosed` |',' * | `dispatchMergeQueue` | `check_run.completed`, which GitHub does not deliver for the check runs validation writes with its own token |\n * | `dispatchIssueClosed` |')
sub(D,'/**\n * `!upgrade` is a comment command','''/** Walk the queue of `base`, after an approved head got its verdict. */
export function dispatchMergeQueue(repo: string, base: string): boolean {
  return dispatchWorkflow(
    `dispatchMergeQueue: walking the merge queue of ${base}`,
    MERGE_QUEUE_WORKFLOW,
    ["--repo", repo, "-f", `base=${base}`],
    log,
  );
}

/**
 * `!upgrade` is a comment command''') if False else None
s=open(D).read()
i=s.index('export function dispatchUpdate(')
i=s.rindex('\n/**',0,i)+1
s=s[:i]+'''/** Walk the queue of `base`, after an approved head got its verdict. */
export function dispatchMergeQueue(repo: string, base: string): boolean {
  return dispatchWorkflow(
    `dispatchMergeQueue: walking the merge queue of ${base}`,
    MERGE_QUEUE_WORKFLOW,
    ["--repo", repo, "-f", `base=${base}`],
    log,
  );
}

'''+s[i:]
s=s.replace('UPDATE_WORKFLOW,','UPDATE_WORKFLOW,\n  MERGE_QUEUE_WORKFLOW,',1)
open(D,'w').write(s)

P='src/entrypoints/machinery/lib/merge-queue-ports.ts'
s=open(P).read()
s+='''
/**
 * Whether the queue holds `head`: an approval on it that still counts. False when that
 * cannot be read, so the caller carries on as it would without a queue.
 */
export function queueHolds(repo: string, number: number, base: string, head: string): boolean {
  const ports = githubQueuePorts(repo, APPROVAL_CONTEXT);
  try {
    const statuses = ports.statuses(head);
    if (statuses === undefined) return false;
    // The thread is only read for a head that carries an approval at all.
    if (approvalOn(statuses, { base, turnTakenAt: undefined }) === undefined) return false;
    return approvalOn(statuses, { base, turnTakenAt: ports.turnTakenAt(number) }) !== undefined;
  } catch (error) {
    console.error(`could not read the approval of #${number}: ${(error as Error).message}`);
    return false;
  }
}
'''
s=s.replace('import type { OpenPull, QueuePorts }','import { APPROVAL_CONTEXT, approvalOn } from "../../../domain/delivery/merge-queue.ts";\nimport type { OpenPull, QueuePorts }')
open(P,'w').write(s)

W='src/workflows/atomaton-validate-pr.wac.ts'
sub(W,'      permissions: { ...ATOMATON_WORKFLOW_PERMISSIONS, checks: "write" },\n      outputs:','''      // `statuses: read` for the approval on the head (#2190). Never `write` here.
      permissions: { ...ATOMATON_WORKFLOW_PERMISSIONS, checks: "write", statuses: "read" },
      outputs:''')
