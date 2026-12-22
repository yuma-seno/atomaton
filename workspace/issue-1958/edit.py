import re,os
def sub(p,a,b,c=1):
    s=open(p).read()
    assert s.count(a)==c,(p,a[:60],s.count(a))
    open(p,'w').write(s.replace(a,b))
def span(p,start,end,new):
    s=open(p).read()
    i=s.index(start); j=s.index(end,i)
    open(p,'w').write(s[:i]+new+s[j:])

p='src/entrypoints/machinery/dispatch-new-tags.ts'
span(p,' * ## It waits, so green means published',' * ## Why this is a job of its own',
''' * ## It does not wait
 *
 * Green means GitHub accepted every dispatch, not that anything was published. A tag
 * deployment that fails turns its own `Atomaton Deploy tag …` run red. Waiting for it
 * here only held a runner to repeat that verdict: no job in this workflow needs this
 * one. A dispatch GitHub accepts but never turns into a run goes undetected.
 *
''')
span(p,'/**\n * The evidence behind','function main(): void {','')
sub(p,'import { runWaitOptions, waitForRunCompletion, type RunWaitOutcome } from "../../adapters/github/workflow-runs.ts";\n','')
s=open(p).read(); i=s.index('  const wait = runWaitOptions();'); j=s.index('  if (failed > 0) process.exit(1);')
s=s[:i]+'''  let failed = 0;
  for (const tag of added) {
    if (!dispatchTagDeploy(repo, tag)) {
      failed += 1;
      console.error(`::error::Could not start a deployment for the new tag ${tag}.`);
      continue;
    }
    console.error(`Started a deployment for the new tag ${tag}.`);
  }
'''+s[j:]
open(p,'w').write(s)

p='src/adapters/actions/dispatch-targets.ts'
sub(p,'import { runWaitOptions, waitForDispatchRunNamed, type WorkflowRun } from "../../adapters/github/workflow-runs.ts";\n','')
s=open(p).read()
i=s.index('/**\n * Deploy a tag one of this run'); j=s.index('/**\n * Start the deployment for a push that no workflow')
s=s[:i]+'''/**
 * Deploy a tag one of this run's deployments just created.
 *
 * The same hole as `dispatchCd`, one event along: a deployment that cuts a release
 * creates its tag with GITHUB_TOKEN, so no `push` arrives for it and `on_tag` never
 * fires. See `scripts/dispatch-new-tags.ts` for how a run knows which tags are new,
 * and why the dispatching is a job of its own.
 *
 * `repo` is required rather than optional: the only caller runs in a job checked out
 * for the scripts, not for the repository being deployed.
 */
export function dispatchTagDeploy(repo: string, tag: string): boolean {
  const ref = `refs/tags/${tag}`;
  // `inputs`: this runs inside the deployment run, on the release the default branch has
  // applied, so the workflow that receives it is the one that declares them.
  const { workflow, args } = deployDispatch("tag", ref, { repo, form: "inputs" });
  return dispatchWorkflow(`dispatchTagDeploy: ${tag}`, workflow, args, log);
}

'''+s[j:]
open(p,'w').write(s)
os.remove('src/adapters/github/workflow-runs.ts'); os.remove('src/adapters/github/workflow-runs.test.ts')
sub('tests/contract/run-title-sites.test.ts','  "src/adapters/github/workflow-runs.ts": "finds a Check or Deploy run by title",\n','')

p='src/domain/delivery/wave-plan.ts'
span(p,'/** The same for a deployment list: one default deployment, one wave. */','/**\n * Why this plan cannot be waited for','')
sub(p,''' * The validation's CI wait and the deploy's tag dispatch both wait on a whole plan, and
 * a ceiling''',''' * The validation's CI wait waits on a whole check plan (nothing waits on a deployment's),
 * and a ceiling''')

p='src/domain/delivery/declared-jobs.ts'
sub(p,'''  /** The labels an entry without its own `runs_on`''','''  /**
   * Whether one job waits for this list's whole plan, so the plan has to fit inside what
   * a job can last.
   */
  readonly waitedFor?: boolean;
  /** The labels an entry without its own `runs_on`''')
sub(p,'const wait = waitProblem(jobs);','const wait = rules.waitedFor ? waitProblem(jobs) : "";')
sub('src/domain/delivery/check-jobs.ts','  defaultTimeoutMinutes: DEFAULT_CHECK_TIMEOUT_MINUTES,\n','  defaultTimeoutMinutes: DEFAULT_CHECK_TIMEOUT_MINUTES,\n  waitedFor: true,\n')

p='src/entrypoints/machinery/plan-deploy.ts'
span(p,'/**\n * Publish what a job waiting on a deployment run must allow','function ' if False else 'function publishWait(','')
s=open(p).read(); i=s.index('function publishWait('); j=s.index('\n}\n',i)+3
s=s[:i]+s[j:].lstrip('\n'); open(p,'w').write(s)
sub(p,'  publishWait(jobs);\n','')
sub(p,'import { waitAttempts, waitFor } from "../../domain/delivery/wave-plan.ts";\n','')

p='src/workflows/atomaton-deploy.wac.ts'
sub(p,'  DEFAULT_DEPLOY_WAIT_MINUTES,\n','')
sub(p,'  waitAttempts,\n','')
s=open(p).read()
i=s.index(' * `wait_minutes` is `DEFAULT_DEPLOY_WAIT_MINUTES`'); j=s.index(' */',i)
s=s[:i].rstrip(' *\n')+'\n'+s[j:]
i=s.index('    fixed: {'); j=s.index('    },\n',i)+7
s=s[:i]+s[j:]
s=re.sub(r'\n[^\n]*echo \\"wait_(minutes|attempts)=[^\n]*','',s) if False else re.sub(r'\n[^\n]*`  echo "wait_(?:minutes|attempts)=[^\n]*','',s)
s=re.sub(r'\n\s*wait_(minutes|attempts): [^\n]*','',s)
i=s.index(' * Start a deploy run for each tag the deployments above created, and wait for it.')
s=s.replace(' * Start a deploy run for each tag the deployments above created, and wait for it.',' * Start a deploy run for each tag the deployments above created.')
i=s.index(' * It also waits for the dispatched run to finish'); j=s.index(' * Skipped when `tags_before` is empty',i)
s=s[:i]+''' * It does not wait for the runs it starts: see the script.
 *
'''+s[j:]
i=s.index('    // Exactly what the deployment the wait is for may last.'); j=s.index('    // The one job here that may start a workflow',i)
s=s[:i]+'''    // A tag listing and one dispatch per new tag.
    "timeout-minutes": 10,
'''+s[j:]
i=s.index('        // The script\'s own poll budget'); j=s.index('        // Read from here rather than passed as an argument',i)
s=s[:i]+s[j:]
sub_a='''  // found again: every run of this workflow records the default branch as its head,
  // so `dispatchTagDeploy` -- which waits for the deployment it started -- has the
  // name to match on and nothing else. The ref is last, and matches from the end.
'''
new='''  // told apart: every run of this workflow records the default branch as its head,
  // whatever ref it deploys.
'''
assert sub_a in s
s=s.replace(sub_a,new)
open(p,'w').write(s)
