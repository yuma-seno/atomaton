def sub(p,a,b,c=1):
    s=open(p).read()
    assert s.count(a)==c,(p,a[:60],s.count(a))
    open(p,'w').write(s.replace(a,b))
G='src/adapters/github/'; M='src/entrypoints/machinery/'
p=G+'participants.ts'
sub(p,'collect(["api", `repos/${repo}/collaborators`, "--paginate"], (json) =>','collect(gh("api", `repos/${repo}/collaborators`, "--paginate"), (json) =>')
sub(p,'import { gh } from "./gh.ts";','import { gh, type RunResult } from "./gh.ts";\nimport { readIssueObject } from "./issue-object.ts";')
p=M+'fetch-events.ts'
s=open(p).read()
i=s.index('function requiredJson<T>'); j=s.index('\n}\n',i)+3
s=s[:i]+'''function parsedOrThrow<T>(what: string, { code, stdout, stderr }: RunResult): T {
  if (code !== 0) {
    throw new Error(`Could not fetch ${what}, which a run cannot proceed without: ${stderr || stdout}`);
  }
  return JSON.parse(stdout) as T;
}
'''+s[j:]
s=s.replace('function main(): void {\n','function main(): void {\n  // Nothing here writes or waits: the run\'s context is one look at the thread.\n  sharedReads(assemble);\n}\n\nfunction assemble(): void {\n')
open(p,'w').write(s)
