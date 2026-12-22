import re
M='src/entrypoints/machinery/'
def names(p, add, drop=()):
    s=open(p).read()
    m=re.search(r'import \{([^}]*)\} from "\.\./\.\./adapters/github/gh\.ts";',s)
    n=[x.strip() for x in m.group(1).split(',') if x.strip()]
    body=s[:m.start()]+s[m.end():]
    n=[x for x in n if re.search(r'\b'+x+r'\b(<[^()]*>)?\(',body)]
    n=sorted(set(n))
    lines=[]
    if n: lines.append('import { %s } from "../../adapters/github/gh.ts";'%', '.join(n))
    lines+=add
    open(p,'w').write(s[:m.start()]+'\n'.join(lines)+s[m.end():])
I='import { %s } from "../../adapters/github/issue-object.ts";'
names(M+'fetch-events.ts',[I%'readIssueObject'])
s=open(M+'fetch-events.ts').read()
s=s.replace('from "../../adapters/github/gh.ts";','from "../../adapters/github/gh.ts";\nimport { sharedReads, type RunResult } from "../../adapters/github/gh.ts";',1)
m=re.search(r'import \{ ([^}]*) \} from "\.\./\.\./adapters/github/gh\.ts";\nimport \{ sharedReads, type RunResult \} from "[^"]*";',s)
s=s[:m.start()]+'import { %s, sharedReads, type RunResult } from "../../adapters/github/gh.ts";'%m.group(1)+s[m.end():]
open(M+'fetch-events.ts','w').write(s)
names(M+'resume-waiting-issue.ts',[I%'readIssueObject'])
names(M+'resolve-issue-branch.ts',[I%'readIssueObject'])
names(M+'launch-gate.ts',[I%'readIssueField'])
names(M+'patrol-runner-health.ts',[I%'readIssueField'])
for f in ['resolve-issue-branch','sync-ancestor-branches']:
    p=M+f+'.ts'; s=open(p).read()
    a='if (import.meta.main) main();'
    assert a in s
    s=s.replace(a,'// Reads and, at most, writes; nothing waits for somebody else to change a node.\nif (import.meta.main) sharedReads(main);')
    m=re.search(r'import \{ ([^}]*) \} from "\.\./\.\./adapters/github/gh\.ts";',s)
    if m: s=s[:m.start()]+'import { %s, sharedReads } from "../../adapters/github/gh.ts";'%m.group(1)+s[m.end():]
    else: s=s.replace('\nimport ','\nimport { sharedReads } from "../../adapters/github/gh.ts";\nimport ',1)
    open(p,'w').write(s)
p=M+'claim-turn.ts'; s=open(p).read()
a='const verdict = startBlocker(readStartChain(repo, number, runId), askTime(repo, ask));'
assert a in s
s=s.replace(a,'const verdict = sharedReads(() => startBlocker(readStartChain(repo, number, runId), askTime(repo, ask)));')
a='const { code, stdout } = gh("api", `repos/${repo}/issues/comments/${ask}`, "--jq", ".created_at");'
assert a in s
s=s.replace(a,'const { code, stdout } = ghRead("api", `repos/${repo}/issues/comments/${ask}`, "--jq", ".created_at");')
m=re.search(r'import \{ ([^}]*) \} from "\.\./\.\./adapters/github/gh\.ts";',s)
n=sorted({x.strip() for x in m.group(1).split(',')}|{'ghRead','sharedReads'})
s=s[:m.start()]+'import { %s } from "../../adapters/github/gh.ts";'%', '.join(n)+s[m.end():]
open(p,'w').write(s)
p='src/adapters/actions/dispatch.ts'; s=open(p).read()
a='''  const commandedAt = personCommandAt(d);
  const chain = readStartChain(d.repo ?? "{owner}/{repo}", target);
'''
assert a in s
s=s.replace(a,'''  // One judgment, "may this start now": the command and the chain come from one look at
  // the thread. Everything after it reads afresh.
  const { commandedAt, chain } = sharedReads(() => ({
    commandedAt: personCommandAt(d),
    chain: readStartChain(d.repo ?? "{owner}/{repo}", target),
  }));
''')
m=re.search(r'import \{([^}]*)\} from "\.\./github/gh\.ts";',s)
n=[x.strip() for x in m.group(1).split(',') if x.strip()]+['sharedReads']
s=s[:m.start()]+'import { %s } from "../github/gh.ts";'%', '.join(n)+s[m.end():]
open(p,'w').write(s)
