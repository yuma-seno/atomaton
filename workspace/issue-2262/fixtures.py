import re
M='src/entrypoints/machinery/'
h=M+'testing/harness.ts'
s=open(h).read()
i=s.index('/**\n * Make `bare` answer at')
s=s[:i]+'''/**
 * The address a child is given to reach `<root>/owner/repo`, which is what the git that
 * talks to the remote uses. Nothing there is an unreachable remote.
 */
export function repositoryAt(root: string): Record<string, string> {
  return { GITHUB_SERVER_URL: pathToFileURL(root).href, GITHUB_REPOSITORY: "owner/repo" };
}

/** Make `bare` answer at `repositoryAt(root)`. */
export function serveAsRepository(root: string, bare: string): void {
  mkdirSync(join(root, "owner"), { recursive: true });
  symlinkSync(bare, join(root, "owner", "repo"));
}
'''
if 'pathToFileURL' not in s[:2000]:
    s=s.replace('import ','import { pathToFileURL } from "node:url";\nimport ',1)
open(h,'w').write(s)

def add_import(s,f,names):
    m=re.search(r'import \{([^}]*)\} from "([^"]*testing/harness\.ts)";',s)
    names=[n for n in names if not re.search(r'\b%s\b'%n,m.group(1))]
    return s[:m.start()]+'import {'+', '.join([m.group(1).strip().rstrip(',')]+names).join('  ')+'} from "'+m.group(2)+'";'+s[m.end():]
def serve(s):
    s,n=re.subn(r'^( +)(git\(root, "init", (?:"--quiet", )?"--bare",[^\n]*, (remote|origin)\);)$',lambda g:f'{g[1]}{g[2]}\n{g[1]}serveAsRepository(root, {g[3]});',s,flags=re.M)
    assert n
    return s
def sub(s,f,a,b,count=None):
    c=s.count(a)
    assert c and (count is None or c==count),(f,a,c)
    return s.replace(a,b)
def edit(f,fn):
    s=open(f).read(); s=fn(s,f); open(f,'w').write(s)

def reads(s,f):
    s=sub(s,f,'{ cwd, env: opts.env, rules: opts.rules }','{ cwd, env: { ...repositoryAt(dirname(cwd)), ...opts.env }, rules: opts.rules }')
    return add_import(serve(s),f,['repositoryAt','serveAsRepository'])
edit('src/adapters/github/branch-reads.test.ts',reads)

def disp(s,f):
    s=sub(s,f,'env: { GH_TOKEN: "test-token" },','env: { GH_TOKEN: "test-token", ...repositoryAt(dirname(cwd)) },')
    return add_import(serve(s),f,['repositoryAt','serveAsRepository'])
edit(M+'dispatch-pr-validation.test.ts',disp)
def prb(s,f):
    s=sub(s,f,'env: { GITHUB_OUTPUT: output },\n        cwd,','env: { GITHUB_OUTPUT: output, ...repositoryAt(dirname(cwd)) },\n        cwd,')
    return add_import(serve(s),f,['repositoryAt','serveAsRepository'])
edit(M+'resolve-pr-branch.test.ts',prb)
def isb(s,f):
    s=sub(s,f,'{ rules, cwd, env: { GITHUB_OUTPUT: output } },','{ rules, cwd, env: { GITHUB_OUTPUT: output, ...repositoryAt(dirname(cwd ?? process.cwd())) } },')
    return add_import(serve(s),f,['repositoryAt','serveAsRepository'])
edit(M+'resolve-issue-branch.test.ts',isb)
def cob(s,f):
    s=sub(s,f,'BASE_BRANCH: "", GITHUB_ENV: githubEnv, ...env }','BASE_BRANCH: "", GITHUB_ENV: githubEnv, ...repositoryAt(fixture.root), ...env }')
    return add_import(serve(s),f,['repositoryAt','serveAsRepository'])
edit(M+'checkout-branch.test.ts',cob)

def data(s,f):
    s,n=re.subn(r'(spawn(?:Sync)?\((?:[^;]*?)env: )hermeticEnv\(\)',lambda g:g[1]+'{ ...hermeticEnv(), ...repositoryAt(root) }' if not g[0].startswith('spawnSync("git"') else g[0],s)
    assert n
    return s
def d1(s,f):
    s=data(s,f)
    s=sub(s,f,'  mkdirSync(repo);\n','  serveAsRepository(root, origin);\n  mkdirSync(repo);\n',1)
    return add_import(s,f,['repositoryAt','serveAsRepository'])
edit(M+'lib/atomaton-data.test.ts',d1)
def d2(s,f):
    s=serve(data(s,f))
    s=sub(s,f,'env: { ...hermeticEnv(), GIT_NO_LAZY_FETCH: "1" }, stdio: ["ignore", "pipe", "pipe"]','env: { ...hermeticEnv(), ...repositoryAt(root), GIT_NO_LAZY_FETCH: "1" }, stdio: ["ignore", "pipe", "pipe"]')
    return add_import(s,f,['repositoryAt','serveAsRepository'])
edit(M+'lib/atomaton-data-commit.test.ts',d2)

def prune(s,f):
    s=sub(s,f,'  git(dir, "remote", "add", "origin", dir);\n','  git(dir, "remote", "add", "origin", dir);\n  serveAsRepository(dir, dir);\n')
    s=sub(s,f,'ATOMATON_MACHINERY_ROOT: process.cwd() }','ATOMATON_MACHINERY_ROOT: process.cwd(), ...repositoryAt(repo) }')
    return add_import(s,f,['repositoryAt','serveAsRepository'])
edit(M+'prune-atomaton-data.test.ts',prune)

def fam(s,f):
    s=sub(s,f,'NUMBER: process.env.NUMBER, TYPE: process.env.TYPE };','NUMBER: process.env.NUMBER,\n    TYPE: process.env.TYPE,\n    GITHUB_SERVER_URL: process.env.GITHUB_SERVER_URL,\n    GITHUB_REPOSITORY: process.env.GITHUB_REPOSITORY,\n  };')
    s=sub(s,f,'const saved = { cwd: process.cwd(), NUMBER','const saved = {\n    cwd: process.cwd(),\n    NUMBER')
    s=sub(s,f,'["NUMBER", "TYPE"] as const','["NUMBER", "TYPE", "GITHUB_SERVER_URL", "GITHUB_REPOSITORY"] as const')
    s=sub(s,f,'    process.chdir(join(root, "work"));\n','    serveAsRepository(root, join(root, "origin"));\n    Object.assign(process.env, repositoryAt(root));\n    process.chdir(join(root, "work"));\n')
    return add_import(s,f,['repositoryAt','serveAsRepository'])
edit('src/entrypoints/tools/mcp/lib/github/family.test.ts',fam)

def cfg(s,f):
    s=sub(s,f,'function run(name: string, args: string[], cwd = process.cwd()) {','function run(name: string, args: string[], cwd = process.cwd(), env: Record<string, string> = {}) {')
    s=sub(s,f,'    cwd,\n    env: hermeticEnv(),','    cwd,\n    env: { ...hermeticEnv(), ...env },')
    s=sub(s,f,'return run("write-metrics-report.ts", [], cwd);','// No repository there: the report must not depend on reaching one.\n    return run("write-metrics-report.ts", [], cwd, repositoryAt(cwd));')
    return add_import(s,f,['repositoryAt'])
edit(M+'config-failure-modes.test.ts',cfg)

def gh(s,f):
    s=sub(s,f,'    git("remote", "add", "origin", "ssh://git@example.invalid/o/r.git");\n','    // A server that accepts the connection and never answers.\n    const silent = Bun.serve({ port: 0, hostname: "127.0.0.1", fetch: () => new Promise<Response>(() => {}) });\n')
    s=sub(s,f,'        // The transport sleeps; the "#" drops the host and command git appends.\n        GIT_SSH_COMMAND: "sleep 20 #",\n','        GITHUB_SERVER_URL: `http://127.0.0.1:${silent.port}`,\n        GITHUB_REPOSITORY: "owner/repo",\n')
    return s
edit(M+'record-gh-calls.test.ts',gh)
