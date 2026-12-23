import re,sys
def hunks(p, choose):
    out=[]; ours=[]; theirs=[]; state=0; n=0
    for l in open(p).read().split('\n'):
        if l.startswith('<<<<<<<'): state=1; ours=[]; theirs=[]; continue
        if state==1 and l.startswith('=======') and l=='=======': state=2; continue
        if state==2 and l.startswith('>>>>>>>'):
            state=0
            c=choose[n] if len(choose)>1 else choose[0]
            r={'o':ours,'t':theirs,'ot':ours+theirs,'to':theirs+ours}
            if c=='o' or c=='t':
                print(p,n,'dropped:',[x.strip()[:90] for x in (theirs if c=='o' else ours) if re.search(r'^\s*(test|describe)\b',x)])
            out+= r[c] if isinstance(c,str) else c
            n+=1; continue
        (ours if state==1 else theirs if state==2 else out).append(l)
    open(p,'w').write('\n'.join(out))
M='src/entrypoints/machinery/'
hunks('src/entrypoints/tools/mcp/mcp.test.ts',['o','t','t','t','t'])
hunks(M+'dispatch-post-merge.test.ts',['t'])
hunks(M+'report-config-findings.test.ts',['t'])
hunks('tests/e2e/launch-sub-agent.e2e.test.ts',['t'])
hunks('src/adapters/actions/dispatch-targets.ts',['t','ot'])
hunks('src/adapters/actions/dispatch.ts',[[
 'import { workingChildren } from "../github/sibling-check.ts";',
 'import { startBlocker, type ChainNode, type StartBlock } from "../../domain/work/start-blocker.ts";',
 'import { busyDescendants, type Descendants } from "../github/busy-descendants.ts";'],'ot','ot'])
hunks(M+'patrol-turns.ts',[['  if (outcome === "superseded" || outcome === "refused-outstanding" || outcome === "refused-closed" || outcome === "refused-unreadable" || outcome === "refused-busy" || outcome === "refused-working-children") {']])
s=open('src/entrypoints/tools/mcp/github.ts').read()
s=re.sub(r'<<<<<<<.*?\n(.*?\n).*?=======\n.*?\n(.*?\n)>>>>>>>.*?\n',r'\1\2',s,flags=re.S)
open('src/entrypoints/tools/mcp/github.ts','w').write(s)
hunks('src/entrypoints/tools/mcp/lib/github/merge.ts',['o'])
p='src/adapters/github/sibling-check.ts'
hunks(p,[['  return heldLaunchTasks(opts.repo, opts.parent).length + unfinishedChildren(links.children, opts).length;','}']])
s=open(p).read().replace('heldLaunchTasks(repo, node) > 0','heldLaunchTasks(repo, node).length > 0'); open(p,'w').write(s)
