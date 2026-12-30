def sub(path, old, new, count=1):
    s = open(path).read()
    assert s.count(old) == count, (path, old, s.count(old))
    open(path, "w").write(s.replace(old, new))
p = "src/entrypoints/machinery/lib/superseded-updates.ts"
sub(p, '''  const listed = ghRead(
    "pr", "list", "--repo", repo, "--state", "open", "--limit", "200",
    "--json", "number,headRefName,isCrossRepository",
  );
''', '''  const listed = listOpenPullRequestHeads(repo, 200);
''')
sub(p, 'import { closePullRequest }', 'import { closePullRequest, listOpenPullRequestHeads }')
p = "src/adapters/github/ops/pull-request.ts"
sub(p, '''/**
 * OPEN pull requests whose head branch is named''', '''/**
 * OPEN pull requests of every base and head with their head branches, with retries: a
 * fork's are included, and told apart by `isCrossRepository`.
 */
export function listOpenPullRequestHeads(repo: string, limit: number): RunResult {
  return ghRead(
    "pr", "list", "--repo", repo, "--state", "open", "--limit", String(limit),
    "--json", "number,headRefName,isCrossRepository",
  );
}

/**
 * OPEN pull requests whose head branch is named''')
