import re, posixpath
P='src/entrypoints/tools/mcp/mcp.test.ts'
L=open(P).read().split('\n')
idx=lambda s: next(i for i,l in enumerate(L) if l.startswith(s))
first=idx('describe(')
shell=idx('describe("mcp/shell.ts"'); atom=idx('describe("mcp/atomaton.ts"'); deleg=idx('describe("mcp/delegate.ts"')
# the comment block directly above a describe travels with it
def lead(i):
    while i>0 and re.match(r'\s*(//|/\*|\*)',L[i-1]): i-=1
    return i
shell,atom,deleg=map(lead,(shell,atom,deleg)); first=lead(first)
head=L[:first]
keep=L[first:shell]+L[atom:deleg]
move=L[shell:atom]+L[deleg:]
# split head into blocks: leading comment + declaration
decl=re.compile(r'^(import\b|(?:async )?function (\w+)|const (\w+))')
blocks=[];i=0
while i<len(head):
    j=i
    while j<len(head) and not decl.match(head[j]): j+=1
    if j==len(head): blocks.append((None,head[i:j]));break
    k=j
    if head[j].startswith('const '):
        while not head[k].rstrip().endswith(';'): k+=1
    elif not head[j].startswith('import'):
        while not (head[k].startswith('}') and not head[k].rstrip().endswith('{')): k+=1
    m=decl.match(head[j]); name=m[2] or m[3]
    blocks.append((name,head[i:k+1]));i=k+1
def uses(n,t): return re.search(r'(?<![\w.])'+n+r'\b',re.sub(r'(?m)^\s*(//|/\*|\*).*$','',t).replace('...',' '))
decls={n:'\n'.join(b) for n,b in blocks if n}
need=lambda text:{n for n in decls if uses(n,text)}
shared=need('\n'.join(keep))&need('\n'.join(move))
while True:
    more=shared|{m for n in shared for m in decls if m!=n and uses(m,'\n'.join(l for l in decls[n].split('\n') if not l.lstrip().startswith(('*','/'))))}
    if more==shared: break
    shared=more
print('shared',sorted(shared))
for n in decls:
    print(n,bool(uses(n,'\n'.join(keep))),bool(uses(n,'\n'.join(move))))

strip=lambda t:re.sub(r'(?m)^\s*(//|/\*|\*).*$','',t)
def imports(block_lines,body,frm=lambda s:s):
    out=[];pending=[]
    for l in block_lines:
        m=re.match(r'import (type )?\{(.*)\} from (".*");$',l)
        if not m:
            pending.append(l);continue
        names=[x.strip() for x in m[2].split(',') if x.strip()]
        kept=[x for x in names if uses(x.split()[-1],strip(body))]
        if kept: out+=pending+[f'import {m[1] or ""}{{ {", ".join(kept)} }} from {frm(m[3])};']
        pending=[]
    return out
import_lines=[]
for n,b in blocks:
    for x,l in enumerate(b):
        if l.startswith('import '):
            s=x
            while s>0 and b[s-1].startswith('//'): s-=1
            for q in b[s:x+1]:
                if q not in import_lines: import_lines.append(q)
def body_of(b):
    out=[l for x,l in enumerate(b) if not l.startswith('import ') and not (l.startswith('//') and any(r.startswith('import ') for r in b[x+1:x+4]))]
    return out
rest=[(n,b) for n,b in blocks if n not in shared]
helpers=[]
for n,b in blocks:
    if n not in shared: continue
    lines=body_of(b)
    while lines and lines[0]=='': lines=lines[1:]
    helpers+=['']+[re.sub(r'^((async )?function |const )',r'export \1',l) for l in lines]
H='\n'.join(helpers)
def rehome(spec):
    s=spec.strip('"')
    if not s.startswith('.'): return spec
    target=posixpath.normpath(posixpath.join('src/entrypoints/tools/mcp',s))
    r=posixpath.relpath(target,'src/entrypoints/machinery/testing')
    return '"'+(r if r.startswith('.') else './'+r)+'"'
header=['/**',' * What the MCP server test files share: starting a server, speaking to it, and the',' * remote a branch test pushes to.',' */']
open('src/entrypoints/machinery/testing/mcp-server.ts','w').write('\n'.join(header+imports(import_lines,H,rehome))+'\n'+H+'\n')
helper_import='import { %s } from "../../machinery/testing/mcp-server.ts";'
def used_shared(body): return sorted(n for n in shared if uses(n,strip(body)))
keep_body='\n'.join(sum((body_of(b) for n,b in rest),[])+keep)
move_body='\n'.join(move)
k=imports(import_lines,keep_body)+[helper_import%', '.join(used_shared(keep_body))]
open(P,'w').write('\n'.join(k)+'\n'+re.sub(r'\n{3,}','\n\n',keep_body).rstrip('\n')+'\n')
mv=imports(import_lines,move_body)+[helper_import%', '.join(used_shared(move_body))]
note=['','// The servers other than `github` and `atomaton`, which are in `mcp.test.ts`. Two files','// so that neither is long enough to stretch the shard that draws it.','']
open('src/entrypoints/tools/mcp/mcp-servers.test.ts','w').write('\n'.join(mv+note)+'\n'+move_body.strip('\n')+'\n')
