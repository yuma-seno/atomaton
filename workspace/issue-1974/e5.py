import pathlib,re
L2='../../adapters/github/'; L3='../../../adapters/github/'
def fix(path, repl, add):
    p=pathlib.Path(path); s=p.read_text()
    for a,b in repl:
        assert a in s,(path,a); s=s.replace(a,b,1)
    # append new imports after the first import statement
    m=re.search(r'^import [^;]*;\n', s, re.M)
    s=s[:m.end()]+"".join(l+"\n" for l in add)+s[m.end():]
    body="".join(l for l in s.split("\n") if not l.startswith("import"))
    for name in ['listComments','commentBodies','commentOnDetailed','updateCommentDetailed','commentOn','Comment']:
        if not re.search(r'\b'+name+r'\b', body):
            s=re.sub(r'(^import [^\n]*\{[^}\n]*?)\b(type )?'+name+r'\b,? ?', r'\1', s, flags=re.M)
    s=re.sub(r'^import (type )?\{\s*\} from [^\n]*\n','',s,flags=re.M)
    s=re.sub(r', \}',' }',s)
    p.write_text(s)
M='entrypoints/machinery/'
def view(L): return [f'import type {{ Fresh }} from "{L}fresh.ts";', f'import {{ restandThread, type NodeThread }} from "{L}node-snapshot.ts";']
fix(M+'validate-pull-request.ts',[('commentOnDetailed, updateCommentDetailed }','commentOnDetailed, updateCommentFromView }'),
  ('import type { Fresh, NodeRef }','import type { Fresh, NodeRef }'),('import { restandWear }','import { restandThread, restandWear, type NodeThread }')],[])
fix(M+'update-atomaton.ts',[('import { commentOnDetailed }','import { commentFromView, commentOnDetailed }')],view(L2))
fix(M+'lib/superseded-updates.ts',[('import { commentOnDetailed }','import { commentFromView, commentOnDetailed }')],view(L3))
fix(M+'resolve-resume-agent.ts',[('import { commentOn }','import { commentFromView }')],view(L2))
fix('adapters/actions/workflow-change-notice.ts',[('import { commentOnDetailed }','import { commentFromView }')],view('../github/'))
