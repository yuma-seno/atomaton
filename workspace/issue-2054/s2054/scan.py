import json,subprocess,collections,sys
R='/home/runner/work/atomaton/atomaton'
CUT='2026-12-23T11:41:11Z'   # #2186 (v0.45.27, atoma v0.12.6) merged
g=lambda *a:subprocess.run(['git','-C',R,*a],capture_output=True,check=True).stdout
paths=[l for l in g('ls-tree','-r','--name-only','origin/atomaton-data','sessions/').decode().split('\n') if l.endswith('.json')]
p=subprocess.Popen(['git','-C',R,'cat-file','--batch'],stdin=subprocess.PIPE,stdout=subprocess.PIPE)
runs={};
for path in paths:
    p.stdin.write(f'origin/atomaton-data:{path}\n'.encode());p.stdin.flush()
    head=p.stdout.readline().split();raw=p.stdout.read(int(head[2]));p.stdout.read(1)
    d=json.loads(raw); ps=d.get('provider_session') or {}
    if ps.get('provider')!='claude-code': continue
    t=(ps.get('state') or {}).get('transcript') or ''
    E=[json.loads(l) for l in t.split('\n') if l.strip()]
    for r in d.get('atoma_runs') or []:
        s,e=r.get('started'),r.get('ended')
        if not s or s<CUT: continue
        ts=lambda x:(x.get('timestamp') or '')[:19]+'Z'
        win=[x for x in E if x.get('timestamp') and s<=ts(x)<=e]
        if not win: continue
        prior=[x for x in E if x.get('timestamp') and ts(x)<s and x.get('type')=='assistant']
        if not prior: continue
        old=any(ts(x)<CUT for x in prior)
        uses=[c for x in win if x['type']=='assistant' for c in x['message']['content'] if c.get('type')=='tool_use']
        bad=[c['name'] for c in uses if not c['name'].startswith('mcp__')]
        added=[n for x in win if (x.get('attachment') or {}).get('type')=='deferred_tools_delta' for n in x['attachment'].get('addedNames',[]) if not n.startswith('mcp__')]
        removed=[n for x in win if (x.get('attachment') or {}).get('type')=='deferred_tools_delta' for n in x['attachment'].get('removedNames',[]) if not n.startswith('mcp__')]
        # joined text: two separate transcript text blocks recorded back to back with no separator
        texts=[c['text'] for x in win if x['type']=='assistant' for c in x['message']['content'] if c.get('type')=='text' and c['text'].strip()]
        rec=[m['content'] for m in d['messages'] if m.get('role')=='assistant' and isinstance(m.get('content'),str)]
        joined=[(a[-60:],b[:60]) for a,b in zip(texts,texts[1:]) if not a.endswith('\n') and not b.startswith('\n') and any(a[-40:]+b[:40] in m for m in rec)]
        runs[(path,s)]=dict(e=e,old=old,uses=len(uses),bad=bad,added=added,removed=removed,texts=len(texts),joined=joined)
print('files',len(paths),'resumed runs',len(runs),'from pre-cut sessions',sum(v['old'] for v in runs.values()))
print('tool_use',sum(v['uses'] for v in runs.values()),'non-mcp',collections.Counter(n for v in runs.values() for n in v['bad']))
print('runs adding builtins',sum(bool(v['added']) for v in runs.values()),'removing',sum(bool(v['removed']) for v in runs.values()),'text blocks',sum(v['texts'] for v in runs.values()))
for k,v in sorted(runs.items(),key=lambda k:k[0][1]):
    if v['bad'] or v['joined'] or v['added'] or v['old']: print(k,v['old'],v['uses'],v['bad'][:5],'added',v['added'][:3],'removed',v['removed'][:3],v['joined'][:2])

print('--- summary')
print('with builtin calls', [(k[0],k[1],v['e'],v['bad']) for k,v in runs.items() if v['bad']])
print('with builtins added', [(k[0],k[1],v['e']) for k,v in runs.items() if v['added']])
print('joined', [(k[0],k[1]) for k,v in runs.items() if v['joined']])
late=[v for k,v in runs.items() if k[1]>='2026-12-23T12:00:00Z']
print('after 12:00: runs',len(late),'uses',sum(v['uses'] for v in late),'bad',sum(len(v['bad']) for v in late),'added',sum(bool(v['added']) for v in late),'removed',sum(bool(v['removed']) for v in late),'joined',sum(bool(v['joined']) for v in late))
import re
for path,s in [(k[0],k[1]) for k,v in runs.items() if v['added']]:
    d=json.loads(g('show','origin/atomaton-data:'+path))
    t=d['provider_session']['state']['transcript']
    E=[json.loads(l) for l in t.split('\n') if l.strip()]
    r=[r for r in d['atoma_runs'] if r.get('started')==s][0]
    print(path,s,{k:r[k] for k in r if k not in('server_calls',)})
    print('  cli versions',sorted({x.get('version') for x in E if x.get('version') and (x.get('timestamp') or '')>=s}),'skill prefix',sorted(set(re.findall(r'mcp__(?:atoma_)?builtin__',t))))
