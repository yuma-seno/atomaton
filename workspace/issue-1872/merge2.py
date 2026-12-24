import re
def fix(p, *reps):
    s=open(p).read()
    blocks=re.findall(r'<<<<<<< HEAD\n.*?>>>>>>> refs/remotes/origin/main\n', s, re.S)
    assert len(blocks)==len(reps), (p,len(blocks))
    for b,r in zip(blocks,reps): s=s.replace(b,r)
    open(p,'w').write(s)

fix('src/adapters/github/thread.ts',
 'import { requestFieldsOf } from "./request-fields.ts";\nimport { gh, ghRead, mustSucceed } from "./gh.ts";\nimport { listComments, type Comment } from "./comment-list.ts";\n')
fix('src/domain/work/turn-labels.test.ts',
 '  over: { openClaimRun?: number; finished?: boolean; liveness?: "asked" | "not-asked"; nodeClosed?: boolean; request?: Request; children?: readonly Child[]; pullRequests?: readonly Child[]; awaited?: readonly number[] } = {},\n',
 '    request: () => over.request,\n    ...(over.children === undefined && over.pullRequests === undefined && over.awaited === undefined\n')
p='src/domain/work/turn-labels.ts'
s=open(p).read()
a=s.index('<<<<<<< HEAD\n'); b=s.index('>>>>>>> refs/remotes/origin/main\n'); 
head,main=s[a+len('<<<<<<< HEAD\n'):b].split('=======\n')
# keep this branch's rule; main's environment-issue wait joins the open work it judges
head=head.replace('''  if (standing.siblings?.read !== true || openUnder(standing.siblings) === 0) return undefined;
''','''  if (standing.siblings?.read !== true) return undefined;
  if ((standing.siblings.awaited?.length ?? 0) > 0) {
    return { write: true, phase: "running", why: "the turn is parked on an open environment issue, not on a person" };
  }
  if (openUnder(standing.siblings) === 0) return undefined;
''')
s=s[:a]+head+s[b+len('>>>>>>> refs/remotes/origin/main\n'):]
open(p,'w').write(s)
fix('src/entrypoints/machinery/validate-pull-request.ts',
 'import { actorOfIsBot, actorOfUserType } from "../../adapters/github/actor.ts";\nimport { closeAsk } from "../../adapters/github/removed-comment.ts";\n')
