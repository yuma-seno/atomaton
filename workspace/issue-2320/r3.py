def sub(p,old,new):
    s=open(p).read(); assert s.count(old)==1,(p,old,s.count(old)); open(p,'w').write(s.replace(old,new))
sub('src/entrypoints/machinery/testing/marked-pull.ts','  { match: ["api", "issues/7/comments"], stdout: "[]" },\n','')
sub('src/entrypoints/machinery/testing/marked-pull.ts','/** Every read the merge makes, answered for a green, mergeable pull request. */','/** Every read the merge makes, the thread aside, answered for a green, mergeable pull request. */')
for p in ['src/entrypoints/machinery/auto-merge.test.ts','src/entrypoints/machinery/lib/merge-queue-ports.test.ts']:
    s=open(p).read()
    old='...reads(files),\n' if 'auto-merge.test' in p else '...reads([".github/workflows/x.yml", "src/a.ts"]),\n'
    i=s.index(old); ind=s[s.rfind('\n',0,i)+1:i]
    sub(p,old,old+ind+'{ match: ["api", "issues/7/comments"], stdout: "[]" },\n')
