import json,glob,datetime as d
t=lambda s:d.datetime.fromisoformat(s.replace('Z','+00:00'))
for f in sorted(glob.glob('/tmp/atomaton-workspace/fetch/api.github.com-repos-yuma-seno-atomaton-actions-runs-*.txt')):
    J=json.load(open(f))['jobs']
    r=[j for j in J if j['conclusion']!='skipped']
    start=min(t(j['created_at']) for j in r)
    end=[t(j['completed_at']) for j in r if j['name']=='atomaton-check'][0]
    print(r[0]['run_id'],'total',(end-start).seconds)
    for j in r:
        if j['name'].startswith('checks-w1'):
            step=[s for s in j['steps'] if s['name']=="Run this check's commands"][0]
            print('  ',j['name'],'wait',(t(j['started_at'])-t(j['created_at'])).seconds,'run',(t(j['completed_at'])-t(j['started_at'])).seconds,'cmd',(t(step['completed_at'])-t(step['started_at'])).seconds)
