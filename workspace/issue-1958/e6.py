import re
for p,a in [('src/adapters/github/ancestor-sync.ts','const hops = [...parentChain(issue, (n) => ({ data: null, parent: parentIssueOf(repo, n) }))];'),
            ('src/adapters/github/branch-follows-base.ts','const hops = [...parentChain(issue, (n) => ({ data: null, parent: parentIssueOf(repo, n) }))];')]:
    s=open(p).read(); assert a in s
    s=s.replace(a,'const hops = sharedReads(() => [...parentChain(issue, (n) => ({ data: null, parent: parentIssueOf(repo, n) }))]);')
    m=re.search(r'import \{ ([^}]*) \} from "\./gh\.ts";',s)
    if m: s=s[:m.start()]+'import { %s, sharedReads } from "./gh.ts";'%m.group(1)+s[m.end():]
    else:
        i=s.index('\nimport ')+1; s=s[:i]+'import { sharedReads } from "./gh.ts";\n'+s[i:]
    open(p,'w').write(s)
