import json,datetime as dt
d=json.load(open('/tmp/sz/data.json',encoding='utf-8'))
T=lambda s:dt.datetime.fromisoformat(s.replace('Z','+00:00'))
now=T(d['generatedAt'])
size=lambda o:len((json.dumps(o,ensure_ascii=False,indent=2)+'\n').encode())
def walk(n):
    yield n
    for c in n['children']: yield from walk(c)
al=[n for r in d['issues'] for n in walk(r)]
prs={p['number']:p for n in al for p in n['prs']}
for p in d['unlinkedPrs']: prs[p['number']]=p
print('issues',len(al),'open',sum(n['state']!='done' for n in al),'prs',len(prs),'unlinked',len(d['unlinkedPrs']),'bytes',size(d),'unlinkedbytes',size(d['unlinkedPrs']),'trees',len(d['issues']))
print('oldest updatedAt',min(n['updatedAt'] for n in al))
for days in (1,3,7,14,30):
    cut=now-dt.timedelta(days=days)
    old=lambda x:T(x['updatedAt'])<cut
    keep=[r for r in d['issues'] if any(n['state']!='done' or not old(n) or any(p['state']=='OPEN' or not old(p) for p in n['prs']) for n in walk(r))]
    un=[p for p in d['unlinkedPrs'] if p['state']=='OPEN' or not old(p)]
    k=[n for r in keep for n in walk(r)]
    e=dict(d,issues=keep,unlinkedPrs=un)
    # per-issue rule, for comparison
    def prune(n):
        cs=[x for c in n['children'] for x in prune(c)]
        if n['state']=='done' and old(n): return cs
        return [dict(n,children=cs)]
    per=dict(d,issues=[x for r in d['issues'] for x in prune(r)],unlinkedPrs=un)
    print(days,'tree: trees',len(keep),'issues',len(k),'bytes',size(e),'| per-issue bytes',size(per))
big=sorted(d['issues'],key=lambda r:-size(r))[:5]
for r in big: print(r['number'],r['state'],r['subtreeState'],size(r),len(list(walk(r))))
