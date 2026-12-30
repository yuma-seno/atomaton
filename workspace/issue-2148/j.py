import yaml,sys
for f in ['atomaton-pr-closed','atomaton-sub-issue-closed','atomaton-manual-comment']:
    y=yaml.safe_load(open(f'dist/.github/workflows/{f}.yml'))
    for n,j in y['jobs'].items():
        print(f,n,'needs=',j.get('needs'),'if=',str(j.get('if'))[:250])
        if f=='atomaton-manual-comment' and n=='parse':
            for s in j['steps']: print('   ',s.get('name')[:50],'|',str(s.get('if'))[-70:])
        if f=='atomaton-sub-issue-closed' and n=='branch-guard':
            for s in j['steps']: print('   ',s.get('name','')[:50],'|',str(s.get('if'))[-70:], s.get('id'))
            print(j.get('outputs'))
