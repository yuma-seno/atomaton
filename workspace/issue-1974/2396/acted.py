import json,collections
rows=[json.loads(l) for l in open('/tmp/probe.jsonl')]
vs=[json.loads(l) for l in open('/tmp/probe-v.jsonl')]
acted={(v['test'],v['v']) for v in vs if v['v'] in('redispatched','escalated')}
av=collections.defaultdict(set)
for t,v in acted: av[t].add(v)
g=collections.defaultdict(set)
for r in rows:
    st=r['st']; t=r['test']
    if t in av and 'turn' in st and st['turn']['holder']!='machine' and st['due']['kind']=='nothing':
        g[(r['type'],r['holder'])].add((t.split(',')[0],'/'.join(av[t])))
for k,v in g.items(): print(k,len(v),sorted(v))
