import json,subprocess,re
R='/home/runner/work/atomaton/atomaton'
for path,s,e in [('sessions/issue-2062/engineer.json','2026-12-23T11:44:56','2026-12-23T11:46:00'),('sessions/pr-2169/archive/reviewer-1.json','2026-12-23T11:45:34','2026-12-23T11:45:50'),('sessions/pr-2173/archive/engineer-2.json','2026-12-23T11:46:08','2026-12-23T12:07:37')]:
    d=json.loads(subprocess.check_output(['git','-C',R,'show','origin/atomaton-data:'+path]))
    w=[l for l in d['provider_session']['state']['transcript'].split('\n') if l and s<=(json.loads(l).get('timestamp') or '')[:19]<=e]
    print(path,sorted(set(re.findall(r'mcp__(?:atoma_)?builtin__\w*', ' '.join(w)))), sorted(d['metadata'].keys()), json.dumps(d['metadata'])[:300])
