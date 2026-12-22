import re
p='src/entrypoints/machinery/dispatch-agent.test.ts'
s=open(p).read()
a='const body = (text: string): FakeGhRule => ({ match: ["api", "repos/owner/repo/issues/12", "--jq"], stdout: text });'
assert a in s
s=s.replace(a,'''// Listed after `comments`: the object's path is a prefix of the listing's.
  const body = (text: string): FakeGhRule => ({
    match: ["api", "repos/owner/repo/issues/12"],
    stdout: JSON.stringify({ state: "open", body: text }),
  });''')
s,n=re.subn(r'( +body\("[^"]*"\),\n)( +comments\(\[[^\]]*\]\),\n)',r'\2\1',s)
print(n)
open(p,'w').write(s)
