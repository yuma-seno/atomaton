import re
def sub(path, old, new, count=1):
    s = open(path, encoding="utf-8").read()
    assert s.count(old) == count, (path, old, s.count(old))
    open(path, "w", encoding="utf-8").write(s.replace(old, new))

p="src/entrypoints/tools/mcp/lib/github/pr-write.ts"
s=open(p).read()
a=s.index('  const cmd = ["pr", "create"'); b=s.index('  log(`createPr: gh pr create rc=')
s=s[:a]+'''  log(`createPr: opening head=${JSON.stringify(branch)} title=${JSON.stringify(title)} body=${body?.length ?? 0} chars`);
  const { code, stdout, stderr } = createPullRequest(REPO, { title, head: branch, base, body });
'''+s[b:]
old='const created = gh("pr", "create", "--repo", REPO, "--title", a.title, "--head", branch, "--base", tip.base, "--body", fullBody);'
assert s.count(old)==1
s=s.replace(old,'const created = createPullRequest(REPO, { title: a.title, head: branch, base: tip.base, body: fullBody });')
s=s.replace('import { gh, gitRun } from "../../../../../adapters/github/gh.ts";\n','import { gh, gitRun } from "../../../../../adapters/github/gh.ts";\nimport { createPullRequest } from "../../../../../adapters/github/ops/pull-request.ts";\n')
open(p,"w").write(s)

p="src/entrypoints/machinery/update-atomaton.ts"
s=open(p).read()
a=s.index('    const created = gh(\n      "pr", "create"'); b=s.index('    if (created.code !== 0) {',a)
s=s[:a]+'''    const created = createPullRequest(repo, { title: updateTitle(targetTag), head: branch, base, body: updateBody(report) });
'''+s[b:]
s=s.replace('import { gh, ghRead } from "../../adapters/github/gh.ts";\n','import { gh, ghRead } from "../../adapters/github/gh.ts";\nimport { createPullRequest } from "../../adapters/github/ops/pull-request.ts";\n')
open(p,"w").write(s)

p="src/entrypoints/tools/mcp/lib/github/git.ts"
sub(p,'const open = gh("pr", "list", "--repo", REPO, "--head", branch, "--state", "open", "--json", "number,isCrossRepository");','const open = listOpenPullRequestsOnHeadOnce(REPO, branch);')
sub(p,'import { gh, gitRun, nothingToCommit } from "../../../../../adapters/github/gh.ts";\n','import { gitRun, nothingToCommit } from "../../../../../adapters/github/gh.ts";\nimport { listOpenPullRequestsOnHeadOnce } from "../../../../../adapters/github/ops/pull-request.ts";\n')

p="src/entrypoints/tools/mcp/lib/github/pr-read.ts"
sub(p,'''  const pullRequests = ghJsonOrThrow<unknown[]>("pr", "list", "--repo", REPO, "--state", state, "--limit", String(limit), "--json", "number,title,state,headRefName,baseRefName") ?? [];
''','''  const listed = listPullRequestsOnce(REPO, state, limit);
  if (listed.code) mcpFail(listed.stderr || listed.stdout);
  const pullRequests = listed.stdout ? (JSON.parse(listed.stdout) as unknown[]) : [];
''')
sub(p,'import { gh, splitConcatenatedJson } from "../../../../../adapters/github/gh.ts";\n','import { gh, splitConcatenatedJson } from "../../../../../adapters/github/gh.ts";\nimport { listPullRequestsOnce } from "../../../../../adapters/github/ops/pull-request.ts";\n')

p="src/entrypoints/machinery/lib/open-pull-request.ts"
s=open(p).read()
a=s.index('export function prOnHead('); b=s.index('  if (result.code !== 0) {',a)
s=s[:a]+'''export function prOnHead(
  repo: string,
  branch: string,
  token: UpdateToken,
  list: typeof listPullRequestsOnHeadAs = listPullRequestsOnHeadAs,
): PrOnHead {
  // Every state, not `open`: a closed pull request is the answer that stops a declined
  // version from being opened again, and an open-only read cannot see it (#1227).
  const result = list(token, repo, branch);
'''+s[b:]
s=s.replace('import { ghReadAs } from "../../../adapters/github/gh.ts";\n','import { listPullRequestsOnHeadAs } from "../../../adapters/github/ops/pull-request.ts";\n')
open(p,"w").write(s)

p="src/adapters/github/issue-branches.ts"
sub(p,'''  const owner = repo.split("/", 1)[0] ?? "";
  const prs = gh("api", `repos/${repo}/pulls?state=all&per_page=100&head=${owner}:${branch}`);
''','''  const prs = listPullRequestsFromBranchOnce(repo, branch);
''')
sub(p,'import { gh } from "./gh.ts";\n','import { gh } from "./gh.ts";\nimport { listPullRequestsFromBranchOnce } from "./ops/pull-request.ts";\n')

p="src/adapters/github/merge-queue-thread.ts"
sub(p,'const read = ghRead("api", `repos/${repo}/pulls?state=open&base=${encodeURIComponent(base)}&per_page=100`, "--paginate");','const read = listOpenPullRequestsIntoBase(repo, base);')
sub(p,'import { ghRead, splitConcatenatedJson } from "./gh.ts";\n','import { splitConcatenatedJson } from "./gh.ts";\nimport { listOpenPullRequestsIntoBase } from "./ops/pull-request.ts";\n')

p="src/adapters/github/work-tree.ts"
sub(p,'''  const prs = ghRead(
    "pr", "list", "--repo", repo, "--state", "all", "--limit", "200",
    "--search", `${PARENT_ISSUE_TAG.search(parent)} in:body`,
    "--json", "number,body,state,labels",
  );
''','''  const prs = searchPullRequests(repo, `${PARENT_ISSUE_TAG.search(parent)} in:body`, 200, "number,body,state,labels");
''')
sub(p,'import { gh, ghRead } from "./gh.ts";\n','import { gh, ghRead } from "./gh.ts";\nimport { searchPullRequests } from "./ops/pull-request.ts";\n')

p="src/entrypoints/machinery/fetch-events.ts"
sub(p,'''  const prs = ghJson<{ number: number; body: string | null }[]>(
    "pr", "list", "--repo", `${owner}/${repo}`, "--state", "all",
    "--search", `"${PARENT_ISSUE_TAG.search(issueNumber)}" in:body`,
    "--limit", "1000", "--json", "number,body",
  ) ?? [];
''','''  const prs = searchPullRequestsOnce<{ number: number; body: string | null }>(
    `${owner}/${repo}`, `"${PARENT_ISSUE_TAG.search(issueNumber)}" in:body`, 1000, "number,body",
  );
''')
s=open(p).read()
line='import { ghJson, ghPaginated, ghRead } from "../../adapters/github/gh.ts";\n'
others=re.findall(r'\bghJson\b',s.replace(line,''))
names="ghJson, ghPaginated, ghRead" if others else "ghPaginated, ghRead"
sub(p,line,'import { %s } from "../../adapters/github/gh.ts";\nimport { searchPullRequestsOnce } from "../../adapters/github/ops/pull-request.ts";\n'%names)

sub("tests/contract/write-imports.test.ts",'  "src/entrypoints/tools/mcp/lib/github/git.ts",\n','')

p="tests/contract/pr-read-sites.test.ts"
s=open(p).read()
a=s.index('/** Every `.ts` under `src/`, excluding tests'); b=s.index('/**\n * The pull request\'s own endpoint',a)
s=s[:a]+s[b:]
s=s.replace('sourceFiles()','productionSources()')
open(p,"w").write(s)

sub("docs/contributing/architecture.md",'until then `tests/contract/write-imports.test.ts` lists the files that still do,','until then `tests/contract/write-imports.test.ts` lists the files that still do,')
