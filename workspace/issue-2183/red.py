def edit(p, pairs):
    s=open(p).read()
    for old,new in pairs:
        assert s.count(old)==1,(p,old,s.count(old))
        s=s.replace(old,new)
    open(p,'w').write(s)
p='src/adapters/github/merge-execution.ts'
edit(p,[
('''  if (request.hold?.({ blockers: readiness.blockers, refs, validationInFlight })) {''','''  // A `behind` verdict stops the gate before it names the failing checks, and the queue has to
  // know: a red head goes back to its author rather than having the base merged into it (#2190).
  const red = signals?.requiredChecks.find((name) => signals.checks.some((c) => c.name === name && c.standing === "failing"));
  const queueBlockers: Blocker[] = [...readiness.blockers];
  if (red !== undefined && !queueBlockers.some((b) => b.kind === "checks-failing")) {
    queueBlockers.push({ kind: "checks-failing", detail: `required check "${red}" is failing on the head` });
  }
  if (request.hold?.({ blockers: queueBlockers, refs, validationInFlight })) {'''),
('''    return { standing, declared, refs, readiness, stage: "not-ready", detail: formatBlockers(readiness.blockers) };''','''    return { standing, declared, refs, readiness, queueBlockers, stage: "not-ready", detail: formatBlockers(readiness.blockers) };'''),
('''  stage: "not-ready" | "refused" | "merged" | "held";''','''  /** With a `not-ready` refusal: the blockers as the merge queue has to judge them. */
  queueBlockers?: readonly Blocker[];
  stage: "not-ready" | "refused" | "merged" | "held";'''),
])
edit('src/entrypoints/machinery/lib/merge-queue-ports.ts',[('blockers: execution.readiness.blockers,','blockers: execution.queueBlockers ?? execution.readiness.blockers,')])
p='src/adapters/github/merge-execution.test.ts'
s=open(p).read()
i=s.index('  test("a pull request held for the merge queue')
s=s[:i]+'''  test("a red required check is named to the merge queue even where `behind` hides it", () => {
    const { configDir, log, cleanUp } = fixture();
    try {
      const rules = [
        { match: ["pr", "view", "7", "isDraft,author"], stdout: JSON.stringify(PR_VIEW) },
        { match: ["pr", "view", "7", "mergeStateStatus"], stdout: JSON.stringify({ mergeStateStatus: "BEHIND" }) },
        { match: ["rules/branches/"], stdout: JSON.stringify([{ type: "required_status_checks", parameters: { required_status_checks: [{ context: "atomaton-check" }] } }]) },
        { match: ["commits/abc123/check-runs"], stdout: JSON.stringify({ check_runs: [{ name: "atomaton-check", status: "completed", conclusion: "failure" }] }) },
        ...READY_READS,
      ];
      const answer = run(rules, { actor: "agent" }, { ATOMATON_MACHINERY_ROOT: configDir, FAKE_GH_LOG: log });
      expect(answer.queueBlockers, answer.error).toContain("checks-failing");
      expect(answer.blockers).not.toContain("checks-failing");
    } finally {
      cleanUp();
    }
  });

'''+s[i:]
open(p,'w').write(s)
