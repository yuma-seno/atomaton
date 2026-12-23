import re
def sub(s,a,b):
    assert s.count(a)==1,a
    return s.replace(a,b)
p='src/workflows/atomaton-runner.wac.ts'
s=open(p).read()
s,n=re.subn(r'<<<<<<< HEAD\n=======\n.*?>>>>>>> refs/remotes/origin/main\n','',s,flags=re.S)
assert n==1
s=sub(s,'''  // And after every step that starts somebody: it spends many API calls, and spent ahead
  // of them it can leave the hand-off no quota (#2125).
''','''  // And after every step that starts somebody, so the time it takes over every stored
  // session never delays the hand-off (#2125).
''')
s=sub(s,'''    env: { GH_TOKEN: "${{ github.token }}", GITHUB_REPOSITORY: "${{ github.repository }}" },
    run: `${scriptCommand(EXPORTED_MACHINERY, writeMetricsReportRef)}''','''    run: `${scriptCommand(EXPORTED_MACHINERY, writeMetricsReportRef)}''')
open(p,'w').write(s)
p='src/workflows/atomaton-runner.test.ts'
s=open(p).read()
s=sub(s,'/** A refused label move or a spent API quota must not keep','/** A refused label move or the run-end bookkeeping must not keep')
s=sub(s,'the metrics report spends its API calls after every step that starts somebody','the metrics report runs after every step that starts somebody')
open(p,'w').write(s)
