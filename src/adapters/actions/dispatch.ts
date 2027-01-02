/**
 * dispatch.ts — start an agent run by dispatching the runner workflow.
 *
 * Four places hand work to another agent: an atomaton launching sub-agents,
 * a created PR summoning its reviewer, a merged PR re-invoking the agent that
 * opened it, and the aggregation gate re-invoking an atomaton once its
 * sub-issues are done. Each had built its own `gh workflow run` call, and the
 * copies had diverged in the two ways that matter.
 *
 * They disagreed on how the workflow is named -- `||`, `??`, a hardcoded
 * string, and a per-call option nothing ever passed.
 *
 * More seriously, two of them ignored the exit code and reported success
 * unconditionally. A dispatch that failed -- a bad token, a renamed workflow, a rate
 * limit -- then read as one that had gone out, in a tool result an agent acted on and
 * in the entry that records what the run did.
 *
 * Binding the two together here is the point of this module: the ops-log entry, and
 * the answer the caller gets, are written if and only if GitHub accepted the
 * dispatch, and it cannot be forgotten by the next call site added.
 *
 * The same argument put the closed-target guard here. #803 was closed by hand while
 * its sub-issues were finishing, and eighteen seconds later the aggregation gate
 * dispatched an atomaton onto it -- which ran for five minutes and opened a pull
 * request nobody was waiting for. None of the four call sites looked at the state of
 * the number it was dispatching onto, and a guard that each of them has to remember is
 * one the fifth will not have. See #827.
 */
import { dispatchWorkflowRetrying, type RunResult } from "../../adapters/github/gh.ts";
import { commentOnDetailed, deleteComment } from "../github/ops/comment.ts";
import { dispatchableWorkflow, RUNNER_WORKFLOW, type DispatchableWorkflow } from "../../domain/delivery/shipped-workflows.ts";
import { logDispatch, logOp } from "../../adapters/runner/ops-log.ts";
import { nodeNumber } from "../runner/run-node.ts";
import { restandStartChain } from "../../adapters/github/start-chain.ts";
import type { Fresh, NodeRef } from "../../adapters/github/fresh.ts";
import { commentFromViewWithId, deleteCommentFromView, updateCommentFromView } from "../../adapters/github/ops/comment.ts";
import { workingChildren } from "../github/sibling-check.ts";
import { issueLinksOnce } from "../github/issue-links.ts";
import { startBlocker, type ChainNode, type StartBlock } from "../../domain/work/start-blocker.ts";
import { busyDescendants, type Descendants } from "../github/busy-descendants.ts";
import { actorOfUserType } from "../../adapters/github/actor.ts";
import {
  endingWalkReaders,
  listComments,
  readers as threadReaders,
  shapeComment,
  readRunWatchThread,
  restandAskState,
  restandDispatchMarker,
  restandThreadRequest,
  type MarkerCheck,
} from "../../adapters/github/thread.ts";
import { rememberingRuns, restand, restandThread, type LiveRun } from "../../adapters/github/node-snapshot.ts";
import { askingRunId } from "../../adapters/github/run-status.ts";
import { resolveRepoSlug } from "../../adapters/github/repo-slug.ts";
import { DISPATCHED_BY_TAG, DISPATCHES_TAG, DISPATCH_TAG, ENDED_TAG, LLM_CONTEXT_TAG, PATROL_REDISPATCHED, PATROL_TAG, PERSON_ASKED_TAG, withLLMContext, withoutTags } from "../../adapters/github/tags.ts";
import { classifyDispatchRejection, dispatchBusyNotice, dispatchFailedNotice, dispatchOutcomeUnknown, dispatchRefusedNotice, dispatchUnconfirmedNotice, dispatchUnidentifiedNotice, type DispatchNoticeStanding, type TargetState } from "../../domain/work/closed-target.ts";
import { wrapUpHandover, type WrapUp } from "../../domain/work/handover.ts";
import { readThreadStanding } from "../../domain/work/thread-standing.ts";
import type { DispatchedRequest, RequestClaim } from "../../domain/work/thread.ts";
import { handoverRecordBody } from "../github/handover-record.ts";
import { closeAsk, type Closing } from "../github/removed-comment.ts";
import { pause } from "../runner/pause.ts";

/**
 * The reusable workflow every agent run enters through.
 *
 * `ATOMATON_DISPATCH_WORKFLOW` overrides it, and nothing in this repository sets it:
 * it is a seam a test could point the hand-off at a second runner workflow with,
 * without one having to be shipped. It is not configuration — a project that wanted
 * its own runner namespace has no such key in config.yaml — so when it IS set, the
 * value is passed through `dispatchableWorkflow` like every other name Atomaton
 * starts: a name declared here, rather than a way around the declaration.
 */
function runnerWorkflow(): DispatchableWorkflow {
  return dispatchableWorkflow(process.env.ATOMATON_DISPATCH_WORKFLOW || RUNNER_WORKFLOW);
}

export interface RunnerDispatch {
  /**
   * Prefixes both log lines, so a failure names who was dispatching and why.
   * Carry the detail here -- "re-invoking engineer on #12 to confirm and close"
   * -- rather than leaving it to the generic message.
   */
  context: string;
  agent: string;
  type: "issue" | "pr";
  number: number | string;
  /** Omit or leave empty when there is nobody to mention; a silent run is normal. */
  notify?: string;
  /**
   * Pass when the caller's working directory is not a checkout of the target
   * repository. The MCP servers run inside one and so may omit it; a helper
   * called from an arbitrary job should not assume that.
   */
  repo?: string;
  /**
   * How many environment rebuilds this work has already had, for the run being
   * started to carry forward.
   *
   * Passed as a workflow input rather than counted from anywhere, because a reload
   * leaves nothing behind to count -- unlike a run, which leaves a comment
   * (see `domain/work/progress.ts`). The tally has to travel with the dispatch or it
   * does not exist.
   *
   * Omitted by every other caller, which is correct: dispatching for any other
   * reason starts the count again, because the new run is not the result of a
   * rebuild.
   */
  reloadCount?: number;
  /**
   * The agent that started this run, so the run knows who to report back to.
   *
   * A run is started by a person, by another agent, or by the machinery. When it
   * is another agent, that agent is the one waiting on the result -- and the run
   * has no other way to learn its name: the dispatch comment names the agent being
   * STARTED, never the one starting it. So an engineer dispatched by an atomaton
   * could not tell that an atomaton was waiting, and ended with a plain comment on
   * its own sub-issue instead of reporting back.
   *
   * Omitted when a person or the machinery started the run, which is the honest
   * answer: there is no agent to report to, and the prompt says so.
   */
  dispatchedBy?: string;
  /**
   * The request this dispatch ANSWERS — takes up — when it takes one up (#1230).
   *
   * The two halves are the turn's identity: WHO the run will take the turn from, and
   * HOW the thread carries that request. A comment has an id — a person's command, a
   * hand-off, a dispatch marker, the push comment a re-validation was armed with — and
   * the run claims it (`atomaton:took=<id>`, #285). The node's own body has no id: a
   * pull request opened with a `/<agent>` line asks for a reviewer with nothing on the
   * thread to claim, which is why the claim names the body and the run mints its own
   * marker at claim time (#636).
   *
   * Supplied by a caller that is answering a request rather than starting one: the
   * validation workflow (the request the pull request carries), and `reload_environment`
   * (the hand-off comment it just wrote, which the new run claims). Verified here before
   * the run starts — see `verifyClaim` — rather than trusted, because CI can hold a
   * validation for minutes and the thread it lands on is the one that exists at the end
   * of the wait (#283's two runs on one head).
   *
   * It replaced a boolean `answersRequest` beside an optional `ask` id, and the pair is
   * what #1230 is about: `answersRequest: true` with no ask was a state a caller could
   * write, and the module answered it with one log line and nothing else. The union
   * cannot be written without saying which request it is.
   *
   * Omitted by a dispatch that is not taking up a request: a new turn, which posts a
   * marker and must not start on a node that already has one (`refuseOutstandingRequest`).
   */
  claim?: RequestClaim;
  /**
   * The ask comment this dispatch's run should claim, when the dispatch is NOT
   * answering a request.
   *
   * The runner's hand-off names its own result comment — the comment carrying the
   * directive, which is also the ask the successor answers back (#285) — and the
   * aggregation names its completion marker; neither is a request this dispatch
   * verifies, so the identity travels here instead. Defaults to the marker this
   * dispatch posts, which is the ordinary "the run claims what asked for it".
   *
   * Ignored when `claim` is given: the claim IS the ask there, and naming a second one
   * would leave the run claiming a comment the verified request did not name.
   */
  ask?: number | string;
  /**
   * A comment this dispatch's caller wrote moments before asking to be dispatched,
   * which the claim's verification must be able to see before it judges the thread —
   * the freshness probe, the same instrument the marker is for the ordering check
   * (`MarkerCheck`).
   *
   * `reload_environment` passes the handoff comment it posts immediately before
   * dispatching: until that comment is visible, the read may still predate the write
   * the `handed-off` answer rests on, and refusing on it would break the reload over
   * read-after-write lag. A comment that never posted leaves no id, and the check
   * then judges the thread as it stands — which refuses, rightly, because the
   * handoff the claim rests on is not in it. Validation has no such write — its
   * thread was last touched minutes ago — and passes nothing, which reads once.
   *
   * Omitted everywhere else. Only a dispatch carrying a `claim` has a claim about the
   * thread's present state to verify, and only one of those has just written to it.
   */
  freshnessProbeId?: number | string;
  /**
   * A comment the CALLER posted moments before this dispatch, which is to be this
   * dispatch's marker and its run's ask instead of one posted here.
   *
   * The post-merge and rejection directives are already a comment on the node — the
   * first user message the re-invoked run reads — so posting a second marker beside
   * them left every restart as two comments saying one thing. Passing the directive's
   * id makes it both: `refuseOutstandingRequest` excludes it from the outstanding read
   * and uses it as the freshness probe exactly as it used the marker, and the run
   * claims that comment at start.
   *
   * The aggregation gate is the third caller, and the reason this parameter's comment
   * matters beyond tidiness: it already writes an `atomaton:aggregated` marker, and
   * passing the id is what stops a second marker being written beside it. That comment
   * has to carry `atomaton:dispatch` too, or `claim-turn.ts` cannot append the run's
   * claim to it in place and posts one of its own — two new comments again.
   *
   * A refusal removes it, as it removes a marker posted here: the directive would
   * otherwise stay on the thread as an ask nobody took up, and no run will read it
   * because none was started. A marker that never became visible is not re-posted —
   * the caller's comment already IS the post, so there is nothing to retry here.
   *
   * For the aggregation that removal is load-bearing rather than tidy: the marker is
   * also the idempotency claim (“this completion has been aggregated”), so a refusal
   * that left it in place would make every later caller answer `already-aggregated`
   * about an aggregation that never happened.
   */
  markerCommentId?: number | string;
  /**
   * The request this dispatch's marker went out for (#1299), as that comment's id.
   *
   * The run a marker starts claims the marker and its ending answers the marker, so the
   * request that named the agent keeps no record of the run it was served by. This is
   * where that record is made: `postDispatchMarker` writes it as
   * `atomaton:dispatches=<id>`, and `latestRequest` reads it as "that request is spent".
   *
   * A field of its own, NOT `ask` and not `refusalEnding.answers`: those two name the ask
   * a run claims and the ask a refusal settles, and a dispatch can carry all three (the
   * runner's hand-off names its result comment as the ask, the fulfil and the refusal's
   * answer, while a validation's claim is the same comment as its ask).
   *
   * Omitted when the dispatch is made for no comment: a marker derived from the node's
   * body (`0`) is minted at claim time, and a marker that is itself the request (`self`)
   * is the caller's own comment — see `DISPATCHES_TAG`.
   */
  fulfils?: number;
  /**
   * This dispatch fulfils the node's own body (`atomaton:dispatches=0`) without using
   * `claim: { kind: "body" }`. Used by the patrol for an untaken issue whose body it
   * already read, so the marker keeps the body-request identity without re-reading the
   * body or posting an unidentified-request notice when entry wins the race.
   */
  fulfilsBody?: boolean;
  /**
   * When a person's command asked for this start, in epoch milliseconds, for a command
   * written on ANOTHER node's thread (`!resume` reaching descendants, #2084). A stop older
   * than it was withdrawn by it, the same as for a command on the target itself.
   */
  commandedAt?: number;
  /** The start chain, when the caller has just read it to judge before writing its request. */
  chain?: Fresh<NodeRef & { readonly chain: ChainNode[] }>;
  /**
   * This dispatch is the patrol restarting `ask`: its marker then also carries the
   * `/<agent>` line a person would have written and the `atomaton:patrol=redispatched`
   * record, so one comment says who asked, for what, and counts as one attempt.
   *
   * The marker is posted with the workflow's `GITHUB_TOKEN`, never a PAT: the author
   * being a bot is what keeps `isHuman` false, so the line is not read as a person's
   * request and does not reset the attempt count.
   */
  restart?: {
    ask: number;
    attempt: number;
    limit: number;
    /** The newest comment id in the thread the patrol judged: no run is coming for a marker up to it (#2478). */
    judgedThrough: number;
  };
  /**
   * A person's comment started this dispatch, though no comment it names says so:
   * `/resume` restarting the nodes below the one it was typed on. Such a start is the
   * person's own, so the working-children refusal does not apply to it.
   */
  resumedByPerson?: boolean;
  /**
   * Recognise a standing request as a PEER of this dispatch's own marker (#1196).
   *
   * Two callers can write a marker for the same node within the same second without
   * either being wrong: the aggregation gate does, once per child that closes, and two
   * children closing together give two gates that each see the other's marker as "a run
   * is already asked for". Both then stood down, and the parent was woken by nobody.
   *
   * The caller that knows what its own marker means passes the predicate that recognises
   * another one of the same kind — an aggregation marker is `atomaton:aggregated`, a
   * dispatch directive is not — and then a peer marker is a TIE rather than a request to
   * be refused by: the older marker wins, and the younger stands down with
   * `refused-peer`, which the caller can report as the benign race it is rather than as
   * a request it deferred to. See `checkDispatchMarker` for why age is the tie-break and
   * how the ids carry it.
   *
   * It is handed the marker's `created_at` as well as its body, because a marker that was
   * written is not the same as one still in flight, and only the caller knows how long
   * its own kind may stand. A caller that answered "a peer" for a marker no run is
   * coming for would make this refuse every later dispatch silently, over a claim nothing
   * holds — the stand-down the tie-break exists to remove, delivered one crash later.
   * Answering "not a peer" is safe: the marker falls through to the standing-ask
   * judgement below, which dispatches past a dead ask.
   *
   * Omitted by every caller whose marker is nothing another caller could duplicate.
   */
  peerMark?: (body: string, createdAt: string) => boolean;
  /**
   * Whether the verdict this dispatch rides on judged the work `passed` — for
   * validation, `contextsPassed` of the verdict it wrote the checks from; for every
   * other caller, unsupplied.
   *
   * The comment arm of `verifyClaim` reads it in one place only: the thread's last event
   * is a `returned` verdict of the agent being dispatched. That verdict is then the
   * thread's newest word on the work, and what the caller judged decides whether it
   * still stands — a green run confirms it, and dispatching the same agent again would
   * re-deliver a judgement the thread already holds (#282); a red one refutes it, and
   * the engineer's "done" was wrong about its own push, so the retry must go. The
   * thread cannot carry this: a verdict comment does not name the commit it judged.
   * Unsupplied, the standing verdict is treated as unrefuted — the conservative
   * reading, and the one that keeps #282's refusal for a caller that forgot the fact.
   *
   * A `returned` from another agent never reaches this field: the fix push that
   * answers a reviewer's directive ends `returned` with the engineer's name on it, and
   * the reviewer it routes to has not spoken on that work at all.
   */
  verdictPassed?: boolean;
  /**
   * This dispatch is the run's own conclusion continuing the chain — on another node.
   *
   * The default classification compares the target with the node the run sits on:
   * onto it moves the turn on, under it starts work and leaves the node waiting. One
   * dispatch fits neither: a merged pull request's re-invocation of the issue it
   * delivers. The run sits on the pull request, the run it wakes sits on the parent
   * issue, and the dispatch is not work under the pull request — it IS the pull
   * request's outcome. The caller knows that; no node comparison can recover it. So
   * the caller says so and the op is logged as `dispatch` rather than
   * `dispatch-elsewhere`, which is what the record of this run should say.
   *
   * Before the node env was renamed (#259) the comparison stumbled into this by
   * accident: the env then held the session's canonical issue, which on a pull
   * request run is exactly the parent the dispatch wakes.
   *
   * Set by `dispatchPostMergeAgent` and by `merge_pr`'s close-directly fallback;
   * nowhere else.
   */
  continuesChain?: boolean;
  /**
   * The chain identity a hand-off dispatch carries, for the refusal that ends it (#194).
   *
   * A hand-off is a PROMISE: the run ended `ended=handoff answers=<ask> run=<run>`, and
   * the dispatch of the successor is what makes the promise true. When that dispatch is
   * refused — the target is closed, the marker cannot be confirmed, GitHub rejects the
   * call — the promise breaks, and the thread's newest word would stay "a hand-off":
   * every reader takes it for a run coming, until time runs out on it. So the refusal withdraws it on the thread, and the
   * label the run kept for the hand-off comes off with it.
   *
   * How it is withdrawn is not the same for all three, and #938 is why: two of them are
   * decided before anything was started (`ended=refused`, answering the ask the successor
   * would have claimed), and the third — GitHub refusing the call — is a handover that
   * never completed, written as the `wrapped-up` record `domain/work/handover.ts` owns.
   * `settleHandover` and `refuseRejectedDispatch` carry that argument.
   *
   * `answers` is the `ask` this dispatch names — for the runner's hand-off that is the
   * result comment the successor was to claim, and for validation the request the
   * pull request carries. It is used only when BOTH ids are known; a refusal that cannot
   * name them stays a plain notice, which is the right shape for callers whose thread is
   * not held open by a promise — the aggregation's re-invocation of a parent is the one
   * that remains.
   *
   * Set by the runner's `Dispatch next agent` step and by validation's dispatch;
   * nowhere else.
   */
  refusalEnding?: RefusalEnding;
  /**
   * The text of the marker comment, when the caller wrote one (`markerCommentId`) to ask
   * for this start. A busy refusal rewrites that comment with it: the reason goes on the
   * thread, the request stays readable, and the dispatch marker comes off (#2083).
   */
  directive?: string;
  /**
   * Told when GitHub refuses the dispatch call, with what `gh` printed and how often.
   *
   * The aggregation gate is the one caller whose failure is its own to report: it takes its
   * marker back, so a later close dispatches again, and it is the caller that knows the
   * work under the node is done. `refuseRejectedDispatch` posts no notice of its own when
   * no `refusalEnding` is given — the caller speaks — so the cause it would have quoted is
   * handed over here rather than returned, which leaves every other caller's call
   * unchanged.
   *
   * Called only in the branch where no `refusalEnding` is given. That is where the boundary
   * sits: further down, a hand-off's settlement can come back `taken`/`answered`, meaning a
   * run may be working after all, and a caller told "failed" would post a notice that is
   * false — see the call in `refuseRejectedDispatch`.
   */
  onRejected?: (failed: { readonly cause: string; readonly attempts: number }) => void;
  /**
   * Told what GitHub printed when the start call was rejected, whichever way the caller
   * settles the refusal. Unlike `onRejected` it settles nothing: it exists so a step's own
   * error line can carry the cause instead of only saying that it failed.
   */
  onStartFailed?: (cause: string) => void;
  /** Told why the target's state could not be read, when the answer is `refused-unreadable`. */
  onUnreadable?: (why: string) => void;
  /**
   * Opts the dispatch into `deferred`, and is told what GitHub printed when it happens.
   *
   * A dispatch that has a `refusalEnding` is always opted in: its ask stays on the thread,
   * and the patrol collects an ask nobody took up. A caller without one — the patrol itself
   * — names this to get the same answer and to record the cause. Every other caller keeps
   * the old behaviour, because `deferred` writes nothing, and a caller that holds no standing
   * ask would read that silence as a dispatch that happened.
   */
  onDeferred?: (cause: string) => void;
  log?: (message: string) => void;
}

/**
 * The repository `d` acts on, as `owner/name`. A caller may name none (a parent starting
 * a child does not), and the placeholder is left only when nothing resolves one: `gh api`
 * fills it in from the checkout, but `gh run list --repo`, which some reads here end in,
 * sends it as written and gets a 404.
 */
function repoOf(d: Pick<RunnerDispatch, "repo">): string {
  return d.repo ?? resolveRepoSlug() ?? "{owner}/{repo}";
}

/**
 * The chain identity a refused hand-off settles with (#194).
 *
 * `answers` names the ask the refused successor would have claimed; `run` names the run
 * whose hand-off it was — the job the refusing dispatch runs inside, not a run that
 * exists on GitHub for the successor. The pair is the same shape every record of a
 * promise keeps, because the readers are the same readers: `handoverOf` by the ask,
 * `handoverOfRun` by the run, `ended=refused` by the ask.
 */
export interface RefusalEnding {
  answers: number;
  run: number;
}

/**
 * The tags that turn a refusal notice into the ending it is (#194).
 *
 * Empty when the caller named no chain identity: the notice then stays the plain
 * person-facing escalation it has always been, and the thread keeps whatever state it
 * had. `llm-context=exclude` because the notice is machinery bookkeeping addressed to
 * a person — the same envelope the stop receipt and the dispatch marker travel in.
 *
 * The two refusals that still use it — a closed target, and a marker the thread would not
 * confirm — never reached the call that starts a run, so the promise is withdrawn as an
 * ending: the ask nothing will claim is answered `refused`. The third, GitHub refusing
 * that call, goes through `settleHandover` instead: the call was made and no run came to
 * take the ask, which is the `wrapped-up` handover rather than a turn that ended (#938).
 */
function refusalEndingLines(d: RunnerDispatch): string[] {
  if (d.refusalEnding === undefined) return [];
  return [
    LLM_CONTEXT_TAG.write("exclude"),
    ENDED_TAG.write({ verb: "refused", answers: d.refusalEnding.answers, run: d.refusalEnding.run }),
  ];
}

/**
 * What a dispatch did, as three answers rather than two.
 *
 * It used to be a boolean, and `false` already meant two things once this module
 * started refusing closed targets: GitHub rejected the call, or the target was in no
 * state to receive one. Only the first is a fault, only the second has a person
 * already being told, and a caller that cannot tell them apart reports the wrong one.
 * The same lesson `DispatchGateResult` in `aggregation.ts` was written down for.
 */
export type DispatchOutcome =
  /** GitHub accepted it and the ops-log entry is written. */
  | "dispatched"
  /** The target, or an issue above it, is closed or stopped. Nobody was dispatched. */
  | "refused-closed"
  /**
   * The target is in a frozen tree. Nobody was dispatched and nothing was written: the
   * request stays open, so a caller must write nothing about it either.
   */
  | "refused-frozen"
  /**
   * Sub-issues are still working below the target, and no person asked for this run
   * (#2073). Nobody was dispatched, and a marker the caller or this module posted is
   * removed.
   */
  | "refused-working-children"
  /**
   * The target's own state could not be read, so nobody was dispatched. Not
   * `refused-closed`: the target may well be open, and a later call can find that out.
   */
  | "refused-unreadable"
  /**
   * Work under the target is running or asked for, or that could not be read (#2083).
   * Nobody was dispatched. A person who asked is told; a start the machinery began says
   * nothing here, so a caller that needs somebody told says it itself.
   */
  | "refused-busy"
  /** A request for an agent was already outstanding on the target. Nobody was dispatched, and the marker is removed. */
  | "refused-outstanding"
  /**
   * A PEER's marker for the same node was older than this one, so this dispatch stood
   * down and took its own marker back (#1196).
   *
   * Separate from `refused-outstanding` because it is not a request this dispatch
   * deferred to: the two markers are two spellings of ONE wake-up, and the older one is
   * carrying it. The caller that lexically knows what a peer is (see
   * `RunnerDispatch.peerMark`) reports this as the benign race, where `refused-outstanding`
   * would tell its reader the node already had an agent asked for.
   */
  | "refused-peer"
  /**
   * The dispatch has no marker in the thread — the post failed, or it was posted and
   * never became visible — so the ordering check could not be trusted and could not
   * be replaced. Nobody was dispatched, and a notice is posted.
   *
   * Separate from `failed`, which is GitHub rejecting the dispatch itself. Both halves
   * here are about the evidence: without a marker the read that rules out a second run
   * cannot be taken, and a run whose start left nothing in the thread is one no later
   * reader can account for. A dispatch that names an ask of its own is the exception —
   * that comment is the record the run will claim, so it goes out (see
   * `refuseOutstandingRequest`).
   */
  | "unconfirmed"
  /**
   * The wait this dispatch was answering had already resolved, or the thread could not
   * be read well enough to rule that out. Nobody was dispatched, nothing is posted,
   * and no marker was written — a dispatch carrying a claim makes no marker to take
   * back.
   *
   * Quiet on purpose, which is what separates it from every other refusal here. In the
   * resolved case the thread already holds the judgement the dispatch would have
   * produced — a reviewer has reviewed, a run has handed the ball back — so a notice
   * would restate what a person can read above it and make the newest judgement harder
   * to find, which is the second half of the harm #283 reports. In the unreadable case
   * there is nobody whose attention the refusal needs: the caller decides what a
   * refused reload or a refused validation means, and both have a path for it. One log
   * line is the whole account, either way.
   */
  | "superseded"
  /**
   * The request this dispatch answers could not be identified — the thread would not
   * read, the pull request's body no longer carries the `/<agent>` line it was
   * dispatched for, or the name it carries is no longer the one being started. Nobody
   * was dispatched, and a notice says so.
   *
   * The refusal `superseded` must not swallow (#1230). `superseded` says the thread
   * already holds the judgement, which is a reason to stay quiet; this is the thread
   * NOT holding one, and the old shape answered it with a line in the log and nothing
   * else — a pull request whose body named a reviewer and which never got one, with no
   * comment anywhere saying why. It is only reachable from a claim the thread has to
   * be re-read to resolve (a body), because a comment claim carries its own id.
   */
  | "unidentified"
  /** GitHub rejected the dispatch. Nothing is running and nothing will retry. */
  | "failed"
  /**
   * GitHub refused for a reason a later call can clear (a rate limit, a 5xx), and the ask
   * is still on the thread, so the patrol re-dispatches it. Nothing was posted, no turn was
   * ended and no person was told; the ops log has the entry.
   *
   * Only a dispatch that is opted in answers this (`RunnerDispatch.onDeferred`,
   * `refusalEnding`). Everything else — a closed target, a permanent refusal, a refusal
   * nobody recognised — keeps its own outcome and its notice.
   */
  | "deferred";

/**
 * Refuse to start an agent on a target that is not open, and say what will not happen.
 *
 * Here rather than at the four call sites, for the reason this module exists: each of
 * them built its own `gh workflow run` and the copies diverged. A guard that has to be
 * remembered is one the fifth caller will not have.
 *
 * The notice goes on the target itself, because that is where somebody looking for
 * this work will look, and a closed issue is still readable. `notify` carries whoever
 * asked for the run -- see `adapters/github/notify.ts`, which settles that question for every path
 * that starts one.
 */
function refuseClosedTarget(
  d: RunnerDispatch,
  seen: Fresh<NodeRef>,
  state: TargetState,
  blocker: Extract<StartBlock, { kind: "blocked" }> | undefined,
  commandedByPerson: boolean,
): "refused-closed" | "refused-unreadable" {
  if (!state.known) d.onUnreadable?.(state.why);
  const outcome = state.known ? "refused-closed" : "refused-unreadable";
  const what = state.known ? "not open" : "state not readable";
  const log = d.log ?? ((message: string) => console.error(message));
  // A start the machinery began says nothing on the thread: nobody is waiting for it, and
  // a notice about a parent or a stop is noise a person did not ask for. A hand-off's
  // ending rides in the notice, so one that names an ending still posts (#194). What
  // stays is the log and the take-down below, which keeps the patrol from re-asking.
  // A directive dispatch wrote the request itself, and an unread target is probably open:
  // left as written it reads as a run still coming, and nobody is told how to start one.
  // Rewritten in place, as `refuseBusyTarget` does.
  if (!state.known && d.directive !== undefined && d.markerCommentId !== undefined) {
    const notice = dispatchRefusedNotice({
      agent: d.agent,
      number: Number(d.number),
      context: d.context,
      state,
      notify: d.notify ?? "",
    });
    rewriteRefusedDirective(seen, d, d.markerCommentId, d.directive, notice);
    log(`${d.context}: refused to dispatch onto #${d.number} (${describeBlock(blocker, state)})`);
    return outcome;
  }
  if (!commandedByPerson && d.refusalEnding === undefined) {
    log(`${d.context}: refused to dispatch onto #${d.number} (${describeBlock(blocker, state)}); no notice posted`);
    closeAskOf(d, {
      kind: "never-run",
      reason: state.known
        ? "Nothing is started while the issue, or an issue above it, is closed or stopped, so this command was never going to run."
        : "The state of the issue could not be read, so this command was not run. Ask again to run it.",
    });
    return outcome;
  }
  // A pull request that is closed gets no comment at all (#1688): a merged one cannot
  // be resumed, so the notice gives a person nothing to do, and an unmerged one was
  // already announced on the parent issue by `atomaton-pr-closed`. A comment landing on
  // a PR after it closed reads as the agent acting on its own. The ending that would
  // have ridden in the same comment goes with it; the request's take-down below stays.
  if (state.known && state.kind === "pr" && (blocker === undefined || blocker.node === Number(d.number))) {
    log(`${d.context}: refused to dispatch onto #${d.number} (pull request, not open); no notice posted`);
  } else {
    const body = [
      ...refusalEndingLines(d),
      dispatchRefusedNotice({
        agent: d.agent,
        number: Number(d.number),
        context: d.context,
        state,
        ...(blocker === undefined ? {} : { blocker }),
        notify: d.notify ?? "",
      }),
    ].join("\n");
    const { code, stdout, stderr } = postRefusal(seen, d, body);
    // A warning rather than a throw: the refusal stands either way, and the caller has
    // its own way of reporting. What is lost is the person being told, which is worth a
    // line in the log that says so rather than an exception that hides the refusal.
    if (code !== 0) {
      log(`${d.context}: refused to dispatch onto #${d.number} (${what}), and could not post the notice: ${stderr || stdout}`);
    } else {
      log(`${d.context}: refused to dispatch onto #${d.number} (${what}); notice posted`);
    }
  }
  // And the request itself comes down (#822). Nothing will be dispatched onto a closed
  // node, so the command that asked for this run is a request nobody will answer: it
  // would sit on the thread looking exactly like a live one, and the next reader —
  // `latestRequest`, a guard, a person — would read it as one. After the
  // refusal notice, so the notice explaining the refusal is the one above it.
  closeAskOf(d, {
    kind: "never-run",
    reason: state.known
      ? "Nothing is started on a closed issue or pull request, so this command was never going to run."
      : "The state of the issue or pull request could not be read, so this command was not run. Ask again to run it.",
  });
  return outcome;
}

function describeBlock(blocker: Extract<StartBlock, { kind: "blocked" }> | undefined, state: TargetState): string {
  if (blocker !== undefined) return `#${blocker.node} is ${blocker.reason}`;
  return state.known ? "not open" : `state not readable: ${state.why}`;
}

/** A refusal a read of the node decided, on that node. Without `--repo` where the caller named none. */
function postRefusal(seen: Fresh<NodeRef>, d: RunnerDispatch, body: string): RunResult {
  return commentOnDetailed(d.repo, seen.number, body);
}

/** Turn a directive's marker into the notice of its refusal, keeping what was asked. */
function rewriteRefusedDirective(
  seen: Fresh<NodeRef>,
  d: RunnerDispatch,
  markerId: string | number,
  directive: string,
  notice: string,
): void {
  const log = d.log ?? ((message: string) => console.error(message));
  const body = withLLMContext("include", `${notice}\n\n---\n\nThe request that was not run:\n\n${withoutTags(directive)}`);
  const patched = updateCommentFromView(seen, markerId, body);
  if (patched.code !== 0) log(`${d.context}: could not rewrite the request on #${d.number}: ${patched.stderr || patched.stdout}`);
}

/**
 * Refuse to start an agent on a node whose descendants are working (#2083).
 *
 * The person's command comes down with the refusal, as on a closed target: left standing
 * it reads as a request still waiting, and the patrol would ask it again.
 */
function refuseBusyTarget(
  d: RunnerDispatch,
  seen: Fresh<NodeRef>,
  under: Exclude<Descendants, { kind: "idle" }>,
  commandedByPerson: boolean,
): "refused-busy" {
  const log = d.log ?? ((message: string) => console.error(message));
  const busy = under.kind === "busy" ? under.numbers : [];
  const why = under.kind === "busy" ? `#${busy.join(", #")} still running` : under.why;
  log(`${d.context}: refused to dispatch onto #${d.number} (${why})`);
  const notice = dispatchBusyNotice({
    agent: d.agent,
    number: Number(d.number),
    busy,
    ...(under.kind === "unreadable" ? { why: under.why } : {}),
    notify: d.notify ?? "",
  });
  if (d.directive !== undefined && d.markerCommentId !== undefined) {
    // Left as written, the comment is a request for a run that nothing will start, and it
    // reads as work asked for to every check above this node.
    rewriteRefusedDirective(seen, d, d.markerCommentId, d.directive, notice);
  } else if (commandedByPerson || d.refusalEnding !== undefined) {
    const body = [...refusalEndingLines(d), notice].join("\n");
    const posted = postRefusal(seen, d, body);
    if (posted.code !== 0) log(`${d.context}: could not post the notice on #${d.number}: ${posted.stderr || posted.stdout}`);
  }
  const askId = askIdOf(d) ?? d.fulfils;
  if (askId !== undefined) {
    closeAsk({
      ...(d.repo === undefined ? {} : { repo: d.repo }),
      number: d.number,
      askId,
      closing: {
        kind: "never-run",
        reason: "Nothing is started on an issue while work under it is running, so this command was not run.",
      },
      log,
    });
  }
  return "refused-busy";
}

/**
 * When the person's command that started this dispatch was written, in epoch
 * milliseconds; `undefined` when the machinery started it.
 *
 * The request the dispatch answers or went out for, when a person wrote it. A stop older
 * than that command was withdrawn by it; a start with no such command is held by any
 * stop that stands.
 */
function personCommandAt(d: RunnerDispatch): number | undefined {
  if (d.commandedAt !== undefined) return d.commandedAt;
  const id = askIdOf(d) ?? d.fulfils;
  if (id === undefined) return undefined;
  try {
    const found = listComments(repoOf(d), d.number).find((comment) => comment.id === id);
    if (found === undefined || actorOfUserType(found.user?.type) !== "person") return undefined;
    return Date.parse(found.created_at ?? "");
  } catch {
    return undefined;
  }
}

/**
 * Whether a refusal GitHub printed is to be left for the patrol rather than reported.
 *
 * One classification, `classifyDispatchRejection`, for the state read and for the call that
 * starts the run alike. What is not recognised is permanent, so it is reported at once.
 */
function defers(d: RunnerDispatch, cause: string): boolean {
  return (
    (d.refusalEnding !== undefined || d.onDeferred !== undefined) &&
    classifyDispatchRejection(cause) === "transient"
  );
}

/**
 * Leave the dispatch for the patrol: write nothing, end no turn, tell nobody.
 *
 * A thread that reads "an agent was asked for" with no run coming is what the patrol
 * exists to collect, and it counts the restarts that came to nothing, and tells a person when they run out. The
 * ops log is the only record here, so a transient refusal that clears on its own leaves
 * no notice behind.
 */
function deferDispatch(d: RunnerDispatch, cause: string): "deferred" {
  const log = d.log ?? ((message: string) => console.error(message));
  logOp("dispatch-deferred", { target: d.type, agent: d.agent, number: Number(d.number), cause });
  log(`${d.context}: GitHub refused for a reason that can pass (${cause}), so ${d.agent} on #${d.number} is left for the patrol`);
  d.onDeferred?.(cause);
  return "deferred";
}

/**
 * The comment id a dispatch's turn identity names, whichever spelling carried it.
 *
 * A `claim` names one when the request lives on a comment; a marker dispatch names one
 * in `ask` (the caller's directive, or the marker that will be posted). The body claim
 * names none — there is no comment to take down, and the body is the request itself.
 */
function askIdOf(d: RunnerDispatch): number | undefined {
  const raw = d.claim === undefined ? d.ask : d.claim.kind === "comment" ? d.claim.id : undefined;
  const askId = Number(raw);
  return Number.isInteger(askId) && askId > 0 ? askId : undefined;
}

/**
 * Close the person's command this dispatch named as its ask, when it will never be
 * acted on (#822).
 *
 * The two refusals that establish it — a closed target, and an ask a newer command took
 * the turn from — go through one shape (`adapters/github/removed-comment.ts`), not two.
 * Every guard lives there: the author must be a person, the body must carry a command,
 * and the thread is read again before anything is written. An ask that is a machinery
 * comment — a marker, a hand-off, the `waiting` ending that opened a pull request — is
 * kept by those checks, which is what makes this safe to call on every dispatch's ask.
 *
 * `closing` is what the refusal established: a closed target removes the command and
 * quotes it in the notice; a replacement leaves it where its author wrote it, and the
 * notice's record is what keeps it reading as closed (#1289).
 */
function closeAskOf(d: RunnerDispatch, closing: Closing): void {
  const askId = askIdOf(d);
  if (askId === undefined) return;
  closeAsk({
    ...(d.repo === undefined ? {} : { repo: d.repo }),
    number: d.number,
    askId,
    closing,
    log: d.log ?? ((message: string) => console.error(message)),
  });
}

/** The request a dispatch serves, for its marker to record; undefined when the caller named none. */
function servedBy(d: RunnerDispatch): DispatchedRequest | undefined {
  if (d.claim !== undefined) return d.claim.kind === "comment" ? { kind: "comment", id: d.claim.id } : { kind: "body" };
  if (d.fulfils !== undefined) return { kind: "comment", id: d.fulfils };
  return d.fulfilsBody === true ? { kind: "body" } : undefined;
}

/** Whether posting the dispatch marker succeeded, carrying the failure text when it did not. */
type MarkerPost = { readonly ok: true; readonly id: string } | { readonly ok: false; readonly cause: string };

/**
 * Post the marker that says this node has been handed to an agent, and return its id.
 *
 * The marker is what makes the ordering check below possible: it is the "asked" event
 * this dispatch writes, so a request that came BEFORE it is one nobody has taken up.
 * It is also the record a person reads — the same line the runner used to post on a
 * pull request, now posted for every node and every path, because the check needs it
 * everywhere.
 *
 * Returns `undefined` when it could not be posted. The ordering check cannot run
 * without it, and what `refuseOutstandingRequest` does next depends on whether the
 * dispatch has an ask of its own: one that does may still go out, and one that does
 * not is refused rather than started without a record.
 *
 * `dispatchedBy` rides on the same comment (#1283): `atomaton:dispatch` names the agent
 * being started and says nothing about who started it, so a node whose markers carry no
 * `atomaton:dispatched-by` is read as person- or machinery-started — see
 * `DISPATCHED_BY_TAG`. Only a run another agent started gets the tag, which in practice
 * is every child a parent launched.
 */
function postDispatchMarker(seen: Fresh<NodeRef>, d: RunnerDispatch): MarkerPost {
  const log = d.log ?? ((message: string) => console.error(message));
  const served = servedBy(d);
  const startedBy = (d.dispatchedBy ?? "").trim();
  const body = withLLMContext(
    "exclude",
    [
      // A restart reads as a person's request would: the command line comes first, so the
      // thread says who asked for what in the one shape every reader already knows.
      ...(d.restart === undefined ? [] : [`/${d.agent}`]),
      DISPATCH_TAG.write(d.agent),
      ...(d.commandedAt === undefined ? [] : [PERSON_ASKED_TAG.write(d.commandedAt)]),
      ...(d.restart === undefined ? [] : [PATROL_TAG.write(PATROL_REDISPATCHED)]),
      ...(startedBy === "" ? [] : [DISPATCHED_BY_TAG.write(startedBy)]),
      // The request this dispatch went out for (#1299), so the thread can say it was
      // served. Absent when the caller named none, which spends nothing.
      ...(served === undefined ? [] : [DISPATCHES_TAG.write(served)]),
      d.restart === undefined
        ? `Atomaton: \`${d.agent}\` starting on this ${d.type === "pr" ? "pull request" : "issue"}.`
        : `Atomaton: nothing was going to start \`${d.agent}\` from [the request above](#issuecomment-${d.restart.ask}), ` +
          `so the patrol started it (attempt ${d.restart.attempt} of ${d.restart.limit}).`,
    ].join("\n"),
  );
  const { code, stdout, stderr } = commentFromViewWithId(seen, body);
  if (code !== 0) {
    const cause = (stderr || stdout).trim();
    log(`${d.context}: could not post the dispatch marker on #${d.number}: ${cause}`);
    return { ok: false, cause };
  }
  return { ok: true, id: stdout.trim() };
}

/** Whether one of `runs` other than the asking run is not over. */
function othersLive(repo: string): LiveRun {
  const live = rememberingRuns(repo, "finished");
  const own = askingRunId();
  return (runs) => live(runs.filter((run) => run !== own));
}

/**
 * Take a person's command nothing is coming for off the thread (#986).
 *
 * The dispatch has established that the ask it was refused by has no run behind it, so the
 * command comes down through the take-down every "no run will ever answer this" goes
 * through (#822), with the reason this caller establishes and the thread does not carry.
 *
 * The MACHINERY's ask — a dispatch marker, a hand-off's result comment — is `kept` by that
 * function and nothing is written for it (#2095). The marker this dispatch has just posted
 * is newer, so the old ask no longer stands; a record saying no run is coming would be
 * newer still, and the thread would read as a person's turn on a node with a run starting.
 *
 * Best-effort: a command that could not be taken down is a residue, and the dispatch goes
 * on anyway.
 *
 * The ask a dispatch is ITSELF the run for never arrives here (#1207) — see
 * `refuseOutstandingRequest`.
 */
function takeDownDeadCommand(d: RunnerDispatch, ask: number): void {
  closeAsk({
    ...(d.repo === undefined ? {} : { repo: d.repo }),
    number: d.number,
    askId: ask,
    closing: {
      kind: "never-run",
      reason: "No run exists for this request: it was never taken up, so nothing is coming to execute it.",
    },
    log: d.log ?? ((message: string) => console.error(message)),
  });
}

/**
 * Refuse a dispatch when a request for an agent is already outstanding on the target.
 *
 * A node holds one turn. A person's command, or a marker from a dispatch that already
 * went out, is a request — and if the last turn-changing event in the thread is one of
 * those, nobody has taken it up, so this dispatch would be a second run on a node that
 * already has one. Two agents, two comments, one issue.
 *
 * The marker posted just above is excluded from the read, so the question is what came
 * BEFORE this dispatch. When the answer is "a request", the marker is removed: it was
 * the second one, and leaving it would make the thread say two agents were asked for.
 *
 * ## A request nobody is coming for is not a request (#986)
 *
 * `outstanding` is a fact about the THREAD — the newest turn-changing word is an
 * unclaimed ask — and not a fact about a run. A dispatch that never fired, a hand-off
 * whose successor was never asked, a person's command whose run never started: each
 * leaves that word standing forever, and every later dispatch was refused against a
 * request that would never be taken up (#984). So the node is judged by `standNode`, and
 * when the turn is a person's the dispatch goes ahead, taking down the dead ask
 * (`takeDownDeadCommand`). Any other turn, or an unreadable node, keeps the refusal: the
 * asymmetry this module applies to every read it cannot make.
 *
 * `markerId` is left out of that read. The marker this dispatch has just posted is the
 * newest request on the thread, and judging it would judge this dispatch's own "a run is
 * coming" instead of the ask behind it.
 *
 * ## Unless this dispatch is the run that command is waiting for (#1207)
 *
 * An ask is not dead when this dispatch is the run it asked for: the patrol re-dispatches
 * the agent of a person's stranded command, so the run it starts IS that command's
 * execution. Taking it down told the person their command would never be run in the same
 * second the run for it started, and deleted their comment as the evidence. So a person's
 * ask naming this dispatch's own agent is left alone and the dispatch goes ahead; an ask for
 * a different agent is taken down, because the dispatch is then not its execution.
 *
 * ## Why the marker is confirmed before the check is trusted
 *
 * GitHub does not guarantee read-after-write: a comment can be missing from the listing
 * for a moment after it is created. The check reads the thread to see whether ANOTHER
 * dispatch's marker is there — and if this dispatch's own marker is not visible yet, the
 * read has not caught up, so another's may be missing too. Two dispatches racing would
 * then both see "no request" and both start a run, which is exactly what this exists to
 * prevent.
 *
 * So the marker is a freshness probe: read the thread, and if the marker is not there,
 * wait and read again. Once the marker is visible the read has caught up at least to
 * this dispatch's own write, and a write that happened before it is very likely visible
 * too. This is a heuristic, not a guarantee — but it is strictly better than reading
 * once and hoping.
 *
 * ## When the marker never appears
 *
 * The thread can lag behind the write, so the listing is polled a few times, and a
 * marker this module posted is re-posted once before giving up — a second post is safe
 * precisely because the first is not in the listing. If it still is not there, the
 * ordering check cannot be trusted and nobody is dispatched: a notice is posted and the
 * outcome is `unconfirmed`. Starting a run on an unverified thread is the failure this
 * whole function exists to prevent, so the cautious answer is to stand down.
 *
 * A read that fails refuses too, for the same reason.
 *
 * ## When the marker could not be posted at all
 *
 * The same answer, because it is the same absence: no marker means no ordering check,
 * and the marker is also the one thing on the thread that says a run is coming. A
 * dispatch that names an ask of its own still has that record — the hand-off's result
 * comment, which its run will claim — so it goes out with the check skipped rather
 * than guessed at. Every other caller would start a run the thread cannot account
 * for, and the next reader would see a node with an agent working on it and nothing
 * that asked for one. So it stands down, `unconfirmed`, and the target is told.
 *
 * Returns the refusal, or the view the dispatch goes by when it may proceed.
 */
function refuseOutstandingRequest(
  d: RunnerDispatch,
  markerId: string | undefined,
  ownMarker: boolean,
  /** The read the dispatch is going by where the check cannot run. */
  started: Fresh<NodeRef>,
): "refused-outstanding" | "refused-peer" | "unconfirmed" | Fresh<NodeRef> {
  const log = d.log ?? ((message: string) => console.error(message));
  const repoPath = repoOf(d);
  // Taking this dispatch's own marker back after a read or a post failed: no view decides it.
  const takeBackMarker = (): void => {
    if (markerId === undefined) return;
    deleteComment(repoPath, markerId);
  };
  const removeMarker = (seen: Fresh<NodeRef>): void => {
    if (markerId !== undefined) deleteCommentFromView(seen, markerId);
  };

  // No marker means the ordering check has nothing to be ordered against, so it cannot
  // run — and nothing on the thread records that this dispatch is coming. The ask a
  // caller named is that record, so a dispatch with one goes out and the check is
  // skipped rather than guessed at. Without one there is nothing to skip to: see this
  // function's doc.
  if (markerId === undefined) {
    const ownAsk = d.ask === undefined ? "" : String(d.ask).trim();
    if (ownAsk === "") {
      return refuseUnconfirmed(
        d,
        `the dispatch marker on #${d.number} could not be posted, so nothing on the thread would record this dispatch`,
      );
    }
    return started;
  }

  // Widening, like `ghRead`: the point is to outlast a lag, not to sit out an outage.
  // A run holds a runner while this sleeps, so the total is bounded.
  const delays = [1_000, 2_000, 4_000];
  let check: ReturnType<typeof restandDispatchMarker> | undefined;
  for (let attempt = 0; attempt <= delays.length; attempt++) {
    try {
      check = restandDispatchMarker(repoPath, d.number, markerId, d.peerMark, d.fulfils, d.restart?.judgedThrough);
    } catch (e) {
      takeBackMarker();
      log(`${d.context}: could not read the thread on #${d.number}, so ${d.agent} was not started: ${e}`);
      return "refused-outstanding";
    }
    if (check.markerVisible) break;
    const delay = delays[attempt];
    if (delay === undefined) break;
    log(`${d.context}: the dispatch marker on #${d.number} is not visible yet; waiting ${delay}ms and reading again`);
    pause(delay);
  }

  if (check === undefined || !check.markerVisible) {
    // The marker never became visible. The post may have failed, so try once more before
    // giving up -- a second post is safe, because the first is not in the thread. Only
    // for a marker this module posted: a caller-supplied marker already IS the caller's
    // write, and re-posting would put a second comment where the caller wrote one.
    if (ownMarker) {
      const reposted = postDispatchMarker(check ?? started, d);
      if (reposted.ok) {
        try {
          const again = restandDispatchMarker(repoPath, d.number, reposted.id, undefined, d.fulfils, d.restart?.judgedThrough);
          if (again.markerVisible) {
            // The repost is visible, so the thread has caught up. The first marker, if it
            // exists at all, is a duplicate of this one -- remove it so the thread does not
            // say two agents were asked for.
            removeMarker(again);
            // The first marker carrying the request is this dispatch's own word.
            if (again.carried === undefined || String(again.carried) === markerId) return again;
            deleteCommentFromView(again, reposted.id);
            log(`${d.context}: the marker #${again.carried} already dispatched ${d.agent} for this request, so it was not started again`);
            return "refused-peer";
          }
        } catch (e) {
          log(`${d.context}: could not read the thread on #${d.number} after reposting the marker: ${e}`);
        }
        deleteComment(repoPath, reposted.id);
      }
    }
    // The marker this dispatch posted is taken back even though it never showed: a
    // comment that appears after the refusal would sit in the thread as a request
    // nobody claimed -- the exact residue this module's refusals exist not to leave
    // (#194). The repost was already deleted above.
    takeBackMarker();
    return refuseUnconfirmed(
      d,
      `the dispatch marker on #${d.number} never became visible, so the ordering check could not be trusted`,
    );
  }

  if (check.carried !== undefined) {
    removeMarker(check);
    log(
      `${d.context}: the marker #${check.carried} already dispatched ${d.agent} for this request, ` +
        "so it was not started again and this dispatch's marker was removed",
    );
    return "refused-peer";
  }

  // A peer's marker standing at the end of the thread is a TIE, not an ask to defer to
  // (#1196) — and it is decided here, before the standing-ask judgement below, for a
  // reason that judgement cannot: it would read the peer's marker as an ask with no run
  // coming for it, which is exactly true for a gate that has not dispatched YET, and
  // settle it as dead. The thread would then say the peer's completion was never
  // aggregated, seconds before its run starts.
  //
  // The older marker wins because the two callers cannot talk to each other and the
  // thread is the only fact they share; see `checkDispatchMarker` for why age is the
  // discriminator and how the ids carry it. The callers that pass no `peerMark` never
  // reach this: nothing on their threads is a peer.
  if (check.peer !== undefined) {
    if (check.peer.senior) {
      log(
        `${d.context}: the peer marker #${check.peer.other} standing on #${d.number} was written after this ` +
          `dispatch's own, so it is the same completion being aggregated twice and this one — the older — goes ahead`,
      );
      return check;
    }
    removeMarker(check);
    log(
      `${d.context}: the peer marker #${check.peer.other} standing on #${d.number} was written first, so it is ` +
        `the one carrying this completion; ${d.agent} was not started and this dispatch's marker was removed`,
    );
    return "refused-peer";
  }

  // Only a request `requestOf` still returns as waiting holds a dispatch. The peer tie
  // above is decided first: a peer's marker is a race to settle, not a request to wait on.
  const { outstanding } = check;
  if (outstanding === undefined) return check;

  // The outstanding ask may be one nothing is coming for — see this function's doc. The
  // marker is left out of the read, or it would be judged as the run that is coming (#986).
  //
  // A validation's hold is not asked about: its run is created before the hold that records
  // it, and `standNode` looks only for runs created since the request.
  if (!check.held) {
    const standing = restand(repoPath, Number(d.number), {
      without: Number(markerId),
      // A claim of the run that is dispatching does not hold the node against itself.
      liveRun: othersLive(repoPath),
    });
    if (standing.kind === "unreadable") {
      takeBackMarker();
      log(`${d.context}: could not read the request standing on #${d.number}, so ${d.agent} was not started: ${standing.why}`);
      return "refused-outstanding";
    }
    if (standing.turn.holder === "person") {
      // The one dead ask that is not taken down: a person's command asking for the agent
      // this dispatch is about to start (#1207). The patrol re-dispatches the agent of a
      // stranded command, so the run starting here IS the run that command waits for — and
      // a take-down would tell its author it will never be run, seconds before it is.
      //
      // Nothing is written in its place: the marker above is the newer request. The caller
      // dispatching FOR that command passes its id as `fulfils` (#1299), which writes
      // `atomaton:dispatches=<ask>` on the marker.
      if (outstanding.human && outstanding.agent === d.agent) {
        log(
          `${d.context}: the request #${outstanding.ask} standing on #${d.number} asks for ${d.agent}, ` +
            `which is the run this dispatch is starting, so it is left on the thread and ${d.agent} was started`,
        );
        return check;
      }
      takeDownDeadCommand(d, outstanding.ask);
      log(
        `${d.context}: the request #${outstanding.ask} standing on #${d.number} has no run coming for it, ` +
          `so it does not hold the node and ${d.agent} was started`,
      );
      return check;
    }
  }

  removeMarker(check);
  log(
    `${d.context}: #${d.number} already has an agent asked for on it, so ${d.agent} was not started; ` +
      "the dispatch marker was removed",
  );
  return "refused-outstanding";
}

/**
 * Stand down with `unconfirmed`, and tell the target why.
 *
 * Shared by the two ways a dispatch ends up with no marker to order against — the one
 * it posted never appeared, and the one it tried to post never existed — so the notice
 * a person reads is the same sentence for the same absence. `why` is the log line's
 * half; the notice says what a person can act on.
 *
 * The marker, where there is one, is taken back by the caller before this: a comment
 * that appears after the refusal would sit in the thread as a request nobody claimed.
 */
function refuseUnconfirmed(d: RunnerDispatch, why: string): "unconfirmed" {
  const log = d.log ?? ((message: string) => console.error(message));
  log(`${d.context}: ${why}; ${d.agent} was not started`);
  const body = [
    ...refusalEndingLines(d),
    dispatchUnconfirmedNotice({
      agent: d.agent,
      number: Number(d.number),
      context: d.context,
      // The patrol restarts a request comment; with none, this notice is the only word.
      ...(d.fulfils === undefined ? { nothingToRestart: { notify: d.notify ?? "" } } : {}),
    }),
  ].join("\n");
  const { code, stdout, stderr } = commentOnDetailed(d.repo, d.number, body);
  if (code !== 0) {
    log(`${d.context}: could not post the unconfirmed notice on #${d.number}: ${stderr || stdout}`);
  }
  return "unconfirmed";
}

/**
 * Verify the request this dispatch answers, before anything is started.
 *
 * A dispatch carrying a `claim` says the thread still waits for what it delivers. Like
 * every claim this module acts on, it is verified here rather than trusted: CI can hold
 * a validation for minutes, and the thread it lands on is the one that exists at the
 * END of the wait. #283 is what skipping the verification cost: while the validation
 * polled CI, a hand-off ran the reviewer, that reviewer reviewed and gave the ball back
 * to a person — and five minutes after the ball had settled, the validation dispatched
 * the same reviewer onto the same head.
 *
 * ## Two arms, one question
 *
 * The question is always "does the request still need this delivery?", and HOW to ask it
 * depends on which half of `RequestClaim` the caller named (#1230):
 *
 *   - `comment` — the request lives on a comment with an id, and the comparison is
 *     `askSuperseded` (`domain/work/thread.ts`): an answering `handed-off`/`waiting`
 *     ending (the ball moved to a run that delivers the answer), the dispatched agent's
 *     own verdict already on the thread (#282, `verdictPassed` deciding whether it
 *     stands), and a newer ask still open (someone else's live request). Unchanged, so
 *     #283/#285's reasoning holds character for character.
 *   - `body` — the request is the node's own `/<agent>` line, which is not a comment and
 *     answers nothing. The thread is re-read and asked whether that line is still the
 *     newest request and still names the agent being started, and whether the turn is
 *     one this dispatch may take: `free`, or the park that promised the machinery would
 *     collect it. A hand-off that already ran, a verdict already written, a run in
 *     flight or a turn handed to a person is the thread having decided, which is quiet.
 *
 * ## Quiet, and not quiet
 *
 * A resolved thread has the judgement this dispatch would produce — a reviewer has
 * reviewed, a run has handed the ball back — so a notice would restate what a person can
 * read above it and make the newest judgement harder to find: one log line is the whole
 * account. `superseded` is that answer, and it is not a failure anywhere.
 *
 * The request failing to IDENTIFY is a different sentence (#1230): the read would not
 * come back, the body no longer carries the line, the name it carries is no longer the
 * one being started, or the turn's hold could not be read at all. Nothing on the thread
 * holds the judgement then, and the old shape answered it by starting nobody and saying
 * nothing — a pull request whose body named a reviewer, a green check, and no comment
 * anywhere explaining the silence. `unidentified` posts a notice and is reported as a
 * failure of the promise by the caller that made it.
 *
 * A refused dispatch posts nothing on `superseded`. The exception is a person's command
 * that will never be run — the `newer-open-ask` refusal, and a closed target — where the
 * notice (`adapters/github/removed-comment.ts`) is the one thing posted: what the person
 * holds is a command nobody will act on, and a `/reviewer` left on the thread after a
 * newer `/engineer` took the turn is a request every later reader takes for a live one
 * (#822). A replacement leaves the comment where it is and records the closing on that
 * notice instead (#1289). `newer-claimed-ask` posts nothing either: the newer ask is
 * CLAIMED, and a claim no ending answers may be the dead turn a retake is coming for
 * (#1207), so closing the older request would close the one it can be re-started for
 * (#1299).
 *
 * ## Why the read is probed before it is trusted
 *
 * A caller that wrote to the thread moments before dispatching (`reload_environment`'s
 * handoff comment) passes its id as `freshnessProbeId`, and the read is retried until
 * that comment is visible — the same read-after-write instrument the ordering check
 * runs on its marker. Judging before the read catches up could refuse the reload over
 * a lag, and the reload is the path this check exists to keep open. A probe that never
 * becomes visible is a read that cannot be trusted, and the answer is the one this
 * module gives every untrusted read: stand down, quietly.
 *
 * Returns the refusal, or the view the dispatch goes by when it may proceed.
 */
function verifyClaim(d: RunnerDispatch, claim: RequestClaim): "superseded" | "unidentified" | Fresh<NodeRef> {
  return claim.kind === "comment" ? verifyCommentClaim(d, claim.id) : verifyBodyClaim(d, claim);
}

/** The `comment` arm: the ask's own identity, asked the one question `askSuperseded` answers. */
function verifyCommentClaim(d: RunnerDispatch, askId: number): "superseded" | Fresh<NodeRef> {
  const log = d.log ?? ((message: string) => console.error(message));
  const repoPath = repoOf(d);

  // Widening, like the marker check's: the point is to outlast a lag, not to sit out
  // an outage. A run holds a runner while this sleeps, so the total is bounded.
  const delays = [1_000, 2_000, 4_000];
  let read: ReturnType<typeof restandAskState> | undefined;
  for (let attempt = 0; attempt <= delays.length; attempt++) {
    try {
      read = restandAskState(repoPath, d.number, {
        askId,
        agent: d.agent,
        verdictPassed: d.verdictPassed,
        probeId: d.freshnessProbeId,
      });
    } catch (e) {
      log(`${d.context}: could not read the thread on #${d.number}, so ${d.agent} was not started: ${e}`);
      return "superseded";
    }
    if (d.freshnessProbeId === undefined || read.probeVisible) break;
    const delay = delays[attempt];
    if (delay === undefined) break;
    log(
      `${d.context}: the comment this dispatch answers on #${d.number} is not visible yet; ` +
        `waiting ${delay}ms and reading again`,
    );
    pause(delay);
  }

  if (read === undefined || (d.freshnessProbeId !== undefined && !read.probeVisible)) {
    log(
      `${d.context}: whether #${d.number} still waits for ${d.agent} could not be established ` +
        "(the thread would not confirm it had caught up), so nothing was started",
    );
    return "superseded";
  }

  const why = read.superseded;
  if (why === undefined) return read;
  log(
    `${d.context}: the ask this dispatch answers on #${d.number} is no longer waiting ` +
      `(${why}), so ${d.agent} was not started`,
  );
  // `newer-open-ask` is the one reason that settles the ask's own fate: a newer request
  // took the turn, so nothing will ever be dispatched for this one (#822), and it would
  // otherwise stay on the thread as a live-looking request. The comment stays where its
  // author wrote it and the notice's record is what closes the ask (#1289). The other
  // reasons are the thread having done something WITH this ask — a hand-off, a `waiting`
  // park, the dispatched agent's own verdict, a newer ask a run has only CLAIMED — and
  // there the comment is the record of work that started, which stays.
  if (why === "newer-open-ask") closeAskOf(d, { kind: "replaced" });
  return "superseded";
}

/**
 * The `body` arm: the node's own `/<agent>` line, re-read at the moment of dispatch.
 *
 * Three answers, and each is a different sentence:
 *
 *   - the newest request is a COMMENT now — a person said `/[someone]` while CI ran, or
 *     a hand-off named a successor. That comment is the live request and its own
 *     dispatch is what delivers it; this one would be answering a superseded ask. Quiet,
 *     like every other resolved thread.
 *   - the request this dispatch was told to fulfil is not standing any more: the body
 *     names somebody else now, the line was removed, or — since #1402 — the line was
 *     SERVED by an earlier dispatch and is spent, which leaves the thread asking for
 *     nobody. Nobody would ever hear about it. `unidentified`.
 *   - the hold is not one this dispatch may take (`free`, or the park the machinery
 *     promised to collect): a run is in flight, a chain is already started, or the turn
 *     was handed back to a person. The thread decided while CI ran. Quiet.
 *
 * The sentence for the spent line names both possibilities rather than saying the line is
 * absent: it is still in the body, and a person sent looking for a missing one would not
 * find it.
 *
 * A hold that could not be read is `unidentified` rather than quiet: the module's
 * standing asymmetry is that an answer nobody could determine must not be the one that
 * lets work through, and it must not be mistaken for a judgement either.
 */
function verifyBodyClaim(d: RunnerDispatch, claim: { kind: "body"; agent: string }): "superseded" | "unidentified" | Fresh<NodeRef> {
  const log = d.log ?? ((message: string) => console.error(message));
  const repo = repoOf(d);
  let read: ReturnType<typeof restandThreadRequest>;
  try {
    read = restandThreadRequest(repo, d.number);
  } catch (e) {
    return refuseUnidentified(
      d,
      undefined,
      `the thread on #${d.number} could not be read, so whether its body still asks for \`${claim.agent}\` could not be established (${(e as Error).message})`,
    );
  }

  const newest = read.newest;
  if (newest !== undefined && newest.claim.kind === "comment") {
    log(
      `${d.context}: a newer request stands on #${d.number} (comment #${newest.claim.id} names \`${newest.agent}\`), ` +
        `so ${d.agent} was not started`,
    );
    return "superseded";
  }
  if (newest === undefined || newest.agent !== claim.agent) {
    return refuseUnidentified(
      d,
      read,
      newest === undefined
        ? `#${d.number} stands behind no request for any agent, so the \`/${claim.agent}\` line this dispatch was answering is spent — served by a dispatch before this one — or gone from the body`
        : `#${d.number}'s body asks for \`${newest.agent}\` now, not the \`${claim.agent}\` this dispatch was answering`,
    );
  }
  if (read.hold.kind === "free" || read.hold.kind === "parked") return read;
  if (read.hold.kind === "unreadable") {
    return refuseUnidentified(
      d,
      read,
      `where the turn on #${d.number} sits could not be read, so ${d.agent} was not started`,
    );
  }
  log(
    `${d.context}: the turn on #${d.number} is no longer waiting (${read.hold.kind}), ` +
      `so ${d.agent} was not started`,
  );
  return "superseded";
}

/**
 * Refuse to start an agent for a request that could not be identified, and say so (#1230).
 *
 * `superseded` is quiet because the thread's judgement is the answer; here nothing on the
 * thread answers anything, so silence is the defect this outcome exists to remove. The
 * notice is the only place a person can learn that the reviewer a pull request's body
 * named was never started.
 */
function refuseUnidentified(d: RunnerDispatch, seen: Fresh<NodeRef> | undefined, why: string): "unidentified" {
  const log = d.log ?? ((message: string) => console.error(message));
  log(`${d.context}: ${why}; ${d.agent} was not started`);
  const body = [
    ...refusalEndingLines(d),
    dispatchUnidentifiedNotice({
      agent: d.agent,
      number: Number(d.number),
      context: d.context,
      notify: d.notify ?? "",
      why,
    }),
  ].join("\n");
  // No view where the thread read itself failed: then this only reports that failure.
  const { code, stderr, stdout } =
    seen === undefined
      ? commentOnDetailed(d.repo, d.number, body)
      : postRefusal(seen, d, body);
  if (code !== 0) {
    log(`${d.context}: could not post the unidentified-request notice on #${d.number}: ${stderr || stdout}`);
  }
  return "unidentified";
}

/** What `startRun` has to say: whether a run was started, and when not, why and how often. */
type StartRun =
  | { readonly started: true }
  | {
      readonly started: false;
      readonly cause: string;
      readonly attempts: number;
      /** An answer to one of the attempts was lost, so a run may be on its way. */
      readonly maybeStarted: boolean;
    };

/**
 * Start the runner workflow, retrying the refusals a second call can clear.
 *
 * The refusal is classified from the text `gh` printed (`classifyDispatchRejection`): a
 * rate limit, a 5xx or a transport failure is tried again within the bound above, and a
 * `403`, a `404`, a `422`, a bad token or anything unrecognised is not, because those are
 * the same on the next call and the person is better told sooner.
 *
 * ## Why a second attempt cannot start a second run
 *
 * A rejected call did not start anything, and the one shape that could — GitHub refusing
 * the RESPONSE after accepting the dispatch — is caught downstream: a second run on one
 * ask backs off at the claim, because the ask it would take is already claimed or being
 * claimed (`claim-turn.ts`). This module does not re-verify that between attempts: a run
 * dispatched a second ago has not claimed yet, so a claim check in that window would
 * answer "no" whatever the truth was.
 *
 * ## What is written, and what is not
 *
 * Every REFUSED attempt gets a `dispatch-attempt` entry, so a dispatch that took three
 * tries and one that took a single call are told apart in the ops log. The attempt that
 * was accepted writes no entry of its own: `dispatchRunner` writes the `dispatch` or
 * `dispatch-elsewhere` entry below for the dispatch as a whole, and one call producing two
 * entries meaning one thing is what that name's exact matching exists to avoid.
 */
function startRun(seen: Fresh<NodeRef>, d: RunnerDispatch, ask: number | string | undefined): StartRun {
  const log = d.log ?? ((message: string) => console.error(message));
  // Every attempt, not the last: a timeout followed by a rate limit has still lost an answer.
  let maybeStarted = false;
  const args = [
    ...(d.repo ? ["--repo", d.repo] : []),
    "--field", `agent=${d.agent}`,
    "--field", `number=${seen.number}`,
    "--field", `type=${d.type}`,
    "--field", `notify=${d.notify ?? ""}`,
    // The ask this run claims at start (#285). Empty is the honest "no ask comment
    // yet" — a body-started run, which mints its own at claim time (#636) and
    // claims that.
    "--field", `ask=${ask ?? ""}`,
    // Always sent, so the input has a value on every path rather than defaulting in
    // one place and being absent in another.
    "--field", `reload_count=${d.reloadCount ?? 0}`,
    // Empty when a person or the machinery started the run -- see `dispatchedBy`.
    "--field", `dispatched_by=${d.dispatchedBy ?? ""}`,
  ];
  const result = dispatchWorkflowRetrying(d.context, runnerWorkflow(), args, {
    ...(d.log !== undefined ? { log: d.log } : {}),
    onRefused: ({ attempt, rejection, error }) => {
      maybeStarted ||= dispatchOutcomeUnknown(error);
      logOp("dispatch-attempt", {
        target: d.type,
        agent: d.agent,
        number: Number(d.number),
        attempt,
        rejection,
      });
    },
  });
  if (result.started) return result;
  d.onStartFailed?.(result.cause);
  log(
    `${d.context}: GitHub rejected the dispatch of ${d.agent} on #${d.number} ` +
      `(${result.rejection === "permanent" ? "permanently" : `still, after ${result.attempts} attempts`}), so nothing was started`,
  );
  return { started: false, cause: result.cause, attempts: result.attempts, maybeStarted };
}

/**
 * Whether the thread owes a `wrapped-up` record for the handover this refusal broke (#847).
 *
 * The fact is a handover that did not complete: the machinery put an ask down, no run
 * claimed it, and the call that would have started one was refused. That is the state
 * `domain/work/handover.ts` names, so the record is decided by its one writer rather than
 * by an ending of this module's own — a turn ending says how a TURN ended, and no turn was
 * taken here.
 *
 * `taker` is `{read: true, finished: true}`, and neither half is a guess: the run that was
 * to claim this ask does not exist, because the call that would have started it was
 * refused, and the job that made the call is about to end. It is the fact
 * `report-pre-claim-failure.ts` states from inside the dying job, reached from the other
 * side — there the gate is the claim step not having run, here it is the refusal.
 *
 * `undefined` when the thread could not be read. `wrapUpHandover` will not declare a
 * handover dead on a read nobody could make, and a record written on this side of a failed
 * read could settle an ask a run did claim after all.
 */
function settleHandover(d: RunnerDispatch, ending: RefusalEnding): { seen: Fresh<NodeRef>; wrapUp: WrapUp } | undefined {
  const log = d.log ?? ((message: string) => console.error(message));
  try {
    const seen = restandThread(repoOf(d), d.number);
    const wrapUp = wrapUpHandover({
      // Shaped, because `endingWalkReaders` reads the machinery's records: a `took` or an
      // `ended` line a person typed is prose, and taken for a record it settles nothing
      // (#1192).
      bodies: seen.comments.map((comment) => shapeComment(comment).body),
      readers: endingWalkReaders,
      ask: ending.answers,
      run: ending.run,
      taker: { read: true, finished: true },
    });
    return { seen, wrapUp };
  } catch (e) {
    log(`${d.context}: could not read the thread on #${d.number}, so the handover of #${ending.answers} was not recorded: ${e}`);
    return undefined;
  }
}

/**
 * The thread as it reads at the moment a failed dispatch writes its notice (#1052).
 *
 * The canonical read (`domain/work/thread-standing.ts`), made here rather than handed
 * over: the notice's first sentence and its advice depend on whether a run holds the
 * turn NOW, and a snapshot from the top of the dispatch — the settlement's own read is
 * one — is about a thread that has moved since. Only what the notice needs is kept: an
 * open claim, or the fact that there is none, or that nobody could read it.
 */
function dispatchStandingAt(d: RunnerDispatch, log: (message: string) => void): DispatchNoticeStanding {
  try {
    const standing = readThreadStanding({
      readers: threadReaders,
      thread: () => readRunWatchThread(repoOf(d), d.number).entries,
    });
    if (!standing.readable) return { kind: "unreadable" };
    const claim = standing.openClaim;
    return claim === undefined ? { kind: "empty" } : { kind: "claimed", ask: claim.ask, run: claim.run };
  } catch (error) {
    // No thread read, no claim to report: "unreadable" is what the notice says, and it
    // says it instead of the "nothing is running" a failed read cannot support.
    log(`${d.context}: could not read the thread on #${d.number} while writing the dispatch notice: ${error}`);
    return { kind: "unreadable" };
  }
}

/**
 * Settle a hand-off whose dispatch GitHub refused, and put the cause on the thread.
 *
 * The third way a hand-off's promise breaks (#194), and the one where a person can do
 * something — but only if they are told what happened. Three things go on the thread, or
 * two:
 *
 *   - the marker this dispatch posted comes back down. It is a phantom ask: no run will
 *     ever claim it, and leaving it is the "a run is coming" that #194 is about.
 *   - the handover is settled through `settleHandover` — `wrapped-up`, decided by the one
 *     writer, which is also what stops a record being written beside a claim.
 *   - the notice, which quotes what `gh` printed. When the settlement could not be made —
 *     the thread would not read — the notice goes alone rather than being lost with it.
 *
 * A refusal GitHub reported while a run HAS the ask is not a failed handover at all: the
 * response was lost, the run went out, and it will speak for itself. Nothing is declared
 * and no notice is posted there, because "nothing will retry this, start it by hand" would
 * be false about a run that is working.
 *
 * The outcome stays `failed` in every case: nothing was dispatched by this call, and the
 * step that made it has to report that.
 */
function refuseRejectedDispatch(
  d: RunnerDispatch,
  markerId: string | undefined,
  failed: { readonly cause: string; readonly attempts: number; readonly maybeStarted?: boolean },
): "failed" {
  const log = d.log ?? ((message: string) => console.error(message));
  const ending = d.refusalEnding;
  // No chain identity: the caller holds its own account of a dispatch that failed — the
  // aggregation answers `dispatch-failed`, takes its marker back itself, and writes the
  // notice through `onRejected` — so a notice here would be a second one about one event.
  //
  // `onRejected` is called HERE rather than anywhere below, and that is the boundary rather
  // than an accident: a hand-off's settlement can come back `taken`/`answered`, meaning a
  // run may be working after all, where "failed" would be false (see that check below). No
  // caller passes both today; this is where the two must not meet.
  // A claim's marker stands for a request recorded elsewhere, so left behind it would hold
  // that request as taken for a run that is not coming. Not when a run may have started:
  // it claims the marker, and only the marker ties that claim to the request (#2478). If
  // none did, the patrol restarts over it.
  if (markerId !== undefined && (d.claim === undefined ? ending !== undefined : !failed.maybeStarted)) {
    deleteComment(repoOf(d), markerId);
  }
  if (ending === undefined) {
    d.onRejected?.(failed);
    return "failed";
  }

  const settled = settleHandover(d, ending);
  const settlement = settled?.wrapUp;
  if (settlement !== undefined && !settlement.write && (settlement.why === "taken" || settlement.why === "answered")) {
    log(
      `${d.context}: GitHub reported an error for the dispatch of ${d.agent} on #${d.number}, but the ask ` +
        `#${ending.answers} was ${settlement.why === "taken" ? "claimed" : "answered"} anyway, so nothing was declared failed`,
    );
    return "failed";
  }

  // The thread as it reads NOW (#1052). The settlement above reads it too, and the two are
  // not the same question: the settlement asks whether THIS handover completed — a claim
  // or an ending naming its ask — while the notice's first sentence is about whether a run
  // is on its way at all. A claim naming another ask is a parallel dispatch that took the
  // node; a lost answer's run may have written one seconds ago, and the notice must not
  // send a person to ask for work that is already in hand.
  const standing = dispatchOutcomeUnknown(failed.cause) ? dispatchStandingAt(d, log) : undefined;

  const notice = dispatchFailedNotice({
    agent: d.agent,
    number: Number(d.number),
    context: d.context,
    notify: d.notify ?? "",
    rejection: failed.cause,
    attempts: failed.attempts,
    standing,
  });
  // The record's writer is also the audience tag's, so the notice does not write a second
  // one over it: a comment carrying both would say whose words those are twice.
  if (settled?.wrapUp.write === true) {
    postRefusal(settled.seen, d, handoverRecordBody(settled.wrapUp.record, notice));
  } else {
    // No record to write, so no view decides this one: it reports that the call failed.
    commentOnDetailed(d.repo, d.number, withLLMContext("exclude", notice));
  }
  return "failed";
}

/**
 * No run is started on an issue, or on the pull request that delivers it, while its
 * sub-issues are working (#2073). Held here because every start an agent run can cause
 * comes through `dispatchRunner`, so a new caller cannot forget it.
 *
 * Two starts are not "waking" anyone: a person's own request, and an issue run going on
 * as itself (a hand-off or a reload on its own number). A pull request's own number is
 * not such an exemption: the validation job carries the pull request's number while
 * being started by whatever run moved its branch, a child's among them.
 */
function refuseWhileChildrenWork(
  d: RunnerDispatch,
  seen: ReturnType<typeof restandStartChain>,
  commandedByPerson: boolean,
  readLinks: ReturnType<typeof issueLinksOnce>,
): DispatchOutcome | undefined {
  const { chain } = seen;
  if (commandedByPerson || d.resumedByPerson === true) return undefined;
  const target = Number(d.number);
  if (d.type === "issue" && target === nodeNumber()) return undefined;

  // A pull request's sub-issues are those of the issue it delivers, one step up.
  const above = d.type === "issue" ? target : chain[1]?.number;
  if (above === undefined) return undefined;

  let working: number[];
  try {
    if (above === 0) throw new Error(`the issue #${target} delivers could not be read`);
    const repo = d.repo ?? resolveRepoSlug();
    if (repo === undefined) throw new Error("no repository is named, so the sub-issues could not be read");
    working = workingChildren(repo, above, readLinks);
  } catch (error) {
    const why = (error as Error).message;
    if (defers(d, why)) return deferDispatch(d, why);
    return refuseClosedTarget(d, seen, { known: false, why }, undefined, false);
  }
  if (working.length === 0) return undefined;

  const log = d.log ?? ((message: string) => console.error(message));
  log(
    `${d.context}: ${working.map((n) => `#${n}`).join(", ")} still working under #${above}, ` +
      `so ${d.agent} was not started on #${target}`,
  );
  if (d.markerCommentId !== undefined && String(d.markerCommentId).trim() !== "") {
    deleteCommentFromView(seen, d.markerCommentId);
  }
  return "refused-working-children";
}

/**
 * Dispatch the runner, unless the target is not open, already has a turn, or — for a
 * dispatch that answers a request — the wait it answers has already resolved.
 *
 * No caller should treat anything but `"dispatched"` as success.
 */
export function dispatchRunner(d: RunnerDispatch): DispatchOutcome {
  // An empty agent is refused here rather than sent to GitHub, which rejects it with
  // `HTTP 422: Required input 'agent' not provided`. The doc comment on
  // `aggregation.ts`'s `parentAgent` has claimed this refusal for a while; it was not
  // there, and the 422 was the only thing that stopped a run for an agent called "".
  //
  // The caller that reaches this is the aggregation gate, when the parent's thread
  // names no agent -- see `mostRecentAgent`. `failed` is the honest answer: nothing is
  // running and nothing will retry, which is what the gate reports as
  // `dispatch-failed`.
  if (!d.agent.trim()) {
    const log = d.log ?? ((message: string) => console.error(message));
    log(`${d.context}: no agent was named, so nothing was dispatched (an empty agent is not a run).`);
    return "failed";
  }

  const target = Number(d.number);
  const commandedAt = personCommandAt(d);
  const started = d.chain ?? restandStartChain(repoOf(d), target);
  const { chain } = started;
  const verdict = startBlocker(chain, commandedAt ?? Number.NEGATIVE_INFINITY);
  const commandedByPerson = commandedAt !== undefined;
  if (verdict.kind === "unreadable") {
    // A state that could not be read is not a closed target: a rate limit here is the same
    // answer the start call would get, and a refusal would end the turn over it. A
    // caller that cannot be deferred is stopped only by its own node being unreadable.
    if (defers(d, verdict.why)) return deferDispatch(d, verdict.why);
    if (verdict.of === "state" && verdict.node === target) return refuseClosedTarget(d, started, { known: false, why: verdict.why }, undefined, commandedByPerson);
  } else if (verdict.kind === "blocked" && verdict.reason === "frozen") {
    (d.log ?? ((message: string) => console.error(message)))(
      `${d.context}: #${verdict.node} is frozen, so nothing was dispatched onto #${d.number} or written`,
    );
    return "refused-frozen";
  } else if (verdict.kind === "blocked") {
    const node = chain.find((entry) => entry.number === verdict.node);
    const kind = node?.read ? node.kind : "issue";
    const state: TargetState = { known: true, kind, state: verdict.reason === "merged" ? "done" : "abandoned" };
    return refuseClosedTarget(d, started, state, verdict, commandedByPerson);
  }

  // Both checks below ask about the same issue's links, with no write between them.
  const readLinks = issueLinksOnce();
  const refusedForChildren = refuseWhileChildrenWork(d, started, commandedByPerson, readLinks);
  if (refusedForChildren !== undefined) return refusedForChildren;
  // A pull request is a leaf, so only an issue has anything under it.
  if (d.type === "issue") {
    const under = busyDescendants(repoOf(d), target, undefined, readLinks);
    if (under.kind === "unreadable" && defers(d, under.why)) return deferDispatch(d, under.why);
    if (under.kind !== "idle") return refuseBusyTarget(d, started, under, commandedByPerson);
  }

  // Every dispatch records itself in one shape, a marker the run takes as its `ask`: one
  // comment carries the dispatch, the claim and the ending that answers it (#1299), and
  // every other dispatcher can see it. They differ in the order of marker and check.
  //
  // Without a claim the marker goes out first, so the ordering check has something to be
  // ordered against. A dispatch that answers a request verifies first that the request is
  // still waiting (#285, #1230) — its own marker would read as the request having been
  // served — and then records which request it served. A dispatch whose caller already
  // wrote the directive comment (`markerCommentId`) uses that comment as the marker.
  let ask: number | string | undefined;
  let markerId: string | undefined;
  let seen: Fresh<NodeRef>;
  if (d.claim !== undefined) {
    const verified = verifyClaim(d, d.claim);
    if (typeof verified === "string") return verified;
    seen = verified;
    const posted = postDispatchMarker(seen, d);
    if (!posted.ok) {
      if (defers(d, posted.cause)) return deferDispatch(d, posted.cause);
      return refuseUnconfirmed(d, `could not post the dispatch marker on #${d.number}: ${posted.cause}`);
    }
    markerId = posted.id;
    ask = markerId;
  } else {
    const provided = d.markerCommentId === undefined ? "" : String(d.markerCommentId).trim();
    // The marker records the person's request, which is what lifts a stop for the run.
    const marked = commandedAt === undefined ? d : { ...d, commandedAt };
    if (provided === "") {
      const posted = postDispatchMarker(started, marked);
      markerId = posted.ok ? posted.id : undefined;
    } else {
      markerId = provided;
    }
    const checked = refuseOutstandingRequest(marked, markerId, provided === "", started);
    if (typeof checked === "string") return checked;
    seen = checked;
    ask = markerId;
  }

  const start = startRun(seen, d, ask);
  if (!start.started) {
    if (!defers(d, start.cause)) return refuseRejectedDispatch(d, markerId, start);
    // Nothing is settled, and the marker stays as the ask the patrol re-dispatches. A
    // restart's marker is taken back instead: the ask it restarts is still on the thread,
    // and left there it would be counted as an attempt that started nothing. Not when a run
    // may have started: it claims the marker, and only the marker says the restarted ask was
    // served. A refused delete leaves it counted.
    if (d.restart !== undefined && markerId !== undefined && !start.maybeStarted) {
      deleteComment(repoOf(d), markerId);
    }
    return deferDispatch(d, start.cause);
  }
  // The default classification compares the target with this run's own node
  // (`run-node.ts`): onto it moves the turn on, under it starts work and leaves this
  // node waiting. `continuesChain` overrides it for the dispatch that is the run's
  // own conclusion landing on another node — neither on it nor under it — whose
  // caller passes the fact the comparison cannot recover. See `RunnerDispatch` and
  // `ops-log.ts` for what the two op names decide.
  const here = nodeNumber();
  const elsewhere = d.continuesChain !== true && here !== undefined && String(d.number) !== String(here);
  logDispatch(d.type, d.agent, { number: Number(d.number), ...(elsewhere ? { elsewhere: true } : {}) });
  return "dispatched";
}
