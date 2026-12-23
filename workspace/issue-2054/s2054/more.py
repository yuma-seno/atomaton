
print('--- dedup')
def agg(rs):
    seen={}
    for k,v in rs.items():
        seen[(k[0].split('/')[1], k[0].split('/')[-1].split('-')[0].replace('.json',''), k[1])]=v
    return seen
u=agg(runs)
for name,sel in (('all',u),('from 12:00',{k:v for k,v in u.items() if k[2]>='2026-12-23T12:00:00Z'})):
    print(name,'runs',len(sel),'uses',sum(v['uses'] for v in sel.values()),'bad',sum(len(v['bad']) for v in sel.values()),'added',sum(bool(v['added']) for v in sel.values()),'removed',sum(bool(v['removed']) for v in sel.values()),'textpairs',sum(max(v['texts']-1,0) for v in sel.values()),'joinedpairs',sum(len(v['joined']) for v in sel.values()))
