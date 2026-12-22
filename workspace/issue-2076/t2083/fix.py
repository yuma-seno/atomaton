import re
p='src/entrypoints/tools/mcp/mcp.test.ts'
s=open(p).read()
s=s.replace('''/**
 * Send one JSON-RPC request to a server and resolve''','''/**
 * No sub-issue and no pull request under `number`. A dispatch onto an issue reads this first
 * and starts nobody when it cannot (#2083), so a test that expects a start has to answer it.
 */
function nothingUnder(number: number): FakeGhRule {
  return issueLinksGraphql(number).at(-1)!;
}

/**
 * Send one JSON-RPC request to a server and resolve''',1)

def add(name, nums):
    global s
    i=s.index('test("'+name)
    j=s.index('FAKE_GH_RESPONSES: JSON.stringify([',i)+len('FAKE_GH_RESPONSES: JSON.stringify([')
    end=s.find('\n  test(',i+10)
    assert end<0 or j<end, name
    s=s[:j]+''.join('nothingUnder(%d), '%n for n in nums)+s[j:]
for name,nums in [
 ('launch_sub_agent dispatches a genuine child of this issue',[7]),
 ('launch_sub_agent still launches when a person asked',[7]),
 ('launch_sub_agent dispatches the names it has',[7,8]),
 ('launch_sub_agent refuses when an agent was already',[7]),
 ('launch_sub_agent dispatches when the sub-issue has no',[7]),
 ("launch_sub_agent's dispatch comment ends the turn",[7]),
 ('a configured agent is started on the new issue',[13]),
 ('a title an open issue already carries is linked there',[13]),
 ('a duplicate report promises no run',[13]),
 ("merge_pr's post-merge restart is recorded",[300]),
]:
    add(name,nums)
s=s.replace('''    const ownerThread: FakeGhRule[] = [
''','''    const ownerThread: FakeGhRule[] = [
      nothingUnder(7),
''',1)
open(p,'w').write(s)
