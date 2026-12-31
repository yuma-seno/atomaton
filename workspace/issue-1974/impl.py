import re,sys
root='/home/runner/work/atomaton/atomaton/src/'
def sub(p,old,new,count=1):
    f=root+p; s=open(f).read()
    assert s.count(old)==count,(p,old,s.count(old))
    open(f,'w').write(s.replace(old,new))

nw='adapters/github/node-writes.ts'
sub(nw,'''export function closeNotPlannedFromView(''','''export function closeNotPlannedWithCommentFromView(view: Fresh<NodeRef>, comment: string): RunResult {
  return gh("issue", "close", view.number, "--repo", view.repo, "--reason", "not planned", "--comment", comment);
}

export function editIssueBodyFromView(view: Fresh<NodeRef>, body: string): RunResult {
  return gh("issue", "edit", view.number, "--repo", view.repo, "--body", body);
}

export function editPullBodyFromView(view: Fresh<NodeRef>, body: string): RunResult {
  return gh("pr", "edit", view.number, "--repo", view.repo, "--body", body);
}

export function closeNotPlannedFromView(''')
sub(nw,'The writes that stop, close or merge a node, other','The writes that edit, stop, close or merge a node, other')

sub('adapters/github/thread.ts','''export function restandThreadRequest(''','''export function restandLaunched(repo: string, number: string | number): Fresh<NodeRef & { readonly launched: boolean }> {
  return viewOf(repo, number, { launched: wasLaunchedOn(repo, number) });
}

export function restandThreadRequest(''')
sub('adapters/github/thread.ts','The three reads a dispatch writes from, as views','Reads a write is decided from, as views')

d='adapters/github/duplicate-issue.ts'
sub(d,'import { DEFECT_TAG } from "./tags.ts";\n','import { DEFECT_TAG } from "./tags.ts";\nimport type { Fresh, NodeRef } from "./fresh.ts";\n')
s=open(root+d).read()
s+='''
/** What a search above answered, with an issue it found as a view the report onto it is written from. */
function viewOfFound(repo: string, found: number | null): Fresh<NodeRef> | 0 | null {
  return found === null || found === 0 ? found : { repo, number: String(found), fresh: true };
}

export function restandOpenIssueWithTitle(repo: string, title: string): Fresh<NodeRef> | 0 | null {
  return viewOfFound(repo, findOpenIssueWithTitle(repo, title));
}

export function restandOpenIssueWithDefect(repo: string, key: string): Fresh<NodeRef> | 0 | null {
  return viewOfFound(repo, findOpenIssueWithDefect(repo, key));
}
'''
open(root+d,'w').write(s)

h='entrypoints/tools/lib/hold-launch.ts'
sub(h,'readonly standing: () => GateStanding | undefined;','readonly standing: () => Fresh<NodeRef & { readonly standing: GateStanding | undefined }>;')
sub(h,'readonly writeRecord: (record: LaunchGateRecordFields) => void;','readonly writeRecord: (view: Fresh<NodeRef>, record: LaunchGateRecordFields) => void;')
sub(h,'''  const record: LaunchGateRecordFields = {''','''  const parent = deps.standing();
  const record: LaunchGateRecordFields = {''')
sub(h,'redsCarriedInto(deps.standing(), tasks)','redsCarriedInto(parent.standing, tasks)')
sub(h,'deps.writeRecord(record);','deps.writeRecord(parent, record);')
s=open(root+h).read()
i=s.index('\nimport ')
s=s[:i]+'\nimport type { Fresh, NodeRef } from "../../../adapters/github/fresh.ts";'+s[i:]
open(root+h,'w').write(s)

a='entrypoints/tools/mcp/atomaton.ts'
sub(a,'standing: () => gateStanding(gateEntries(listComments(repo, parent))),','''standing: () => {
      const thread = restandThread(repo, parent);
      return { ...thread, standing: gateStanding(gateEntries(thread.comments)) };
    },''')
sub(a,'writeRecord: (record) => {','writeRecord: (view, record) => {')
sub(a,'if (!commentOn(repo, parent, recordBody(record, sentence))) {','if (!commentFromView(view, recordBody(record, sentence)).ok) {')
sub(a,'import { listComments } from "../../../adapters/github/thread.ts";','import { restandThread } from "../../../adapters/github/node-snapshot.ts";')

c='entrypoints/tools/lib/conclude-issue.ts'
s=open(root+c).read()
start=s.index('  // The exit code decides, not just the presence of output.')
end=s.index('  // The conclusion is the comment.')
s=s[:start]+'''  // An unread author is not a human author: closing the issue outright and telling a
  // person "this was opened directly by a human" are different acts, and picking either
  // one on a failed lookup asserts something this did not determine.
  let opened: ReturnType<typeof restandAuthor>;
  try {
    opened = restandAuthor(repo, issue);
  } catch {
    throw new Error(
      `Could not read the author of issue #${issue}, so this cannot tell whether closing it is yours to do.`,
    );
  }
  // Absent field still means "treat as a person", which is the cautious half of
  // the pair: it hands the decision to someone rather than taking it. The rule is
  // `domain/work/actor.ts`'s, shared with every other reader of the same fact.
  const isBot = opened.actor === "machinery";

'''+s[end:]
open(root+c,'w').write(s)
sub(c,'const posted = commentOnDetailed(repo, issue, turnCommentBody({ ended: "done", audience: "person", body: request, ...endingIdentity() }));',
 'const posted = commentFromView(opened, turnCommentBody({ ended: "done", audience: "person", body: request, ...endingIdentity() }));')
sub(c,'''    const { comment, ask } = conclusionComment({
      notify: resolveNotify(repo, issue, links.unavailable === undefined ? (links.parent?.number ?? 0) : undefined),
      body,
      // Read now, not taken from `links`: it is what decides whether there is anyone to ask.
      state: readTargetState(issue, repo),''','''    const notify = resolveNotify(repo, issue, links.unavailable === undefined ? (links.parent?.number ?? 0) : undefined);
    // Read now, not taken from `links`: it is what decides whether there is anyone to ask.
    const wear = restandWear(repo, issue);
    const { comment, ask } = conclusionComment({
      notify,
      body,
      state: wear.state,''')
sub(c,'const posted = commentOnDetailed(repo, issue, turnCommentBody({ ended: "done", audience: "person", body: comment, ...endingIdentity() }));',
 'const posted = commentFromView(wear, turnCommentBody({ ended: "done", audience: "person", body: comment, ...endingIdentity() }));')
sub(c,'const posted = commentOnDetailed(repo, issue, turnCommentBody({ ended: "done", audience: "model", body, ...endingIdentity() }));',
 'const posted = commentFromView(opened, turnCommentBody({ ended: "done", audience: "model", body, ...endingIdentity() }));')
sub(c,'mustSucceed(gh("issue", "close", String(issue), "--repo", repo), `close issue #${issue}`);',
 'mustSucceed(closeIssueFromView(opened), `close issue #${issue}`);')

i='entrypoints/tools/mcp/lib/github/issues.ts'
sub(i,'import { wasLaunchedOn } from "../../../../../adapters/github/thread.ts";','import { restandLaunched } from "../../../../../adapters/github/thread.ts";')
sub(i,'import { findOpenIssueWithDefect, findOpenIssueWithTitle } from','import { restandOpenIssueWithDefect, restandOpenIssueWithTitle } from')
sub(i,'''  const duplicate = findOpenIssueWithTitle(REPO, title);
  if (duplicate !== null && duplicate > 0) {
    refuseTakeover(duplicate, parentNum);''','''  const duplicate = restandOpenIssueWithTitle(REPO, title);
  if (duplicate) {
    refuseTakeover(Number(duplicate.number), parentNum);''')
sub(i,'function guardUnlaunchedChild(issue: number, doing: string): void {','function guardUnlaunchedChild(issue: number, doing: string): Fresh<NodeRef> {')
sub(i,'''  let launched: boolean;
  try {
    launched = wasLaunchedOn(REPO, issue);''','''  let thread: ReturnType<typeof restandLaunched>;
  try {
    thread = restandLaunched(REPO, issue);''')
sub(i,'''  if (launched) {''','''  if (thread.launched) {''')
sub(i,'''        `If the plan changed, write it on #${issue}'s thread.`,
    );
  }
}''','''        `If the plan changed, write it on #${issue}'s thread.`,
    );
  }
  return thread;
}''')
sub(i,'guardUnlaunchedChild(a.issue, "edit_sub_issue_body");','const child = guardUnlaunchedChild(a.issue, "edit_sub_issue_body");')
sub(i,'const { code, stdout, stderr } = gh("issue", "edit", String(a.issue), "--repo", REPO, "--body", body);','const { code, stdout, stderr } = editIssueBodyFromView(child, body);')
sub(i,'guardUnlaunchedChild(a.issue, "close_sub_issue");','const child = guardUnlaunchedChild(a.issue, "close_sub_issue");')
sub(i,'''  const { code, stdout, stderr } = gh(
    "issue", "close", String(a.issue), "--repo", REPO, "--reason", "not planned", "--comment", withCheckedMentions(a.reason),
  );''','''  const { code, stdout, stderr } = closeNotPlannedWithCommentFromView(child, withCheckedMentions(a.reason));''')
sub(i,'findOpenIssueWithDefect(REPO, defectKey);','restandOpenIssueWithDefect(REPO, defectKey);')
sub(i,'if (sameDefect !== null && sameDefect > 0) {','if (sameDefect) {')
sub(i,'if (sameDefect === waiting) mcpFail','if (Number(sameDefect.number) === waiting) mcpFail')
sub(i,'''  const duplicate = findOpenIssueWithTitle(REPO, title);
  if (duplicate !== null && duplicate > 0) {
    if (duplicate === waiting)''','''  const duplicate = restandOpenIssueWithTitle(REPO, title);
  if (duplicate) {
    if (Number(duplicate.number) === waiting)''')

m='entrypoints/tools/mcp/lib/github/merge.ts'
sub(m,'return enqueue(num, execution.refs, args.report ?? "");','return enqueue(execution.view, execution.refs, args.report ?? "");')
sub(m,'function enqueue(num: number, refs: PullRequestRefs, report: string)','function enqueue(view: Fresh<NodeRef>, refs: PullRequestRefs, report: string)')
sub(m,'''  const base = refs.baseRefName;
''','''  const num = Number(view.number);
  const base = refs.baseRefName;
''')
sub(m,'''  const posted = postTurnCommentDetailed({
    number: String(num),
    repo: REPO,
    body:''','''  const posted = postTurnCommentFromView(view, {
    body:''')
sub(m,'postTurnCommentDetailed','postTurnCommentFromView') if 'postTurnCommentDetailed' in open(root+m).read() else None

p='entrypoints/tools/mcp/lib/github/pr-write.ts'
sub(p,'''  const current = readPullRequestOrThrow<{ body?: unknown; url?: unknown }>(REPO, number, ["body", "url"]);''','''  const view = restandPullRequest<{ body?: unknown; url?: unknown }>(REPO, number, ["body", "url"]);
  if (!view.read.known) mcpFail(view.read.why);
  const current = view.read.value;''')
sub(p,'const { code, stdout, stderr } = gh("pr", "edit", String(number), "--repo", REPO, "--body", body);','const { code, stdout, stderr } = editPullBodyFromView(view, body);')
