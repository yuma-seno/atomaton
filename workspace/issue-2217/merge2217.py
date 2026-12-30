import re
def sub(path, old, new, count=1):
    s = open(path).read()
    assert s.count(old) == count, (path, old, s.count(old))
    open(path, "w").write(s.replace(old, new))

def resolve(path, texts):
    s = open(path).read()
    it = iter(texts)
    s, n = re.subn(r"(?ms)^<<<<<<< HEAD\n.*?^>>>>>>> [^\n]*\n", lambda m: next(it), s)
    assert n == len(texts), (path, n)
    open(path, "w").write(s)

p = "src/adapters/github/sub-issue-report.ts"
resolve(p, ['''  const body = subIssueReportBody({ child, report, needs, pullRequests: links.pullRequests });
  const { code, stdout, stderr } = commentOnDetailed(repo, parent, body);
'''])

p = "src/entrypoints/machinery/reopen-if-branch-remains.ts"
resolve(p, ['''  // An unfinished sub-issue keeps its branch on purpose.
  if (unfinishedNeeds(repo, number) !== undefined) {
    console.error(`#${number} is unfinished. Not reopened.`);
    writeStepOutput({ reopened: false });
    return;
  }

  const reopen = reopenIssue(repo, number);
'''])

p = "src/entrypoints/tools/mcp/lib/github/issues.ts"
resolve(p, ['''  refuseCommandLines(reason, "close reason", "Say why in plain prose.");
}

/** Stop counting an unfinished child against its parent. It is already closed; only the record changes. */
function withdrawUnfinished(issue: number, reason: string): string {
  checkCloseReason(issue, reason);
  const body = `${UNFINISHED_LIFTED_TAG.write("withdrawn")}\\n\\n${withoutTags(withCheckedMentions(reason))}`;
  const { code, stdout, stderr } = commentOnDetailed(REPO, issue, body);
  if (code) mcpFail(stderr || stdout);
  logOp("close_sub_issue", { number: issue, withdrawn: true });
  return JSON.stringify({ number: issue, closed: true, withdrawn: true });
}

/**
 * Close a sub-issue no agent has been started on, as not planned, with the reason as its
 * last comment; or withdraw an unfinished one.
 */
export async function closeSubIssue(a: z.infer<typeof SUB_ISSUE_CLOSE_SCHEMA>): Promise<string> {
  guardOwnChild(a.issue, "close_sub_issue");
  let unfinished: number | undefined;
  try {
    unfinished = unfinishedNeeds(REPO, a.issue);
  } catch (e) {
    mcpFail(`close_sub_issue did nothing: ${(e as Error).message}. Try again.`);
  }
  if (unfinished !== undefined) return withdrawUnfinished(a.issue, a.reason);
  guardUnlaunchedChild(a.issue, "close_sub_issue");
  checkCloseReason(a.issue, a.reason);
  const { code, stdout, stderr } = closeIssue(REPO, a.issue, { reason: "not planned", comment: withCheckedMentions(a.reason) });
''', '''  // argument files a body byte-identical to before. Both tags go ahead of the body, which
  // may leave a code block open.
  const filedBody = [
    ...(defectKey === undefined ? [] : [DEFECT_TAG.write(defectKey)]),
    ...(waiting === undefined ? [] : [WAITING_ISSUE_TAG.write(waiting)]),
    body,
  ].join("\\n");
  const { code, stdout, stderr } = createIssue(REPO, { title, body: filedBody, labels });
'''])

p = "src/adapters/github/ops/issue.ts"
s = open(p).read()
s += '''
/** The same as `reopenIssue` through `gh issue reopen`, which `reopen-unfinished.ts` uses. */
export function reopenIssueByCommand(repo: string, number: number | string): RunResult {
  return gh("issue", "reopen", String(number), "--repo", repo);
}
'''
open(p, "w").write(s)

p = "src/adapters/github/ops/pull-request.ts"
sub(p, '''/** Close one pull request without merging it. No retry. */
export function closePullRequest(repo: string, number: number | string): RunResult {
  return gh("pr", "close", String(number), "--repo", repo);
}''', '''/** Close one pull request without merging it, saying `comment` on it when given. No retry. */
export function closePullRequest(repo: string, number: number | string, comment?: string): RunResult {
  return gh("pr", "close", String(number), "--repo", repo, ...(comment === undefined ? [] : ["--comment", comment]));
}''')
