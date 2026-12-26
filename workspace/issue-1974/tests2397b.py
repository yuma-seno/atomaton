import re
def imp(s):
    return re.sub(r'(import \{[^}]*?)(\s*\} from "\./testing/harness\.ts";)', lambda m: m.group(1).rstrip(', \n')+', withNodeThread'+m.group(2), s, count=1)
def helper(number):
    return f'''
/** `runWithFakeGh`, with the one-query read of #{number} answered from the same rules. */
const runOnThread = (script: string, args: string[], opts: Parameters<typeof runWithFakeGh>[2] = {{}}) =>
  runWithFakeGh(script, args, {{ ...opts, rules: withNodeThread({number}, opts.rules ?? []) }});
'''
for p, n in [('report-cancelled-run.test.ts',9),('notify-limit-reached.test.ts',7)]:
    s=open(p).read()
    s=s.replace('runWithFakeGh(', 'runOnThread(')
    s=imp(s)
    i=s.index('\ndescribe(')
    s=s[:i]+helper(n)+s[i:]
    s=s.replace('expect(r.ghCalls).toHaveLength(4);','expect(r.ghCalls).toHaveLength(3);').replace("// The judgment's two reads (the thread, the node state), then","// The judgment's one read of the node, then").replace('Four calls is the whole of the traffic','Three calls is the whole of the traffic')
    open(p,'w').write(s)
p='reconcile-run-ending.test.ts'
s=open(p).read()
s=imp(s)
s=s.replace('{ rules, env: { GITHUB_REPOSITORY: REPO }, cwd: dir }','{ rules: withNodeThread(NUMBER, rules), env: { GITHUB_REPOSITORY: REPO }, cwd: dir }')
open(p,'w').write(s)
