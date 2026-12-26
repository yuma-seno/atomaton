import json,collections
rows=[json.loads(l) for l in open('/tmp/probe.jsonl')]
def key(r):
    st=r['st']
    if 'turn' not in st: return (r['type'],r['holder'],'unreadable',st.get('why','')[:80])
    t=st['turn']; return (r['type'],r['holder']+('/wrapped' if r['settledPast'] else ''),t['holder']+':'+str(t.get('on','')),st['due']['kind'])
g=collections.defaultdict(list)
for r in rows: g[key(r)].append(r)
for k,v in sorted(g.items(),key=str): print(len(v),k,sorted({x.get('test','').split(',')[0] for x in v},key=lambda s:(len(s),s))[:14])
