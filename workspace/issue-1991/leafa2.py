import re
def sub(p,old,new,count=1):
    s=open(p).read()
    assert s.count(old)==count,(p,old,s.count(old))
    open(p,'w').write(s.replace(old,new))

p='src/domain/delivery/auto-merge.test.ts'
s=open(p).read()
a=s.index('const release = (over')
new='''const release = (over: Partial<AutoMergeFacts> = {}): AutoMergeFacts => ({
  body: "<!-- atomaton:auto-merge=release -->",
  authoredByBot: true,
  headSha: SHA,
  statuses: vouched(),
  ...over,
});
const update = (over: Partial<AutoMergeFacts> = {}) => release({ body: "<!-- atomaton:auto-merge=update -->", ...over });

describe("autoMergeEligibility", () => {
  test("a vouched release merges with the workflow token, whatever files it changes", () => {
    expect(autoMergeEligibility(release())).toEqual({ ok: true, kind: "release", token: "workflow" });
  });

  test("a vouched update merges with the update token", () => {
    expect(autoMergeEligibility(update())).toEqual({ ok: true, kind: "update", token: "update" });
  });

  const refused = (facts: AutoMergeFacts, why: string) => {
    const answer = autoMergeEligibility(facts);
    expect(answer.ok).toBe(false);
    expect(!answer.ok && answer.detail).toContain(why);
  };

  test("a person-authored marked pull request is refused", () => refused(release({ authoredByBot: false }), "not opened by a bot"));
'''
b=s.index('  test("a missing status is refused"')
s=s[:a]+new+s[b:]
s=s.replace('  type AutoMergeFacts,\n  type AutoMergeParams,\n','  type AutoMergeFacts,\n')
open(p,'w').write(s)

p='src/adapters/github/merge-execution.test.ts'
s=open(p).read()
a=s.index('/** What the update machinery passes')
b=s.index('/** The provenance status on either head')
s=s[:a]+s[b:]
s=s.replace('token?: string; autoMerge?: unknown },','token?: string },')
s=s.replace('        ...(request.autoMerge ? { autoMerge: request.autoMerge } : {}),\n','')
s=s.replace('  const RELEASE_ALLOWED = { releasePaths: ["package.json"] };\n','')
s=s.replace(', autoMerge: RELEASE_ALLOWED','').replace(', autoMerge: UPDATE_ALLOWED','')
s=s.replace('stdout: "[\\"modified\\",\\"package.json\\",\\"\\"]" };','stdout: "[\\"modified\\",\\"src/anything.ts\\",\\"\\"]" };')
open(p,'w').write(s)

sub('src/adapters/github/merge-signals.test.ts','headRefOid: string; body: string; changedPaths: string[] | undefined };','headRefOid: string; body: string };')
sub('src/adapters/github/merge-signals.test.ts','        changedPaths: [],\n','')

p='src/domain/delivery/deliverable-integrity.test.ts'
s=open(p).read()
i=s.index('const withBump')
print(s[i-900:i+1500])

sub('tests/contract/auto-merge-job.test.ts','const GRANTED_TO = new Set(["atomaton-release.yml", "atomaton-update.yml"]);','const GRANTED_TO = new Set(["atomaton-update.yml"]);')
sub('tests/contract/auto-merge-job.test.ts','test("only the release and update workflows grant it"','test("only the update workflow grants it"')
sub('tests/contract/auto-merge-job.test.ts','is pinned to the two workflows that do.','is pinned to the one shipped workflow that does.')
s=open('tests/contract/push-sites.test.ts').read()
s=re.sub(r'  "src/entrypoints/machinery/release-pr\.ts": [^\n]*\n','',s)
open('tests/contract/push-sites.test.ts','w').write(s)
sub('tests/contract/merge-sites.test.ts','''release and update pull requests the machinery opened) and `merge-pr.ts` (the release workflow, which used to do it from bash). A fourth''','''release and update pull requests the machinery opened) and `merge-pr.ts`. A fourth''')

p='docs/reference/config.md'
s=open(p).read()
s=re.sub(r'\| `release\.bump\.[a-z]+` \|[^\n]*\n','',s)
a=s.index('### `release.bump`')
m=re.compile(r'\n##+ ').search(s,a+5)
print(repr(s[a-200:m.start()+200]))
s=s[:a]+s[m.start()+1:]
open(p,'w').write(s)
