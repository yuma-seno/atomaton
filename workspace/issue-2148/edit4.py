def sub(p, old, new, count=1):
    s=open(p).read()
    assert s.count(old)>=1, (p,old)
    s=s.replace(old,new,count)
    open(p,'w').write(s)

p='entrypoints/tools/mcp/github.ts'
sub(p,'const dispatch = withoutBookkeeping(rawDispatch, [','''/** The tools that write nothing to GitHub. Every other one is refused under a stop or a freeze. */
const READ_ONLY = [
  "get_issue",
  "list_issues",
  "get_issue_comments",
  "get_issue_family",
  "get_pr",
  "get_pr_diff",
  "list_prs",
  "search_remote_code",
  "get_branch",
  "sync_branch",
  "get_check_runs",
  "list_workflow_runs",
  "get_workflow_run",
  "get_job_log",
  "check_merge_readiness",
  "get_pr_reviews",
  "list_pr_review_comments",
];

const dispatch = withoutBookkeeping(refuseWhileHeld(rawDispatch, READ_ONLY), [''')
sub(p,'import { getIssueFamily }','import { refuseWhileHeld } from "../lib/held-writes.ts";\nimport { getIssueFamily }')

p='entrypoints/tools/mcp/atomaton.ts'
sub(p,'const { tools: TOOLS, dispatch } = buildMcpTools([','const { tools: TOOLS, dispatch: rawDispatch } = buildMcpTools([')
sub(p,'async function main(): Promise<void> {\n  log("Starting','const dispatch = refuseWhileHeld(rawDispatch, []);\n\nasync function main(): Promise<void> {\n  log("Starting')
sub(p,'import { hardenCredentialHolder } from "../lib/harden.ts";','import { hardenCredentialHolder } from "../lib/harden.ts";\nimport { refuseWhileHeld } from "../lib/held-writes.ts";')

p='entrypoints/tools/mcp/attachments.ts'
sub(p,'const { tools, dispatch } = buildMcpTools([','const { tools, dispatch: rawDispatch } = buildMcpTools([')
sub(p,'async function main(): Promise<void> {','const dispatch = refuseWhileHeld(rawDispatch, ["fetch_attachment"]);\n\nasync function main(): Promise<void> {')
sub(p,'\n// On the trusted OS user:','import { refuseWhileHeld } from "../lib/held-writes.ts";\n\n// On the trusted OS user:')

p='entrypoints/tools/mcp/search.ts'
sub(p,'  const reason = saveAsOnlyCommit(','  // A held run writes nothing to GitHub. The next search fetches again.\n  if (writesHeld(REPO) !== undefined) return index;\n  const reason = saveAsOnlyCommit(')
sub(p,'import { hardenCredentialHolder } from "../lib/harden.ts";','import { hardenCredentialHolder } from "../lib/harden.ts";\nimport { writesHeld } from "../lib/held-writes.ts";')

p='entrypoints/tools/lib/held-writes.ts'
s=open(p).read()
a=s.index('export function refuseWhileHeld')
s=s[:a]+'''/** Why nothing may be written from this run's node or one of `named`, or `undefined`. */
export function writesHeld(repo: string, named: readonly number[] = []): string | undefined {
  for (const number of new Set([nodeNumber() ?? 0, ...named])) {
    if (!repo || !Number.isInteger(number) || number <= 0) continue;
    const why = holdOn(repo, number);
    if (why !== undefined) return why;
  }
  return undefined;
}

export function refuseWhileHeld(dispatch: McpDispatch, readOnly: readonly string[]): McpDispatch {
  const reads = new Set(readOnly);
  return async (name, args) => {
    if (!reads.has(name)) {
      const named = TARGET_ARGS.map((key) => Number((args as Record<string, unknown> | undefined)?.[key]));
      const why = writesHeld(resolveRepoSlug() ?? "", named);
      if (why !== undefined) {
        throw new Error(
          `${name} wrote nothing: ${why}. Nothing is written to GitHub while it stands, so do not retry. ` +
            "End with your report.",
        );
      }
    }
    return dispatch(name, args);
  };
}
'''
open(p,'w').write(s)
p='entrypoints/defaults.yaml'
s=open(p).read()
a=s.index('\n    attachments:\n')
b=s.index('      env:\n        {}\n',a)
s=s[:b]+'''      # `publish_draft` reads whether a stop or a freeze holds the run before it pushes.
      env:
        GH_TOKEN: "${GH_TOKEN}"
'''+s[b+len('      env:\n        {}\n'):]
open(p,'w').write(s)
