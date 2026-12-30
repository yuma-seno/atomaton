import glob,re
def sub(path, old, new, count=1):
    s = open(path).read()
    assert s.count(old) == count, (path, old, s.count(old))
    open(path, "w").write(s.replace(old, new))

for path in glob.glob("src/**/*.ts", recursive=True):
    s = open(path).read()
    n = re.sub(r'((?:\.\./)*adapters/github/)comments\.ts"', r'\1ops/comment.ts"', s)
    if path.startswith("src/adapters/github/"):
        n = n.replace('from "./comments.ts"', 'from "./ops/comment.ts"')
    if n != s:
        print("import", path); open(path, "w").write(n)

p = "src/entrypoints/tools/lib/reopen-unfinished.ts"
sub(p, 'import { gh } from "../../../adapters/github/gh.ts";\n', 'import { closeIssue, reopenIssueByCommand } from "../../../adapters/github/ops/issue.ts";\n')
sub(p, 'gh("issue", "reopen", String(issue), "--repo", repo)', 'reopenIssueByCommand(repo, issue)')
sub(p, 'gh("issue", "close", String(issue), "--repo", repo, "--reason", "not planned")', 'closeIssue(repo, issue, { reason: "not planned" })')

p = "src/entrypoints/tools/lib/return-to-parent.ts"
sub(p, 'import { gh, gitRun, mustSucceed } from "../../../adapters/github/gh.ts";\n', 'import { gitRun, mustSucceed } from "../../../adapters/github/gh.ts";\n')
sub(p, 'import { issueLinks } from "../../../adapters/github/issue-links.ts";\n', 'import { issueLinks } from "../../../adapters/github/issue-links.ts";\nimport { closeIssue } from "../../../adapters/github/ops/issue.ts";\nimport { closePullRequest } from "../../../adapters/github/ops/pull-request.ts";\n')
sub(p, 'gh("pr", "close", String(open.number), "--repo", repo)', 'closePullRequest(repo, open.number)')
sub(p, 'gh("issue", "close", String(issue), "--repo", repo, "--reason", "not planned")', 'closeIssue(repo, issue, { reason: "not planned" })')
