def sub(path, old, new, count=1):
    s = open(path).read()
    assert s.count(old) == count, (path, old, s.count(old))
    open(path, "w").write(s.replace(old, new))
p = "src/entrypoints/machinery/lib/superseded-updates.ts"
sub(p, '''  const closed = gh(
    "pr", "close", String(number), "--repo", repo, "--comment",
    withLLMContext(''', '''  const closed = closePullRequest(
    repo,
    number,
    withLLMContext(''')
sub(p, 'import { gh, ghRead, splitConcatenatedJson } from "../../../adapters/github/gh.ts";\n', 'import { ghRead, splitConcatenatedJson } from "../../../adapters/github/gh.ts";\nimport { closePullRequest } from "../../../adapters/github/ops/pull-request.ts";\n')
p = "src/entrypoints/machinery/update-atomaton.ts"
sub(p, 'gh("pr", "edit", String(prNumber), "--repo", repo, "--body", updateBody(report, posted ? "confirmed" : "stale"))', 'editPullRequest(repo, prNumber, { body: updateBody(report, posted ? "confirmed" : "stale") })')
