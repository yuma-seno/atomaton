import collections
def load(p):
    d=collections.defaultdict(list)
    for l in open(p):
        s,n,a,c=l.rstrip('\n').split('\t')
        d[(s,a)].append((int(n),c))
    return d
b=load('/tmp/atomaton-workspace/calls.before'); a=load('/tmp/atomaton-workspace/calls.after')
tab=collections.Counter(); ex={}
for k in sorted(set(a)|set(b)):
    x=[n for n,_ in b.get(k,[])]; y=[n for n,_ in a.get(k,[])]
    print(k[0], k[1][:40], 'before',x,'after',y)
