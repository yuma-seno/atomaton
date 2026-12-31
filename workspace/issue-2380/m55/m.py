import json,glob
from datetime import datetime as D
t=lambda s:D.fromisoformat(s.replace('Z','+00:00'))
d=lambda a,b:int((t(b)-t(a)).total_seconds())
ids={53014817699,53015414357,53018627804,53018656686}
allco=[]
for f in sorted(glob.glob('/tmp/atomaton-workspace/fetch/*actions-runs-*.txt')):
    J=json.load(open(f));j=J['jobs'];rid=j[0]['run_id']
    if rid not in ids: continue
    agg=[x for x in j if x['name']=='atomaton-check']
    first=min(t(x['created_at']) for x in j)
    print('\n',rid,'total',int((t(agg[0]['completed_at'])-first).total_seconds()),'jobs',J['total_count'],len(j))
    for x in sorted(j,key=lambda x:x['created_at']):
        st={s['name']:d(s['started_at'],s['completed_at']) for s in x['steps'] if s.get('started_at') and s.get('completed_at')}
        co=[v for k,v in st.items() if k.startswith('Checkout the pull')]
        run=st.get("Run this check's commands")
        if x['name'].startswith('checks-w1'): allco.extend(co)
        print('  ',x['name'],x['conclusion'],'start+',int((t(x['started_at'])-first).total_seconds()),'wait',d(x['created_at'],x['started_at']),'job',d(x['started_at'],x['completed_at']),'co',co[:1],'cmd',run)
print('checkout n',len(allco),sum(allco)/len(allco),min(allco),max(allco))
