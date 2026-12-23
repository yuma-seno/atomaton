def sub(p, f):
    L=open(p).read().split('\n')
    a=next(i for i,l in enumerate(L) if l.startswith('<<<<<<<'))
    m=next(i for i in range(a,len(L)) if L[i]=='=======')
    b=next(i for i in range(m,len(L)) if L[i].startswith('>>>>>>>'))
    L[a:b+1]=f(L[a+1:m],L[m+1:b])
    open(p,'w').write('\n'.join(L))
sub('src/adapters/aggregation.ts', lambda o,t: o+['  }']+t)
def pm(o,t):
    t=list(t); t[0]=t[0].replace('if (outcome === "refused-busy")','} else if (outcome === "refused-busy")')
    return o+['        writeStepOutput({ reinvoked: true });']+t
sub('src/entrypoints/machinery/dispatch-post-merge.ts', pm)
