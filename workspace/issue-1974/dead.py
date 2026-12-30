import re,glob
files=[f for f in glob.glob('src/**/*.ts',recursive=True)]
def code(f):
    s=open(f).read()
    s=re.sub(r'/\*.*?\*/','',s,flags=re.S)
    return re.sub(r'(^|\s)//[^\n]*','',s)
C={f:code(f) for f in files}
prod={f:c for f,c in C.items() if not (f.endswith('.test.ts') or '/testing/' in f)}
targets=[f for f in prod if re.search(r'(node-lock|thread-standing|stale-lock|adapters/github/thread|run-status|domain/work/thread|turn-standing|domain/work/turn|busy-descendants|awaited-issues|issue-links|handover|request)\.ts$',f)]
for f in targets:
    for m in re.finditer(r'^export (?:async )?(?:function|const|class|interface|type) (\w+)',prod[f],re.M):
        n=m.group(1); w=re.compile(r'\b%s\b'%n)
        other=[g for g,c in prod.items() if g!=f and w.search(c)]
        if not other:
            print(f,n,'own=%d'%(len(w.findall(prod[f]))-1),'tests=%d'%sum(1 for g,c in C.items() if g not in prod and w.search(c)))
