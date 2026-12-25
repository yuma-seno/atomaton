def sub(p,old,new):
    s=open(p).read(); assert s.count(old)==1,(p,old,s.count(old)); open(p,'w').write(s.replace(old,new))
sub('src/entrypoints/machinery/auto-merge.ts','''  // A start that fails is picked up by the patrol, which reads the record.
  if (!dispatchMergeQueue(repo, base)) console.error(`[auto-merge] the queue of ${base} could not be started`);''','''  // Not left to the patrol: it passes over a pull request whose turn is a person's.
  if (!dispatchMergeQueue(repo, base)) handBack(repo, number, `the merge queue of \\`${base}\\` could not be started`);''')
sub('src/entrypoints/machinery/auto-merge.test.ts','toContain(\'"head":"abc123"\')','toContain("head=abc123 base=main")')
