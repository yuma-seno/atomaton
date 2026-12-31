import json,glob,sys
from datetime import datetime as D
t=lambda s:D.fromisoformat(s.replace('Z','+00:00'))
d=lambda a,b:int((t(b)-t(a)).total_seconds())
for f in sorted(glob.glob('*actions-runs-*.txt')):
    j=json.load(open(f))['jobs']
    start=min(t(x['created_at']) for x in j); end=max(t(x['completed_at']) for x in j if x['completed_at'])
    agg=[x for x in j if x['name']=='atomaton-check']
    if agg: end=t(agg[0]['completed_at'])
    print(j[0]['run_id'],'total',int((end-start).total_seconds()),len(j))
    for x in j:
        if 'test-' in x['name'] or 'verify' in x['name']:
            st={s['name']:d(s['started_at'],s['completed_at']) for s in x['steps'] if s['started_at'] and s['completed_at']}
            co=next((v for k,v in st.items() if k.startswith('Checkout the pull')),None)
            run=max(st.items(),key=lambda kv:0 if kv[0].startswith('Checkout') else kv[1])
            print('  ',x['name'],'job',d(x['started_at'],x['completed_at']),'wait',d(x['created_at'],x['started_at']),'co',co,'main',run[0][:40],run[1],x['conclusion'])
