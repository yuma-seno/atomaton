def sub(p,a,b,c=1):
    s=open(p).read()
    assert s.count(a)==c,(p,a[:60],s.count(a))
    open(p,'w').write(s.replace(a,b))
def imp(p,line,after):
    s=open(p).read(); i=s.index(after); j=s.index('\n',i)+1
    open(p,'w').write(s[:j]+line+'\n'+s[j:])
G='src/adapters/github/'; M='src/entrypoints/machinery/'
p=G+'thread.ts'
sub(p,'const issue = ghRead("api", `repos/${repo}/issues/${number}`, "--jq", ".body");','const issue = readIssueField(repo, number, "body");')
imp(p,'import { readIssueField } from "./issue-object.ts";','from "./gh.ts"')
p=G+'start-chain.ts'
sub(p,'const { code, stdout, stderr } = ghRead("api", `repos/${repo}/issues/${number}`, "--jq", ".body");','const { code, stdout, stderr } = readIssueField(repo, number, "body");')
sub(p,'import { ghRead } from "./gh.ts";','import { sharedReads } from "./gh.ts";\nimport { readIssueField } from "./issue-object.ts";')
sub(p,'''export function readStartChain(repo: string, number: number, ownRun?: number): ChainNode[] {
''','''export function readStartChain(repo: string, number: number, ownRun?: number): ChainNode[] {
  return sharedReads(() => walkStartChain(repo, number, ownRun));
}

function walkStartChain(repo: string, number: number, ownRun: number | undefined): ChainNode[] {
''')
p=G+'work-tree.ts'
sub(p,'const { code, stdout, stderr } = ghRead("api", `repos/${repo}/issues/${number}`);','const { code, stdout, stderr } = readIssueObject(repo, number);')
if 'ghRead(' not in open(p).read(): sub(p,'import { gh, ghRead } from "./gh.ts";','import { gh } from "./gh.ts";')
imp(p,'import { readIssueObject } from "./issue-object.ts";','from "./gh.ts"')
p=G+'target-state.ts'
sub(p,'''  const path = repo ? `repos/${repo}/issues/${number}` : `repos/{owner}/{repo}/issues/${number}`;
  const { code, stdout, stderr } = ghRead("api", path);''','''  const { code, stdout, stderr } = readIssueObject(repo || undefined, number);''')
sub(p,'import { ghRead } from "./gh.ts";','import { readIssueObject } from "./issue-object.ts";')
p=G+'participants.ts'
sub(p,'const collect = (args: string[], read: (json: unknown) => unknown[]) => {\n    const { code, stdout } = gh(...args);','const collect = ({ code, stdout }: RunResult, read: (json: unknown) => unknown[]) => {')
sub(p,'collect(["api", `repos/${repo}/issues/${number}`], (json)','collect(readIssueObject(repo, number), (json)')
s=open(p).read()
print([l for l in s.split('\n') if 'collect(' in l or 'gh(' in l])
p=G+'notify.ts'
s=open(p).read(); i=s.index('  const { code, stderr, stdout } = gh(\n'); j=s.index('/**\n * The issue this one is under',i)
s=s[:i]+'''  const { code, stderr, stdout } = readIssueObject(repo, number);
  if (code !== 0 || !stdout.trim()) {
    log(`WARN could not read issue #${number} to resolve a mention: ${stderr.trim() || `gh exited ${code}`}`);
    return {};
  }
  try {
    const issue = JSON.parse(stdout) as { body?: string; user?: { login?: string; type?: string }; pull_request?: unknown };
    // `is_pr` decides which way the walk goes up, and this endpoint answers for both
    // kinds, which is why it is asked here rather than guessed from the number.
    return { body: issue.body, login: issue.user?.login, type: issue.user?.type, is_pr: issue.pull_request != null };
  } catch {
    log(`WARN issue #${number} lookup was not valid JSON; no mention will be resolved from it`);
    return {};
  }
}

'''+s[j:]
sub_s='export function resolveNotify(repo: string, number: number): string {\n'
s=s.replace(sub_s, sub_s+'  return sharedReads(() => walkForRequester(repo, number));\n}\n\nfunction walkForRequester(repo: string, number: number): string {\n')
s=s.replace('import { gh } from "./gh.ts";','import { sharedReads } from "./gh.ts";\nimport { readIssueObject } from "./issue-object.ts";')
open(p,'w').write(s)
print([l for l in s.split('\n') if 'gh(' in l])
p=G+'workspace-scope.ts'
s=open(p).read()
sig='export function resolveWorkspaceScope(repo: string, type: string, number: string | number): WorkspaceScope {\n'
sub(p,sig,sig+'  return sharedReads(() => walkToRoot(repo, type, number));\n}\n\nfunction walkToRoot(repo: string, type: string, number: string | number): WorkspaceScope {\n')
s=open(p).read(); i=s.index('import '); open(p,'w').write(s[:i]+'import { sharedReads } from "./gh.ts";\n'+s[i:])
p=M+'resume-waiting-issue.ts'
sub(p,'ghRead("api", `repos/${repo}/issues/${closed}`)','readIssueObject(repo, closed)')
p=M+'resolve-issue-branch.ts'
sub(p,'ghRead("api", `repos/${repo}/issues/${issue}`)','readIssueObject(repo, issue)')
p=M+'launch-gate.ts'
sub(p,'ghRead("api", `repos/${repo}/issues/${issue}`, "--jq", ".state")','readIssueField(repo, issue, "state")')
p=M+'patrol-runner-health.ts'
sub(p,'existing = ghJson<{ body?: string | null }>("api", `repos/${repo}/issues/${notice}`)?.body ?? null;','''const read = readIssueField(repo, notice, "body");
      existing = read.code === 0 ? read.stdout : null;''')
p=M+'fetch-events.ts'
sub(p,'const issue = requiredJson<GhIssueApi>(`issue #${issueNum}`, "api", `repos/${owner}/${repo}/issues/${issueNum}`);','const issue = parsedOrThrow<GhIssueApi>(`issue #${issueNum}`, readIssueObject(`${owner}/${repo}`, issueNum));')
s=open(p).read()
print(s.count('requiredJson'))
