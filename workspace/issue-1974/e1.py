import pathlib
def sub(path, old, new, count=1):
    p=pathlib.Path(path); s=p.read_text()
    n=s.count(old)
    if n!=count: raise SystemExit(f"{path}: {n} of {old[:70]!r}")
    p.write_text(s.replace(old,new))
M='entrypoints/machinery/'
COMMENTS='../../adapters/github/comments.ts'

f=M+'notify-pr-rejected.ts'
sub(f,'const standing = threadStandingOn({ repo, number: handoff.parentIssue, nodeClosed: false });','''const view = restandThreadStanding({ repo, number: handoff.parentIssue, nodeClosed: false });
      const { standing } = view;''')
sub(f,'const posted = commentOnDetailed(repo, handoff.parentIssue, notice);','const posted = commentFromView(view, notice);')
sub(f,'commentOnDetailed }','commentFromView }')
s=pathlib.Path(f).read_text().replace('import { threadStandingOn','import { restandThreadStanding'); pathlib.Path(f).write_text(s)

f=M+'lib/validation-failure.ts'
sub(f,'const read = readNodeSnapshot(repo, Number(number));','''const view = restandSnapshot(repo, Number(number));
  const { read } = view;''')
sub(f,'const posted = commentOnDetailed(repo, number, body);','const posted = commentFromView(view, body);')
sub(f,'commentOnDetailed }','commentFromView }')
s=pathlib.Path(f).read_text().replace('readNodeSnapshot,','restandSnapshot,',1).replace('import { readNodeSnapshot','import { restandSnapshot'); pathlib.Path(f).write_text(s)

f=M+'lib/declined-update.ts'
sub(f,'''  if (alreadySaid(repo, target, declined.tag)) {
    log(`#${target} already carries the news that ${declined.tag} was declined; nothing was posted`);
    return;
  }
  const said = commentOnDetailed(repo, target,''','''  const view = unsaidOn(repo, target, declined.tag);
  if (view === undefined) return;
  const said = commentFromView(view,''')
sub(f,'function alreadySaid(repo: string, number: number, tag: string): boolean {','function unsaidOn(repo: string, number: number, tag: string): Fresh<NodeThread> | undefined {')
sub(f,'''    return listComments(repo, number).some((comment) => {
      const entry = shapeComment(comment);
      return !entry.isHuman && !entry.quoted && DECLINED_UPDATE_TAG.readProse(entry.body) === tag;
    });
  } catch''','''    const view = restandThread(repo, number);
    const said = view.comments.some((comment) => {
      const entry = shapeComment(comment);
      return !entry.isHuman && !entry.quoted && DECLINED_UPDATE_TAG.readProse(entry.body) === tag;
    });
    if (!said) return view;
    log(`#${number} already carries the news that ${tag} was declined; nothing was posted`);
    return undefined;
  } catch''')
sub(f,'''`(${(error as Error).message}); nothing was posted`,
    );
    return true;''','''`(${(error as Error).message}); nothing was posted`,
    );
    return undefined;''')
sub(f,'A read that fails answers "yes", which','A read that fails answers as if it had, which')
sub(f,'commentOnDetailed }','commentFromView }')

f=M+'lib/definition-diff-comments.ts'
sub(f,'''  let existing: Comment[];
  try {
    existing = listComments(repo, pr);''','''  let view: Fresh<NodeThread>;
  try {
    view = restandThread(repo, pr);''')
sub(f,'''  let confirmed = true;''','''  const existing = view.comments;
  let confirmed = true;''')
sub(f,'updateCommentDetailed(repo, comment.id, body)','updateCommentFromView(view, comment.id, body)')
sub(f,'stale ? updateCommentDetailed(repo, stale.id, body) : commentOnDetailed(repo, pr, body)','stale ? updateCommentFromView(view, stale.id, body) : commentFromView(view, body)')
s=pathlib.Path(f).read_text()
s=s.replace('commentOnDetailed, updateCommentDetailed','commentFromView, updateCommentFromView'); pathlib.Path(f).write_text(s)

f=M+'resume-waiting-issue.ts'
sub(f,'const answers = openClaimOn(repo, waiting)?.ask ?? 0;','''const view = restandThread(repo, waiting);
    const answers = openClaimOn(repo, waiting, () => view.comments)?.ask ?? 0;''')

f=M+'resume-subtree.ts'
sub(f,'''/**
 * Put a node back into waiting''','''/** The node's thread as a view, or `undefined` when it could not be read. */
function threadView(repo: string, number: number): Fresh<NodeThread> | undefined {
  try {
    return restandThread(repo, number);
  } catch (error) {
    console.error(`::warning::could not read the thread on #${number}: ${(error as Error).message}`);
    return undefined;
  }
}

/** The record is owed even when the thread is unread: the person asked for the stop to be lifted. */
function record(repo: string, number: number, view: Fresh<NodeThread> | undefined, body: string): boolean {
  return view ? commentFromView(view, body).ok : commentOn(repo, number, body);
}

/**
 * Put a node back into waiting''')
sub(f,'''function park(repo: string, number: number, ask: number): boolean {
  const body''','''function park(repo: string, number: number, ask: number): boolean {
  const view = threadView(repo, number);
  const body''')
sub(f,'agent: mostRecentAgentOn(repo, number),','agent: view ? mostRecentAgentOn(repo, number, () => view.comments) : "",')
sub(f,'if (!commentOn(repo, number, body)) return false;','if (!record(repo, number, view, body)) return false;')
sub(f,'''function withdrawStop(repo: string, number: number, ask: number): boolean {
  return commentOn(
    repo,
    number,
    turnCommentBody({''','''function withdrawStop(repo: string, number: number, view: Fresh<NodeThread> | undefined, ask: number): boolean {
  return record(
    repo,
    number,
    view,
    turnCommentBody({''')
sub(f,'''  if (rootWaits.read && !rootWaits.waits && !mostRecentAgentOn(repo, root) && standingStopAt(repo, root, undefined) !== undefined) {
    if (!withdrawStop(repo, root, ask)) console.error(`::warning::could not withdraw the stop on #${root}.`);
  }''','''  if (rootWaits.read && !rootWaits.waits) {
    const view = threadView(repo, root);
    const ran = view ? mostRecentAgentOn(repo, root, () => view.comments) : "";
    if (!ran && standingStopAt(repo, root, undefined) !== undefined && !withdrawStop(repo, root, view, ask)) {
      console.error(`::warning::could not withdraw the stop on #${root}.`);
    }
  }''')

f='adapters/github/link-cleanup.ts'
sub(f,'''  commentBodies(repo: string, number: number): string[];
  comment(repo: string, number: number, body: string): void;''','''  thread(repo: string, number: number): Fresh<NodeThread>;
  comment(view: Fresh<NodeRef>, body: string): void;''')
sub(f,'''  commentBodies: (repo, number) => listComments(repo, number).map((comment) => comment.body ?? ""),
  comment: (repo, number, body) => {
    const posted = commentOnDetailed(repo, number, body);
    if (!posted.ok) throw new Error(`could not comment on #${number}: ${posted.stderr || posted.stdout}`);''','''  thread: restandThread,
  comment: (view, body) => {
    const posted = commentFromView(view, body);
    if (!posted.ok) throw new Error(`could not comment on #${view.number}: ${posted.stderr || posted.stdout}`);''')
sub(f,'''    const already = io
      .commentBodies(repo, number)
      .some((body) => LINK_INVALIDATED_TAG.readProse(body) === invalid.eventId);
    if (already) continue;
    io.comment(repo, number,''','''    const view = io.thread(repo, number);
    if (view.comments.some((comment) => LINK_INVALIDATED_TAG.readProse(comment.body ?? "") === invalid.eventId)) continue;
    io.comment(view,''')
sub(f,'import { commentOnDetailed } from "./comments.ts";','''import { commentFromView } from "./comments.ts";
import type { Fresh, NodeRef } from "./fresh.ts";''')
sub(f,'import { listComments } from "./thread.ts";','import { restandThread, type NodeThread } from "./node-snapshot.ts";')
f='adapters/github/link-cleanup.test.ts'
sed=pathlib.Path(f).read_text()
print(sed[1500:3200])
