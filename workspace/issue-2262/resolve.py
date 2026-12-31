import re
def sub(path, old, new, count=1):
    s=open(path).read()
    assert s.count(old)==count, (path, old, s.count(old))
    open(path,'w').write(s.replace(old,new))
def pick(path, choices):
    s=open(path).read()
    blocks=list(re.finditer(r'^<<<<<<< HEAD\n(.*?)^=======\n(.*?)^>>>>>>> [^\n]*\n', s, re.M|re.S))
    assert len(blocks)==len(choices),(path,len(blocks))
    for m,c in reversed(list(zip(blocks,choices))):
        rep = m.group(1) if c=='o' else m.group(2) if c=='t' else c
        s=s[:m.start()]+rep+s[m.end():]
    open(path,'w').write(s)

p='src/adapters/github/gh.ts'
s=open(p).read()
m=re.search(r'^<<<<<<< HEAD\n(.*?)^=======\n(.*?)^>>>>>>> [^\n]*\n', s, re.M|re.S)
ours, theirs = m.group(1), m.group(2)
a=theirs.index('/**\n * Run a `git` command that only reads')
b=theirs.index('/** What a caller of `gitRunWith`')
retry=theirs[a:b]
retry=retry.replace(" * Run a `git` command that only reads from the remote, retrying the way `ghRead` does."," * Run one read of the remote, retrying the way `ghRead` does. `command` names it in the log;\n * `run` is the git that talks to the remote (`git-network.ts`).")
retry=retry.replace('export function gitRemoteRead(command: "ls-remote" | "fetch", ...args: string[]): RunResult {','export function retryGitRemoteRead<T extends RunResult>(command: "ls-remote" | "fetch", run: () => T): T {')
retry=retry.replace('() => gitRun(command, ...args),','run,')
resolved=ours+'}\n\n'+retry+theirs[b:]
# theirs carried the tail of gitRunWith, which ours lacks only if it is inside the hunk
s=s[:m.start()]+resolved+s[m.end():]
open(p,'w').write(s)
pick('src/adapters/github/branch-reads.ts',['o','o','o'])
pick('src/entrypoints/machinery/checkout-issue-branch.ts',['o','o'])
pick('src/entrypoints/machinery/checkout-pr-branch.ts',['o','o'])
p='src/adapters/github/git-network.ts'
sub(p,'import { gitRun, type RunResult } from "./gh.ts";','import { gitRun, retryGitRemoteRead, type RunResult } from "./gh.ts";')
sub(p,'''    const fetched = repo.git([
      "fetch", "--no-tags", ...flags, "origin",
      ...specs.map((spec, i) => `+${spec.src}:refs/fetched/${i}`),''','''    const fetched = retryGitRemoteRead("fetch", () => repo.git([
      "fetch", "--no-tags", ...flags, "origin",
      ...specs.map((spec, i) => `+${spec.src}:refs/fetched/${i}`),''')
p2='src/entrypoints/tools/mcp/lib/github/git.ts'
sub(p2,'gitRun("fetch", "origin", `refs/heads/${parent}:${remoteRef}`)','gitFetch(`refs/heads/${parent}:${remoteRef}`)')
