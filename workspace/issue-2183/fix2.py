def sub(p,old,new):
    s=open(p).read()
    assert s.count(old)==1,(p,old,s.count(old))
    open(p,'w').write(s.replace(old,new))
def cut(p,start,end,new=''):
    s=open(p).read()
    a=s.index(start); b=s.index(end)
    open(p,'w').write(s[:a]+new+s[b:])

W='src/workflows/atomaton-merge-queue.wac.ts'
s=open(W).read()
a=s.index('// The approval merge queue'); b=s.index('const advanceStep')
s=s[:a]+'''// The approval merge queue (#2190): walks the queue of one base branch. Nothing starts it yet.
//
// Holds `statuses: write`, as only the release and update workflows do besides: the approval is
// a commit status, and the workflow token's login is what tells it from a forged one.
//
// No job here records a first approval. Every agent run dispatches as the same login, so a
// dispatched job cannot tell a reviewer from any other agent.

'''+s[b:]
s=s.replace('${{ needs.record.outputs.base || inputs.base }}','${{ inputs.base }}')
a=s.index('    ghCalls: "data-branch",'); b=s.index('    "runs-on"',a)
s=s[:a]+'    ghCalls: "data-branch",\n'+s[b:]
a=s.index('      inputs: {'); b=s.index('  permissions: { contents: "write"')
s=s[:a]+'''      inputs: {
        base: { description: "Base branch whose queue to advance.", required: true, type: "string" },
      },
    },
  },
'''+s[b:]
s=s.replace('}).addJobs([record, advance]);','}).addJobs([advance]);')
s=s.replace('import { DefinedJob, JobCondition, ','import { DefinedJob, ')
s=s.replace(', SCRIPT_JOB_TIMEOUT_MINUTES, TypedOutputsStep',', TypedOutputsStep')
open(W,'w').write(s)

M='src/entrypoints/machinery/merge-queue.ts'
sub(M,''' * merge-queue.ts — the two jobs of `atomaton-merge-queue.yml` (#2190).
 *
 *   record   write the approval status on the head a reviewer read
 *   advance  walk the queue of one base branch until it is empty or has to wait
''',''' * merge-queue.ts — the job of `atomaton-merge-queue.yml` (#2190): walk the queue of one
 * base branch until it is empty or has to wait.
''')
sub(M,'import { writeStepOutput } from "./lib/step-output.ts";\n','')
sub(M,'defineScript<{ job: string; repo: string; number?: string; sha?: string; base?: string }>','defineScript<{ repo: string; base: string }>')
sub(M,'  pull(number: number): OpenPull;\n','')
cut(M,'export function record(','export async function advance(')
sub(M,'''  const why = attempt.blockers''','''  // Merged or closed since the queue was read, by an overlapping run or a person.
  if (attempt.blockers.some((b) => b.kind === "not-open")) return true;
  const why = attempt.blockers''')
s=open(M).read()
a=s.index('async function main()'); b=s.index('if (import.meta.main)')
s=s[:a]+'''async function main(): Promise<void> {
  const { values } = parseArgs({ options: { repo: { type: "string" }, base: { type: "string" } } });
  if (!values.repo || !values.base) throw new Error("usage: merge-queue.ts --repo OWNER/REPO --base BRANCH");
  const { githubQueuePorts } = await import("./lib/merge-queue-ports.ts");
  await advance(githubQueuePorts(values.repo, APPROVAL_CONTEXT), values.base);
}

'''+s[b:]
open(M,'w').write(s)
sub(W,'{ job: "advance", repo:','{ repo:')

P='src/entrypoints/machinery/lib/merge-queue-ports.ts'
cut(P,'    pull: (number) => {','    openPulls: (base) => {')
sub(P,'import { readPullRequestObject } from "../../../adapters/github/pull-request.ts";\n','')

T='src/entrypoints/machinery/merge-queue.test.ts'
sub(T,'import { advance, record, type','import { advance, type')
sub(T,'    pull: (n) => pulls.get(n)!,\n','')
sub(T,'''    merge: (n) => {
      const kinds''','''    merge: (n) => {
      const kinds: BlockerKind[] | undefined = pulls.get(n)!.state === "open" ? blockers[n] : ["not-open"];''')
sub(T,' = blockers[n];\n      if (kinds)','\n      if (kinds)') if False else None
s=open(T).read()
s=s.replace('["not-open"]; = blockers[n];','["not-open"];')
a=s.index('  test("record writes'); b=s.index('  test("three queued')
s=s[:a]+s[b:]
s=s.replace('  return { ports, log, statuses, claimed };','''  const approvals = new Map([...statuses]);
  /** Leaves only `numbers` approved; `approve` gives one its approval back. */
  const approveOnly = (...numbers: number[]) => {
    statuses.clear();
    for (const n of numbers) approve(n);
  };
  const approve = (n: number) => void statuses.set(sha(n), approvals.get(sha(n))!);
  return { ports, log, statuses, claimed, approve, approveOnly };''')
s=s.replace('''  test("a pull request whose turn''','''  test("a run that overlaps one still handling a merge merges nothing twice", async () => {
    const { ports, log } = fake(3);
    let release = () => {};
    const held = new Promise<void>((resolve) => (release = resolve));
    const afterMerge = ports.afterMerge;
    ports.afterMerge = async (n) => {
      if (n === 1) await held;
      await afterMerge(n);
    };
    const first = advance(ports, "main");
    await advance(ports, "main");
    release();
    await first;
    expect(log).toEqual(["merge 1", "merge 2", "after 2", "merge 3", "after 3", "after 1"]);
  });

  test("a run holding a queue read before another run merged it ends quietly", async () => {
    const { ports, log, statuses } = fake(3);
    const before = ports.openPulls("main");
    await advance(ports, "main");
    log.length = 0;
    const read = new Map([...statuses]);
    await advance({ ...ports, openPulls: () => before, statuses: (head) => read.get(head) }, "main");
    expect(log).toEqual([]);
    expect([...statuses]).toEqual([...read]);
  });

  // GitHub keeps one pending run per concurrency group, so of the runs asked for by the
  // second and third approval only the third's happens.
  test("an approval whose own run was cancelled while pending is merged by the run that replaced it", async () => {
    const { ports, log, approve, approveOnly } = fake(3);
    approveOnly(1);
    await advance(ports, "main");
    approve(2);
    approve(3);
    await advance(ports, "main");
    expect(log).toEqual(["merge 1", "after 1", "merge 2", "after 2", "merge 3", "after 3"]);
  });

  test("a pull request whose turn''')
open(T,'w').write(s)
