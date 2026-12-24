p='src/entrypoints/machinery/patrol-turns.test.ts'
s=open(p).read()
def sub(old,new):
    global s
    assert s.count(old)==1,(old,s.count(old))
    s=s.replace(old,new)

sub('''...rules([marker(900, "reviewer", 3)])], config());
    expect(r.ghCalls).toEqual([["api", "rate_limit"]]);
    expect(r.stdout).toContain("graphql''','''...rules([markerVisible(), marker(900, "reviewer", 3)])], config());
    expect(r.ghCalls).toEqual([["api", "rate_limit"]]);
    expect(r.stdout).toContain("graphql''')
sub('''run(PASS, rules([], [{ match: ["api", "issues?state=open"], stdout: JSON.stringify([node]) }, ...extra]));''',
'''run(PASS, rules([markerVisible()], [{ match: ["api", "issues?state=open"], stdout: JSON.stringify([node]) }, ...extra]));''')

start=s.index('  test("goes to a person after the stall limit"')
end=s.index('\n  });\n',start)+len('\n  });\n')
old=s[start:end]
s=s[:start]+'''  /** A request past the stall limit, and whatever the patrol recorded of it. */
  const pastStall = (records: unknown[], extra: FakeGhRule[] = []) => {
    const stalled = PATROL_STALL_MS / 3_600_000 + 1;
    const thread = [markerVisible(), marker(900, "reviewer", stalled), took(901, 900, stalled - 0.1), transient(902, stalled - 0.2), ...records];
    return run(PASS, rules(thread, [...extra, failedRun("failure", stalled - 0.1)]));
  };

  test("a request past the stall limit that was never restarted is restarted once", () => {
    const r = pastStall([]);
    expect(dispatches(r.ghCalls), r.stderr).toHaveLength(1);
    expect(escalationOf(r)).toBeUndefined();
  });

  test("when that one restart is refused for a reason that can pass, a person is told", () => {
    const refused = { match: ["workflow", "run", "--field"], code: 1, stdout: "gh: API rate limit exceeded for installation ID 1234. (HTTP 403)" };
    const r = pastStall([], [refused]);
    expect(escalationOf(r), r.stderr).toContain("@alice");
    expect(escalationOf(r)).toContain("API rate limit exceeded");
  });

  test("past the stall limit, a request already restarted goes to a person without another", () => {
    const r = pastStall([record(903, "redispatched", 6.5)]);
    expect(dispatches(r.ghCalls)).toEqual([]);
    expect(escalationOf(r), r.stderr).toContain("@alice");
  });
'''+s[end:]

sub('''  const afterCommand = (commandHours: number) => {''','''  const afterCommand = (commandHours: number, extra: FakeGhRule[] = []) => {''')
sub('''return run(PASS, rules(afterWaitingEngineer(commandHours), [claimRunOver, reviewerFailed]));''',
'''return run(PASS, rules(afterWaitingEngineer(commandHours), [...extra, claimRunOver, reviewerFailed]));''')
sub('''  test("a command past the stall limit, after a request that ended waiting, is the one the notice names", () => {
    const r = afterCommand(PATROL_STALL_MS / 3_600_000 + 1);
    expect(dispatches(r.ghCalls)).toEqual([]);
''','''  test("a command past the stall limit, after a request that ended waiting, is the one the notice names", () => {
    const refused = { match: ["workflow", "run", "--field"], code: 1, stdout: "gh: API rate limit exceeded for installation ID 1234. (HTTP 403)" };
    const r = afterCommand(PATROL_STALL_MS / 3_600_000 + 1, [refused]);
''')
sub('''    expect(notice).toContain("logs of the patrol's runs");
    expect(notice).not.toContain("GitHub gave no reason");''','''    expect(notice).toContain("API rate limit exceeded");''')
open(p,'w').write(s)

p='src/domain/work/patrol-restart.test.ts'
s=open(p).read()
sub('''  test("an old request no restart was ever tried for is tried before a person is told", () => {
    expect(restartDecision({ ...quiet, askAgeMs: PATROL_STALL_MS * 2 })).toEqual({ action: "restart" });''','''  test("an old request no restart was ever tried for is tried before a person is told", () => {
    expect(restartDecision({ ...quiet, askAgeMs: PATROL_STALL_MS * 2 })).toEqual({ action: "restart", overdue: true });''')
open(p,'w').write(s)
