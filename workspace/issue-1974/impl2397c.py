def sub(p, a, b):
    s = open(p).read()
    assert s.count(a) == 1, (p, a, s.count(a))
    open(p, 'w').write(s.replace(a, b))
d = 'src/entrypoints/machinery/'
p = d + 'validate-pull-request.test.ts'
sub(p, '''      { match: ["repos/o/r/issues/7/comments"], stdout: JSON.stringify(thread) },''', '''      { match: ["repos/o/r/issues/7/comments"], stdout: JSON.stringify(thread) },
      nodeThreadRule(7, thread as NodeThreadComment[], { pullRequest: { head: HEAD, base: "main" } }),''')
sub(p, '  makeConfigDir,\n', '  makeConfigDir,\n  nodeThreadRule,\n  type NodeThreadComment,\n')
p = d + 'report-validation-failure.test.ts'
sub(p, 'import { runWithFakeGh, scriptPath }', 'import { nodeThreadRule, runWithFakeGh, scriptPath }')
sub(p, '        { match: ["pr", "view", "7"], stdout: JSON.stringify({ headRefOid: "abc1234def5678" }) },\n        { match: ["repos/o/r/issues/7/comments"], stdout: "[]" },\n', '        nodeThreadRule(7, [], { pullRequest: { head: "abc1234def5678", base: "main" } }),\n')
sub(p, '        { match: ["run", "list"], stdout: "[]" },\n', '')
