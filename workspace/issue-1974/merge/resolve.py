import re
def resolve(path, repl):
    s=open(path).read()
    pat=re.compile(r'^<<<<<<< HEAD\n(.*?)^=======\n(.*?)^>>>>>>> refs/remotes/origin/main\n',re.S|re.M)
    assert len(pat.findall(s))==1,path
    s=pat.sub(lambda m: repl(m.group(1),m.group(2)),s)
    open(path,'w').write(s)
ours=lambda a,b:a
theirs=lambda a,b:b
resolve('src/adapters/github/issue-links.ts', theirs)
p='src/adapters/github/issue-links.ts'
s=open(p).read()
m=re.search(r'const PR_FIELDS = ([`"])(.*?)\1',s,re.S)
assert m and 'closedAt' not in m.group(2)
s=s[:m.start(2)]+m.group(2).replace('mergedAt','mergedAt closedAt')+s[m.end(2):]
open(p,'w').write(s)
resolve('src/adapters/github/node-lock.ts', lambda a,b: a.replace('readers, readAskState','askLeftForPatrol, readers, readAskState'))
resolve('src/adapters/github/run-status.ts', lambda a,b: a.replace('export const RUNNER_WORKFLOW = "atomaton-runner.yml";\n',''))
resolve('src/entrypoints/machinery/lib/post-result/comment-body.ts', lambda a,b:a+b)
resolve('src/entrypoints/machinery/patrol-turns.ts', ours)
p='src/entrypoints/machinery/reconcile-run-ending.ts'
resolve(p, lambda a,b: b.replace('strandedRetryFacts(repo, { number, state: "open" }, standing, runs)','strandedRetryFacts(repo, number, watchRunId, standing, turn, runs)'))
resolve('src/entrypoints/machinery/post-result-comment.test.ts', lambda a,b: a.replace('import { type FailureCause, failureCause, failureLines, logExcerpt }','import { logExcerpt }'))
