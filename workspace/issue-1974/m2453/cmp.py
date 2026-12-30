import json,collections,re
def load(p):
    return [json.loads(l) for l in open(p)]
b=load('before.log'); a=load('after.log')
tab=collections.defaultdict(collections.Counter); up=[]
for i,(x,y) in enumerate(zip(b,a)):
    norm=lambda s: re.sub(r'/tmp/\S+|\d{10,}','',s)
    assert (x[0],norm(x[2]))==(y[0],norm(y[2])),(i,x[:3],y[:3])
    p,q=x[3],y[3]
    tab[x[0]][len(q)-len(p)]+=1
    if len(q)>len(p): up.append(((x[0],i,y[2]),p,q))
for s2,c in tab.items(): print(s2,sum(c.values()),dict(sorted(c.items())))
print('UP',len(up))
for k,p,q in up:
    print('---',k[0],k[1],k[2][:150],len(p),'->',len(q))
    f=lambda l:[re.sub(r'query=.*?(query \w+|repository\(owner:\$owner, name:\$name\) \{)','',c)[:110] for c in l]
    print(' B',f(p)); print(' A',f(q))
