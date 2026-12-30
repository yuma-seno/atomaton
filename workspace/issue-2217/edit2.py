import re,glob,os
C='src/adapters/github/ops/comment.ts'
D='adapters/actions/dispatch.ts'; G='adapters/aggregation.ts'; S='adapters/github/sub-issue-report.ts'
R='adapters/github/removed-comment.ts'; T='entrypoints/machinery/claim-turn.ts'; F='entrypoints/machinery/lib/post-result/footer.ts'
def rx(f,pat,new,n=1):
    p='src/'+f; t=open(p).read()
    t,k=re.subn(pat,lambda m:m.expand(new),t); assert k==n,(f,pat,k); open(p,'w').write(t)
def edit(f,old,new,n=1):
    p='src/'+f; t=open(p).read()
    assert t.count(old)==n,(f,old,t.count(old)); open(p,'w').write(t.replace(old,new))
H='entrypoints/tools/mcp/lib/github/git.ts'
rx(H,r'gh\(\s*"api", `repos/\$\{REPO\}/issues/\$\{pr\.number\}/comments`, "--method", "POST",\s*"-f", `body=\$\{pushBody\}`,\s*"--jq", "\.id",\s*\)','commentOnWithIdDetailed(REPO, pr.number, pushBody)')
rx(H,r'gh\(\s*"api", `repos/\$\{REPO\}/issues/comments/\$\{pushAsk\}`, "--method", "PATCH",\s*"-f", `body=\$\{pushBody\.replace\(`\$\{pushHold\}\\n`, ""\)\}`,\s*\)\.code === 0',r'updateCommentDetailed(REPO, pushAsk, pushBody.replace(`${pushHold}\\n`, "")).ok')
edit('entrypoints/tools/mcp/lib/github/pr-write.ts','gh("api", `repos/${REPO}/issues/comments/${waitingCommentId}`, "--method", "DELETE")','deleteComment(REPO, waitingCommentId)')
edit('entrypoints/tools/mcp/atomaton.ts','gh("api", "--method", "DELETE", `repos/{owner}/{repo}/issues/comments/${commentId}`)','deleteComment(undefined, commentId)')
Q='entrypoints/machinery/request-stop.ts'
for x in ['parkEndedNotice(park, parkedAgent)','strandedAskNotice(stranded)','withdrawalNotice(waiting.ask)']:
    edit(Q,f'gh("issue", "comment", String(number), "--body", {x})',f'commentOnDetailed(undefined, number, {x})')
for f in [Q,'entrypoints/machinery/guard-comment-during-run.ts']:
    rx(f,r'gh\(\s*"api", "--method", "DELETE", `repos/\$\{repo\}/issues/comments/\$\{values\["comment-id"\]\}`,\s*\)','deleteComment(repo, values["comment-id"])')

# imports
names=['commentOn','commentOnDetailed','commentOnWithId','commentOnWithIdDetailed','commentOnVerified','updateCommentDetailed','deleteComment','readCommentOnce']
def strip(t): return re.sub(r'/\*.*?\*/|^\s*//[^\n]*','',t,flags=re.S|re.M)
for f in [D,G,S,R,'adapters/github/ending-comment.ts',T,F,H,'entrypoints/tools/mcp/lib/github/pr-write.ts','entrypoints/tools/mcp/atomaton.ts',Q,'entrypoints/machinery/guard-comment-during-run.ts']:
    p='src/'+f; t=open(p).read(); d=os.path.dirname(p)
    body=re.sub(r'^import\s[^;]*?;','',strip(t),flags=re.M)
    used=[x for x in names if re.search(r'\b%s\b'%x,body)]
    rel=os.path.relpath(C,d); rel=rel if rel.startswith('.') else './'+rel
    t=re.sub(r'^import \{[^}]*\} from "[^"]*ops/comment\.ts";\n','',t,flags=re.M)
    line='import { %s } from "%s";\n'%(', '.join(used),rel)
    m=re.search(r'^import [^;]*?from "[^"]*/gh\.ts";\n',t,flags=re.M) or list(re.finditer(r'^import [^;]*?;\n',t,flags=re.M))[-1]
    t=t[:m.end()]+line+t[m.end():]
    m=re.search(r'^import \{([^}]*)\} from "([^"]*/gh\.ts)";\n',t,flags=re.M)
    if m:
        code=re.sub(r'^import\s[^;]*?;','',strip(t),flags=re.M)
        keep=[x.strip() for x in m.group(1).split(',') if x.strip()]
        out=[]
        for x in keep:
            nm=x.replace('type ','')
            if nm in('gh','ghRead','ghAs','mustSucceed'):
                if re.search(r'(?<![\w."`/-])%s(\(|\s*[,);}\]]|\s*$)'%nm,code,flags=re.M): out.append(x)
            elif re.search(r'\b%s\b'%nm,code): out.append(x)
        if out!=keep:
            t=t[:m.start()]+('import { %s } from "%s";\n'%(', '.join(out),m.group(2)) if out else '')+t[m.end():]
    open(p,'w').write(t)
