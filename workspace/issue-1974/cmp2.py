import collections
L=lambda p:[l.split('\t')[:2] for l in open(p)]
a=L('/tmp/atomaton-workspace/a.log'); b=L('/tmp/atomaton-workspace/b.log')
assert [x[0] for x in a]==[x[0] for x in b], 'misaligned'
d=collections.defaultdict(collections.Counter)
for (s,x),(_,y) in zip(b,a): d[s][(int(x),int(y))]+=1
for s,c in d.items():
    print(s, 'n=',sum(c.values()), 'diff', dict(collections.Counter({y-x:0 for x,y in c})) and {k:sum(v for (x,y),v in c.items() if y-x==k) for k in {y-x for x,y in c}}, 'pairs', sorted(c.items(), key=lambda kv:-kv[1])[:6])
