import yaml,glob,re
for f in sorted(glob.glob('dist/.github/workflows/*.yml')):
    d=yaml.safe_load(open(f))
    for n,j in d['jobs'].items():
        for s in j.get('steps',[]):
            c=str(s.get('if',''))
            if re.search(r'always\(\)|failure\(\)|cancelled\(\)',c) and not (s.get('name') in ("Total this job's gh calls","Keep this job's gh call record")):
                e={**j.get('env',{}),**s.get('env',{})}
                print(f.split('/')[-1],n,'|',s.get('name'),'|',c,'|',[k for k,v in e.items() if 'secrets' in str(v) or 'token' in str(v)])
