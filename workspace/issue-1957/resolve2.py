import re
H=re.compile(r'<<<<<<< HEAD\n(.*?)=======\n(.*?)>>>>>>> [^\n]*\n',re.S)
def rw(p,f):
    s=open(p).read(); s,n=H.subn(f,s); open(p,'w').write(s); print(p,n)
def desc(m):
    h,o=m.group(1),m.group(2)
    add=re.search(r'Pass `path` \(the file.*?returns an error\. ',h).group(0)
    a='Use this to report a defect in the tools or the environment'
    assert a in o
    return o.replace(a,add+a,1)
rw('src/entrypoints/tools/mcp/github.ts',desc)
def iss(m):
    o=m.group(2)
    return o.replace('import { DEFAULTS_FILE }','import { DEFAULTS_FILE, MACHINERY_ROOT_VAR, RELEASE_MANIFEST }').replace('import { machineryPath }','import { machineryPath, machineryRoot }')
rw('src/entrypoints/tools/mcp/lib/github/issues.ts',iss)
def t(m):
    h=m.group(1); i=h.rindex('  /**\n   * A defect found inside a tree')
    return h[:i]+'  /**\n'+m.group(2)
rw('src/entrypoints/tools/mcp/mcp.test.ts',t)
