import glob,json,statistics as st
from datetime import datetime as D
T=lambda s:D.fromisoformat(s.replace('Z','+00:00'))
runs={}
for f in glob.glob('/tmp/atomaton-workspace/fetch/*actions-workflow*'):
    for r in json.load(open(f))['workflow_runs']:
        runs[r['id']]=r
B,A=T('2026-12-26T18:30:00Z'),T('2026-12-26T19:00:00Z')
g={}
for r in runs.values():
    t=T(r['run_started_at']); d=(T(r['updated_at'])-t).total_seconds()
    if r['run_attempt']!=1: continue
    k=(r['repository']['name'],r['path'].split('/')[-1],'before' if t<B else 'after' if t>A else 'between')
    g.setdefault(k,[]).append((t,d))
for k,v in sorted(g.items()):
    d=[x[1] for x in v]
    print(k,len(d),'median',st.median(d),'min',min(d),'max',max(d),min(x[0] for x in v).strftime('%m-%d %H:%M'),max(x[0] for x in v).strftime('%m-%d %H:%M'))
