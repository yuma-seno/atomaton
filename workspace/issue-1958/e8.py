import re
def sub(p,a,b,c=1):
    s=open(p).read()
    assert s.count(a)==c,(p,a[:60],s.count(a))
    open(p,'w').write(s.replace(a,b))
p='adapters/actions/dispatch.test.ts'
s=open(p).read()
s,n=re.subn(r'thread: \[(bodyNames\("\w+"\)|body\("[^"]*"\)), (threadRule\(300, \[[^\]]*\]\))',r'thread: [\2, \1',s)
print(n)
s=s.replace("It must precede `threadRule`'s listing.","It goes after `threadRule`: its path is a prefix of the listing's.")
open(p,'w').write(s)
sub('adapters/aggregation.test.ts','stdout: JSON.stringify({ body: "<!-- atomaton:notify=mocha -->", login: "mocha", type: "User", is_pr: false }),','stdout: JSON.stringify({ body: "<!-- atomaton:notify=mocha -->", user: { login: "mocha", type: "User" } }),')
sub('entrypoints/tools/mcp/mcp.test.ts','stdout: JSON.stringify({ body: "<!-- atomaton:notify=yuma-seno -->", login: "atomaton[bot]", type: "Bot", is_pr: false }),','stdout: JSON.stringify({ body: "<!-- atomaton:notify=yuma-seno -->", user: { login: "atomaton[bot]", type: "Bot" } }),')
