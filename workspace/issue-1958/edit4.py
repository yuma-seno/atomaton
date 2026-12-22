def sub(p,a,b,c=1):
    s=open(p).read()
    assert s.count(a)==c,(p,a[:60],s.count(a))
    open(p,'w').write(s.replace(a,b))
def cut(p,start,end,new):
    s=open(p).read(); i=s.index(start); j=s.index(end,i)
    open(p,'w').write(s[:i]+new+s[j:])

p='src/entrypoints/machinery/dispatch-new-tags.test.ts'
sub(p,'import { runWaitOptions } from "../../adapters/github/workflow-runs.ts";\n','')
sub(p,'type FakeGhRule } from','} from') if False else sub(p,'runWithFakeGh, scriptPath, type FakeGhRule }','runWithFakeGh, scriptPath }')
cut(p,'/** What the fake `gh` answers for the run','/**\n * Run with a config of the test','')
cut(p,' *\n * The wait is one attempt',' */\nfunction dispatch(','')
sub(p,'''  config: Record<string, unknown> = {},
  run: FakeRun = successRun(),
)''','''  config: Record<string, unknown> = {},
)''')
sub(p,'''      rules: [
        listing,
        { match: ["run", "list"], stdout: run.list },
        { match: ["run", "view"], stdout: run.view },
        { match: ["workflow", "run"], stdout: "" },
      ],
      env: {
        [TAGS_BEFORE_VAR]: before,
        ATOMATON_RUN_WAIT_ATTEMPTS: "1",
        ATOMATON_RUN_WAIT_INTERVAL_MS: "1",
      },''','''      rules: [listing, { match: ["workflow", "run"], stdout: "" }],
      env: { [TAGS_BEFORE_VAR]: before },''')
cut(p,'/** The polls of the dispatched run','/**\n * The fifth instance','')
cut(p,'  /**\n   * The #507 defect','  /** The ordinary case','''  /**
   * The tag's own run is where a publish succeeds or fails. No job in this workflow
   * needs this one, so reading that run back only held a runner.
   */
  test("it dispatches and ends, never reading the runs it started", () => {
    const r = dispatch("[]", refs("v1.0.0", "v1.1.0"));
    expect(r.status).toBe(0);
    expect(r.ghCalls.filter((call) => call[0] === "run")).toEqual([]);
  });

''')
cut(p,'/**\n * Where the 3 m 31 s came from','describe("parseBefore"','')

p='src/workflows/actions/wave-fallback.test.ts'
s=open(p).read()
s=s.replace('  fixed: { wait_minutes: "75" },\n','')
s=s.replace('    expect(result.outputs.wait_minutes, "and the wait a job reads even when it is skipped").toBe("75");\n','')
s=s.replace(', "wait_minutes=20"];','];')
open(p,'w').write(s)

p='tests/contract/generated-workflow-expressions.test.ts'
sub(p,'const correct = "${{ fromJSON(needs.plan-deploy.outputs.wait_attempts) }}";','const correct = "${{ fromJSON(matrix.timeout_minutes) }}";')
sub(p,'"the plan no longer publishes the poll budget as an output").toContain','"the wave jobs no longer read their timeout from the matrix").toContain')
sub(p,'text.replace(correct, "${{ fromJSON(needs.plan-deploy.outputs.wait_minutes) * 6 }}"),','text.replace(correct, "${{ fromJSON(matrix.timeout_minutes) * 6 }}"),')

p='tests/contract/generated-workflows.test.ts'
s=open(p).read()
s=s.replace('  DEFAULT_DEPLOY_WAIT_MINUTES,\n','').replace('  waitAttempts,\n','')
i=s.index('    // Derived, not two constants that have to be kept in the right order: the planning')
j=s.index('\n  });\n',i)
s=s[:i]+'''    expect(
      deploy.jobs?.["dispatch-new-tags"]?.["timeout-minutes"],
      "it dispatches and ends, so no deployment's timeout sizes it",
    ).toBe(10);
    const waiting = Object.entries(deploy.jobs ?? {}).filter(([, job]) =>
      [job.needs ?? []].flat().includes("dispatch-new-tags"),
    );
    expect(waiting.map(([name]) => name), "nothing runs after the dispatch, so ending early loses nothing").toEqual([]);'''+s[j:]
i=s.index("      // Read by `dispatch-new-tags`' `timeout-minutes`, which GitHub evaluates")
print(s[i-600:i+500])
i=s.index('    expect(Number(run.outputs.wait_minutes), "read even by the tag job')
j=s.index('    expect(run.outputs.degraded',i)
s=s[:i]+s[j:]
s=s.replace('      "wait_minutes=22",\n','')
open(p,'w').write(s)

p='src/domain/delivery/wave-plan.ts'
sub(p,'''Fifteen is what `dispatch-new-tags` already allowed over a
 * sixty-minute deployment, and it is what this keeps for both sides.''','''Fifteen was first allowed over a
 * sixty-minute deployment, and the CI wait kept it.''')

p='docs/reference/pipeline-entries.md'
sub(p,'What a plan can use is lower than 360 per entry, because something waits for the whole plan:','For `checks.jobs`, what a plan can use is lower than 360 per entry, because something waits for the whole plan:')
sub(p,'A plan that does not fit is refused where it is written.','A plan that does not fit is refused where it is written. Nothing waits for a deployment plan, so only the per-entry limit applies to `deploy`.')
sub(p,'and a plan that outlasts the wait are reported','and a `checks.jobs` plan that outlasts the wait are reported')
p='docs/how-to/set-up-ci-and-deploy.md'
sub(p,'or a plan too long to wait for.','or a check plan too long to wait for.')
p='docs/concepts/pipeline.md'
sub(p,'- **Tags.** A tag deploys only if its commit is inside one of the entry\'s branches; otherwise it deploys nothing and says so in the log.\n','''- **Tags.** A tag deploys only if its commit is inside one of the entry's branches; otherwise it deploys nothing and says so in the log.
- **A tag a deployment creates.** The run that made it starts the tag's deployment and does not wait for it. Its green means the deployment was started, not that it succeeded; a failure shows on the `Atomaton Deploy tag …` run.
''')
p='src/content/skills/delivery/pipeline-setup/SKILL.md'
s=open(p).read()
i=s.index('rather than one that hangs: the validation'); j=s.index('`$ATOMATON_DEPLOY_TARGET`',i)
s=s[:i]+'''rather than one that hangs: the validation waits for the whole check plan, and a check
plan that would outlast a waiting job is refused where it is written. Nothing waits
for a deployment plan.

'''+s[j:]
open(p,'w').write(s)
