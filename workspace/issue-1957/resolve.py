import re
HUNK=re.compile(r'<<<<<<< HEAD\n(.*?)=======\n(.*?)>>>>>>> [^\n]*\n',re.S)
def rw(p,f):
    s=open(p).read(); n=[0]
    def g(m):
        r=f(n[0],m.group(1),m.group(2)); n[0]+=1; return r
    s=HUNK.sub(g,s); open(p,'w').write(s); print(p,n[0])
def desc(i,h,o):
    add=re.search(r'Pass `path` \(the file.*?returns an error\. ',h).group(0)
    anchor='Use this to report a defect in the tools or the environment'
    assert anchor in o
    return o.replace(anchor,add+anchor,1)
rw('github.ts',desc)
def iss(i,h,o):
    if i==0:
        lines=[l for l in h.splitlines(True) if 'RELEASE_MANIFEST } from' not in l and 'filed-issue' not in l and 'machinery.ts' not in l]
        other=o.replace('import { DEFAULTS_FILE }','import { DEFAULTS_FILE, MACHINERY_ROOT_VAR, RELEASE_MANIFEST }').replace('import { machineryPath }','import { machineryPath, machineryRoot }')
        return ''.join(lines)+other
    if i==1: return o+h
    # function block: git left the closing brace after the marker to the second side
    return h+'}\n\n/**\n'+o
rw('lib/github/issues.ts',iss)
def plumb(i,h,o):
    return h+'    ),\n'+o
rw('lib/github/plumbing.ts',plumb)
rw('mcp.test.ts',lambda i,h,o:h.replace('path: null','path: null, defect: null') if h.count('path: null')==1 else h)
