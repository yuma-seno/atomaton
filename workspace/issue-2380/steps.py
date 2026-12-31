import json,glob,datetime as d
t=lambda s:d.datetime.fromisoformat(s.replace('Z','+00:00'))
from collections import defaultdict
agg=defaultdict(list)
for f in glob.glob('fetch/api.github.com-repos-yuma-seno-atomaton-actions-runs-*.txt'):
    for j in json.load(open(f))['jobs']:
        if j['name'].startswith('checks-w1') and j['conclusion']!='skipped':
            for s in j['steps']:
                agg[s['name']].append((t(s['completed_at'])-t(s['started_at'])).seconds)
for k,v in agg.items():
    if max(v)>2: print(k,len(v),'min',min(v),'avg',sum(v)/len(v),'max',max(v))
