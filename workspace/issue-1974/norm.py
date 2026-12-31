import json,re,sys,collections
def key(a):
    out=[]
    skip=False
    for i,x in enumerate(a):
        if skip: out.append('<body>'); skip=False; continue
        if x=='--body': skip=True
        if x.startswith('body='): x='body='
        x=re.sub(r'atomaton-[\w.-]*/?[\w./-]*(?=/|$)','T',x) if x.startswith('/tmp') or x.startswith('@/tmp') else x
        x=re.sub(r'\d{4}-\d\d-\d\dT[\d:.]+Z','TIME',x)
        if x.startswith('query='): x='query'
        out.append(x)
    k=' '.join(sorted(out))
    k=re.sub(r'created=%3E%3D[^& ]+','created=T',k)
    k=re.sub(r'\b[0-9a-f]{40}\b','SHA',k)
    k=re.sub(r'\b\d{4}-\d\d-\d\d[T\d%.:A-Z]*','TIME',k)
    return k[:250]
c={n:collections.Counter(key(json.loads(l)) for l in open(f'all-{n}.log')) for n in ('base','new')}
d={k:(c['base'][k],c['new'][k]) for k in set(c['base'])|set(c['new']) if c['base'][k]!=c['new'][k]}
print(len(d))
for k,v in sorted(d.items())[:60]: print(v,k)
