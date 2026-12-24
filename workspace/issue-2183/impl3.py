exec(open('/tmp/atomaton-workspace/impl1.py').read().split("p='src/domain")[0])
p='src/adapters/github/merge-execution.ts'
edit(p,[
('''  autoMerge?: AutoMergeParams;
''','''  autoMerge?: AutoMergeParams;
  /**
   * Asked with the verdict in hand, before anything is called on it. True leaves the pull
   * request unmerged (stage `held`): the merge queue takes it from here (#2190).
   */
  hold?: (gate: {
    readonly blockers: readonly Blocker[];
    readonly refs: PullRequestRefs;
    readonly validationInFlight: boolean;
  }) => boolean;
'''),
('''  stage: "not-ready" | "refused" | "merged";''','''  stage: "not-ready" | "refused" | "merged" | "held";'''),
('''  if (!readiness.ready) {
    log(`refusing''','''  const validationInFlight = standing.readable && standing.mergeSignals?.validationInFlight === true;
  if (request.hold?.({ blockers: readiness.blockers, refs, validationInFlight })) {
    log(`holding #${number} for the merge queue`);
    return { standing, declared, refs, readiness, stage: "held", detail: formatBlockers(readiness.blockers) };
  }
  if (!readiness.ready) {
    log(`refusing'''),
])
s=open(p).read()
if not re.search(r'import[^;]*\bBlocker\b',s):
    s=s.replace('type MergeReadiness','type Blocker, type MergeReadiness',1); open(p,'w').write(s)

p='src/domain/delivery/merge-queue.ts'
s=open(p).read()
a=s.index('/** What `merge_pr` knows'); b=s.index('/** What the queue\'s job does with its head')
route=s[a:b]
s=s[:a]+s[b:]
new='''/** What `merge_pr` knows when it decides between merging, queueing and refusing. */
export interface MergeRequest {
  readonly blockers: readonly Blocker[];
  readonly validationInFlight: boolean;
  /** `mergeQueue` of the pull request's base, without the pull request itself. */
  readonly queue: readonly QueueEntry[] | undefined;
}

export type MergeRoute = "merge" | "enqueue" | "refuse";

/**
 * Queued when the queue's job can finish the merge by itself: merging the base in, or waiting for
 * CI. An unreadable queue lets a ready pull request merge as it would have without one.
 */
export function mergeRoute(request: MergeRequest): MergeRoute {
  if (request.blockers.length === 0) return request.queue !== undefined && request.queue.length > 0 ? "enqueue" : "merge";
  const action = headAction(request.blockers, request.validationInFlight);
  return action === "update" || action === "wait" ? "enqueue" : "refuse";
}

'''
b=s.index('/** What `POST /merges` answered')
s=s[:b]+new+s[b:]
s=s.replace("validationInFlight` is the merge signal","validationInFlight` is the merge signal")
open(p,'w').write(s)

p='src/entrypoints/tools/mcp/lib/github/merge.ts'
edit(p,[
('export async function mergePr(): Promise<string> {','export async function mergePr(args: { report?: string } = {}): Promise<string | { content: string; meta: { session_ends: true } }> {'),
('''  const execution = executeMerge({ repo: REPO, number: num, actor: "agent", throwOnFailure: mcpFail });''','''  const execution = executeMerge({
    repo: REPO,
    number: num,
    actor: "agent",
    throwOnFailure: mcpFail,
    hold: ({ blockers, refs, validationInFlight }) => {
      // The queue is read only where it can change the answer.
      const alone = mergeRoute({ blockers, validationInFlight, queue: [] });
      if (alone !== "merge") return alone === "enqueue";
      return mergeRoute({ blockers, validationInFlight, queue: readMergeQueue(REPO, refs.baseRefName, num) }) === "enqueue";
    },
  });'''),
('''  if (execution.stage === "not-ready") {''','''  if (execution.stage === "held") return enqueue(num, execution.refs, args.report ?? "");
  if (execution.stage === "not-ready") {'''),
])
s=open(p).read()
s+='''
/**
 * Queue the pull request and end the session: the mark on this comment is the record that
 * `merge_pr` was called on this head, and the comment is the run's report.
 */
function enqueue(num: number, refs: PullRequestRefs, report: string): { content: string; meta: { session_ends: true } } {
  const base = refs.baseRefName;
  const note =
    `Atomaton: PR #${num} is queued to merge into \\`${base}\\`. The queue merges the base in and waits for CI ` +
    "as needed, then merges; a conflict or a failing check brings it back.";
  const posted = postTurnCommentDetailed({
    number: String(num),
    repo: REPO,
    body: queueRecordBody(
      { kind: "entered", head: refs.headRefOid, base, approvedAt: Math.floor(Date.now() / 1000) },
      turnCommentBody({
        ended: "waiting",
        audience: "model",
        agent: runAgent(),
        body: report.trim() === "" ? note : `${report.trim()}\\n\\n${note}`,
        ...endingIdentity(),
      }),
    ),
  });
  if (!posted.ok) mcpFail(`PR #${num} was not queued: the record could not be posted (${posted.error}).`);
  recordEndingComment(posted.commentId, String(num));
  // What holds the node's in-progress label past this run (see `create_pr`).
  logDispatch("pr", "", { number: num, elsewhere: true });
  logOp("merge_pr", { number: num, queued: true });
  // A start that fails is picked up by the patrol, so the record alone is enough to end on.
  if (!dispatchMergeQueue(REPO, base)) log(`merge_pr: the queue of ${base} could not be started`);
  return { content: JSON.stringify({ merged: false, queued: true, base }), meta: { session_ends: true } };
}
'''
s=s.replace('import { logOp } from "../../../../../adapters/runner/ops-log.ts";','''import { logDispatch, logOp } from "../../../../../adapters/runner/ops-log.ts";
import { dispatchMergeQueue } from "../../../../../adapters/actions/dispatch-targets.ts";
import { postTurnCommentDetailed, recordEndingComment } from "../../../../../adapters/github/ending-comment.ts";
import { queueRecordBody, readMergeQueue } from "../../../../../adapters/github/merge-queue-thread.ts";
import type { PullRequestRefs } from "../../../../../adapters/github/merge-signals.ts";
import { turnCommentBody } from "../../../../../adapters/github/turn-comment.ts";
import { mergeRoute } from "../../../../../domain/delivery/merge-queue.ts";''')
s=s.replace('import { endingIdentity } from "../../../lib/turn-identity.ts";','import { endingIdentity, runAgent } from "../../../lib/turn-identity.ts";')
open(p,'w').write(s)

p='src/entrypoints/tools/mcp/github.ts'
edit(p,[
('''    description: "Merge the pull request this run is on — it takes no arguments, and the run's own node is the only pull request it will merge; the call is refused when this run is on an issue. Then''','''    description: "Merge the pull request this run is on — the run's own node is the only pull request it will merge; the call is refused when this run is on an issue. When all that stands in the way is that the branch is behind its base or CI is still running, or other pull requests are already queued for the same base, it queues the pull request instead and ENDS THE SESSION: the queue merges the base in, waits for CI and merges, and hands it back on a conflict or a failing check. So pass `report`, your closing report, whenever you call it. Then'''),
('''Refuses and returns merged:false with a `blockers` list whenever the PR is not mergeable.''','''Refuses and returns merged:false with a `blockers` list whenever the PR is neither mergeable nor queueable.'''),
('''    schema: z.object({}),
    handler: mergePr,''','''    schema: z.object({
      report: z
        .string()
        .optional()
        .describe("Your report on this pull request. Posted as the run's comment when the pull request is queued, which ends the session."),
    }),
    handler: mergePr,'''),
])
