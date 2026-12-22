p='src/entrypoints/tools/mcp/mcp.test.ts'
s=open(p).read()
s=s.replace('''function nothingUnder(number: number): FakeGhRule[] {
  return issueLinksGraphql(number);
}''','''function nothingUnder(number: number): FakeGhRule {
  return issueLinksGraphql(number).at(-1)!;
}''')
s=s.replace(' * and starts nobody when it cannot (#2083), so a test that expects a start has to answer it.\n */',' * and starts nobody when it cannot (#2083), so a test that expects a start has to answer it.\n * The links query only: for the history of `number` itself, the test\'s own rules answer, and\n * a test with none lists all of `issueLinksGraphql(number)` instead.\n */')
s=s.replace('...nothingUnder(','nothingUnder(')
for name in ['a configured agent is started on the new issue','a title an open issue already carries is linked there','a duplicate report promises no run','launch_sub_agent refuses when an agent was already','launch_sub_agent dispatches when the sub-issue has no']:
    i=s.index('test("'+name)
    j=s.index('FAKE_GH_RESPONSES: JSON.stringify([',i)
    k=s.index('nothingUnder(',j)
    e=s.index(')',k)+1
    n=s[k+len('nothingUnder('):e-1]
    s=s[:k]+'...issueLinksGraphql(%s)'%n+s[e:]
import re
s=re.sub(r'stringify\(\[((?:(?:nothingUnder|\.\.\.issueLinksGraphql)\(\d+\), )+)\n',lambda m:'stringify([\n            '+m.group(1).rstrip()+'\n',s)
open(p,'w').write(s)
