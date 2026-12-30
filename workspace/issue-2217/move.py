import re,pathlib
def sub(path, old, new, count=1):
    p=pathlib.Path(path); s=p.read_text()
    n=s.count(old)
    assert n==count, (path,old,n)
    p.write_text(s.replace(old,new))
def write(path,text): pathlib.Path(path).write_text(text)
O="src/adapters/github/ops/"
write(O+"branch.ts",'''/**
 * ops/branch.ts — the branch component: creating, deleting and merging into a branch on
 * GitHub. Pushing commits is `git`, not this.
 */
import { gh, type RunResult } from "../gh.ts";

/** Create `branch` at `sha`. No retry. */
export function createBranch(repo: string, branch: string, sha: string): RunResult {
  return gh("api", `repos/${repo}/git/refs`, "-X", "POST", "-f", `ref=refs/heads/${branch}`, "-f", `sha=${sha}`);
}

/** Delete `branch`. No retry: the caller decides what a refused delete means. */
export function deleteBranch(repo: string, branch: string): RunResult {
  return gh("api", "-X", "DELETE", `repos/${repo}/git/refs/heads/${branch}`);
}

/** Merge `head` into `branch` on GitHub's side. No retry: a repeat could merge a newer head. */
export function mergeIntoBranch(repo: string, branch: string, head: string): RunResult {
  return gh("api", `repos/${repo}/merges`, "--method", "POST", "-f", `base=${branch}`, "-f", `head=${head}`);
}
''')
write(O+"sub-issue.ts",'''/**
 * ops/sub-issue.ts — the sub-issue link component: putting an issue under another, and
 * taking it out. The arguments are GraphQL node ids. One attempt each, and each throws
 * when GitHub refuses.
 */
import { ghGraphql } from "../gh.ts";

/** Link `sub` under `parent`. `replaceParent` also takes it out from under any other issue. */
export function addSubIssue(parent: string, sub: string, options: { replaceParent: boolean }): void {
  ghGraphql(
    `mutation($parent:ID!,$sub:ID!){addSubIssue(input:{issueId:$parent,subIssueId:$sub,replaceParent:${options.replaceParent}}){issue{number}}}`,
    { parent, sub },
  );
}

/** Take `sub` out from under `parent`. */
export function removeSubIssue(parent: string, sub: string): void {
  ghGraphql("mutation($parent:ID!,$sub:ID!){removeSubIssue(input:{issueId:$parent,subIssueId:$sub}){issue{number}}}", {
    parent,
    sub,
  });
}
''')
write(O+"commit-status.ts",'''/** ops/commit-status.ts — the commit status component. One attempt. */
import { gh, type RunResult } from "../gh.ts";

/** Put one status on `sha`. */
export function createCommitStatus(
  repo: string,
  sha: string,
  status: { state: "success"; context: string; description: string },
): RunResult {
  return gh(
    "api", "-X", "POST", `repos/${repo}/statuses/${sha}`,
    "-f", `state=${status.state}`, "-f", `context=${status.context}`,
    "-f", `description=${status.description}`,
  );
}
''')
write(O+"check-run.ts",'''/** ops/check-run.ts — the check run component. One attempt: the caller owns the backoff. */
import { gh, type RunResult } from "../gh.ts";

/** Create (`POST`) or update (`PATCH`) the check run at `path`. */
export function writeCheckRun(verb: "POST" | "PATCH", path: string, fields: object): RunResult {
  return gh("api", "--method", verb, path, ...Object.entries(fields).flatMap(([key, value]) => ["-f", `${key}=${value}`]));
}
''')
write(O+"workflow-run.ts",'''/**
 * ops/workflow-run.ts — the workflow run component. Starting a run is `dispatchWorkflow`
 * in `../gh.ts`, which this does not do.
 */
import { gh, type RunResult } from "../gh.ts";

/** Ask GitHub to cancel one run. One attempt. */
export function cancelRun(repo: string, runId: number): RunResult {
  return gh("run", "cancel", String(runId), "--repo", repo);
}
''')
write(O+"code-search.ts",'''/** ops/code-search.ts — GitHub code search. */
import { gh, type RunResult } from "../gh.ts";

/**
 * One attempt, not `ghRead`: the caller waits out the rate limit itself and counts that
 * time against a budget, which retries in here would spend without being counted.
 */
export function searchCodeOnce(repo: string, query: string): RunResult {
  return gh("search", "code", query, "--repo", repo, "--limit", "30");
}
''')
p=pathlib.Path(O+"comment.ts")
p.write_text(p.read_text()+'''
/**
 * A comment list page with its headers, asked conditionally when `etag` is given.
 *
 * One attempt, not `ghRead`: a 304 makes `gh` exit non-zero although it is an answer, and
 * the caller polls, so its next poll is the retry and a wait in here would delay a stop.
 */
export function getCommentsIfChanged(url: string, etag: string | undefined): RunResult {
  return gh("api", "-i", ...(etag === undefined ? [] : ["-H", `If-None-Match: ${etag}`]), url);
}
''')
p=pathlib.Path(O+"issue.ts")
p.write_text(p.read_text()+'''
/** Open a closed issue again. No retry. */
export function reopenIssue(repo: string, number: number | string): RunResult {
  return gh("api", "--method", "PATCH", `repos/${repo}/issues/${number}`, "-f", "state=open");
}
''')
p=pathlib.Path(O+"pull-request.ts")
s=p.read_text()
s=s.replace('import { gh, ghJson, ghRead, ghReadAs, type RunResult }','import { gh, ghAs, ghJson, ghRead, ghReadAs, type RunResult }')
s=s.replace(''' * ops/pull-request.ts — the pull request component: the one place a pull request is
 * opened, or looked for by a condition.''',''' * ops/pull-request.ts — the pull request component: the one place a pull request is
 * opened, edited, closed, merged, or looked for by a condition.''')
s=s.replace('''/** Pull requests of every base and head, in one state.''','''/** Replace a pull request's body, and its title when one is given. No retry. */
export function editPullRequest(
  repo: string,
  number: number | string,
  content: { title?: string; body: string },
): RunResult {
  const { title, body } = content;
  return gh(
    "pr", "edit", String(number), "--repo", repo,
    ...(title === undefined ? [] : ["--title", title]),
    "--body", body,
  );
}

/** Close one pull request without merging it. No retry. */
export function closePullRequest(repo: string, number: number | string): RunResult {
  return gh("pr", "close", String(number), "--repo", repo);
}

/**
 * Merge one pull request with a merge commit, only while its head is `headOid`. As `token`
 * when one is given. No retry.
 *
 * Call it from `merge-execution.ts` only, which asks whether the merge is allowed first.
 * `tests/contract/merge-sites.test.ts` holds that.
 */
export function mergeAtHead(repo: string, number: number, headOid: string, token?: UpdateToken): RunResult {
  const argv = ["pr", "merge", String(number), "--repo", repo, "--merge", "--match-head-commit", headOid];
  return token === undefined ? gh(...argv) : ghAs(token, ...argv);
}

/** Pull requests of every base and head, in one state.''')
p.write_text(s)

A="src/adapters/github/"
# reads
sub(A+"participants.ts",'import { gh } from "./gh.ts";','import { ghRead } from "./gh.ts";')
sub(A+"participants.ts",'= gh(...args);','= ghRead(...args);')
sub(A+"issue-branches.ts",'import { gh } from "./gh.ts";','import { ghRead } from "./gh.ts";')
sub(A+"issue-branches.ts",'const refs = gh("api",','const refs = ghRead("api",')
sub(A+"notify.ts",'import { gh } from "./gh.ts";','import { ghRead } from "./gh.ts";')
sub(A+"notify.ts",'stdout } = gh(\n','stdout } = ghRead(\n')
sub(A+"git-tags.ts",'import { gh } from "./gh.ts";','import { ghRead } from "./gh.ts";')
p=pathlib.Path(A+"git-tags.ts"); s=p.read_text(); assert s.count("= gh(")==3; p.write_text(s.replace("= gh(","= ghRead("))
# writes
sub(A+"work-tree.ts",'import { gh, ghRead } from "./gh.ts";','import { ghRead } from "./gh.ts";')
sub(A+"work-tree.ts",'gh("pr", "close", String(node.number), "--repo", repo)','closePullRequest(repo, node.number)')
sub(A+"branch-placement.ts",'import { gh, gitRun, mustSucceed } from "./gh.ts";','import { gitRun, mustSucceed } from "./gh.ts";\nimport { createBranch } from "./ops/branch.ts";')
p=pathlib.Path(A+"branch-placement.ts"); s=p.read_text()
s,n=re.subn(r'const \{ code, stderr, stdout \} = gh\(\n\s*"api", `repos/\$\{repo\}/git/refs`, "-X", "POST",\n[^\n]*\n\s*\);','const { code, stderr, stdout } = createBranch(repo, parentBranch, sha);',s); assert n==1; p.write_text(s)
M=A+"merge-execution.ts"
sub(M,'import { gh, ghAs, ghRead, splitConcatenatedJson } from "./gh.ts";','import { ghRead, splitConcatenatedJson } from "./gh.ts";\nimport { deleteBranch } from "./ops/branch.ts";\nimport { createCommitStatus } from "./ops/commit-status.ts";\nimport { mergeAtHead } from "./ops/pull-request.ts";')
sub(M,'''  const argv = ["pr", "merge", String(number), "--repo", repo, "--merge", "--match-head-commit", refs.headRefOid];
  const result = token === undefined ? gh(...argv) : ghAs(token, ...argv);''','''  const result = mergeAtHead(repo, number, refs.headRefOid, token);''')
p=pathlib.Path(M); s=p.read_text()
s,n=re.subn(r'const \{ code, stderr, stdout \} = gh\(\n\s*"api", "-X", "POST", `repos/\$\{repo\}/statuses/\$\{sha\}`,.*?\n  \);','''const { code, stderr, stdout } = createCommitStatus(repo, sha, {
    state: "success",
    context: PROVENANCE_CONTEXT,
    description,
  });''',s,flags=re.S); assert n==1; p.write_text(s)
sub(M,'const { code, stderr, stdout } = gh("api", "-X", "DELETE", `repos/${repo}/git/refs/heads/${branch}`);','const { code, stderr, stdout } = deleteBranch(repo, branch);')

L=A+"link-cleanup.ts"
sub(L,'import { ghGraphql, ghGraphqlRead } from "./gh.ts";','import { ghGraphqlRead } from "./gh.ts";\nimport { addSubIssue, removeSubIssue } from "./ops/sub-issue.ts";')
sub(L,'''  mutate: GraphqlRead;
''','''  /** Put `sub` back under `parent`, out from under whatever it is shown under now. */
  relink(parent: string, sub: string): void;
  unlink(parent: string, sub: string): void;
''')
sub(L,'''  mutate: ghGraphql,
''','''  // `replaceParent` takes the child out of whatever it is shown under now, so one call
  // covers an invalid add and an invalid remove at once.
  relink: (parent, sub) => addSubIssue(parent, sub, { replaceParent: true }),
  unlink: removeSubIssue,
''')
p=pathlib.Path(L); s=p.read_text()
s,n=re.subn(r'\nconst UNLINK = .*?replaceParent:true\}\)\{issue\{number\}\}\}";\n','',s,flags=re.S); assert n==1; p.write_text(s)
sub(L,'io.mutate(RELINK, { parent: ids.parent.id, sub: ids.child.id });','io.relink(ids.parent.id, ids.child.id);')
sub(L,'io.mutate(UNLINK, { parent: ids.parent.id, sub: ids.child.id });','io.unlink(ids.parent.id, ids.child.id);')

E="src/entrypoints/"
I=E+"tools/mcp/lib/github/issues.ts"
sub(I,'import { ghGraphql } from "../../../../../adapters/github/gh.ts";','import { addSubIssue } from "../../../../../adapters/github/ops/sub-issue.ts";')
p=pathlib.Path(I); s=p.read_text()
s,n=re.subn(r'ghGraphql\(\n\s*"mutation\(\$parent:ID!,\$sub:ID!\)\{addSubIssue.*?\n    \);','addSubIssue(pid, sid, { replaceParent: false });',s,flags=re.S); assert n==1; p.write_text(s)
R=E+"tools/mcp/lib/github/pr-read.ts"
sub(R,'import { gh, splitConcatenatedJson } from "../../../../../adapters/github/gh.ts";','import { ghRead, splitConcatenatedJson } from "../../../../../adapters/github/gh.ts";\nimport { searchCodeOnce } from "../../../../../adapters/github/ops/code-search.ts";')
sub(R,'gh("search", "code", a.query, "--repo", REPO, "--limit", "30")','searchCodeOnce(REPO, a.query)')
p=pathlib.Path(R); s=p.read_text(); assert s.count('gh("api"')==3; p.write_text(s.replace('gh("api"','ghRead("api"'))
P=E+"tools/mcp/lib/github/plumbing.ts"
sub(P,'import { gh, ghGraphql, ghGraphqlRead, splitConcatenatedJson }','import { ghGraphqlRead, ghRead, splitConcatenatedJson }')
sub(P,'= gh(...args);','= ghRead(...args);')
sub(P,'= gh(...args, "--paginate");','= ghRead(...args, "--paginate");')
sub(P,'This reads with plain `gh` rather than\n * `ghPaginated`','This reads with `ghRead` rather than\n * `ghPaginated`')
sub(P,'ghGraphql<{ repository: { issue: { id: string } } }>','ghGraphqlRead<{ repository: { issue: { id: string } } }>')
W=E+"tools/mcp/lib/github/pr-write.ts"
sub(W,'import { gh, gitRun }','import { gitRun }')
sub(W,'gh("pr", "edit", String(number), "--repo", REPO, "--body", body)','editPullRequest(REPO, number, { body })')
G=E+"tools/mcp/lib/github-public/read.ts"
sub(G,'import { gh } from','import { ghRead } from')
sub(G,'= gh(...argv);','= ghRead(...argv);')

X=E+"machinery/"
def imp(f,old,new): sub(f,old,new)
F=X+"request-stop.ts"
imp(F,'import { gh } from "../../adapters/github/gh.ts";','import { cancelRun } from "../../adapters/github/ops/workflow-run.ts";')
sub(F,'gh("run", "cancel", String(id), "--repo", repo)','cancelRun(repo, id)')
F=X+"patrol-turns.ts"
imp(F,'import { gh, ghPaginated, ghRead } from "../../adapters/github/gh.ts";','import { ghPaginated, ghRead } from "../../adapters/github/gh.ts";\nimport { cancelRun } from "../../adapters/github/ops/workflow-run.ts";')
sub(F,'gh("run", "cancel", String(runId), "--repo", repo)','cancelRun(repo, runId)')
F=X+"close-with-remove-branch.ts"
imp(F,'import { gh } from "../../adapters/github/gh.ts";','import { deleteBranch } from "../../adapters/github/ops/branch.ts";')
sub(F,'gh("api", "-X", "DELETE", `repos/${repo}/git/refs/heads/${name}`)','deleteBranch(repo, name)')
F=X+"prune-rescue-branches.ts"
imp(F,'import { gh, ghRead } from "../../adapters/github/gh.ts";','import { ghRead } from "../../adapters/github/gh.ts";\nimport { deleteBranch } from "../../adapters/github/ops/branch.ts";')
sub(F,'gh("api", "-X", "DELETE", `repos/${repo}/git/refs/heads/${branch}`)','deleteBranch(repo, branch)')
F=X+"lib/merge-queue-ports.ts"
imp(F,'import { gh, ghRead } from "../../../adapters/github/gh.ts";','import { ghRead } from "../../../adapters/github/gh.ts";\nimport { mergeIntoBranch } from "../../../adapters/github/ops/branch.ts";')
sub(F,'gh("api", `repos/${repo}/merges`, "--method", "POST", "-f", `base=${branch}`, "-f", `head=${base}`)','mergeIntoBranch(repo, branch, base)')
F=X+"reopen-if-branch-remains.ts"
imp(F,'import { gh } from "../../adapters/github/gh.ts";','import { reopenIssue } from "../../adapters/github/ops/issue.ts";')
sub(F,'gh("api", "--method", "PATCH", `repos/${repo}/issues/${number}`, "-f", "state=open")','reopenIssue(repo, number)')
F=X+"report-config-findings.ts"
imp(F,'import { gh } from','import { ghRead } from')
sub(F,'const existing = gh(\n','const existing = ghRead(\n')
F=X+"update-atomaton.ts"
imp(F,'import { gh, ghRead } from','import { ghRead } from')
sub(F,'gh("pr", "edit", String(existing), "--repo", repo, "--title", updateTitle(targetTag), "--body", updateBody(report))','editPullRequest(repo, existing, { title: updateTitle(targetTag), body: updateBody(report) })')
F=X+"validate-pull-request.ts"
imp(F,'import { dispatchWorkflowRetrying, gh, ghRead } from "../../adapters/github/gh.ts";','import { dispatchWorkflowRetrying, ghRead } from "../../adapters/github/gh.ts";\nimport { writeCheckRun } from "../../adapters/github/ops/check-run.ts";')
sub(F,'''  const send = () =>
    gh("api", "--method", verb, path, ...Object.entries(fields).flatMap(([key, value]) => ["-f", `${key}=${value}`]));
''','''  const send = () => writeCheckRun(verb, path, fields);
''')
F=X+"watch-for-stop.ts"
imp(F,'import { gh, ghPaginated } from "../../adapters/github/gh.ts";','import { ghPaginated } from "../../adapters/github/gh.ts";\nimport { getCommentsIfChanged } from "../../adapters/github/ops/comment.ts";')
sub(F,'''    const conditional = memory.etag === undefined ? [] : ["-H", `If-None-Match: ${memory.etag}`];
    const { stdout, stderr } = gh("api", "-i", ...conditional, url);''','''    const { stdout, stderr } = getCommentsIfChanged(url, memory.etag);''')
F=E+"local/update.ts"
sub(F,'import { gh, ghAs, ghRead, gitRun }','import { ghRead, ghReadAs, gitRun }')
sub(F,'ghAs(token, "api", "-i", "user")','ghReadAs(token, "api", "-i", "user")')
sub(F,'updateTokenFromGhLogin(gh)','updateTokenFromGhLogin(ghRead)')
