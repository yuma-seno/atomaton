p='src/adapters/actions/dispatch.ts'; s=open(p).read()
s=s.replace('import { dispatchWorkflowRetrying, gh }','import { dispatchWorkflowRetrying, gh, sharedReads }')
a='''  const commandedAt = personCommandAt(d);
  const chain = readStartChain(d.repo ?? "{owner}/{repo}", target);
'''
assert a in s
s=s.replace(a,'''  // One judgment, "may this start now": the command and the chain come from one look at
  // the thread. Everything after it reads afresh.
  const { commandedAt, chain } = sharedReads(() => ({
    commandedAt: personCommandAt(d),
    chain: readStartChain(d.repo ?? "{owner}/{repo}", target),
  }));
''')
open(p,'w').write(s)
