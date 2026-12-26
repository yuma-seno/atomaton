def cut(s, start, end):
    a=s.index(start); b=s.index(end)
    return s[:a], s[b:]
def sub(s, old, new):
    assert old in s, old[:90]
    return s.replace(old,new,1)

P='entrypoints/machinery/close-with-remove-branch.ts'
s=open(P).read()
s=sub(s,''' * Refused, with a comment saying why and nothing touched: on a pull request, and while a
 * run is working anywhere in the tree (a branch deleted under a running agent comes back
 * with its next push). A closed node counts only while the run holding its claim has not
 * finished (`closedNodeRun`). Who''',''' * Refused, with a comment saying why and nothing touched: on a pull request, and while any
 * node in the tree is on the machine's turn or cannot be read (`standNode`): a branch
 * deleted under a running agent comes back with its next push. Who''')
s=sub(s,'import { closedNodeRun } from "../../adapters/github/node-lock.ts";\n','')
a,b=cut(s,'  const running: number[] = [];','  const branches: string[] = [];')
s=a+'''  const running = tree.filter((node) => node.running).map((node) => node.number);
  if (running.length > 0) refuse({ kind: "running", nodes: running }, false);

'''+b
open(P,'w').write(s)

P='entrypoints/machinery/stop-on-pr-close.ts'
s=open(P).read()
a,b=cut(s,' * ## Why the gate is the claim','\n * ## Why a bot is not refused here')
s=a+''' * ## Why only `on: "run"`
 *
 * A stop reaches a run that is watching the thread, and a run watches from its own start:
 * one that is only coming, or checks alone, would never see the tag. A merge does not end
 * a claim, so the reviewer that merged its own pull request is still reached.'''+b
a,b=cut(s,'  // A failed read is not "nothing is running" —','  // Fatal when it does not land')
s=a+'''  // A failed read is not "nothing is running" — the rule `guard-comment-during-run.ts`
  // follows for the same reason: the answer this could not determine must not be the one
  // that stays quiet.
  const read = readNodeSnapshot(repo, number);
  const standing = standNode(read, Date.now());
  if (!read.read || standing.kind === "unreadable") {
    console.error(`::error::Could not read the thread on #${number}: ${standing.kind === "unreadable" ? standing.why : ""}`);
    process.exit(1);
  }

  if (standing.turn.holder !== "machine" || standing.turn.on !== "run") {
    console.error(`No run is holding #${number}, so nothing here has to be stopped.`);
    return;
  }
  if (stopAskedSinceClaim(read.found.thread)) {
    console.error(`#${number} has already been asked to stop since the run claimed it. Nothing to add.`);
    return;
  }

'''+b
s=sub(s,'''  const requester = requesterLookup(repo, actor);
''','''  // The pull request was just read, so the walk up from it does not ask for it again.
  const { body: description, author, isPullRequest } = read.found;
  const requester = requesterLookup(repo, actor, {
    number,
    body: description,
    login: author?.login,
    type: author?.type,
    is_pr: isPullRequest,
  });
''')
a,b=cut(s,'    let state2;','    if (looksTransient(')
s=a+'''    let asked: boolean;
    try {
      asked = stopAskedSinceClaim(listComments(repo, number));
    } catch (e) {
      console.error(`::error::Could not re-read the thread on #${number} after a failed stop post: ${(e as Error).message}`);
      process.exit(1);
    }
    if (asked) {
      console.error(`#${number} has a stop newer than its claim, so the run will stop despite the failed post.`);
      return;
    }
'''+b
open(P,'w').write(s)

P='entrypoints/machinery/lib/run-holding.ts'
s=open(P).read()
a=s.index(' * ## Why not the tree'); b=s.index(' * ## Why a failed read is `unknown`')
s=s[:a]+''' * ## Why not the tree's `running`
 *
 * `running` is the machine's turn, which counts a run that is only coming. A receipt that
 * says "it will stop after its current step and report here when it has" speaks about a run
 * that is watching the thread -- and a run polls for a stop from its own start, so one that
 * has not started yet never sees the tag. Only `on: "run"` is that run.
 *
'''+s[b:]
a=s.index('import { openClaimStopState }')
s=s[:a]+'''import { restand, type LiveRun } from "../../../adapters/github/node-snapshot.ts";
import type { RunHolding } from "../../../domain/work/work-tree.ts";

/** Whether a run holds `number` now, read by this call. */
export function runHoldingOn(source: { repo: string; number: string | number; liveRun?: LiveRun }): RunHolding {
  const standing = restand(source.repo, Number(source.number), { liveRun: source.liveRun });
  if (standing.kind === "unreadable") {
    console.error(`::warning::could not read the thread on #${source.number}: ${standing.why}`);
    return "unknown";
  }
  return standing.turn.holder === "machine" && standing.turn.on === "run" ? "run" : "idle";
}
'''
open(P,'w').write(s)

P='entrypoints/machinery/stop-on-close.ts'
s=open(P).read()
s=sub(s,'readWorkTree(repo, root);','readWorkTree(repo, root, liveRun);')
s=sub(s,'  const root = Number(number);\n  const { nodes','  const root = Number(number);\n  // Shared with the receipt\'s read below, so a run\'s status is asked once.\n  const liveRun = rememberingRuns(repo, "every-answer");\n  const { nodes')
s=sub(s,'runHoldingRoot: () => runHoldingOn({ repo, number: root }),','runHoldingRoot: () => runHoldingOn({ repo, number: root, liveRun }),\n    liveRun,')
s=sub(s,'import { runHoldingOn }','import { rememberingRuns } from "../../adapters/github/node-snapshot.ts";\nimport { runHoldingOn }')
open(P,'w').write(s)

P='entrypoints/machinery/request-stop.ts'
s=open(P).read()
s=sub(s,'  const result = requestStopAcross(repo, root, {','  // Shared with the receipt\'s read of the root, so a run\'s status is asked once.\n  const liveRun = rememberingRuns(repo, "every-answer");\n  const result = requestStopAcross(repo, root, {\n    liveRun,')
s=sub(s,'runHoldingRoot: () => runHoldingOn({ repo, number: root }),','runHoldingRoot: () => runHoldingOn({ repo, number: root, liveRun }),')
s=sub(s,'''  let park: { ask: number; run: number } | undefined;
  let claim''','''  // One listing answers every question below, all asked before anything is written.
  let listed: Comment[] | undefined;
  const list = () => (listed ??= listComments(repo, number));
  let park: { ask: number; run: number } | undefined;
  let claim''')
s=sub(s,'claim = openClaimOn(repo, number);','claim = openClaimOn(repo, number, list);')
s=sub(s,'readRequest(repo, number) : undefined;','readRequest(repo, number, list) : undefined;')
s=sub(s,'park === undefined ? "" : mostRecentAgentOn(repo, number);','park === undefined ? "" : mostRecentAgentOn(repo, number, list);')
s=sub(s,'standingAskOn(repo, number, liveRunForNode(repo, number, askingRunId(), liveRuns()))','standingAskOn(repo, number, liveRunForNode(repo, number, askingRunId(), liveRuns()), undefined, undefined, list)')
open(P,'w').write(s)

P='adapters/github/thread.ts'
s=open(P).read()
s=sub(s,'function readComments(repo: string, number: string | number, excludeCommentId?: string | number): ShapedThread<DatedEntry> {\n  return shapedThread(listEntries(repo, number, excludeCommentId), readers);','function readComments(\n  repo: string,\n  number: string | number,\n  excludeCommentId?: string | number,\n  list = listComments,\n): ShapedThread<DatedEntry> {\n  return shapedThread(listEntries(repo, number, excludeCommentId, list), readers);')
s=sub(s,'function listEntries(repo: string, number: string | number, excludeCommentId?: string | number): DatedEntry[] {','function listEntries(\n  repo: string,\n  number: string | number,\n  excludeCommentId?: string | number,\n  list = listComments,\n): DatedEntry[] {')
s=sub(s,'  return listComments(repo, number)\n    .filter((comment) => String(comment.id) !== excluded)','  return list(repo, number)\n    .filter((comment) => String(comment.id) !== excluded)')
s=sub(s,'''  number: string | number,
): { ask: number; run: number; parked: boolean; claimed: boolean } | undefined {
  const shaped = readComments(repo, number);''','''  number: string | number,
  list = listComments,
): { ask: number; run: number; parked: boolean; claimed: boolean } | undefined {
  const shaped = readComments(repo, number, undefined, list);''')
s=sub(s,'''  runListing?: LiveRunListing,
): AskStateRead {
  const comments = listComments(repo, number);''','''  runListing?: LiveRunListing,
  list = listComments,
): AskStateRead {
  const comments = list(repo, number);''')
open(P,'w').write(s)

P='adapters/github/node-lock.ts'
s=open(P).read()
a=s.index('export type ClosedNodeRun'); a=s.rindex('/**',0,a); b=s.index('/** The newest request standing on a node\'s thread')
s=s[:a]+s[b:]
s=sub(s,'''  runListing?: LiveRunListing,
): StandingAsk | undefined {
  const comments = readAskState(repo, number, undefined, runListing).comments;''','''  runListing?: LiveRunListing,
  list?: typeof listComments,
): StandingAsk | undefined {
  const comments = readAskState(repo, number, undefined, runListing, list).comments;''')
s=sub(s,'import { readers, readAskState','import type { listComments } from "./comment-list.ts";\nimport { readers, readAskState')
open(P,'w').write(s)

P='adapters/github/request-thread.ts'
s=open(P).read()
s=sub(s,'''export function readRequest(repo: string, number: number | string): Request | undefined {
  return requestOf(listComments(repo, number)''','''export function readRequest(repo: string, number: number | string, list = listComments): Request | undefined {
  return requestOf(list(repo, number)''')
open(P,'w').write(s)

P='adapters/github/notify.ts'
s=open(P).read()
s=sub(s,'export function requesterLookup(repo: string, actor: string): (node: number) => string {','''export function requesterLookup(
  repo: string,
  actor: string,
  /** A node the caller has already read, so the walk does not ask GitHub for it again. */
  read?: IssueLookup & { readonly number: number },
): (node: number) => string {''')
s=sub(s,'requester = resolveNotify(repo, node);','requester = resolveNotify(repo, node, undefined, read);')
s=sub(s,'export function resolveNotify(repo: string, number: number, knownParent?: number): string {','''export function resolveNotify(
  repo: string,
  number: number,
  knownParent?: number,
  known?: IssueLookup & { readonly number: number },
): string {''')
s=sub(s,'const d = fetchIssueLookup(repo, current);','const d = current === known?.number ? known : fetchIssueLookup(repo, current);')
open(P,'w').write(s)

P='entrypoints/machinery/prune-atomaton-data.ts'
s=open(P).read()
s=sub(s,''' * "Still running" comes from the thread, not the `atomaton/in-progress` label. The
 * label is a cache written late: a run that died leaves it set, and a run that has been
 * asked for but not yet started has none -- so the label would keep a dead issue's files
 * forever and delete a live one's. `runInFlight` is the answer itself.''',''' * "Still running" is the machine's turn (`standNode`), not the `atomaton/in-progress`
 * label. The label is a cache written late: a run that died leaves it set, and one that
 * has just started has none -- so the label would keep a dead issue's files forever and
 * delete a live one's.''')
s=sub(s,'function isOver(states: Map<number, IssueState>, isRunning: (issue: number) => boolean, issue: number): boolean {','function isOver(states: Map<number, IssueState>, running: ReadonlySet<number>, issue: number): boolean {')
s=sub(s,'if (isRunning(issue)) {\n    log(`#${issue} is closed','if (running.has(issue)) {\n    log(`#${issue} is closed')
a=s.index('  // A failed thread read is not "nothing is running": the cautious'); b=s.index('  const decision = prunablePaths(')
s=s[:a]+'''  // Kept across the two reads below: a finished run stays finished.
  const liveRun = rememberingRuns(repo, "finished");
  // The issues whose files have to stay. A turn nobody could read is not "nothing is
  // running", so it stays too.
  const stillRunning = (issues: readonly number[]): Set<number> => {
    const threads = readThreads(repo, issues);
    return new Set(issues.filter((issue) => {
      const standing = standFound(repo, threads.get(issue)!, { liveRun });
      if (standing.kind === "unreadable") {
        log(`could not read the thread on #${issue}; leaving its files alone: ${standing.why}`);
        return true;
      }
      return standing.turn.holder === "machine";
    }));
  };
  const running = stillRunning(stored.filter((issue) => states.get(issue)?.state === "closed"));
'''+s[b:]
s=sub(s,'isOver(states, isRunning, issue)','isOver(states, running, issue)')
a=s.index('      const stillDead = present.filter((path) => {'); b=s.index('      if (stillDead.length === 0) {')
s=s[:a]+'''      const revived = stillRunning(decision.issues.filter((issue) => present.some((path) => issueNumberOf(path) === issue)));
      for (const issue of revived) log(`#${issue} has a run in flight again; leaving its files alone`);
      const stillDead = present.filter((path) => !revived.has(issueNumberOf(path) ?? 0));
'''+s[b:]
open(P,'w').write(s)
