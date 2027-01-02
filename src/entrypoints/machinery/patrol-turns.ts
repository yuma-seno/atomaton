#!/usr/bin/env bun
/**
 * patrol-turns.ts — the scheduled pass that finds a turn nobody is taking up, and
 * starts it.
 *
 * ## What it is for
 *
 * Every run in this system is started by a dispatch, and a dispatch can fail in the one
 * way nothing notices: the ask is on the thread, no run is queued or running, and no
 * process will ever look again. A marker posted before `gh workflow run` was rejected, a
 * hand-off whose dispatch step never ran, a person's command whose validation died —
 * each leaves a thread that reads "an agent was asked for" with nothing behind it. Every
 * other path in the machinery reacts to an event; nothing was watching for the absence
 * of one. This is that watch, and it reads the same thread the dispatch paths read
 * rather than any record of its own.
 *
 * ## What it does, per open node
 *
 * Before the steps below, a `!stop` that did not take effect (`cancelUnstoppedRun`): the
 * job stops itself (`watch-for-stop.ts`), and this is the backup from outside.
 *
 * So is an issue with no comment at all whose body calls an agent (`patrolUntakenIssue`):
 * there is no thread for the steps below to read.
 *
 *   1. Read the node once (`readNodeSnapshot`) and ask `standNode` whose turn it is (`turn`)
 *      and what the machinery owes it (`due`). Labels are not an input.
 *   2. Run the separate checks, each of which reads `turn` where it needs it: validation CI
 *      that never ran or was not resumed, a merge queue nobody walks, a stranded
 *      validation hold, and a lost wake-up of a parked issue (`patrolLostWake`). Then act on
 *      `due`: `redispatch` is restarted only where `restartDecision` agrees, no run is live
 *      and no work is open under the node (#1176, #2299; a person's own command is not held
 *      by that); `resume` with nothing to wake it, and `notify`, tell a person once.
 *   3. Re-dispatch the agent the ask names, through `dispatchRunner` — the guard that
 *      refuses a closed target, posts the marker before starting, verifies the ordering
 *      and writes the ops-log entry. The patrol is dispatch site number seven; writing
 *      `gh workflow run` here would be the sixth time that reasoning had to be repeated.
 *   4. The marker that dispatch posts is the record: it opens with the `/agent` line a person
 *      would have written and carries `atomaton:patrol=redispatched` (see `PATROL_TAG`), so
 *      the next pass — a different process with no memory of this one — can count how long
 *      this has been going on. It is posted with `GITHUB_TOKEN`, so its author is a bot and
 *      the line is no person's request. An attempt whose marker was taken back
 *      (`unconfirmed`, `unidentified`) is recorded by a comment of its own instead.
 *
 * ## What it does not touch, and why each one is a rule
 *
 * - **A person's node with nothing due.** Nothing here may take a turn somebody is holding.
 * - **A node waiting on work under it.** A parent that launched a sub-issue, or opened
 *   the pull request that delivers it, holds its own turn until the last child closes —
 *   the park (`turn.ts`'s `waiting`). A request left on that parent is therefore not a
 *   turn nobody took up; it is a turn that is already held. Re-dispatching it starts the
 *   parent again, whose runs can only hand off on the parent, while the child's own
 *   request goes on being collected on the child: one piece of work runs twice and only
 *   the child-side copy can finish it (#1176). So the collection belongs to the child,
 *   and this pass reaches every open node — a stranded request under this one is judged
 *   on that node's own thread, and nothing here moves a turn between nodes. A person's
 *   own command is not this rule's: what they asked for is what they get. A link read
 *   that did not answer is not restarted either (`openUnderOf`'s `undefined`), because
 *   "no work is open here" is not something an unanswered read said.
 * - **A validation's hold, while it is young or anything is behind it.** The thread's newest
 *   event is `atomaton:hold=validation`, which means the verdict flow owns the node and is
 *   about to act on it (`holdInForce`). The one exception is a hold
 *   older than `VALIDATION_HOLD_STALE_MINUTES` on a pull request with no run for the node and
 *   nothing running on its head: that is a validation whose result never arrived, and the
 *   patrol starts it again (`patrolUnvalidatedHead`), and so it does a validation that
 *   stopped to wait for CI and was not resumed (`patrolParkedValidation`).
 * - **Anything with a run.** A queued or running run for the node makes the turn the
 *   machinery's. A listing that did not answer makes the node `unreadable`, and nothing is
 *   done on it: a read that failed is not an empty one.
 * - **A node it has just re-dispatched.** The dispatch posts a marker, which is a new ask
 *   with a new clock, so the next pass reads it as fresh. A re-dispatch whose marker
 *   never became visible is caught by the same rule from the record's side: the patrol's
 *   record is newer than the grace, and the record list is read before anything starts.
 *
 * ## When it gives up, and when it leaves
 *
 * The judgement is `restartDecision` (`domain/work/patrol-restart.ts`), which says why each
 * rule is there. A restart is counted when the run it started vanished without an ending;
 * `PATROL_ATTEMPT_LIMIT` of them since a person's comment or an
 * ending, and the pass writes one notice that mentions the person `notify` resolves and moves
 * the labels to `with-person`. The notice carries `atomaton:patrol=escalated`, so the next pass
 * sees a person has already been told rather than telling them again every half hour; it is also
 * the ending that gives the turn back (`escalationBody`).
 *
 * Three things reach a person without the count: a refusal that will repeat (a 403, 404 or 422,
 * a disabled workflow), a runner run that ended `startup_failure`, and a request that has hung
 * for six hours. The last is what bounds a refused agent restart that is NOT counted — a rate
 * limit (`deferred`) is GitHub saying "not now", leaves no record and is tried again next
 * pass. A 5xx or a timeout is deferred too, but a run may have started, so its marker stays
 * and counts. A request that reaches the six hours with no restart on record gets one first.
 *
 * A person's decision after the request (a stop, a `stopped` ending, a cancelled run, a
 * comment), a later hand-back to a person, a run that succeeded, and a closed node leave the node alone: restarting would undo what somebody chose. The restart's own record mentions nobody; only the notice does.
 *
 * The label move passes `handbackStands` first, the judgment every person-ward handover
 * passes (`dispatch-agent.ts`'s refusal path is the shape): the read the decision was
 * made on is seconds old by the time the notice writes, and a thread that moved under it
 * is not one to hand to a person over. That read includes the node's own state, because a
 * node can close while the pass walks the listing it took at the top: a closed node is
 * nobody's turn, so it gets no notice and no label move — rather than a thread saying "a
 * person has this" on a node `applyTurnLabels` has just stripped both labels off.
 *
 * ## When the record cannot be written
 *
 * The limit is only reachable if the attempts can be counted, and the count is the comments —
 * so a pass whose `redispatched` record did not land has counted nothing, and the next pass
 * would re-dispatch the same request from zero, every half hour, forever (#1185). An attempt
 * that began no run and could not be recorded is therefore the last one the chain gets: the
 * pass escalates at once, and `escalated` — the escalation's own record — is what stops the
 * pass after it. It gives up sooner than the limit says, which is the only bounded answer
 * available to a node whose budget cannot be written down.
 *
 * An attempt that DID start a run is not that failure. Its marker is the thread's next clock
 * and the run that claims it is what the node waits on, so handing the node to a person there
 * would be the false hand-over the section above exists to catch. The log says the count is
 * missing an attempt; nothing else changes.
 *
 * The escalation body says which of the two brought it, so a person is not told the patrol
 * tried three times when it could not count at all.
 *
 * ## The count is the records
 *
 * There is no counter field on the tag. What "three attempts" means here is three
 * `redispatched` comments with nothing that made progress between them, and the comments
 * are the count — the same reading `progress.ts` gives its counters, where a number
 * nobody can recompute is the number that goes stale. Every re-dispatch posts a fresh
 * marker, which is a new ask rather than progress, so the reset points are the person's
 * comments and the endings, and nothing the patrol wrote itself.
 *
 * ## The gap, stated rather than hidden
 *
 * The agent to start is read off the ask the way every thread reader reads it
 * (`parseCommentCommand`): a `/agent` line of its own, or a dispatch marker. A hand-off
 * directive mangled by markdown (`- /engineer`) is a real handoff — `entrypoints/machinery/lib/directive.ts`
 * accepts it — and this pass does not see it, so a node whose ONLY request is a mangled
 * directive is not recovered here. Reading it the tolerant way would be a second
 * definition of "a request" beside the one the fold uses, which is the drift this
 * repository spends its comments preventing; the shape is left out and named here.
 *
 * ## Usage
 *
 *   patrol-turns.ts --repo OWNER/REPO
 *
 * Exits 0 whenever the pass ran, whatever it found or refused: a patrol that failed a
 * scheduled workflow over one refused dispatch would say the patrol is broken when the
 * thread was simply not ready. A listing that cannot be read at all throws, because a
 * pass that cannot see the nodes must not read as "nothing is stranded".
 */
import { parseArgs } from "node:util";
import { ghPaginated, ghRead } from "../../adapters/github/gh.ts";
import { cancelRun } from "../../adapters/github/ops/workflow-run.ts";
import { openUnderOf } from "../../adapters/github/issue-links.ts";
import { liveRunForNode } from "../../adapters/github/node-lock.ts";
import { listLiveRuns, readRunState, runOutcomeFor, validationStranded, type LiveRunListing } from "../../adapters/github/run-status.ts";
import { patrolLaunchGate } from "./launch-gate.ts";
import { gatherMergeSignals, newestValidationHoldAt } from "../../adapters/github/merge-signals.ts";
import { commentFromView, commentOnDetailed, type CommentPost } from "../../adapters/github/ops/comment.ts";
import type { Fresh, NodeRef } from "../../adapters/github/fresh.ts";
import { cancelRunFromView } from "../../adapters/github/node-writes.ts";
import type { Request } from "../../domain/work/request.ts";
import { readRequest } from "../../adapters/github/request-thread.ts";
import { resolveNotify } from "../../adapters/github/notify.ts";
import {
  AGGREGATED_TAG,
  PATROL_ESCALATED,
  PATROL_REDISPATCHED,
  HOLD_TAG,
  PATROL_TAG,
  STOP_TAG,
  VALIDATION_REFUSED_TAG,
  withLLMContext,
  QUEUE_TAG,
} from "../../adapters/github/tags.ts";
import { handedBackOnFailure } from "./lib/validation-failure.ts";
import { authorCanWrite } from "../../adapters/github/author-can-write.ts";
import { readers, shapeComment, threadOrUnreadable } from "../../adapters/github/thread.ts";
import { dispatchRunner, type DispatchOutcome } from "../../adapters/actions/dispatch.ts";
import { dispatchMergeQueue, dispatchPrValidation } from "../../adapters/actions/dispatch-targets.ts";
import { queueThreadOf } from "../../adapters/github/merge-queue-thread.ts";
import { approvalOn } from "../../domain/delivery/merge-queue.ts";
import { githubQueuePorts } from "./lib/merge-queue-ports.ts";
import { returnToAuthor } from "./merge-queue.ts";
import { aboutHead, listCiRuns } from "../../adapters/actions/ci-run.ts";
import { readCiWaitOn } from "../../adapters/github/ci-wait-read.ts";
import { readPullRequest, restandPullRequest } from "../../adapters/github/pull-request.ts";
import { ciWaitExpired } from "../../domain/delivery/ci-wait.ts";
import { DEFAULT_CI_WORKFLOW } from "../../domain/delivery/shipped-workflows.ts";
import { deferReason } from "../../adapters/github/quota-gate.ts";
import { checksWaitMinutes, getLabel, getPatrolMode, getWorkflowName } from "../../adapters/runner/config.ts";
import { PATROL_OFF } from "../../domain/delivery/declared-config.ts";
import { PR_ENTRY_WORKFLOW } from "../../domain/delivery/shipped-workflows.ts";
import { dispatchedFor, eventOf, newestEventEntry } from "../../domain/work/thread.ts";
import { turnHeader } from "../../adapters/github/turn-comment.ts";
import { agentNamedInBody } from "./resolve-entry-agent.ts";
import { PATROL_ATTEMPT_LIMIT, PATROL_STALL_MS, restartDecision } from "../../domain/work/patrol-restart.ts";
import { rotatedForRun, visitUntil } from "../../domain/work/patrol-sweep.ts";
import { handbackStands } from "../../domain/work/handback.ts";
import { validationHoldStale } from "../../domain/work/stale-lock.ts";
import type { ReadableStanding } from "../../domain/work/thread-standing.ts";
import { patrolLostWake } from "./lib/lost-wake.ts";
import { defineScript } from "./lib/script-ref.ts";
import { standingBeside } from "./lib/thread-standing.ts";
import {
  restandFound,
  restandSnapshot,
  rememberingRuns,
  runsFromListing,
  type LiveRun,
  restandWear,
  type NodeRead,
} from "../../adapters/github/node-snapshot.ts";
import { handedBelow, standNode, type Standing } from "../../domain/work/node-standing.ts";
import { readThreadStanding } from "../../domain/work/thread-standing.ts";
import { runComing } from "../../domain/work/thread.ts";
import { requestOf } from "../../domain/work/request.ts";
import { entryOfComment } from "../../adapters/github/request-thread.ts";
import { patrolRecords, REFUSAL_FENCE, restartFacts, workingUnderOf, type PatrolRecords } from "./lib/restart-facts.ts";
import { applyTurnLabels } from "./lib/turn-labels.ts";
import { stopRequested } from "./watch-for-stop.ts";
import { labelPhase, projectTurnLabels, type TurnLabelPhase } from "../../domain/work/turn-labels.ts";
import { leftFrozen } from "../../adapters/github/freeze-gate.ts";
import { stopMissedByFreeze } from "./lib/patrol-frozen.ts";

/** CLI contract for this script, used by `atomaton-patrol.wac.ts` to build a typed argv. */
export interface PatrolTurnsArgs {
  repo: string;
}

export const ref = defineScript<PatrolTurnsArgs>(import.meta.url);

export { PATROL_ATTEMPT_LIMIT };

/** One open node, as the issues listing returns it. A pull request is an issue with this key. */
interface OpenNode {
  number: number;
  pull_request?: unknown;
  body?: string | null;
  created_at?: string;
  state?: string;
  user?: { login?: string; type?: string } | null;
  /** Carried by the listing, so what the node wears costs no call of its own. */
  labels?: { name?: string }[];
  /** A turn's marks are comments, so a node with none has no turn on it. */
  comments?: number;
}

function log(message: string): void {
  console.log(`[patrol-turns] ${message}`);
}

/** Every open node, issues and pull requests alike. */
function openNodes(repo: string): OpenNode[] {
  return ghPaginated<OpenNode>("api", `repos/${repo}/issues?state=open&per_page=100`);
}

/**
 * Closed nodes that still wear a turn label (#2008). The close-event strip can fail (a rate
 * limit, a 403) after the node has closed, and `openNodes` never lists it again, so without
 * this sweep nothing would take the label off. One listing per turn label: the issues API
 * filters by label, so a repository's closed history is not read.
 */
function closedNodesWearingTurnLabels(repo: string): OpenNode[] {
  const seen = new Map<number, OpenNode>();
  for (const label of turnLabelsFor("running").concat(turnLabelsFor("with-person"), turnLabelsFor("waiting-for-retry"))) {
    const found = ghPaginated<OpenNode>("api", `repos/${repo}/issues?state=closed&per_page=100&labels=${encodeURIComponent(label)}`);
    for (const node of found) seen.set(node.number, node);
  }
  return [...seen.values()];
}

/** Strips the turn labels off a closed node. A refused write is left for the next pass. */
function stripClosedNode(node: OpenNode, repo: string): void {
  try {
    applyTurnLabels("closed", restandWear(repo, node.number), { unlessFrozen: true });
  } catch (error) {
    console.error(`[patrol-turns] #${node.number}: closed node's labels not stripped, left for the next pass: ${(error as Error).message}`);
  }
}

/**
 * The comment the patrol leaves after a re-dispatch: the record the next pass counts.
 *
 * The shape is load-bearing, and the tests hold it: a tag, a blank line, and prose. No
 * line of it is a `/agent` command or a dispatch marker, so the fold reads it as no turn
 * event at all — which is the only way the patrol can write into the thread it judges.
 * See `PATROL_TAG`.
 *
 * `llm-context=exclude` for the reason every notice carries it: a run reading its context
 * does not need the bookkeeping of the pass that started it, and a run that keeps
 * appending notices to its own context fails faster each time.
 */
const NO_REFUSAL_TEXT = "GitHub gave no reason for the refusals. Check the dispatch workflow.";
const NO_VERDICT = "GitHub gave no reason, and no validation verdict reached the head commit.";
// A stall is judged on age alone, and a refusal that can pass leaves no record on the thread,
// so the notice can neither say GitHub refused nor that it gave no reason.
const STALL_REFUSALS_IN_LOG = "If GitHub refused to start it, the reason is in the logs of the patrol's runs.";

export function redispatchRecordBody(agent: string, attempt: number, refusal?: string): string {
  return withLLMContext(
    "exclude",
    [
      PATROL_TAG.write(PATROL_REDISPATCHED),
      "",
      `Atomaton: nothing was going to start \`${agent}\` from the request above, so the patrol started it ` +
        `(attempt ${attempt} of ${PATROL_ATTEMPT_LIMIT}).`,
      ...(refusal === undefined
        ? []
        : ["", "GitHub refused this attempt:", "", "```text", refusal.replaceAll("```", "'''"), "```"]),
    ].join("\n"),
  );
}

/**
 * The record the patrol leaves after it starts a validation again.
 *
 * The same shape and the same rule as `redispatchRecordBody`, so the one count in
 * `patrolRecords` covers both kinds of attempt.
 */
export function validationRecordBody(attempt: number, refusal?: string, entryFailure?: string): string {
  return withLLMContext(
    "exclude",
    [
      PATROL_TAG.write(PATROL_REDISPATCHED),
      "",
      "Atomaton: no validation verdict is on this pull request's head commit, so the patrol started " +
        `validation again (attempt ${attempt} of ${PATROL_ATTEMPT_LIMIT}).`,
      ...entryFailureLines(entryFailure),
      ...(refusal === undefined ? [] : ["", "GitHub refused this attempt:", "", "```text", refusal.replaceAll("```", "'''"), "```"]),
    ].join("\n"),
  );
}

/**
 * What a `startup_failure` of `Atomaton PR Entry` adds to a record or a notice: the run, and
 * where to look. The workflow file is not the suspect — it is the same file in every
 * repository, and a run that fails to start has no job to show why — so the pointer is to what
 * differs between repositories.
 */
function entryFailureLines(runUrl: string | undefined): string[] {
  if (runUrl === undefined) return [];
  return [
    "",
    `\`Atomaton PR Entry\` failed to start for this pull request (\`startup_failure\`): ${runUrl}`,
    "Check the repository's Actions settings and the account that opened the pull request, " +
      "not the workflow file.",
  ];
}

/** Why a person is told without three restarts having been spent: the rule that took the pass there. */
type ImmediateReason = "stalled" | "refused" | "startup-failure" | "contradictory" | "ci-running" | "unwoken";

/** The sentence that opens a notice: what the patrol did, or what it was spared from doing. */
function triedSentence(
  args: {
    agent: string;
    attempts: number;
    ask: number;
    recordFailed?: boolean;
    strandedHold?: boolean;
    reason?: ImmediateReason;
    runnerFailure?: string;
  },
  what: string,
): string {
  if (args.strandedHold === true) {
    return "Atomaton: this issue was held waiting for checks, which an issue never has, and nothing is running for it.";
  }
  switch (args.reason) {
    // `ask` is a request or a base-sync hold, so the sentence calls it neither.
    case "stalled":
      return (
        `Atomaton: \`${args.agent}\` has been needed on this ${what} for more than 6 hours, since ` +
        `[this comment](#issuecomment-${args.ask}), and no run has finished the work.`
      );
    case "ci-running":
      return `Atomaton: CI on the head commit of this ${what} was still unfinished after 6 hours, so the patrol stopped waiting for it.`;
    case "refused":
      return `Atomaton: GitHub refused to start \`${args.agent}\` on this ${what}, and the same answer would come back.`;
    case "contradictory":
      return `Atomaton: this ${what} waits on work under it, and nothing is open under it. That state contradicts itself, so the patrol did not give the request back.`;
    case "unwoken":
      return `Atomaton: what this ${what} waited for has finished, and the patrol found nothing that would resume \`${args.agent}\`.`;
    case "startup-failure":
      return (
        `Atomaton: the run for \`${args.agent}\` on this ${what} failed to start (\`startup_failure\`)` +
        `${args.runnerFailure === undefined || args.runnerFailure === "" ? "" : `: ${args.runnerFailure}`}.`
      );
    case undefined:
      break;
  }
  if (args.recordFailed === true) {
    return (
      `Atomaton: the patrol tried to start \`${args.agent}\` on this ${what} and could not record the ` +
      "attempt, so it stopped there rather than start a run it could not keep count of."
    );
  }
  return (
    `Atomaton: the patrol re-dispatched \`${args.agent}\` on this ${what} ${args.attempts} ` +
    `time${args.attempts === 1 ? "" : "s"} and nothing came of it.`
  );
}

/**
 * The comment that tells a person the patrol has stopped trying.
 *
 * The mention resolves through `notify`, so the person who asked for the work is the person
 * pinged rather than a reader of their own issue finding out later.
 *
 * Unlike a restart's record it IS a turn event: an `ended=done` addressed to a person. A
 * label move alone does not hand the turn back — the thread would go on saying the machinery
 * holds it, the next pass would label it in-progress again, and the guard would go on taking
 * a person's comments down.
 */
export function escalationBody(args: {
  agent: string;
  type: "issue" | "pr";
  attempts: number;
  notify: string;
  /** The comment the chain stands on. A stall notice links it, and its age is what stalled. */
  ask: number;
  /** The request this notice ends, when the thread has one to name. */
  answers?: number;
  /**
   * The attempt's record could not be posted, so `attempts` is what this pass could see
   * rather than a count the thread holds (#1185).
   *
   * It changes the sentence and not the hand-over: what a person has to know either way is
   * that nothing is coming, and this one also has to know the patrol stopped early because
   * it could not keep the count — otherwise "1 time" reads as a patrol that gave up
   * immediately.
   */
  recordFailed?: boolean;
  /** What GitHub printed when it last refused an attempt, quoted as it arrived. */
  lastRefusal?: string;
  /** The `startup_failure` run of `Atomaton PR Entry` for this pull request, when that is why no CI started. */
  entryFailure?: string;
  /** A validation hold on an issue, which no check can ever resolve: no re-dispatch was tried. */
  strandedHold?: boolean;
  /**
   * Why a person is told without the attempts running out: the request hung past the stall
   * limit while restarts were refused for reasons that pass, GitHub refused for good, or the
   * runner workflow cannot start. `attempts` is then not what the sentence says.
   */
  reason?: ImmediateReason;
  /** The runner run that ended in `startup_failure`. */
  runnerFailure?: string;
}): string {
  const what = args.type === "pr" ? "pull request" : "issue";
  return withLLMContext(
    "exclude",
    [
      ...turnHeader({ ended: "done", audience: "person", answers: args.answers }),
      PATROL_TAG.write(PATROL_ESCALATED),
      "",
      triedSentence(args, what),
      ...(args.lastRefusal === undefined
        ? args.recordFailed === true || args.reason === "ci-running"
          ? []
          : ["", args.reason === "stalled" ? STALL_REFUSALS_IN_LOG : args.agent === "validation" ? NO_VERDICT : NO_REFUSAL_TEXT]
        : ["", "GitHub's last answer:", "", "```text", args.lastRefusal.replaceAll("```", "'''"), "```"]),
      ...entryFailureLines(args.entryFailure),
      "",
      `@${args.notify} — nothing is running here, and the patrol has stopped trying. Start it by hand, ` +
        `or close this ${what} if the work is no longer wanted.`,
    ].join("\n"),
  );
}

/**
 * Post one comment on the node, through the one place this repository posts comments.
 *
 * A failure is logged with GitHub's own words and does not fail the pass: the dispatch
 * either happened or did not, and the record is bookkeeping about a run that is already
 * under way.
 */
function recorded(number: number, posted: CommentPost): boolean {
  if (!posted.ok) {
    console.error(
      `[patrol-turns] could not record on #${number}, so the patrol cannot count this attempt: ` +
        `${(posted.stderr || posted.stdout).trim().split("\n")[0] || "no reason given by gh"}`,
    );
  }
  return posted.ok;
}

/**
 * Tell a person the patrol has stopped trying, and move the turn to them.
 *
 * The judgment comes first and the write after it, in the shape every person-ward
 * handover takes: the pass decided what to say from a read that is seconds old by now,
 * and a thread that moved under it — a run that claimed the ask after all — is one where
 * the sentence "nothing is coming" is false. The anchor is the stranded ask's own id,
 * the word this handover rides behind.
 */
function escalate(args: {
  repo: string;
  number: number;
  type: "issue" | "pr";
  agent: string;
  attempts: number;
  ask: number;
  /** This escalation is the pass's last resort after an attempt it could not record. */
  recordFailed?: boolean;
  lastRefusal?: string;
  entryFailure?: string;
  strandedHold?: boolean;
  reason?: ImmediateReason;
  runnerFailure?: string;
  /**
   * The run that took the ask and is over. Without it any claim on the ask reads as "a newer
   * claim holds the turn" and stands the notice down; with it only a claim by ANOTHER run does.
   */
  claimedRun?: number;
}): boolean {
  const { repo, number, type, agent, attempts, ask } = args;
  // The node's closure is read here, at the handover, and not at the top of the pass: a node
  // can close while the pass walks the listing (#1208), and `handbackStands`' rule 2 stands a
  // closed node's handover down. Reading `nodeClosed: false` here instead would leave the
  // notice's words on a node nobody can work, with both labels stripped off it (#352), which
  // is the one state a reader cannot tell from a person holding the turn.
  const view = restandFound(repo, number);
  const { read } = view;
  if ("why" in read) {
    log(`#${number}: the escalation stands down — ${read.why}`);
    return false;
  }
  const standing = { ...standingBeside(foldOf(repo, read), { repo, number, siblings: true }), nodeClosed: !read.open };
  // The word this handover rides behind: the thread's newest turn event, which is not
  // always the ask. The ask is named too, so a claim on it — or a sweep record superseding it — stands
  // the notice down.
  const newest = standing.newestTurnEvent?.id ?? ask;
  const verdict = handbackStands({
    standing,
    checksScope: "none",
    anchor: { newest, ask, ...(args.claimedRun === undefined ? {} : { run: args.claimedRun }) },
  });
  if (!verdict.stands) {
    log(`#${number}: the escalation stands down — ${verdict.why}`);
    return false;
  }
  if (leftFrozen(repo, number, "escalating")) return false;
  const posted = recorded(
    number,
    commentFromView(view, escalationBody({
      agent,
      type,
      attempts,
      answers: standing.comments.some((c) => c.id === ask && eventOf(c, readers) !== undefined) ? ask : undefined,
      notify: resolveNotify(repo, number),
      ask,
      recordFailed: args.recordFailed === true,
      lastRefusal: args.lastRefusal,
      entryFailure: args.entryFailure,
      strandedHold: args.strandedHold,
      reason: args.reason,
      runnerFailure: args.runnerFailure,
    })),
  );
  // Nothing is written as a fallback when the notice does not land, and the label is not moved
  // either: `atomaton:patrol=escalated` IS the record telling the next pass that a person has
  // been told, so anything the fold does not read would be a claim nobody received.
  //
  // In the ordinary case that costs nothing — the count is on the thread, so the next pass
  // escalates again rather than dispatching. Where the escalation came from an attempt nothing
  // could record, the retry is all there is, and the log is where that is stated: a node nothing
  // may write a comment to cannot be told anything, which is a permission to fix rather than a
  // state to work around here.
  if (!posted) return false;
  applyTurnLabels(projectTurnLabels(standing, "giving-back").phase, restandWear(repo, number));
  return true;
}

/** What the pass did about one node, for the log line at the end. */
type Verdict = "skipped" | "redispatched" | "escalated" | "waiting-on-children" | "refused" | "cancelled";

/** Far past the job's own stop (a 30s poll, then 180s), so only a run that missed it is cancelled. */
const STOP_OVERDUE_MS = 15 * 60_000;

/**
 * What the thread is told of a run cancelled here. Neither an ending nor a request: either
 * would make `report-cancelled-run.ts` stand down and leave the claim open.
 */
export function unstoppedRunBody(repo: string, runId: number): string {
  return withLLMContext(
    "exclude",
    `Atomaton: \`!stop\` did not take effect — [run ${runId}](https://github.com/${repo}/actions/runs/${runId}) ` +
      `was still going ${STOP_OVERDUE_MS / 60_000} minutes later, so the patrol cancelled it.`,
  );
}

/**
 * Cancels the run holding the claim when a `!stop` newer than it has gone unheeded.
 *
 * Only the claim's own run: the node's listing also holds validations and queued requests,
 * which nobody asked to stop here. `undefined` is "not this".
 */
function cancelUnstoppedRun(view: Fresh<NodeRef>, standing: ReadableStanding, found: NodeRead): Verdict | undefined {
  const { repo } = view;
  const number = Number(view.number);
  const runId = standing.openClaim?.run ?? 0;
  if (runId <= 0 || !standing.comments.some((comment) => STOP_TAG.hasProse(comment.body))) return undefined;
  const run = readRunState(repo, runId);
  if (!run.read) {
    log(`#${number}: run ${runId} could not be read (${run.why}), so it is not cancelled`);
    return "skipped";
  }
  const startedAt = new Date(run.startedAt ?? "");
  if (run.status === "completed" || Number.isNaN(startedAt.getTime())) return undefined;
  const overdue = found.thread.filter((c) => Date.now() - Date.parse(c.created_at ?? "") >= STOP_OVERDUE_MS);
  if (!stopRequested(overdue, startedAt)) return undefined;

  if (leftFrozen(repo, number, `cancelling run ${runId} of`)) return "skipped";

  const cancel = cancelRunFromView(view, runId);
  if (cancel.code !== 0) {
    console.error(`::warning::could not cancel run ${runId} for #${number}: ${cancel.stderr || cancel.stdout}`);
    return "skipped";
  }
  log(`#${number}: \`!stop\` did not take effect, so run ${runId} was cancelled`);
  const posted = commentFromView(view, unstoppedRunBody(repo, runId));
  if (!posted.ok) console.error(`::warning::cancelled run ${runId} but could not write it on #${number}: ${posted.stderr || posted.stdout}`);
  return "cancelled";
}

/**
 * A pull request whose validation result never arrived, and the validation started again
 * for it.
 *
 * "Arrived" is the test, not "CI was started": a validation can start CI and die before it
 * writes anything, and the CI run it left behind is dispatched at the default branch, so the
 * pull request shows no check at all. Two states are an unanswered one:
 *
 *   - a validation's hold is still the thread's newest turn event, whatever the head carries
 *     — a verdict ends it (the hand-off's marker, the hold's take-down, or an ending);
 *   - no hold stands and no validation's verdict is on the head (`headVerdictWritten`) — a
 *     first dispatch refused outright, `Atomaton PR Entry` failing to start, or a validation
 *     cancelled after CI had started.
 *
 * A verdict whose mirror disagrees with CI's run as it stands now (a person's Re-run) is
 * validated again too. Every open pull request is in scope, whoever opened it. All of
 * these must hold:
 *
 *   - the clock has run past a validation's start-up window (`VALIDATION_HOLD_STALE_MINUTES`,
 *     the number `check_merge_readiness` judges by): from the standing hold, else from the
 *     later of the pull request's creation and its head commit;
 *   - no run for the node is queued or running, a validation included (`liveRunForNode`);
 *   - nothing is still running on the head commit. CI that runs past `PATROL_STALL_MS` is
 *     a person's to look at.
 *
 * Whose turn it is does not enter, except on a pull request that has been held before and
 * whose turn is no longer the machinery's, and on a head a failed validation handed to a
 * person: that turn was given back.
 *
 * `undefined` is "not this": the pass goes on to the ordinary judgement. A read that did not
 * answer is `skipped` — not an empty one — so a failed listing never starts a second
 * validation beside a live one.
 *
 * The validation is dispatched by `dispatchPrValidation`, the function `create_pr` uses, and
 * named for the head so a validation already live for it is reused rather than cancelled. It
 * reuses a passed CI run. Its attempts are counted and escalated by the same records as an
 * agent's.
 */
function patrolUnvalidatedHead(repo: string, node: OpenNode, patrolled: Patrolled, runs: () => LiveRunListing): Verdict | undefined {
  const standing = patrolled.thread;
  const parked = patrolParkedValidation(repo, node, standing, runs);
  if (parked !== undefined) return parked;

  const number = node.number;
  const heldAt = newestValidationHoldAt(patrolled.found.thread);
  if (heldAt !== undefined && !holdOutstanding(standing)) return undefined;
  const startedAt = heldAt ?? Date.parse(node.created_at ?? "");
  // A validation run that is dead with no verdict (queued with no jobs, never started) is
  // waited for no longer than the clock would: the window is for runs that may still start.
  if (!Number.isFinite(startedAt)) return undefined;
  if (!validationHoldStale(startedAt, Date.now()) && !validationStranded(repo, number, startedAt)) return undefined;

  const live = liveRunForNode(repo, number, undefined, runs());
  if (!live.read) {
    log(`#${number}: the run listing did not answer (${live.why}), so an unvalidated head is not restarted`);
    return "skipped";
  }
  if (live.live) return "skipped";

  const { standing: pullRequest, refs, headVerdictWritten } = gatherMergeSignals(repo, number, (why) => {
    throw new Error(why);
  });
  // Not `headStarted`: a validation cancelled after CI started leaves CI's checks green and
  // everything it does besides CI undone (#2203). A standing hold is restarted even over a
  // verdict: it says one was asked for and has not reported.
  const newestEvent = newestEventEntry(standing.comments, readers);
  const held = newestEvent !== undefined && readers.isMachineryHold(newestEvent.body);
  // A person's Re-run of CI changes nothing on the head but leaves the mirror behind.
  const mirrorBehind = pullRequest.checks.some((check) => check.stale);
  if (handedBackOnFailure(standing, refs.headRefOid)) return undefined;
  if (!pullRequest.isOpen || (!held && headVerdictWritten && !mirrorBehind)) {
    // Not an unvalidated head: the ordinary judgement (a standing handoff) is still owed.
    log(`#${number}: the head already carries a validation's verdict or the pull request is closed, so no validation is restarted`);
    return undefined;
  }

  // A push that just moved the head has not had its window yet. Without a standing hold
  // nothing dates the wait but the pull request's creation, which a later push does not move.
  let since = startedAt;
  if (!held) {
    const pushedAt = headCommitTime(repo, refs.headRefOid);
    if (pushedAt === undefined) {
      log(`#${number}: the head commit's time could not be read, so an unvalidated head is not restarted`);
      return "skipped";
    }
    if (!validationHoldStale(pushedAt, Date.now()) && !validationStranded(repo, number, pushedAt)) return undefined;
    since = pushedAt;
  }

  // A head whose verdict is behind its mirror has nothing to wait for.
  const running =
    !(headVerdictWritten && mirrorBehind) &&
    (pullRequest.activeRuns.length > 0 || pullRequest.checks.some((check) => check.standing === "pending"));
  const overdue = running && Date.now() - since >= PATROL_STALL_MS;
  if (running && !overdue) {
    log(`#${number}: something is still running on the head commit, so no validation is restarted`);
    return undefined;
  }

  return restartValidation(repo, number, standing, refs.headRefName, { head: refs.headRefOid }, overdue);
}

/**
 * A head whose validation stopped to wait for CI (`ci-wait.ts`): left alone while the run is
 * going, and started again where CI's last job did not do it — the run concluded and the
 * record still stands — or where the wait has used up its time, which the validation then
 * says.
 *
 * `undefined` is "no validation is waiting on this head".
 */
function patrolParkedValidation(repo: string, node: OpenNode, standing: ReadableStanding, runs: () => LiveRunListing): Verdict | undefined {
  const number = node.number;
  const read = readPullRequest<{ headRefOid?: string; state?: string }>(repo, number, ["headRefOid", "state"]);
  const head = read.known ? (read.value.headRefOid ?? "") : "";
  if (!head || (read.known && read.value.state !== "OPEN")) return undefined;
  const found = readCiWaitOn(repo, head);
  if (!found.known) {
    log(`#${number}: the head's checks did not answer (${found.why}), so nothing is restarted`);
    return "skipped";
  }
  const wait = found.record;
  if (!wait || handedBackOnFailure(standing, head)) return undefined;

  const live = liveRunForNode(repo, number, undefined, runs());
  if (!live.read || live.live) return "skipped";

  // Runs from before the wait are earlier answers, not the one being waited for: adopting an
  // older failure is what left a commit red for ever (#811). `since` is cut to the second,
  // which is all GitHub dates a run by.
  const since = Math.floor(Date.parse(wait.since) / 1000) * 1000;
  const workflow = getWorkflowName("ci", DEFAULT_CI_WORKFLOW);
  const run = listCiRuns(repo, workflow)
    .filter((candidate) => candidate.event === "workflow_dispatch" && aboutHead(candidate, head))
    .filter((candidate) => candidate.id === wait.run || Date.parse(candidate.created_at) >= since)
    .sort((a, b) => Date.parse(b.created_at) - Date.parse(a.created_at))[0];

  const overdue = ciWaitExpired(wait, checksWaitMinutes() * 60, Date.now());
  if (run && run.status !== "completed" && !overdue) return "skipped";
  if (!run && !validationHoldStale(since, Date.now())) return "skipped";

  log(`#${number}: a validation is waiting on CI and ${run ? `run ${run.id} is ${run.status}` : "no run was found"}`);
  return restartValidation(repo, number, standing, wait.branch, {
    head,
    ask: wait.ask,
    askedByPerson: wait.askedByPerson,
    ...(run === undefined ? {} : { ciRun: run.id }),
  });
}

/**
 * A pull request `merge_pr` queued (#2190). The queue is walked by whoever queued the pull request
 * and by each validation of it, so what is left for this pass is a queue that ended waiting with
 * nothing coming to start it again, and a head that changed after it was queued.
 *
 * `undefined` is "not queued": the pass goes on to the ordinary judgement.
 */
function patrolQueuedPull(repo: string, node: OpenNode, { found, thread: folded }: Patrolled, runs: () => LiveRunListing): Verdict | undefined {
  if (!folded.comments.some((c) => c.body?.includes(QUEUE_TAG.marker))) return undefined;
  const number = node.number;
  const thread = queueThreadOf(found.thread);
  const record = thread.records.at(-1);
  // Out of the queue, or somebody took the turn since: the ordinary judgement's.
  if (record?.kind !== "entered" || (thread.turnTakenAt ?? 0) > record.approvedAt) return undefined;

  const live = liveRunForNode(repo, number, undefined, runs());
  if (!live.read || live.live) return "skipped";
  const view = restandPullRequest<{ state: string; body: string; headRefOid: string; headRefName: string; baseRefName: string }>(
    repo,
    number,
    ["state", "body", "headRefOid", "headRefName", "baseRefName"],
  );
  const { read } = view;
  if (!read.known) return "skipped";
  const { state, body, headRefOid: head, headRefName: branch, baseRefName: base } = read.value;
  if (state !== "OPEN") return undefined;

  if (approvalOn(thread.records, { base, head, turnTakenAt: thread.turnTakenAt })) {
    log(`#${number}: queued, so the queue of ${base} is walked`);
    return dispatchMergeQueue(repo, base, number) ? "redispatched" : "refused";
  }
  // The queue pushes its merge of the base before it records the new head.
  const commit = ghRead("api", `repos/${repo}/commits/${head}`, "--jq", ".commit.committer.date");
  const pushedAt = Date.parse(commit.stdout.trim());
  if (commit.code || !validationHoldStale(pushedAt, Date.now())) return "skipped";
  returnToAuthor(
    githubQueuePorts(repo),
    view,
    { number, body },
    "its head or base changed after it was queued",
  );
  return "redispatched";
}

/** Start a validation again, counted and escalated by the same records as an agent's. */
function restartValidation(
  repo: string,
  number: number,
  standing: ReadableStanding,
  branch: string,
  options: { head: string; ciRun?: number; ask?: string; askedByPerson?: boolean },
  /** CI on the head is unfinished past the stall limit, so a person is told without a restart. */
  overdue = false,
): Verdict | undefined {
  // Here rather than at the callers, so no restart can go out without it: the validation is
  // given a branch NAME, and a fork's name resolves to this repository's branch of that
  // name, whose verdict would then be written on the fork's head.
  const origin = readPullRequest<{ isCrossRepository?: boolean }>(repo, number, ["isCrossRepository"]);
  if (!origin.known) {
    log(`#${number}: whether the head is a fork's did not answer (${origin.why}), so nothing is restarted`);
    return "skipped";
  }
  if (origin.value.isCrossRepository !== false) {
    log(`#${number}: the head is a fork's, so no validation is restarted`);
    return undefined;
  }

  const records = patrolRecords(standing.comments);
  if (records.escalated) return undefined;
  const entryFailure = startupFailedEntryRun(repo, branch);
  // The request this chain stands on: the hold, else the refusal the last dispatch left,
  // else the newest thing on the thread. A pull request with no comment at all is anchored
  // to its own number, which no claim names — the escalation's guard then finds nothing to
  // stand it down, which is the truth.
  const hold = standing.comments.findLast((entry) => !entry.isHuman && HOLD_TAG.hasProse(entry.body));
  const refused = standing.comments.findLast((entry) => !entry.isHuman && VALIDATION_REFUSED_TAG.hasProse(entry.body));
  const anchor = hold?.id ?? refused?.id ?? standing.comments.at(-1)?.id ?? number;
  const agent = "validation";
  if (overdue || records.attempts >= PATROL_ATTEMPT_LIMIT) {
    const told = escalate({
      repo,
      number,
      type: "pr",
      reason: overdue ? "ci-running" : undefined,
      agent,
      attempts: records.attempts,
      ask: anchor,
      lastRefusal: records.lastRefusal ?? (refused === undefined ? undefined : REFUSAL_FENCE.exec(refused.body)?.[1]),
      entryFailure,
    });
    log(
      `#${number}: ${overdue ? "CI unfinished past the stall limit" : `${records.attempts} validation restarts and no verdict`}, so ` +
        `${told ? "a person was told" : "nothing was written"}`,
    );
    return told ? "escalated" : "skipped";
  }

  let refusal: string | undefined;
  const started = dispatchPrValidation(repo, number, branch, {
    ...options,
    onRefused: (cause) => {
      refusal = cause;
    },
  });
  const attempt = records.attempts + 1;
  return recordAttempt({
    repo,
    number,
    type: "pr",
    agent,
    ask: anchor,
    attempt,
    started,
    body: validationRecordBody(attempt, refusal, entryFailure),
    lastRefusal: refusal,
    done: started ? "validation started again for the head commit" : "validation attempted and the dispatch was refused",
  });
}

/**
 * The URL of the newest `Atomaton PR Entry` run for this branch when it ended in
 * `startup_failure`, else `undefined` (also when the read did not answer: this only adds a
 * pointer to a notice, so a failed read must not change what the patrol does).
 *
 * Such a run has no job and, being `pull_request_target`, carries the base branch's SHA — so
 * it leaves no verdict on the head, which is why the patrol can still start validation.
 */
function startupFailedEntryRun(repo: string, branch: string): string | undefined {
  const read = ghRead(
    "api",
    `repos/${repo}/actions/workflows/${PR_ENTRY_WORKFLOW}/runs?branch=${encodeURIComponent(branch)}&per_page=1`,
    "--jq",
    '.workflow_runs[0] | select(.conclusion == "startup_failure") | .html_url',
  );
  const url = read.code === 0 ? read.stdout.trim() : "";
  return url === "" ? undefined : url;
}

/** When the head commit was made, in epoch milliseconds; `undefined` when GitHub did not say. */
function headCommitTime(repo: string, sha: string): number | undefined {
  if (sha === "") return undefined;
  const read = ghRead("api", `repos/${repo}/commits/${sha}`, "--jq", ".commit.committer.date");
  if (read.code !== 0) return undefined;
  const at = Date.parse(read.stdout.trim());
  return Number.isFinite(at) ? at : undefined;
}

/**
 * Whether a validation hold still waits for its verdict: no run has claimed the node and no
 * later record gave the turn back. Not read from `standNode`, whose answer for a thread that
 * holds nothing but a hold is a person's turn: CI is restarted for such a pull request too.
 */
function holdOutstanding(thread: ReadableStanding): boolean {
  const newest = thread.newestTurnEvent;
  return thread.openClaim === undefined && newest !== undefined && runComing([newest.event]);
}

/** The thread's newest word is a validation hold recent enough that its verdict may still come. */
function holdInForce({ found, thread }: Patrolled): boolean {
  const newest = thread.comments.find((entry) => entry.id === thread.newestTurnEvent?.id);
  const heldAt = newestValidationHoldAt(found.thread);
  if (newest === undefined || newest.isHuman || !HOLD_TAG.hasProse(newest.body) || heldAt === undefined) return false;
  return holdOutstanding(thread) && !validationHoldStale(heldAt, Date.now());
}

/**
 * An issue held for a validation's checks. Checks belong to a pull request, so the hold on an
 * issue is a mis-parked turn, and a hold on a node with open children is never released by the
 * park's own clock. Past a validation's start-up window with no run for the node, a person is
 * told, with the notice a spent re-dispatch budget gets.
 */
function patrolStrandedIssueHold(repo: string, node: OpenNode, patrolled: Patrolled, runs: () => LiveRunListing): Verdict | undefined {
  const number = node.number;
  const standing = patrolled.thread;
  const heldAt = newestValidationHoldAt(patrolled.found.thread);
  if (heldAt === undefined || !holdOutstanding(standing)) return undefined;
  if (!validationHoldStale(heldAt, Date.now())) return undefined;
  const live = liveRunForNode(repo, number, undefined, runs());
  if (!live.read) {
    log(`#${number}: the run listing did not answer (${live.why}), so a hold on an issue is not released`);
    return "skipped";
  }
  if (live.live) return "skipped";
  if (patrolRecords(standing.comments).escalated) return undefined;
  const hold = standing.comments.findLast((entry) => !entry.isHuman && HOLD_TAG.hasProse(entry.body));
  const told = escalate({
    repo,
    number,
    type: "issue",
    agent: "validation",
    attempts: 0,
    ask: hold?.id ?? number,
    strandedHold: true,
  });
  log(`#${number}: a validation hold on an issue, ${told ? "a person was told" : "nothing was written"}`);
  return told ? "escalated" : "skipped";
}

/** Start the validation of the commit a request waits on, while it is still the head. */
function patrolConditionedRequest(repo: string, number: number, standing: ReadableStanding, ask: number, sha: string): Verdict {
  const read = readPullRequest<{ headRefOid?: string; headRefName?: string; state?: string }>(repo, number, [
    "headRefOid",
    "headRefName",
    "state",
  ]);
  if (!read.known) return "skipped";
  const { headRefOid: head, headRefName: branch, state } = read.value;
  if (state !== "OPEN" || !head || !branch || !(head.startsWith(sha) || sha.startsWith(head))) return "skipped";
  return restartValidation(repo, number, standing, branch, { head, ask: String(ask) }) ?? "skipped";
}

/** Longer than the entry workflow takes to post its marker. */
const ENTRY_GRACE_MS = 10 * 60_000;

/**
 * An issue nobody has written on whose body calls an agent: the entry that should have
 * started it left nothing, which is what a refused API call during routing looks like.
 * Bounded by the stall limit so that old issues are never started out of the blue.
 */
function patrolUntakenIssue(repo: string, node: OpenNode, runs: () => LiveRunListing): Verdict | undefined {
  if (node.pull_request !== undefined || node.comments !== 0 || node.user?.type === "Bot") return undefined;
  const openedAt = Date.parse(node.created_at ?? "");
  const age = Date.now() - openedAt;
  if (!(age >= ENTRY_GRACE_MS && age < PATROL_STALL_MS)) return undefined;
  const agent = agentNamedInBody(node.body ?? "");
  const author = node.user?.login;
  if (agent === undefined || !author || !authorCanWrite(repo, author)) return undefined;
  const live = liveRunForNode(repo, node.number, undefined, runs());
  if (!live.read || live.live || runOutcomeFor(runs(), node.number, openedAt) !== undefined) return "skipped";
  const outcome = dispatchRunner({
    context: `patrol #${node.number}`,
    agent,
    type: "issue",
    number: node.number,
    repo,
    notify: author,
    fulfilsBody: true,
  });
  log(`#${node.number}: ${agent} from the issue body — ${outcome}`);
  return outcome === "dispatched" ? "redispatched" : "skipped";
}

/** One node as the pass read it: its thread, and whose turn `standNode` says it is. */
interface Patrolled {
  /** The read the rest was judged from, as the view a write may be decided from. */
  readonly view: Fresh<NodeRef>;
  readonly standing: Standing;
  readonly found: NodeRead;
  /** The thread folded for what is not a turn judgement: claims, holds, stops and records. */
  readonly thread: ReadableStanding;
  /** Work under the node was recorded, and nothing has taken the node back since. */
  readonly handed: boolean;
}

function foldOf(repo: string, found: NodeRead): ReadableStanding {
  const thread = readThreadStanding({
    readers,
    thread: () => threadOrUnreadable(repo, String(found.number), () => found.thread),
  });
  if (!thread.readable) throw new Error(`the thread of #${found.number} could not be folded`);
  return thread;
}

function readPatrolled(repo: string, number: number, runs: () => LiveRunListing, remembered: LiveRun): Patrolled | undefined {
  const view = restandSnapshot(repo, number, runsFromListing(repo, number, runs, remembered));
  const { read } = view;
  if (!read.read) {
    log(`#${number}: ${read.why}`);
    return undefined;
  }
  const standing = standNode(read, Date.now());
  return { view, standing, found: read.found, thread: foldOf(repo, read.found), handed: handedBelow(read.node.comments) >= 0 };
}

/** A person holds the turn and nothing is owed to the machinery. */
function personsTurn(standing: Standing): boolean {
  return standing.kind === "settled" && standing.turn.holder === "person" && standing.due.kind === "nothing";
}

function patrolNode(repo: string, node: OpenNode, patrolled: Patrolled, runs: () => LiveRunListing): Verdict {
  const number = node.number;
  const type: "issue" | "pr" = node.pull_request === undefined ? "issue" : "pr";
  const { standing, found, thread, handed } = patrolled;
  if (standing.kind === "unreadable") {
    log(`#${number}: ${standing.why}, so nothing is done`);
    return "skipped";
  }

  const cancelled = cancelUnstoppedRun(patrolled.view, thread, found);
  if (cancelled !== undefined) return cancelled;

  if (stopMissedByFreeze(repo, number, thread.openClaim?.run ?? 0, thread.comments)) return "skipped";

  const untaken = patrolUntakenIssue(repo, node, runs);
  if (untaken !== undefined) return untaken;

  // CI that was never started is nobody's turn to wait on, and a hold nothing is behind is
  // the machinery's: both are judged before what is due, since a pull request whose CI never
  // ran is also due a restart, and doing both would start it twice.
  if (type === "pr") {
    const restarted = patrolUnvalidatedHead(repo, node, patrolled, runs);
    if (restarted !== undefined) return restarted;
    const queued = patrolQueuedPull(repo, node, patrolled, runs);
    if (queued !== undefined) return queued;
  } else {
    const released = patrolStrandedIssueHold(repo, node, patrolled, runs);
    if (released !== undefined) return released;
  }
  const { turn, due } = standing;
  const records = patrolRecords(thread.comments);
  // Asked of a person's turn too, not only of a child's or a due resume: `standNode` answers
  // person for a park whose agent it cannot name, and the wake is still owed (#2299).
  if (type === "issue" && turn.holder !== "machine") {
    const woken = patrolLostWake(repo, number, thread, handed);
    if (woken !== undefined && woken !== "nothing") return woken;
    if (woken === "nothing" && due.kind === "resume" && !records.escalated) {
      const ask = thread.newestTurnEvent?.id ?? number;
      const told = escalate({ repo, number, type, agent: due.agent, attempts: 0, ask, reason: "unwoken" });
      log(`#${number}: nothing resumes this wait, ${told ? "so a person was told" : "and nothing was written"}`);
      return told ? "escalated" : "skipped";
    }
  }
  if (personsTurn(standing) || holdInForce(patrolled)) return "skipped";

  if (due.kind === "notify") {
    if (records.escalated) return "skipped";
    const told = escalate({ repo, number, type, agent: "agent", attempts: 0, ask: due.comment, reason: "contradictory" });
    log(`#${number}: the thread records children as launched and there are none, ${told ? "so a person was told" : "and nothing was written"}`);
    return told ? "escalated" : "skipped";
  }
  if (due.kind !== "redispatch" || records.escalated) return "skipped";
  return redispatch(repo, node, patrolled, due.ask, records, runs);
}

/** Start the request `ask` again, where nothing else holds it and `restartDecision` agrees. */
function redispatch(
  repo: string,
  node: OpenNode,
  { found, thread }: Patrolled,
  ask: number,
  records: PatrolRecords,
  runs: () => LiveRunListing,
): Verdict {
  const number = node.number;
  const type: "issue" | "pr" = node.pull_request === undefined ? "issue" : "pr";
  const comment = found.thread.find((candidate) => candidate.id === ask);
  if (comment === undefined) return "skipped";
  const entry = shapeComment(comment);
  const request = requestOf([entryOfComment(comment, repo)]);
  // A waiting request names its agent in the hand-off tag, which holds however the call line was spelled.
  const agent = request?.addressee ?? readers.requestedAgent(entry.body);
  if (!agent) return "skipped";
  // A request starts a run only from the machinery or from somebody with write access here:
  // an outside contributor may comment freely, and nothing of theirs may spend this
  // repository's budget or hand an agent instructions.
  if (entry.isHuman && !authorCanWrite(repo, entry.authorLogin)) return "skipped";
  const live = liveRunForNode(repo, number, undefined, runs());
  if (!live.read || live.live) return "skipped";

  // A node whose turn is parked on the work under it is waiting, not stranded (#1176). A
  // person's own command is theirs to spend.
  if (!entry.isHuman) {
    // An aggregation marker was written over children nobody had started yet, so only work
    // under way holds it back (#2299).
    const openUnder = AGGREGATED_TAG.hasProse(entry.body) ? workingUnderOf(repo, number) : openUnderOf(repo, number);
    if (openUnder === undefined) {
      log(`#${number}: the work under this node could not be read, so its turn is not one to restart`);
      return "skipped";
    }
    if (openUnder > 0) {
      log(`#${number}: ${openUnder} open item(s) under this node, so its turn waits on them — not restarted here`);
      return "waiting-on-children";
    }
  }
  // A marker for this request means the checks were already judged and the run died before
  // taking it, and a validation would read it as handed over and start nobody (#2478).
  const judged = found.thread.some((candidate) => {
    const marker = shapeComment(candidate);
    return !marker.quoted && dispatchedFor(marker, readers) === ask && readers.requestedAgent(marker.body) === agent;
  });
  const checks = request?.when.kind === "checks" && !judged ? request.when.sha : undefined;
  const claimedRun = thread.openClaim?.ask === ask && thread.openClaim.run > 0 ? { claimedRun: thread.openClaim.run } : {};

  const decision = restartDecision(restartFacts(found.thread, !found.open, number, ask, records, runs));
  if (decision.action === "leave") {
    log(`#${number}: the patrol does not restart this request — ${decision.why}`);
    return "skipped";
  }
  if (decision.action === "person") {
    const told = escalate({
      repo,
      number,
      type,
      agent,
      attempts: records.attempts,
      ask,
      lastRefusal: records.lastRefusal,
      reason: decision.why === "attempts" ? undefined : decision.why,
      runnerFailure: decision.runUrl,
      ...claimedRun,
    });
    log(`#${number}: ${decision.why}, so ${told ? "a person was told" : "nothing was written"}`);
    return told ? "escalated" : "skipped";
  }

  // A request that waits for a commit's checks is started by their validation alone, so the
  // validation is what is restarted: dispatching the agent here would start it on a commit
  // nothing has judged, and leave the validation free to start it again.
  const overdue = decision.overdue === true;
  const stalled = (lastRefusal: string | undefined): Verdict =>
    escalate({
      repo, number, type, agent, attempts: records.attempts, ask, lastRefusal, reason: "stalled",
      ...claimedRun,
    }) ? "escalated" : "skipped";
  if (checks !== undefined) {
    const verdict = patrolConditionedRequest(repo, number, thread, ask, checks);
    return overdue && verdict === "skipped" ? stalled(undefined) : verdict;
  }

  // What GitHub printed if it refused this attempt, kept for the record and the escalation.
  let refusal: string | undefined;
  const outcome: DispatchOutcome = dispatchRunner({
    onDeferred: (cause) => {
      refusal = cause;
    },
    onRejected: (failed) => {
      refusal = failed.cause;
    },
    context: `patrol #${number}`,
    agent,
    type,
    number,
    repo,
    notify: resolveNotify(repo, number),
    // The ask this pass is re-dispatching FOR (#1299), recorded on the marker it posts.
    // The request is still on the thread by construction — that is what `release` means:
    // a person's command this dispatch's run is the execution of, or a marker of the
    // machinery's that nothing answered. The
    // run claims the MARKER and its ending answers the marker, so without this the ask
    // stands for ever and the next validation dispatches the same agent again, for work
    // this run already did.
    fulfils: ask,
    // The marker is also the record of this attempt and the request line a person would
    // have written, so one comment per restart is what the next pass counts.
    restart: {
      ask,
      attempt: records.attempts + 1,
      limit: PATROL_ATTEMPT_LIMIT,
      judgedThrough: Math.max(...found.thread.map((candidate) => candidate.id)),
    },
  });

  // `dispatched`, `unconfirmed` and `unidentified` are restarts: the patrol tried and no ending
  // came of it, which is what the limit counts. The thread having moved under the decision
  // (`superseded`, `refused-outstanding`) or the node having closed is not this chain failing.
  if (overdue && (outcome === "deferred" || outcome === "refused-unreadable")) return stalled(refusal);
  if (outcome === "superseded" || outcome === "refused-frozen" || outcome === "refused-outstanding" || outcome === "refused-closed" || outcome === "refused-unreadable" || outcome === "refused-busy" || outcome === "refused-working-children") {
    log(`#${number}: ${agent} was not started — ${outcome}`);
    return "refused";
  }
  // A refusal that can pass (a rate limit, a 5xx) writes nothing more: the request stays as
  // it is, and `dispatchRunner` has already decided whether the restart's marker may go.
  if (outcome === "deferred") {
    log(`#${number}: GitHub refused for a reason that can pass, so this is left for the next pass — ${refusal ?? "no text"}`);
    return "skipped";
  }
  // A refusal GitHub will repeat is a person's to hear about now, not after two more tries.
  if (outcome === "failed") {
    const told = escalate({ repo, number, type, agent, attempts: records.attempts, ask, lastRefusal: refusal, reason: "refused" });
    log(`#${number}: GitHub refused the dispatch for good, so ${told ? "a person was told" : "nothing was written"}`);
    return told ? "escalated" : "skipped";
  }
  // A started run left its marker on the thread, and the marker IS the record: a second comment
  // would be counted twice and would be the third comment for one restart.
  if (outcome === "dispatched") {
    log(`#${number}: ${agent} re-dispatched`);
    return "redispatched";
  }
  // `unconfirmed` and `unidentified` took their marker back, so nothing on the thread counts the
  // attempt unless a record of its own does (#1185).
  return recordAttempt({
    repo,
    number,
    type,
    agent,
    ask,
    attempt: records.attempts + 1,
    started: false,
    body: redispatchRecordBody(agent, records.attempts + 1, refusal),
    lastRefusal: refusal,
    done: `${agent} attempted and ${outcome}`,
  });
}

/**
 * The record of one attempt, and what follows when it cannot be written.
 *
 * Shared by the two things the patrol starts — an agent and a validation — because the count
 * is the same comments for both.
 */
function recordAttempt(args: {
  repo: string;
  number: number;
  type: "issue" | "pr";
  /** What was started, as the escalation and the log name it. */
  agent: string;
  ask: number;
  attempt: number;
  /** The dispatch was accepted: a run is on its way. */
  started: boolean;
  body: string;
  /** What GitHub printed when it refused this attempt, for the escalation when the record is lost. */
  lastRefusal?: string;
  /** The log line for an attempt whose record landed. */
  done: string;
}): Verdict {
  const { repo, number, type, agent, ask, attempt } = args;
  // The count IS those records, so an attempt that could not be recorded is an attempt the
  // next pass cannot see — and what that costs depends on whether anything started (#1185).
  //
  // When nothing did (`failed`, `unconfirmed`: the two `patrolNode` counts as attempts)
  // the lost count is the whole failure. The next pass would read zero and try the same thing
  // again, every half hour, and the limit above would never be reached: that is the residue
  // the reporter measured on two pull requests whose marker the patrol could not post. So
  // this attempt is the last one the chain gets, and the escalation's own record —
  // `escalated` — is what stops the next pass.
  //
  // When the run did start, a person is NOT told: the marker the dispatch posted is the
  // thread's next clock and the run that claims it is what the node waits on, so "nothing is
  // running here" would be the false hand-over `handbackStands` exists to catch (#998). What
  // is lost there is the count, which the log says.
  // No view: the record says what this pass just did, whatever the node reads now.
  if (!recorded(number, commentOnDetailed(repo, number, args.body))) {
    if (args.started) {
      log(
        `#${number}: ${agent} was re-dispatched and the attempt could not be recorded — the marker it posted is ` +
          "what the next pass reads, and this attempt is missing from the count",
      );
      return "redispatched";
    }
    const told = escalate({
      repo,
      number,
      type,
      agent,
      attempts: attempt,
      ask,
      recordFailed: true,
      lastRefusal: args.lastRefusal,
    });
    if (told) {
      log(`#${number}: ${agent} was attempted and the attempt could not be recorded, so a person was told instead`);
      return "escalated";
    }
    log(
      `#${number}: ${agent} was attempted and neither its record nor the escalation could be written — ` +
        "nothing on this thread will stop the next pass",
    );
    return "redispatched";
  }
  log(`#${number}: ${args.done}`);
  return "redispatched";
}

function reconcileLabels(repo: string, node: OpenNode, patrolled: Patrolled, verdict: Verdict, runs: () => LiveRunListing): void {
  const worn = turnLabelsWorn(node);
  try {
    let phase = patrolPhase(patrolled, verdict, runs);
    // Work still open under the node holds it as running (#1850, #2060), as the other label
    // writers have it. Asked only where the person's label would be newly written.
    if (phase === "with-person" && !sameLabels(worn, turnLabelsFor(phase))) {
      const beside = standingBeside(patrolled.thread, { repo, number: node.number, siblings: true });
      phase = projectTurnLabels(beside, "giving-back").phase;
    }
    // Only a difference is written. A write refused (a rate limit among them) is left for
    // the next pass, which computes the same phase again: nothing is recorded.
    if (phase !== undefined && !sameLabels(worn, turnLabelsFor(phase))) applyTurnLabels(phase, restandWear(repo, node.number), { unlessFrozen: true });
  } catch (error) {
    console.error(`[patrol-turns] #${node.number}: labels not reconciled, left for the next pass: ${(error as Error).message}`);
  }
}

/** The labels a standing asks for; `undefined` when it says nothing. */
function patrolPhase(patrolled: Patrolled, verdict: Verdict, runs: () => LiveRunListing): TurnLabelPhase | undefined {
  const { standing, found, thread } = patrolled;
  const records = patrolRecords(thread.comments);
  const move = labelPhase({
    open: found.open,
    standing,
    thread,
    escalated: records.escalated,
    held: verdict === "waiting-on-children" || holdInForce(patrolled),
    retry: (turn, due) =>
      turn.holder === "person" && due.kind === "redispatch" && !records.escalated
        ? restartFacts(found.thread, false, found.number, due.ask, records, runs)
        : undefined,
  });
  return move.write ? move.phase : undefined;
}

/** The turn labels the listing says the node wears. */
export function turnLabelsWorn(node: OpenNode): string[] {
  const turn = new Set(turnLabelsFor("running").concat(turnLabelsFor("with-person"), turnLabelsFor("waiting-for-retry")));
  return (node.labels ?? []).map((l) => l.name ?? "").filter((name) => turn.has(name));
}

/** The turn labels a phase puts on a node: one, or none. */
export function turnLabelsFor(phase: TurnLabelPhase): string[] {
  switch (phase) {
    case "running":
      return [getLabel("in_progress")];
    case "with-person":
      return [getLabel("waiting_for_person")];
    case "waiting-for-retry":
      return [getLabel("waiting_for_retry")];
    default:
      return [];
  }
}

function sameLabels(a: string[], b: string[]): boolean {
  return a.length === b.length && a.every((name) => b.includes(name));
}

/**
 * How long one pass visits nodes before it stops itself, under the job's `timeout-minutes`:
 * a killed job skips everything after the loop. The variable is the tests' way to run out.
 */
function budgetMs(): number {
  return Number(process.env.ATOMATON_PATROL_BUDGET_MS ?? 15 * 60_000);
}

function main(): void {
  const deadline = Date.now() + budgetMs();
  const { values } = parseArgs({
    args: Bun.argv.slice(2),
    options: { repo: { type: "string" } },
  });
  const repo = (values.repo ?? process.env.REPO ?? "").trim();
  if (!repo) {
    console.error("usage: patrol-turns.ts --repo OWNER/REPO");
    process.exit(2);
  }

  if (getPatrolMode() === PATROL_OFF) {
    log("`patrol.mode` is off, so this pass started nothing.");
    return;
  }

  // Before the first listing: a pass that waits costs the one `rate_limit` read, which
  // is free, and the next pass (half an hour on) looks again.
  const deferred = deferReason("this patrol pass");
  if (deferred !== undefined) {
    log(deferred);
    return;
  }

  const nodes = openNodes(repo);
  // Read at most once for the whole pass, and only when a node needs it: a pass that stops
  // at every holder asks GitHub nothing.
  let listing: LiveRunListing | undefined;
  const runs = () => (listing ??= listLiveRuns(repo));
  const remembered = rememberingRuns(repo, "finished");
  const tally: Record<Verdict, number> = {
    skipped: 0,
    redispatched: 0,
    escalated: 0,
    "waiting-on-children": 0,
    refused: 0,
    cancelled: 0,
  };
  const order = rotatedForRun(nodes, Number(process.env.GITHUB_RUN_NUMBER ?? 0));
  const unreached = visitUntil(order, deadline, Date.now, (node) => {
    // A launch held for CI that nothing settled. Its own pass and its own records: the
    // turn state machine below never sees it, and it never writes a turn event.
    if (node.pull_request === undefined) {
      try {
        const settled = patrolLaunchGate(repo, node.number, PATROL_ATTEMPT_LIMIT);
        if (settled !== undefined) log(`#${node.number}: launch held for CI: ${settled}`);
      } catch (error) {
        console.error(`[patrol-turns] #${node.number}: launch gate: ${(error as Error).message}`);
      }
    }
    let patrolled: Patrolled | undefined;
    let verdict: Verdict = "skipped";
    try {
      patrolled = readPatrolled(repo, node.number, runs, remembered);
      if (patrolled !== undefined) verdict = patrolNode(repo, node, patrolled, runs);
      tally[verdict] += 1;
    } catch (error) {
      // One node that could not be read is not the pass: the next node may be the one
      // that needed starting, and a patrol that stopped at the first flaky read would
      // never finish a sweep on a large repository.
      console.error(`[patrol-turns] #${node.number}: ${(error as Error).message}`);
    }
    // No turn label and no comment: nothing ever started here, and there is nothing to strip.
    if (turnLabelsWorn(node).length === 0 && node.comments === 0) return;
    // Only a node the pass wrote on is read again.
    if (verdict !== "skipped" && verdict !== "waiting-on-children") {
      try {
        patrolled = readPatrolled(repo, node.number, runs, remembered);
      } catch (error) {
        console.error(`[patrol-turns] #${node.number}: ${(error as Error).message}`);
        return;
      }
    }
    if (patrolled !== undefined) reconcileLabels(repo, node, patrolled, verdict, runs);
  });
  if (unreached > 0) log(`out of time: ${unreached} open node(s) not reached, left for later runs.`);
  try {
    for (const node of closedNodesWearingTurnLabels(repo)) stripClosedNode(node, repo);
  } catch (error) {
    console.error(`[patrol-turns] closed nodes' labels not listed, left for the next pass: ${(error as Error).message}`);
  }
  log(
    `${nodes.length} open node(s): ${tally.skipped} left alone, ` +
      `${tally["waiting-on-children"]} waiting on their children, ` +
      `${tally.redispatched} re-dispatched, ${tally.escalated} escalated, ${tally.refused} refused, ${tally.cancelled} cancelled.`,
  );
}

if (import.meta.main) main();
