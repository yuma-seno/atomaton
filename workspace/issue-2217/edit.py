import re,glob,os
C='src/adapters/github/ops/comment.ts'
s=open(C).read()
def sub(old,new,n=1):
    global s
    assert s.count(old)==n,(old,s.count(old)); s=s.replace(old,new)
a=s.index('/**'); b=s.index(' */\nimport')+4
s=s[:a]+'''/**
 * comment.ts — the comment component: the one place a comment on an issue or a pull
 * request is posted, edited or deleted. `tests/contract/comment-write-sites.test.ts`
 * holds that.
 *
 * ## Which post to call
 *
 * `commentOn` answers "did it land", which is enough for an action the thread can see
 * either way. `commentOnDetailed` is the same call keeping what GitHub said, for a caller
 * whose comment IS the action and has to describe a failure. `commentOnVerified` is the
 * post with the body read back, for a caller whose comment gates another write.
 * `commentOnWithId` is for a comment the caller may have to take back. A caller picks the
 * answer it needs; none of them picks the argv.
 *
 * `repo` may be `undefined` but not omitted: `gh` then resolves it from the environment,
 * which a caller has to mean.
 */
'''+s[b:]
sub('''export function commentOn(repo: string, number: number | string, body: string): boolean {
  return gh("issue", "comment", String(number), "--repo", repo, "--body", body).code === 0;
}''','''export function commentOn(repo: string | undefined, number: number | string, body: string): boolean {
  return commentOnDetailed(repo, number, body).ok;
}''')
sub('''export function commentOnDetailed(repo: string, number: number | string, body: string): CommentPost {
  const result = gh("issue", "comment", String(number), "--repo", repo, "--body", body);''','''export function commentOnDetailed(repo: string | undefined, number: number | string, body: string): CommentPost {
  const result = gh("issue", "comment", String(number), ...(repo ? ["--repo", repo] : []), "--body", body);''')
sub(''' *
 * The call is spelled the same way as `adapters/actions/dispatch.ts`'s
 * `postDispatchMarker`, which has returned an id this way since it was written — the two
 * write the same kind of marker for the same reason, and the aggregation one was the only
 * place that tried to get an id out of `gh issue comment`.
 */''',' */')
i=s.index('/**\n * How long to wait between read-back')
s=s[:i]+'''/** Delete one comment. No `repo` leaves `gh` to fill the path from the environment. */
export function deleteComment(repo: string | undefined, commentId: number | string): CommentPost {
  const result = gh("api", "--method", "DELETE", `repos/${repo || "{owner}/{repo}"}/issues/comments/${commentId}`);
  return { ...result, ok: result.code === 0 };
}

/**
 * One field of one comment, read once. Not `ghRead`: its callers decide for themselves
 * what a failed read means and have never retried it.
 */
export function readCommentOnce(repo: string, commentId: number | string, jq: string): RunResult {
  return gh("api", `repos/${repo}/issues/comments/${commentId}`, "--jq", jq);
}

'''+s[i:]
s=s.replace('from "./gh.ts"','from "../gh.ts"')
open(C,'w').write(s)

# importers
for f in glob.glob('src/**/*.ts',recursive=True)+glob.glob('tests/**/*.ts',recursive=True):
    if f==C: continue
    t=open(f).read(); d=os.path.dirname(f)
    def fix(m):
        if os.path.normpath(os.path.join(d,m.group(1)))!='src/adapters/github/comments.ts': return m.group(0)
        r=os.path.relpath(C,d)
        return 'from "%s"'%(r if r.startswith('.') else './'+r)
    n=re.sub(r'from "([^"]*/comments\.ts)"',fix,t)
    n=n.replace('adapters/github/comments.ts','adapters/github/ops/comment.ts').replace('`comments.ts`','`ops/comment.ts`')
    if n!=t: open(f,'w').write(n)

def rx(f,pat,new,n=1):
    p='src/'+f; t=open(p).read()
    t,k=re.subn(pat,lambda m:m.expand(new),t); assert k==n,(f,pat,k); open(p,'w').write(t)
def edit(f,old,new,n=1):
    p='src/'+f; t=open(p).read()
    assert t.count(old)==n,(f,old,t.count(old)); open(p,'w').write(t.replace(old,new))
D='adapters/actions/dispatch.ts'
rx(D,r'gh\(\s*"issue", "comment", String\(d\.number\), \.\.\.\(d\.repo \? \["--repo", d\.repo\] : \[\]\), "--body", body,?\s*\)','commentOnDetailed(d.repo, d.number, body)',5)
rx(D,r'gh\("api", "--method", "DELETE", `repos/\$\{(repoPath|repoOf\(d\))\}/issues/comments/\$\{([\w.]+)\}`\)',r'deleteComment(\1, \2)',5)
rx(D,r'gh\(\s*"api",\s*`repos/\$\{repoOf\(d\)\}/issues/\$\{d\.number\}/comments`,\s*"--method",\s*"POST",\s*"-f",\s*`body=\$\{body\}`,\s*"--jq",\s*"\.id",\s*\)','commentOnWithIdDetailed(repoOf(d), d.number, body)')
edit(D,'''  const path = `repos/${repoOf(d)}/issues/comments/${markerId}`;
  const patched = gh("api", path, "--method", "PATCH", "-f", `body=${body}`);''','  const patched = updateCommentDetailed(repoOf(d), markerId, body);')

G='adapters/aggregation.ts'
edit(G,'gh("api", "--method", "DELETE", `repos/${opts.repo}/issues/comments/${markerId}`)','deleteComment(opts.repo, markerId)')
rx(G,r'gh\(\s*"api",\s*`repos/\$\{opts\.repo\}/issues/comments/\$\{markerId\}`,\s*"--method",\s*"PATCH",\s*"-f",\s*`body=\$\{markerLines\.join\("\\n"\)\}`,\s*\)',r'updateCommentDetailed(opts.repo, markerId, markerLines.join("\\n"))')

S='adapters/github/sub-issue-report.ts'
rx(S,r'gh\(\s*"api",\s*`repos/\$\{repo\}/issues/comments/\$\{found\.id\}`,\s*"--method",\s*"PATCH",\s*"-f",\s*`body=\$\{body\}`,\s*\)','updateCommentDetailed(repo, found.id, body)')
edit(S,'gh("issue", "comment", String(parent), "--repo", repo, "--body", body)','commentOnDetailed(repo, parent, body)')

R='adapters/github/removed-comment.ts'
edit(R,'gh("issue", "comment", String(opts.number), "--body", record).code === 0','commentOn(undefined, opts.number, record)')
edit(R,'gh("api", "--method", "DELETE", `${apiPath}/issues/comments/${opts.askId}`).code === 0','deleteComment(repo, opts.askId).ok')
edit(R,'''  if (repo !== "") {
    if (!commentOn(repo, opts.number, notice)) log(`could not post the take-down notice on #${opts.number}`);
  } else if (gh("issue", "comment", String(opts.number), "--body", notice).code !== 0) {
    log(`could not post the take-down notice on #${opts.number}`);
  }''','''  if (!commentOn(repo, opts.number, notice)) log(`could not post the take-down notice on #${opts.number}`);''')

edit('adapters/github/ending-comment.ts','''  const cmd = ["issue", "comment", args.number];
  if (args.repo) cmd.push("--repo", args.repo);
  cmd.push("--body", args.body);
  const { code, stdout, stderr } = gh(...cmd);''','''  const { code, stdout, stderr } = commentOnDetailed(args.repo, args.number, args.body);''')

T='entrypoints/machinery/claim-turn.ts'
edit(T,'gh("api", `repos/${repo}/issues/comments/${ask}`, "--jq", ".created_at")','readCommentOnce(repo, ask, ".created_at")')
edit(T,'gh("api", `repos/${repo}/issues/comments/${commentId}`, "--method", "PATCH", "-f", `body=${body}`)','updateCommentDetailed(repo, commentId, body)')
rx(T,r'gh\(\s*"api",\s*`repos/\$\{repo\}/issues/\$\{number\}/comments`,\s*"--method",\s*"POST",\s*"-f",\s*`body=\$\{markerBody\(agent, type\)\}`,\s*"--jq",\s*"\.id",\s*\)','commentOnWithIdDetailed(repo, number, markerBody(agent, type))')
edit(T,'gh("api", `repos/${repo}/issues/${number}/comments`, "--method", "POST", "-f", `body=${withLLMContext("exclude", notice)}`)','commentOnWithIdDetailed(repo, number, withLLMContext("exclude", notice))')
edit(T,'gh("api", `repos/${repo}/issues/${number}/comments`, "--method", "POST", "-f", `body=${claimCommentBody({ ask, run: runId, head })}`, "--jq", ".id")','commentOnWithIdDetailed(repo, number, claimCommentBody({ ask, run: runId, head }))')
edit(T,'gh("api", `repos/${repo}/issues/comments/${claimId}`, "--method", "DELETE")','deleteComment(repo, claimId)',2)

F='entrypoints/machinery/lib/post-result/footer.ts'
rx(F,r'gh\(\s*"api",\s*`repos/\$\{args\.repo\}/issues/comments/\$\{args\.commentId\}`,\s*"--jq",\s*"\.body",\s*\)','readCommentOnce(args.repo, args.commentId, ".body")')
rx(F,r'gh\(\s*"api",\s*`repos/\$\{args\.repo\}/issues/comments/\$\{args\.commentId\}`,\s*"--method",\s*"PATCH",\s*"-f",\s*`body=\$\{body\}`,\s*\)','updateCommentDetailed(args.repo, args.commentId, body)')

H='entrypoints/tools/mcp/lib/github/git.ts'
rx(H,r'gh\(\s*"api", `repos/\$\{REPO\}/issues/\$\{pr\.number\}/comments`, "--method", "POST",\s*"-f", `body=\$\{pushBody\}`, "--jq", "\.id",\s*\)','commentOnWithIdDetailed(REPO, pr.number, pushBody)')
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
