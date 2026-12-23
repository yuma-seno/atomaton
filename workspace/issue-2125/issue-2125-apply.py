def sub(s,a,b):
    assert s.count(a)==1,a
    return s.replace(a,b)
p='src/workflows/runner/loop.ts'
s=open(p).read()
s=sub(s,'''  if: `${turnEndingStep.rawOutputs.dispatch_to} != ''`,
''','''  // `!cancelled()`, so a label move refused above (a rate limit, #2125) still fails the job
  // without stopping the hand-off; a cancelled run starts nobody. The loop control has to
  // have succeeded: without its count the ending was decided with no chain limit, and this
  // step would dispatch past it.
  if: `!cancelled() && ${loopControlStep.rawOutcome} == 'success' && ${turnEndingStep.rawOutputs.dispatch_to} != ''`,
''')
for n in ['arm_checks} == ','chain_over_to} != ']:
    s=sub(s,'  if: `${turnEndingStep.rawOutputs.'+n,'  if: `!cancelled() && ${turnEndingStep.rawOutputs.'+n)
open(p,'w').write(s)
p='src/workflows/atomaton-runner.wac.ts'
s=open(p).read()
a=s.index('  // After the session is saved, so this run counts itself.')
b=s.index('  // Both dashboard steps never fail the job',a)
block=s[a:b]
s=s[:a]+s[b:]
block=sub(block,'  // module comment for why a report must not become the thing that breaks the work.\n','''  // module comment for why a report must not become the thing that breaks the work.
  // And after every step that starts somebody: it spends many API calls, and spent ahead
  // of them it can leave the hand-off no quota (#2125).
''')
c=s.index('  new TypedOutputsStep({\n    name: "Log the API quota (end of job)"')
s=s[:c]+block+s[c:]
open(p,'w').write(s)
with open('src/workflows/atomaton-runner.test.ts','a') as f: f.write('''
/** A refused label move or a spent API quota must not keep the next agent from starting (#2125). */
describe("starting the next agent", () => {
  type Step = { name?: string; if?: string; "continue-on-error"?: unknown };
  const steps = (): Step[] => runnerSteps() as Step[];
  const step = (name: string): Step => {
    const found = steps().find((candidate) => candidate.name === name);
    expect(found, `no step named "${name}"`).toBeDefined();
    return found!;
  };
  const LABEL_MOVE = "Move the turn labels: the labels the thread now says";
  const STARTERS = ["Dispatch next agent", "Arm the wait for the required checks", "Comment on loop limit reached"];

  test("an earlier failed step does not skip it, and a cancelled run does", () => {
    for (const name of STARTERS) {
      // Without a status function Actions adds `success()`; `always()` would ignore a cancel.
      expect(step(name).if, name).toStartWith("!cancelled() && ");
    }
  });

  test("nothing is dispatched unless the chain limit was counted", () => {
    expect(step("Dispatch next agent").if).toContain("steps.loop-control.outcome == 'success'");
  });

  test("a refused label move still fails the run", () => {
    expect(step(LABEL_MOVE)["continue-on-error"]).toBeUndefined();
  });

  test("the metrics report spends its API calls after every step that starts somebody", () => {
    const names = steps().map((candidate) => candidate.name);
    const report = names.indexOf("Write the metrics report");
    for (const name of [...STARTERS, "Wake the children held on this branch"]) {
      step(name);
      expect(report, name).toBeGreaterThan(names.indexOf(name));
    }
  });
});
''')
