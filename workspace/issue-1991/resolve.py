import re
pat=re.compile(r'^<<<<<<< HEAD\n(.*?)^=======\n(.*?)^>>>>>>> [^\n]*\n',re.S|re.M)
def resolve(p,f):
    s=open(p).read()
    assert len(pat.findall(s))==1,p
    s=pat.sub(lambda m:f(m[1],m[2]),s)
    open(p,'w').write(s)
def sub(p,a,b):
    s=open(p).read(); assert s.count(a)==1,(p,a,s.count(a)); open(p,'w').write(s.replace(a,b))

resolve('docs/reference/config.md',lambda ours,theirs: theirs[:theirs.index('## `release`\n')])
p='src/adapters/github/merge-execution.test.ts'
resolve(p,lambda ours,theirs: theirs.replace('  const RELEASE_ALLOWED = { releasePaths: ["package.json"] };\n','').replace('\\"package.json\\"','\\"src/anything.ts\\"'))
sub(p,'{ actor: "machinery", autoMerge: RELEASE_ALLOWED },','{ actor: "machinery" },')
p='src/domain/delivery/auto-merge.test.ts'
resolve(p,lambda ours,theirs: '  test("a missing status is refused", () => refused(release({ statuses: [] }), "no successful"));\n')
sub(p,'status("failure")] }), params).ok','status("failure")] })).ok')
