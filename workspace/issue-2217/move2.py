import re,pathlib
def sub(path, old, new, count=1):
    p=pathlib.Path(path); s=p.read_text(); n=s.count(old)
    assert n==count,(path,old,n); p.write_text(s.replace(old,new))
sub("src/adapters/github/work-tree.ts",'import { searchPullRequests } from "./ops/pull-request.ts";','import { closePullRequest, searchPullRequests } from "./ops/pull-request.ts";')
sub("src/entrypoints/tools/mcp/lib/github/pr-write.ts",'import { createPullRequest } from','import { createPullRequest, editPullRequest } from')
sub("src/entrypoints/machinery/update-atomaton.ts",'import { createPullRequest } from','import { createPullRequest, editPullRequest } from')

T="tests/contract/write-imports.test.ts"
p=pathlib.Path(T); s=p.read_text()
s,n=re.subn(r' \* write on?.*','',s) if False else (s,0)
start=s.index(" * The files that still import"); end=s.index(" */\n",start)
s=s[:start].rstrip(" *\n")+"\n"+s[end:]
start=s.index("const NOT_YET_MOVED"); end=s.index("/** Whether `source`")
s=s[:start]+s[end:]
start=s.index('describe("gh.ts')
s=s[:start]+'''describe("gh.ts's writing calls", () => {
  test("are imported only by the components", () => {
    const offenders = productionSources()
      .filter((path) => !path.startsWith(COMPONENTS) && path !== GH)
      .filter(takesAWriter);
    expect(offenders, `write through a component in ${COMPONENTS} instead: ${offenders.join(", ")}`).toEqual([]);
  });

  // Without this, a scan that stopped recognising an import would pass on nothing.
  test("are seen by the scan in a component that imports one", () => {
    expect(takesAWriter(`${COMPONENTS}issue.ts`)).toBe(true);
  });
});
'''
p.write_text(s)

M="tests/contract/merge-sites.test.ts"
sub(M,''' * The merge call is now in one module, and that module reaches it only after a
 * verdict. Two shapes''',''' * The merge is now reached through one module, which makes it only after a verdict;
 * the argv itself is in the pull request component. Two shapes''')
sub(M,'''/**
 * The one module allowed to build the command.
 *
 * Not''','''/** The component that builds the command, and the one module allowed to call it. */
const BUILDS_THE_CALL = "src/adapters/github/ops/pull-request.ts";

/**
 * Not''')
sub(M,'is "who may write the call", so a merge is\n * a call to a named function rather than an argv nobody else can see.','is "who may reach the call", so a merge is\n * a call to a function that asks for a verdict first.')
sub(M,'const MAY_BUILD_THE_CALL =','const MAY_CALL_IT =')
sub(M,'''  test("only the shared merge module builds a `gh pr merge` command", () => {
    const offenders = sourceFiles()
      .filter((path) => path !== MAY_BUILD_THE_CALL)''','''  test("only the pull request component builds a `gh pr merge` command", () => {
    const offenders = sourceFiles()
      .filter((path) => path !== BUILDS_THE_CALL)''')
sub(M,'''  test("nothing merges through the GraphQL API"''','''  test("only the shared merge module calls the component's merge", () => {
    const offenders = sourceFiles()
      .filter((path) => path !== BUILDS_THE_CALL && path !== MAY_CALL_IT)
      .filter((path) => /\\bmergeAtHead\\b/.test(readFileSync(path, "utf8")));

    expect(
      offenders,
      `these merge without asking whether it is allowed; call executeMerge: ${offenders.join(", ")}`,
    ).toEqual([]);
  });

  test("nothing merges through the GraphQL API"''')

L="src/adapters/github/link-cleanup.test.ts"
s=pathlib.Path(L).read_text()
print(s[s.index("const io: CleanupIo"):][:1800])

D="docs/contributing/architecture.md"
p=pathlib.Path(D); s=p.read_text()
start=s.index("`adapters/github/ops/` holds one module"); end=s.index("There is no port layer")
s=s[:start]+'''`adapters/github/ops/` holds one module per concept written to — a comment is
`ops/comment.ts`, an issue `ops/issue.ts`, a pull request `ops/pull-request.ts`,
a branch `ops/branch.ts`, and so on for the other files there. A component is a
set of functions, not a class. Only a component imports `gh.ts`'s writing calls
(`gh`, `ghAs`, `ghGraphql`), and `tests/contract/write-imports.test.ts` holds
that. A read uses `ghRead` or one of the other reading calls where it is made. It
sits in a component instead when it has to be one attempt, as the code search and
the conditional comment poll do, or when it belongs with a write there, as the
pull request searches do. Gathering the reads is a separate question this rule
does not cover.

'''+s[end:]
p.write_text(s)
