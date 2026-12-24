import re
def sub(p, old, new, count=1):
    s=open(p).read()
    assert s.count(old)>=1, (p,old)
    s=s.replace(old,new,count)
    open(p,'w').write(s)

p='src/adapters/github/link-history.ts'
sub(p,'    number title state stateReason\n    labels','    number title state stateReason closedAt\n    labels')
sub(p,'  stateReason?: string | null;\n  labels: readonly string[];','  stateReason?: string | null;\n  closedAt?: string | null;\n  labels: readonly string[];')
sub(p,'  stateReason?: string | null;\n  labels?: { nodes','  stateReason?: string | null;\n  closedAt?: string | null;\n  labels?: { nodes')
sub(p,'      stateReason: raw.stateReason,\n','      stateReason: raw.stateReason,\n      closedAt: raw.closedAt,\n')

p='src/adapters/github/issue-links.ts'
sub(p,'nodes { number title state merged body }','nodes { number title state merged mergedAt body }')
sub(p,'... on PullRequest { number title state merged body }','... on PullRequest { number title state merged mergedAt body }')
sub(p,'  merged: boolean;\n  body: string;','  merged: boolean;\n  mergedAt?: string | null;\n  body: string;')
sub(p,'return { ...normalise(node.facts), labels: node.facts.labels, startedAt: node.startedAt };','''return {
    ...normalise(node.facts),
    labels: node.facts.labels,
    startedAt: node.startedAt,
    closedAt: node.facts.closedAt ?? undefined,
  };''')
sub(p,'state: saysOpen(node.state) ? "open" : pullRequestOutcome(Boolean(node.merged)),\n','state: saysOpen(node.state) ? "open" : pullRequestOutcome(Boolean(node.merged)),\n    mergedAt: node.mergedAt ?? undefined,\n')

p='src/domain/work/issue-links.ts'
sub(p,'''  readonly startedAt?: string;
}

export type LinkedPr = LinkedIssue;''','''  readonly startedAt?: string;
  /** ISO-8601 time it was closed; absent while it is open. */
  readonly closedAt?: string;
}

export interface LinkedPr extends LinkedIssue {
  /** ISO-8601 time it merged; absent when it did not. */
  readonly mergedAt?: string;
}''')

p='src/adapters/aggregation.ts'
sub(p,'''function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

''','')
sub(p,'''  continuesChain?: boolean;
}
''','''  continuesChain?: boolean;
  /**
   * The patrol is the caller, and it comes back: nothing is said to be beyond retry, and a
   * marker whose dispatch failed stays. Standing, it is a request the patrol's own restart
   * rules retry, count and hand to a person; taken back, the next pass would post the same
   * failure notice again, with no limit.
   */
  fromPatrol?: boolean;
}
''')
sub(p,'export async function dispatchOrchestratorIfReady(opts: DispatchGateOptions): Promise<DispatchGateResult> {','export function dispatchOrchestratorIfReady(opts: DispatchGateOptions): DispatchGateResult {')
sub(p,'await sleep(2000 * attempt);','Bun.sleepSync(2000 * attempt);')
sub(p,'if (result.kind !== "undetermined") return result;\n  const body','if (result.kind !== "undetermined" || opts.fromPatrol) return result;\n  const body')
