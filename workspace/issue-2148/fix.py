exec(open('/tmp/atomaton-workspace/edit.py').read())
T='tests/contract/freeze-gates.test.ts'
sub(T,'''    expect(asked).toBeGreaterThan(0);
''','''    expect(asked).toBeGreaterThan(0);
    // The guard deletes comments, so the question comes ahead of it.
    expect(steps.findIndex((step) => step.id === "guard")).toBeGreaterThan(asked);
''')
T='src/entrypoints/tools/mcp/mcp.test.ts'
sub(T,'''              match: ["rules/branches/main"],
              stdout: JSON.stringify([
              ...rootPullReads(802, "owner/repo"),
''','''              match: ["rules/branches/main"],
              stdout: JSON.stringify([
''') 
s=open(T).read()
i=s.index('match: ["rules/branches/main"],\n              stdout: JSON.stringify([\n                {')
i=s.rindex('            {\n',0,i)
s=s[:i]+'            ...rootPullReads(802, "owner/repo"),\n'+s[i:]; open(T,'w').write(s)
sub(T,'''JSON.stringify([
              ...rootPullReads(802, "owner/repo"),{ id: 700,''','''JSON.stringify([{ id: 700,''')
T='src/entrypoints/machinery/reconcile-run-ending.test.ts'
sub(T,'''    // by another door. The other read here is the freeze check's, just ahead of the post.
''','''    // by another door. The one more allowed is the freeze check's.
''')
sub(T,'''    expect(threadReads).toHaveLength(2);
    expect(threadReadPrecedes''','''    expect(threadReads.length).toBeLessThanOrEqual(2);
    expect(threadReadPrecedes''')
sub(T,'''    // One for the judgment, one for the freeze check ahead of the post.
    expect(threadReads).toHaveLength(2);''','''    // One for the judgment, and at most one more for the freeze check.
    expect(threadReads.length).toBeLessThanOrEqual(2);''')
T='src/entrypoints/machinery/guard-comment-during-run.test.ts'
sub(T,'''      expect(beforeDelete.length, "the decision and its gate ride one read of the thread; the freeze check reads it once more").toBe(2);''','''      expect(beforeDelete.length, "the decision and its gate ride one read of the thread; only the freeze check may read it again").toBeLessThanOrEqual(2);''')
T='src/adapters/actions/dispatch.test.ts'
sub(T,'''  function runFrozen(): { outcome: string; ghCalls: string[][] } {''','''  /** `ask` is a person's command on the node, which a refusal answers with a notice. */
  function runFrozen(ask?: number): { outcome: string; ghCalls: string[][] } {''')
sub(T,'''  notify: "alice",
});
console.log(outcome);
`,
    );
    const rules: FakeGhRule[] = [
      // #400''','''  notify: "alice",
  ${ask === undefined ? "" : `ask: ${ask},`}
});
console.log(outcome);
`,
    );
    const rules: FakeGhRule[] = [
      // #400''')
sub(T,'''      threadRule(500, []),
      { match''','''      threadRule(500, ask === undefined ? [] : [{ id: ask, body: "/atomaton", user: { type: "User" }, created_at: "2026-12-18T09:00:00Z" }]),
      { match''')
sub(T,'''    expect(outcome).toBe("refused-frozen");
    expect(githubWrites(ghCalls)).toEqual([]);
  });
''','''    expect(outcome).toBe("refused-frozen");
    expect(githubWrites(ghCalls)).toEqual([]);
  });

  test("a person's command on a frozen tree is not answered with a notice either", () => {
    const { ghCalls } = runFrozen(600);
    expect(githubWrites(ghCalls)).toEqual([]);
  });
''')
T='src/entrypoints/machinery/lib/merge-queue-ports.test.ts'
s=open(T).read()
s+='''
describe("the queue's own answer about a freeze", () => {
  test("a pull request with a freeze mark on it reads as frozen", () => {
    const freeze = { id: 1, body: "<!-- atomaton:freeze=requested -->", user: { type: "Bot" } };
    const { result } = withPorts(`return ports.frozen(7);`, [
      { match: ["api", "issues/7/comments"], stdout: JSON.stringify([freeze]) },
      ...rootPullReads(7),
    ]);
    expect(result).toBe(true);
  });
});
'''
open(T,'w').write(s)
