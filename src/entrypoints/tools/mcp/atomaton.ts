#!/usr/bin/env bun
/**
 * atoma.ts — MCP server exposing Atomaton orchestration tools.
 *
 * Transport: stdio, via the official @modelcontextprotocol/sdk.
 *
 * Tools:
 *   - launch_sub_agent: Launch Atomaton agents on sub-issues and end the
 *     atomaton session.
 *   - reload_environment: Re-run the project's setup as a workflow step and start
 *     a new run, for the things an agent cannot do to its own environment.
 *
 * Both tools' responses include `_meta.session_ends: true` so the Atoma core
 * can detect that the session should terminate.
 *
 * IMPORTANT: this process's `process.stdout` IS the JSON-RPC transport --
 * never `console.log()` anywhere in this file or in anything it calls
 * in-process (dispatchSubAgent and whatever it imports);
 * always `console.error()` (stderr) for logging.
 */
import { commentOn, deleteComment } from "../../../adapters/github/ops/comment.ts";
import { dispatchSubAgent } from "../lib/dispatch-sub-agent.ts";
import { judgeReopen } from "../lib/reopen-unfinished.ts";
import { refuseCommandLines, withCheckedMentions } from "./lib/github/bodies.ts";
import { acceptedAddressee, addresseeName } from "../../../domain/work/addressee.ts";
import { listComments } from "../../../adapters/github/thread.ts";
import { gateEntries, newGateId, parentBranch, readBranchHead, recordBody } from "../../../adapters/github/launch-gate-thread.ts";
import { listCiRuns } from "../../../adapters/actions/ci-run.ts";
import { startCi } from "../../../adapters/actions/dispatch-targets.ts";
import { gateStanding, type LaunchTask } from "../../../domain/work/launch-gate.ts";
import { holdLaunchForCi, type HoldDeps, type HoldResult } from "../lib/hold-launch.ts";
import { getWorkflowName } from "../../../adapters/runner/config.ts";
import { DEFAULT_CI_WORKFLOW } from "../../../domain/delivery/shipped-workflows.ts";
import { agentResolver, unresolvedAddresseeRefusal } from "../../../adapters/runner/agent-definitions.ts";
import { childCheck } from "../../../adapters/github/parent-issue.ts";
import { LLM_CONTEXT_TAG } from "../../../adapters/github/tags.ts";
import { turnCommentBody, turnHeader } from "../../../adapters/github/turn-comment.ts";
import { endingIdentity, runAgent } from "../lib/turn-identity.ts";
import { postTurnComment, recordEndingComment } from "../../../adapters/github/ending-comment.ts";
import { launchRefusal } from "../lib/launch-readiness.ts";
import { buildMcpTools, defineMcpTool, positiveInt, serveMcpServer, z, type McpToolResult } from "../../../adapters/mcp/mcp-tool.ts";
import { hardenCredentialHolder } from "../lib/harden.ts";
import { refuseWhileHeld } from "../lib/held-writes.ts";
import { dispatchRunner } from "../../../adapters/actions/dispatch.ts";
import { getPatrolMode, getReloadLimit } from "../../../adapters/runner/config.ts";
import { isPrRun, nodeNumber, nodeType, refusePrRun } from "../../../adapters/runner/run-node.ts";
import {
  reloadAccepted,
  reloadRefusal,
  reloadsSoFar,
  resolveReloadLimit,
} from "../../../domain/work/environment-reload.ts";

function log(msg: string): void {
  console.error(`[atomaton-mcp] ${msg}`);
}

// On the trusted OS user: this process holds a credential, and the shell and every
// third-party server run as a different one, so neither can read its environment.
// Within this class it still makes itself unreadable to its peers and drops
// writable directories from its PATH. See `../lib/harden.ts` for what that closes,
// what it costs, and what it deliberately leaves open.
hardenCredentialHolder(log);

const LAUNCH_SUB_AGENT_SCHEMA = z.object({
  tasks: z
    .array(
      z.object({
        // `positiveInt`, not a bare `z.number()`. This was the only numeric
        // argument in the tool tree skipping the helper whose docstring records
        // the production failures that motivated it — models sending `"185"` for
        // 185. Once per atomaton run is where an avoidable rejection costs
        // the most, since the whole plan is in that one call.
        issue: positiveInt("The sub-issue number."),
        agent: z
          .string()
          .min(1)
          .describe(
            "The agent to dispatch (e.g., 'engineer'). A name with no agent definition is refused, and the " +
              "error lists the agents that have one.",
          ),
        reopen_note: z
          .string()
          .min(1)
          .optional()
          .describe(
            "Only for an unfinished sub-issue (returned with `return_to_parent`), and required for one: what has " +
              "changed, and what to continue from. It is opened again, on the same branch, when it is started.",
          ),
      }),
    )
    .min(1, "tasks must be a non-empty list of {issue, agent} objects")
    .describe("List of {issue, agent} pairs to dispatch."),
});

function mcpFail(message: string): never {
  throw new Error(message);
}

function liveHoldDeps(repo: string, parent: number): HoldDeps {
  const workflow = getWorkflowName("ci", DEFAULT_CI_WORKFLOW);
  let head: { value: string | undefined } | undefined;
  return {
    // Read once: the refusal path and the hold must agree on the head they saw.
    branchHead: () => (head ??= { value: readBranchHead(repo, parentBranch(parent)) }).value,
    runs: () => listCiRuns(repo, workflow),
    workflow,
    standing: () => gateStanding(gateEntries(listComments(repo, parent))),
    writeRecord: (record) => {
      const sentence = `Launch held until CI is green on \`${record.sha.slice(0, 7)}\`, the head of the branch the children are cut from.`;
      if (!commentOn(repo, parent, recordBody(record, sentence))) {
        throw new Error(`could not write the launch record on #${parent}`);
      }
    },
    startCi: (sha) => startCi(repo, workflow, sha, parentBranch(parent)),
    newId: newGateId,
  };
}

/**
 * Holds the launch for CI when its branch needs it, ending the session; returns the tool's
 * result when it did, and `undefined` when the children start now as they always did.
 *
 * Refused whole, never partly, whenever the hold applies: a plan with a bad member that
 * dispatched its good ones would hand a possibly red head to them.
 */
function holdOrStart(
  parent: number,
  repo: string,
  tasks: z.infer<typeof LAUNCH_SUB_AGENT_SCHEMA>["tasks"],
  errors: string[],
  resolveAgent: ReturnType<typeof agentResolver>,
): McpToolResult | undefined {
  const deps = liveHoldDeps(repo, parent);
  let branchExists: boolean;
  try {
    branchExists = deps.branchHead() !== undefined;
  } catch (e) {
    // A dispatch cannot be taken back, so a branch that cannot be read is not one that is absent.
    mcpFail(`nothing was dispatched: ${(e as Error).message}. Try again.`);
  }
  if (!branchExists) return undefined;
  if (errors.length > 0) {
    mcpFail(`Nothing was dispatched: this launch waits for CI, and a plan with a bad member is refused whole. ${errors.join("; ")}`);
  }

  const named: LaunchTask[] = [];
  for (const { issue, agent, reopen_note: reopenNote } of tasks) {
    const resolution = resolveAgent(agent);
    const refusal = unresolvedAddresseeRefusal(resolution);
    if (refusal) mcpFail(`Nothing was dispatched: #${issue}/${agent}: ${refusal} Pass one of those as \`agent\`.`);
    const addressee = acceptedAddressee(resolution);
    if (addressee === undefined) mcpFail(`Nothing was dispatched: agent must be a valid lowercase agent name, got: ${agent}`);
    named.push({ issue, agent: addresseeName(addressee), ...(reopenNote !== undefined ? { reopenNote } : {}) });
  }

  let result: HoldResult;
  try {
    result = holdLaunchForCi(named, runAgent(), deps);
  } catch (e) {
    mcpFail(`Nothing was dispatched: ${(e as Error).message}. Try again.`);
  }
  if (!result.held) return undefined;

  const list = named.map((task) => `- #${task.issue}→${task.agent}`);
  const bodyLines = [
    ...turnHeader({ ended: "waiting", audience: "person", agent: runAgent(), ...endingIdentity() }),
    `Atomaton: Launch held until CI is green on \`${result.sha.slice(0, 7)}\`:`,
    ...list,
    // The launch job does not run for a project's own CI, on a private repository where the
    // branch-head lookup is unavailable, or when two parents share a head. Those are settled
    // only by the patrol, so with it off the hold would stall with nothing saying so.
    ...(getPatrolMode() === "off"
      ? ["", "The patrol is off. If the children have not started after CI has finished, call `launch_sub_agent` again."]
      : []),
  ];
  postTurnComment({ number: String(parent), body: bodyLines.join("\n"), sessionEnds: true });
  return {
    text: JSON.stringify({
      held: true,
      sha: result.sha,
      tasks: named,
      ...(result.ciRefusal !== undefined ? { ciRefusal: result.ciRefusal } : {}),
      note:
        "No child was started. CI runs on the pushed head of your branch; the children start when it is green, " +
        "and if it is red you are started again with what failed. Work that is not pushed is not tested. " +
        "This session ends here." +
        (getPatrolMode() === "off"
          ? " The patrol is off: if CI finishes and no child starts, call launch_sub_agent again."
          : "") +
        (result.ciRefusal !== undefined
          ? ` CI could not be started now (${result.ciRefusal}); the patrol will start it again.`
          : ""),
    }),
    meta: { session_ends: true },
  };
}

function handleLaunchSubAgent(args: z.infer<typeof LAUNCH_SUB_AGENT_SCHEMA>): McpToolResult {
  const validTasks = args.tasks.map((task) => {
    if (task.reopen_note === undefined) return task;
    // The note is posted on the sub-issue, where a command line would start somebody.
    refuseCommandLines(task.reopen_note, "reopen_note", "Name the agent in `agent` instead.");
    return { ...task, reopen_note: withCheckedMentions(task.reopen_note) };
  });

  log(`Dispatching ${validTasks.length} sub-issue(s): ${JSON.stringify(validTasks)}`);

  // A pull request run does not decompose work. It reviews or fixes one pull
  // request, and the node it sits on is that pull request -- so there is no parent
  // issue for a sub-issue to hang under. Dispatching from it created sub-issues
  // under a node that was never decomposing anything, and left the pull request's
  // `atomaton/in-progress` guard held by a chain that had moved to a different
  // node entirely.
  //
  // Decomposition belongs to an issue run; the refusal names the routes a pull
  // request run has.
  if (isPrRun()) {
    refusePrRun(
      "launch_sub_agent",
      "Use create_pr to hand this pull request to a reviewer, or merge_pr to merge it once its review passes.",
    );
  }

  // The atomaton's OWN current issue (the parent, from the sub-issues'
  // point of view). This run is an issue run — the refusal above turns a pull
  // request run away first — so the node is the issue the sub-issues hang under.
  const parentIssue = nodeNumber();
  const notify = (process.env.NOTIFY ?? "").trim();
  const repo = process.env.GITHUB_REPOSITORY ?? "";

  // A parent that has finished does not start a child (#1283).
  //
  // The child is open and linkable, so nothing on it says the parent is done; the
  // parent's own thread does. Palm #142 accepted its children's work and concluded,
  // and a later run on it launched an unlaunched child (#144): the child then ran
  // behind the acceptance, and its close ran the aggregation gate again on a parent
  // that had nothing left to accept. See `../lib/launch-readiness.ts` for the two
  // facts that answer it and why an aggregation marker alone is not one of them.
  //
  // Checked HERE, before the tasks, because the refusal is about the node this run
  // sits on rather than about what it was handed. Every read it makes that fails is a
  // refusal: a dispatch that should not have happened cannot be called back, while one
  // that was refused can be made again on the next turn.
  //
  // Skipped when this run does not know its own number, the same way the parent-link
  // check below is: an absent node is not a parent that has concluded.
  if (parentIssue !== undefined) {
    const refusal = launchRefusal(repo, parentIssue);
    if (refusal) mcpFail(refusal);
  }

  const dispatched: string[] = [];
  const errors: string[] = [];

  // Every task must name an issue that is actually UNDER this one.
  //
  // `launch_sub_agent` used to dispatch whatever number it was handed, and the
  // dispatch comment says "sub-task" whatever the truth is — so a number that was
  // never a child of this issue was announced as one, counted as one, and waited on
  // as one: the parent's aggregation then waited for a child GitHub does not record
  // it as having. Every sub-issue closed and the parent still never woke (#29).
  //
  // Also catches the converse, which is the louder half: an issue that is a child of
  // SOME OTHER issue would be pulled into this subtree by a dispatch it does not
  // belong to.
  //
  // Checked here rather than in `dispatchSubAgent`, because it needs to know WHICH
  // node this run is on — and that is this run's own node number (`run-node.ts`),
  // not something `dispatchSubAgent` can see. It reads the parent rather than a
  // label: GitHub's sub-issue link is the edge the aggregation counts, so it is
  // the edge this has to agree with (`adapters/github/parent-issue.ts`).
  //
  // Skipped entirely when this run does not know its own number: an absent node is
  // not a parent of zero, and refusing every dispatch on a run whose environment is
  // broken would replace a wrong dispatch with no dispatch at all.
  const parentNum = parentIssue ?? 0;
  const unrelated: string[] = [];
  const related = parentNum === 0 ? validTasks : validTasks.filter(({ issue }) => {
    const checked = childCheck(repo, issue, parentNum);
    if (checked.child) return true;
    if (checked.unreadable) {
      // A parent that could not be read is not a parent that is absent. Dispatching
      // on a guess would be the defect this check exists for, so it is refused and
      // the atomaton is told why — it can retry, or create the link first.
      errors.push(`#${issue}: could not read its parent (${checked.what}), so nothing was dispatched onto it`);
      return false;
    }
    unrelated.push(`#${issue} (${checked.what})`);
    return false;
  });
  if (unrelated.length) {
    // Named individually and together, because the atomaton has to act on each one
    // and the shape of the mistake is what tells it what to do: create the link, or
    // stop treating the number as its own.
    errors.push(
      `not a child of #${parentIssue ?? "(unknown)"}, so nothing was dispatched onto: ${unrelated.join(", ")}. ` +
        "A sub-agent runs on a sub-issue, and the aggregation that wakes this issue counts GitHub's " +
        "sub-issue links — an issue not linked under this one is never counted, so a dispatch onto " +
        "it would leave this issue waiting forever. `create_sub_issue` links a child under the issue its " +
        "run is on, so create it from a run on this issue.",
    );
  }

  // An unfinished child is opened only with a note, and only once what it needs allows it.
  // Judged before the hold, so a plan with such a member is refused whole like any other.
  const tasks = related.filter(({ issue, reopen_note: note }) => {
    try {
      const judged = judgeReopen(repo, issue, note);
      if (judged.kind !== "refused") return true;
      errors.push(`#${issue}: ${judged.why}`);
    } catch (e) {
      errors.push(`#${issue}: ${(e as Error).message}, so nothing was dispatched onto it`);
    }
    return false;
  });

  // One resolver for the whole call: every task's `agent` is a name the model wrote,
  // and it becomes a destination here or not at all. A task that is refused does not
  // stop the rest — each is dispatched on its own line, and a batch half launched is
  // reported as what actually ran.
  const resolveAgent = agentResolver();

  // Children are cut from the head of this issue's branch, so a red head is handed to
  // all of them. CI on that head must be green first: see `../lib/hold-launch.ts` for when
  // the launch starts now and when it is held, and `machinery/launch-gate.ts` for what
  // runs when CI ends. Held means NOTHING is dispatched here and the run ends.
  if (parentIssue !== undefined) {
    const held = holdOrStart(parentIssue, repo, tasks, errors, resolveAgent);
    if (held) return held;
  }

  for (const { issue, agent, reopen_note: reopenNote } of tasks) {
    try {
      const resolution = resolveAgent(agent);
      const refusal = unresolvedAddresseeRefusal(resolution);
      if (refusal) throw new Error(`${refusal} Pass one of those as \`agent\`.`);
      const addressee = acceptedAddressee(resolution);
      if (addressee === undefined) throw new Error(`agent must be a valid lowercase agent name, got: ${agent}`);
      const { alreadyStarted } = dispatchSubAgent(issue, addressee, notify, undefined, reopenNote);
      dispatched.push(alreadyStarted ? `#${issue} (already started; ${agent} was not started again)` : `#${issue}→${agent}`);
    } catch (e) {
      const message = (e as Error).message ?? String(e);
      log(`dispatchSubAgent failed for #${issue}: ${message}`);
      errors.push(`#${issue}/${agent}: ${message}`);
    }
  }

  // One comment on the PARENT issue, and only when something was dispatched: the
  // machine's list of what it started.
  //
  // It used to fold the run's own report in behind a `<details>`, which is what the
  // `summary` argument carried. That argument is gone (#15): a report belongs in the
  // message the run ends with, and an argument of a call that starts work is not
  // where a reader should have to look for one. The trade-off was decided and is
  // recorded on #15 -- a run that ends on a complete dispatch leaves this list as its
  // footprint, and the sub-issues' titles and `tasks` say what was divided.
  //
  // Posted even on a partial dispatch: the session stays open there, and the agent
  // writes its report on the next turn.
  //
  // NOT posted when nothing was dispatched (#231). The tool refuses below and the
  // session stays open, so the report still reaches the thread -- as the agent's own
  // result comment on the next turn. Posted here it landed BEFORE that comment, as a
  // summary with no dispatch line above it, and read as a conclusion the next comment
  // then contradicted.
  // The session ends only when every task was dispatched -- see below. Written here
  // because the `waiting` tag means exactly that: the run is over and a child carries
  // it. A partial dispatch keeps the session OPEN, so it is not waiting and must not
  // carry the tag.
  const complete = errors.length === 0;
  if (parentIssue && dispatched.length) {
    // The ending goes on through `turnHeader`, and only when the session really ends.
    // `launch_sub_agent` ends the session on a COMPLETE dispatch and posts no result
    // comment then, so without `waiting` the node's last event reverts to the `asked`
    // that started the run — and the aggregation gate reads that as a request nobody
    // took up, refusing to re-invoke the parent with `parent-busy`. `waiting` says the
    // request was taken up and the next work is on a child. See `domain/work/thread.ts`.
    //
    // A partial dispatch keeps the session OPEN, so it is not waiting and must not carry
    // the tag, which is why the header is built from `complete` and the tags are not
    // baked into the body below.
    //
    // The agent goes on with the ending (#354): this comment is the only footprint a
    // parked run leaves, and the aggregation that collects the park reads the parent's
    // agent off this thread. Without it, a parent whose run was started by a manual
    // `workflow_dispatch` — a route that writes no dispatch marker — had no name to
    // re-invoke.
    const bodyLines = complete
      ? turnHeader({ ended: "waiting", audience: "person", agent: runAgent(), ...endingIdentity() })
      : [LLM_CONTEXT_TAG.write("exclude")];
    if (dispatched.length) {
      bodyLines.push("Atomaton: Launched sub-agent(s):", ...dispatched.map((d) => `- ${d}`));
    }
    // Posted and recorded through the one helper. `complete` is also whether the
    // session ends here: a partial dispatch keeps it open, and a run that goes on
    // must not leave a comment behind for the machinery to append the footer onto.
    postTurnComment({ number: String(parentIssue!), body: bodyLines.join("\n"), sessionEnds: complete });
  }

  if (errors.length && !dispatched.length) {
    mcpFail(`All dispatches failed: ${errors.join("; ")}`);
  }

  // The session ends only when every task was dispatched.
  //
  // A partial failure used to end it too, mentioning the failures in prose. By
  // this tool's own contract the atomaton is re-invoked when ALL sub-issues
  // are closed — and a sub-issue nobody was dispatched onto is never closed, so
  // the parent waited forever. The atomaton is the one caller that can still
  // fix a partial dispatch, and it was the one being told to stop.
  //
  // `complete` is computed above, beside the `waiting` tag it also decides.

  // Structured, because the prose was wrong in both directions. "Agents will be
  // dispatched automatically" described neither group: the successful ones were
  // dispatched synchronously, in the loop above, and the failed ones never will
  // be. "Dispatch comments posted for N sub-issue(s)" described the comment
  // rather than the dispatch, which is the part the reader cares about.
  return {
    text: JSON.stringify({
      dispatched,
      failed: errors,
      complete,
      note: complete
        ? "Every sub-agent is running. This session ends here, and resumes when all sub-issues are closed."
        : "Some sub-agents were NOT dispatched, and nothing will retry them. This session stays open: " +
          "re-dispatch the failures with launch_sub_agent, or the parent waits forever for sub-issues " +
          "nobody is working on.",
    }),
    meta: complete ? { session_ends: true } : {},
  };
}

const RELOAD_ENVIRONMENT_SCHEMA = z.object({
  reason: z
    .string()
    .min(1)
    .describe(
      "What you need the environment to have that it does not, in one sentence. Recorded on the issue so a " +
        "person reading it later can see why the run restarted.",
    ),
});

/**
 * Take back the reload's hand-off comment when the dispatch did not happen (#1045).
 *
 * The comment is posted before the dispatch because it IS the ask the new run claims and
 * the probe the answers-request check reads — a dispatch with no ask to name is refused,
 * not sent. So a dispatch that never happened has to remove it: the comment says the
 * environment is being rebuilt and this agent restarted, and no run is coming to make
 * either true. The same shape `create_pr` uses for a refused validation
 * (`pr-write.ts`'s failure path): the wait comes down, then the tool result says what
 * happened.
 *
 * `{owner}/{repo}` is gh's own placeholder for the repository this process runs in — the
 * same spelling `adapters/actions/dispatch.ts` uses for the marker it takes back. A delete
 * that fails is logged and not raised: the tool result already tells the agent the restart
 * is not coming, and the leftover comment costs the thread's tidiness rather than the run.
 */
function takeBackReloadHandOff(commentId: string | undefined, number: number | string): void {
  // No id: the post itself failed, so there is nothing on the thread to take back.
  if (!commentId) return;
  const removed = deleteComment(undefined, commentId);
  if (removed.code !== 0) {
    log(
      `could not take the reload hand-off #${commentId} back from #${number}, so a comment there claims a restart ` +
        `that is not coming: ${removed.stderr.trim() || `gh exited ${removed.code}`}`,
    );
  }
}

/**
 * Re-run the project's setup and start a new run.
 *
 * The decision half is `domain/work/environment-reload.ts`. Here is the I/O: read the
 * tally this run arrived with, refuse or dispatch, and say which on the issue.
 *
 * Refusing is a tool ERROR rather than a session end, and that is the point. The
 * agent keeps its turn and can switch to reporting what it found, which is the
 * useful thing left to do. A run that died here would take the reason with it.
 */
function handleReloadEnvironment(args: z.infer<typeof RELOAD_ENVIRONMENT_SCHEMA>): McpToolResult {
  const number = nodeNumber();
  const agent = (process.env.AGENT ?? "").trim();
  if (!number || !agent) {
    mcpFail("Cannot reload: this run does not know its own node number or agent name.");
  }

  const limit = resolveReloadLimit(getReloadLimit());
  const soFar = reloadsSoFar(process.env.ATOMATON_RELOAD_COUNT);
  const refusal = reloadRefusal(soFar, limit);
  if (refusal) {
    log(`reload refused: ${soFar}/${limit}`);
    // `mcpFail` throws, and the wrapper turns that into `isError: true` -- which is
    // what keeps the agent's turn. Returning text would read as a successful
    // reload, and returning `session_ends` would end the run with the reason inside
    // it. Neither leaves the agent able to report.
    mcpFail(refusal);
  }

  const next = soFar + 1;
  // Posted before the dispatch, and addressed to a person reading the issue later: the
  // agent about to be started is told the same thing by the tool result, and this run's
  // session ends here.
  //
  // `handoff`, not `waiting`: the new run is on THIS node and continues this turn — the
  // dispatch carries the comment as its claim, which is the same fact in the thread's
  // terms. A comment with no ending would leave the node's last event as the `asked`
  // this run is fulfilling, which is indistinguishable from a request nobody took up.
  // See `turn-comment.ts` for why the ending is a required argument.
  // Posted through the one helper, and recorded only once the dispatch has
  // actually succeeded: whether this call ends the session is known after
  // `dispatchRunner` answers, not before — a comment recorded as this run's
  // ending while the reload then failed to dispatch would put the result footer
  // on a comment claiming a restart that never happened.
  const endingCommentId = postTurnComment({
    number: String(number),
    body: turnCommentBody({
      ended: "handoff",
      audience: "person",
      body:
        `Atomaton: rebuilding the environment and restarting \`${agent}\` ` +
        `(reload ${next} of ${limit}). Reason: ${args.reason}`,
      ...endingIdentity(),
    }),
  });
  // The reload ANSWERS a request — the hand-off comment above, which this run put there
  // moments ago — so the dispatch carries it as a claim rather than as a loose ask
  // (#1230). The comment is the turn's identity twice: the next run claims it, and the
  // ending this run records is its footer. No id means the post failed, and there is
  // nothing to answer or to claim.
  const handOffId = Number(endingCommentId);
  if (!Number.isInteger(handOffId) || handOffId <= 0) {
    mcpFail(
      "Could not dispatch the new run: the hand-off comment this restart is recorded on was not posted, " +
        "so nothing was rebuilt. Report what you found rather than retrying.",
    );
  }
  let unreadable = "";
  const outcome = dispatchRunner({
    onUnreadable: (why) => {
      unreadable = why;
    },
    context: `${agent} was to be restarted on #${number} after an environment rebuild`,
    agent,
    type: nodeType() ?? "issue",
    number,
    notify: (process.env.NOTIFY ?? "").trim(),
    reloadCount: next,
    // The same turn, continued: the handoff comment above is both the ask the next
    // run claims (the claim's own comment, and the identity the ending closes) and the
    // freshness probe (`freshnessProbeId`), which is how the claim is verified against a
    // read that has caught up with it. Without the probe, read-after-write lag would
    // show the command that started this run and refuse the restart it is itself.
    claim: { kind: "comment", id: handOffId },
    freshnessProbeId: handOffId,
    log,
  });
  if (outcome === "refused-closed") {
    // Closed underneath this run -- merged, or closed by a person while it worked.
    // A rebuild is not worth restarting into, and the agent is told why rather than
    // being sent to read a workflow log that contains no error.
    takeBackReloadHandOff(endingCommentId, number);
    mcpFail(
      `#${number} is no longer open, so the environment was not rebuilt and nothing was restarted. ` +
        "Report what you found rather than retrying.",
    );
  }
  if (outcome === "refused-unreadable") {
    takeBackReloadHandOff(endingCommentId, number);
    mcpFail(
      `The state of #${number} could not be read (${unreadable}), so the environment was not rebuilt and nothing was restarted. ` +
        "This does not mean it is closed. No reload was used up: call reload_environment again after a while.",
    );
  }
  if (outcome !== "dispatched") {
    // The hand-off above says a rebuild is happening and this agent will continue; nothing
    // was started, so no run will ever claim it (#1045). Taking it back is the same shape
    // `create_pr` uses for a refused validation (`pr-write.ts`): delete the wait, then say
    // what happened. Left standing it is a thread claiming a restart that is not coming,
    // and the comment is the ask the next run would have been dispatched for.
    takeBackReloadHandOff(endingCommentId, number);
    mcpFail(
      "Could not dispatch the new run; the environment was not rebuilt. See the workflow log. " +
        "Report what you found rather than retrying.",
    );
  }

  recordEndingComment(endingCommentId, String(number));
  return { text: reloadAccepted(next, limit), meta: { session_ends: true } };
}

const { tools: TOOLS, dispatch: rawDispatch } = buildMcpTools([
  defineMcpTool({
    name: "launch_sub_agent",
    description:
      "Dispatch Atomaton agents onto sub-issues and immediately end the atomaton session. " +
      "Call this ONCE after creating all sub-issues via GitHub MCP. " +
      "Children are cut from the pushed head of your branch, so CI runs on that head first: if it " +
      "has no green run the call records the launch and ENDS YOUR RUN without starting anything; the " +
      "children start when CI is green, and if it is red you are started again with the failed jobs " +
      "and log tails to fix on your branch before calling this again. Work you have not pushed is not " +
      "tested, so `commit_and_push` before calling. A branch that does not exist yet launches at once. " +
      "Each sub-issue can be assigned a different agent. " +
      "Each sub-issue's body is the hand-off: write there how the work divides among its siblings, " +
      "any interface they share, and what has already been decided — the child starts from its own " +
      "issue's thread, not from this one's. " +
      "It carries no report: the comment this call posts on the issue you are on is the record of " +
      "what was dispatched, and the session ends when every dispatch succeeds. " +
      "The atomaton will be automatically re-invoked when ALL sub-issues are closed. " +
      "An unfinished sub-issue is launched here too, with `reopen_note`: refused while the issue it needs is " +
      "open, or while the pull request that completed it is not in your branch (`merge_base_into_branch` first). " +
      "If that issue was closed without being completed, say in `reopen_note` what to do instead.",
    schema: LAUNCH_SUB_AGENT_SCHEMA,
    handler: handleLaunchSubAgent,
    // `summary` was retired (#15). A run restored from an older session still holds
    // the call it was about to make, and the strict schema turns that into an error —
    // so the error has to say what became of the text, not merely that the key is
    // unknown.
    guidance: (args) =>
      "summary" in args
        ? "`summary` is no longer an argument of launch_sub_agent: this call carries the dispatch " +
          "and nothing else, and the comment it posts on this issue is the record. Call it again " +
          "without `summary`; put anything the next run needs in the sub-issues' bodies."
        : undefined,
  }),
  defineMcpTool({
    name: "reload_environment",
    description:
      "Rebuild this project's environment and restart your run. Use it when something you need is missing " +
      "and you cannot install it yourself: a system package (you have no sudo), a globally installed CLI, or " +
      "a work tree you broke. YOUR SESSION ENDS IMMEDIATELY and a new run starts, so finish anything you were " +
      "part-way through first -- commit what is worth keeping and leave notes in /tmp/atomaton-workspace, which " +
      "survives into the next run. " +
      "What it does: re-runs the environment setup as workflow steps: `environment.setup_commands` against the " +
      "CURRENT work tree, without sudo. So a dependency you added to package.json, Cargo.toml or requirements.txt gets installed by " +
      "the project's own trusted command -- you do not edit that command, and cannot. " +
      "What it does NOT do: install a system package the setup does not already ask for. Those commands come " +
      "from the default branch, so a package you decided you need is not in them yet; add it to " +
      "`environment.system_commands` in .github/atomaton/config.yaml, say so in your report, and a person merges " +
      "it. Reloading first will hand you the same environment back and cost a run. " +
      "There is a limit on how many times one piece of work may do this, because each reload starts a new run " +
      "and resets the run's time budget. The tool tells you where you stand.",
    schema: RELOAD_ENVIRONMENT_SCHEMA,
    handler: handleReloadEnvironment,
  }),
]);

const dispatch = refuseWhileHeld(rawDispatch, []);

async function main(): Promise<void> {
  log("Starting atomaton-mcp-server (stdio transport)");
  await serveMcpServer({ name: "atomaton-mcp-server", version: "1.0.0", tools: TOOLS, dispatch, log });
}

if (import.meta.main) void main();
