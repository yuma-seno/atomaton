/**
 * issues.ts — the issue-tree family: filing an issue under the one this run is working
 * on (or as a root), reading an issue, its children and its comments, and closing one.
 *
 * `closeParentAndReport` is here rather than beside the merge that calls it because its
 * other caller is `closeIssue`: a merge's last act is an issue close, and an issue close
 * whose author must be asked instead of closed is the same handoff. Beside
 * `closeIssueAndDispatch` it is one story; in `merge.ts` the two files would have to
 * import each other.
 */

import { gh, ghGraphql } from "../../../../../adapters/github/gh.ts";
import { getLabel, loadConfig } from "../../../../../adapters/runner/config.ts";
import { resolveNotify } from "../../../../../adapters/github/notify.ts";
import { describeGateResult, dispatchOrchestratorIfSubIssueReady, needsAttention, type DispatchGateResult } from "../../../../../adapters/aggregation.ts";
import { logOp } from "../../../../../adapters/runner/ops-log.ts";
import { conclusionComment } from "../../../../../domain/work/close-request.ts";
import { readTargetState } from "../../../../../adapters/github/target-state.ts";
import { remainingIssueBranches } from "../../../../../adapters/github/remaining-branches.ts";
import { turnCommentBody } from "../../../../../adapters/github/turn-comment.ts";
import { DEFECT_TAG, PARENT_ISSUE_TAG, WAITING_ISSUE_TAG, withoutTags } from "../../../../../adapters/github/tags.ts";
import { endingIdentity } from "../../../lib/turn-identity.ts";
import { actorOfIsBot } from "../../../../../adapters/github/actor.ts";
import type { GhIssueAuthor } from "../../../../../adapters/github/wire-types.ts";
import { positiveInt, z } from "../../../../../adapters/mcp/mcp-tool.ts";
import { capText, MIN_COMMENT_BUDGET, TOOL_OUTPUT_BUDGET } from "../../../../../shared/tool-output.ts";
import { isPrRun, nodeNumber, refusePrRun } from "../../../../../adapters/runner/run-node.ts";
import { issueLinks } from "../../../../../adapters/github/issue-links.ts";
import { startedAtOf } from "../../../../../adapters/github/link-history.ts";
import { childCheck, parentIssueOf } from "../../../../../adapters/github/parent-issue.ts";
import { wasLaunchedOn } from "../../../../../adapters/github/thread.ts";
import { commentCount, readComments } from "../../../../../adapters/github/issue-comments.ts";
import { reportSubIssueToParent } from "../../../../../adapters/github/sub-issue-report.ts";
import type { LinkedChild, LinkedIssue } from "../../../../../domain/work/issue-links.ts";
import { readCommentBody } from "../../../../../domain/work/comment-body.ts";
import { commentOnDetailed } from "../../../../../adapters/github/comments.ts";
import { findOpenIssueWithDefect, findOpenIssueWithTitle } from "../../../../../adapters/github/duplicate-issue.ts";
import { getAgentIssueLauncher } from "../../../../../adapters/runner/config.ts";
import { readPullRequest } from "../../../../../adapters/github/pull-request.ts";
import { mostRecentAgentOn } from "../../../../../adapters/github/agent-on-issue.ts";
import { dispatchAgentOnFiledIssue, dispatchAgentOnOwnerReport, filedIssueStartNote } from "../../../../../adapters/actions/dispatch-targets.ts";
import type { DispatchOutcome } from "../../../../../adapters/actions/dispatch.ts";
import { readFileSync } from "node:fs";
import { posix } from "node:path";
import { isOverwrittenByUpdate } from "../../../../../domain/machinery/machinery-code.ts";
import { UPSTREAM_REPOSITORY } from "../../../../machinery/lib/release-files.ts";
import { applyTurnLabels } from "../../../../machinery/lib/turn-labels.ts";
import { defectKeyText, NON_SERVER_SOURCES, reportedFromLine, type DefectKey, type ReportingRun } from "../../../../../domain/work/filed-issue.ts";
import { toolDefaults } from "../../../../../domain/machinery/shipped-servers.ts";
import { DEFAULTS_FILE, MACHINERY_ROOT_VAR, RELEASE_MANIFEST } from "../../../../../domain/machinery/machinery-layout.ts";
import { machineryPath, machineryRoot } from "../../../../../adapters/runner/machinery.ts";
import { log, REPO, mcpFail, ghJsonOrThrow, filterCount, resolveIssueId, ISSUE_NUMBER_ARG, ISSUE_NUMBER_ARG_SCHEMA, ISSUE_CONTEXT_NUMBER_ARG_SCHEMA, ISSUE_COMMENTS_SCHEMA, issueContextNumber, ISSUE_ARGS_SCHEMA, ROOT_ISSUE_ARGS_SCHEMA, REPORT_TO_OWNER_SCHEMA, LIST_ISSUES_SCHEMA } from "./plumbing.ts";
import { notifyTagPrefix, refuseCommandLines, withCheckedMentions } from "./bodies.ts";

/**
 * The body of an issue an agent wrote, with the four checks both creating tools apply.
 *
 * One function, so `create_sub_issue` and `create_root_issue` cannot come to disagree
 * about what an agent may write into an issue body: an issue needs a body at all, and
 * `why` says what that body is for in the tool's own words; an issue body is read for a
 * command by `resolve-entry-agent.ts` when the issue is opened, so a command on a line
 * of its own would start a run nobody asked for; the notify tag decides who is told
 * about the work, so the run being reported on may not write one; and a mention has to
 * be checked before GitHub notifies a stranger.
 *
 * `instead` names the route the writer meant, and differs between the two: a child is
 * started with `launch_sub_agent`, and a root issue is not dispatched by an agent at all.
 *
 * The empty body is refused here rather than by `ISSUE_ARGS_SCHEMA`, where `body` could
 * be required outright: a schema refusal is answered before the handler, so a
 * `create_sub_issue` on a pull request run -- which has no body and is decomposing
 * nothing -- would be told its body is missing instead of being pointed at
 * `create_root_issue`. The refusal that names another tool is the one that run needs.
 */
function checkedIssueBody(body: string, instead: string, why: string): string {
  // Refused before anything is created, so the same call made complete is all it takes.
  // A child filed with only a title is the expensive case: it is linked under the
  // parent, no agent is ever started on it, and the parent's aggregation waits on a
  // child nobody will close (#960).
  if (body.trim() === "") {
    mcpFail(
      "An issue needs a body, and nothing was created: " +
        why +
        " Write the work into `body` and make the call again with the complete issue.",
    );
  }
  refuseCommandLines(body, "issue body", instead);
  return notifyTagPrefix(body, "Issue") + withCheckedMentions(body);
}

/**
 * The two turn labels, refused on both creating tools once the caller wrote one itself.
 *
 * `atomaton/in-progress` and `atomaton/waiting-for-person` are not vocabulary: they are
 * the two halves of one state, moved as a pair by `turn-labels.ts` between "a run holds
 * this node's turn" and "the turn came back to a person". They record that a turn
 * HAPPENED on the node, so the one node that cannot carry either is a node created
 * during a turn somewhere else -- which is every issue these two tools create. An
 * agent that applies one by hand writes a turn that never took place, and the
 * machinery reads its own state wrong for as long as that label survives.
 *
 * What an agent hands a person across is prose and the notify tag, both of which are in
 * the body by the time the issue is created; neither is a label.
 *
 * `getLabel` rather than the literal, so a project that renames the labels under
 * `chain.labels` refuses the names it actually uses.
 */
function refuseTurnLabels(labels: readonly string[], what: string): void {
  const turnLabels = [getLabel("in_progress"), getLabel("waiting_for_person"), getLabel("waiting_for_retry")];
  const offending = labels.find((label) => turnLabels.includes(label));
  if (offending === undefined) return;
  mcpFail(
    `${what} may not be created carrying \`${offending}\`. \`${turnLabels[0]}\` and ` +
      `\`${turnLabels[1]}\` are turn labels: the machinery applies them as a pair when a run takes a node's ` +
      "turn and this node has not had one, so a new issue carries neither. Pass no turn label — the " +
      "hand-off to a person is the notify tag already written into the body — and use ordinary " +
      "project labels if this issue needs triaging.",
  );
}

export async function createSubIssue(a: z.infer<typeof ISSUE_ARGS_SCHEMA>): Promise<string> {
  const title = a.title;

  // A pull request run does not create sub-issues. It reviews or fixes one pull
  // request, and the node it sits on is that pull request -- so a sub-issue
  // created here would hang under a node that was never decomposing anything, and
  // the pull request's `atomaton/in-progress` guard would be held by a chain that
  // had moved elsewhere. Decomposition belongs to an issue run.
  //
  // A defect found on a pull request run has a route of its own: `create_root_issue`,
  // which makes no link and holds no guard. Before it existed, a pull request run had
  // nowhere at all to file one. See #192.
  if (isPrRun()) {
    refusePrRun(
      "create_sub_issue",
      "Use create_root_issue to report a defect that is nobody's child, " +
        "create_pr to hand this pull request to a reviewer, or merge_pr to merge it once its review passes.",
    );
  }

  // A sub-issue needs a parent, and the name now says so. This used to create the
  // issue anyway -- with the sub-issue label and no link -- and add a `note` saying
  // nothing would aggregate it: an issue that looked like a child, counted as a
  // sibling, and belonged to no tree. Creating an issue outside the tree is
  // `create_root_issue`'s job, so the by-product is gone rather than reported.
  const parentNum = nodeNumber();
  if (parentNum === undefined) {
    mcpFail(
      "create_sub_issue links its issue under the node this run sits on, and this run " +
        "has no node number in its environment. Use create_root_issue to file an issue that is " +
        "nobody's child.",
    );
  }

  // The route the writer meant is `launch_sub_agent`, which is also what the parent's
  // aggregation waits on.
  const body = checkedIssueBody(
    a.body ?? "",
    "Use `launch_sub_agent` to start an agent on a sub-issue.",
    "A sub-issue's body is the work order the agent started on it is given, so a child " +
      "created without one is a task nobody can pick up.",
  );
  let labels = a.labels ?? [];
  // The caller's own labels, before the sub-issue label is appended: that one is the
  // machinery's and is not a turn, so it is not what this refusal is about.
  refuseTurnLabels(labels, "A sub-issue");

  // The same title check `create_root_issue` makes, for the same reason (#653's rule):
  // two agents decomposing one parent in the same hour filed the same child twice, and
  // the second one is a task no agent will ever be started on while the first already
  // has a run — the parent's aggregation then waits on two children for one piece of
  // work. Asked BEFORE the issue exists, because an issue cannot be un-created.
  //
  // `null` is a search that could not be read, and the issue is filed anyway: losing the
  // child an agent was decomposing is worse than filing it twice, and a refusal here
  // would be a tool failure wearing the duplicate's clothes.
  const duplicate = findOpenIssueWithTitle(REPO, title);
  if (duplicate !== null && duplicate > 0) {
    refuseTakeover(duplicate, parentNum);
    return linkToExisting(duplicate, title, body, { filedBy: "create_sub_issue", start: false });
  }

  const subIssueLabel = getLabel("sub_issue");
  const ensured = gh(
    "label", "create", subIssueLabel,
    "--repo", REPO,
    "--force",
    "--color", "8250df",
    "--description", "Child delivery task managed by Atomaton",
  );
  if (ensured.code) mcpFail(`Failed to ensure sub-issue label '${subIssueLabel}': ${ensured.stderr || ensured.stdout}`);
  if (!labels.includes(subIssueLabel)) labels = [...labels, subIssueLabel];

  const cmd = ["issue", "create", "--repo", REPO, "--title", title, "--body", body];
  for (const l of labels) cmd.push("--label", l);

  const { code, stdout, stderr } = gh(...cmd);
  if (code) mcpFail(stderr || stdout);
  const num = Number(stdout.trim().split("/").pop());
  if (!Number.isFinite(num)) mcpFail(`gh issue create: unexpected output: ${stdout.slice(0, 300)}`);

  // The link IS the record now, and the issue exists by this point and cannot be
  // un-created, so a failure names it: an agent that is told only
  // "create_sub_issue failed" would file it again.
  //
  // This used to be best-effort, logged without a severity word, because the
  // `atomaton:parent` tag in the body was what aggregation read and the link was "the
  // cosmetic half". The tag is gone — it recorded the parent at creation and nothing
  // ever rewrote it, so a person re-parenting a sub-issue in the web UI left two
  // answers in the system. See `adapters/github/parent-issue.ts`.
  //
  // No branch for "no parent to link under": that is refused above, before the issue is
  // created. It used to create one anyway -- with the label and no link -- and add a
  // `note` saying nothing would aggregate it. `create_root_issue` is where an issue
  // that belongs to no tree is made now, so that outcome is asked for rather than
  // arrived at.
  try {
    const pid = await resolveIssueId(parentNum);
    const sid = await resolveIssueId(num);
    ghGraphql(
      "mutation($parent:ID!,$sub:ID!){addSubIssue(input:{issueId:$parent,subIssueId:$sub,replaceParent:false}){issue{number}}}",
      { parent: pid, sub: sid },
    );
    log(`Linked sub-issue #${num} to parent #${parentNum} via official sub-issues API`);
  } catch (e) {
    mcpFail(
      `Issue #${num} was created, but could not be linked under #${parentNum} as a sub-issue: ${e}. ` +
        `Nothing records that edge except the link, so #${num} is currently a root issue and no aggregation ` +
        `will pick it up. Do not create it again — add it under #${parentNum} in the web UI, or retry the link.`,
    );
  }

  logOp("create_sub_issue", { number: num, title, parent: parentNum });
  return JSON.stringify({
    number: num,
    url: stdout.trim(),
    parent: parentNum,
  });
}

/**
 * Refuse to take an existing issue into this run's tree when that would move work that
 * has started or already belongs elsewhere.
 *
 * The parent rule (`effectiveParent`) always honours the machinery's own links, so this
 * tool is the one place that can stop it from stealing a child: a started issue's parent
 * is fixed, and an issue under another parent is not ours to re-parent. Both answers come
 * from the existing readers (`startedAtOf`, `parentIssueOf`), not a second judgement.
 *
 * An unreadable answer refuses too: a guard that lets the move through when it could not
 * look protects nothing.
 */
function refuseTakeover(existing: number, parent: number): void {
  let startedAt: string | undefined;
  try {
    startedAt = startedAtOf(REPO, existing);
  } catch (e) {
    mcpFail(`Could not tell whether #${existing} has been started (${e}), so it was not linked under #${parent}. Try again.`);
  }
  if (startedAt !== undefined) {
    mcpFail(
      `#${existing} carries this title but work has already started on it (${startedAt}), and an issue that ` +
        `has started cannot be linked under #${parent}. Use a different title for a new sub-issue, or leave #${existing} where it is.`,
    );
  }
  const found = parentIssueOf(REPO, existing);
  if (!found.known) {
    mcpFail(`Could not read the parent of #${existing} (${found.why}), so it was not linked under #${parent}. Try again.`);
  }
  if (found.parent !== 0 && found.parent !== parent) {
    mcpFail(
      `#${existing} carries this title but already sits under #${found.parent}, and an issue with another ` +
        `parent cannot be moved under #${parent}. Use a different title for a new sub-issue, or leave #${existing} where it is.`,
    );
  }
}

export const SUB_ISSUE_EDIT_SCHEMA = z.object({
  issue: positiveInt("The sub-issue number."),
  body: z.string().describe("The whole new body, replacing the old one. The title is not changed."),
});

export const SUB_ISSUE_CLOSE_SCHEMA = z.object({
  issue: positiveInt("The sub-issue number."),
  reason: z.string().describe("Why the sub-issue is no longer needed. Posted as a comment on it, because it has no other place to say so."),
});

/**
 * The three refusals `edit_sub_issue_body` and `close_sub_issue` share: the target must be
 * a child of this run's issue, still open, and never launched.
 *
 * Launched is read from the thread (`wasLaunchedOn`), not from the `atomaton/launched`
 * label: only `launch_sub_agent` writes the label, so a child a person started with
 * `/engineer` would pass a label check and have its body rewritten under a running agent.
 * Every read that fails refuses, for the reason `launchRefusal` gives: a refusal can be
 * retried, a rewrite cannot be taken back.
 *
 * Nothing is checked-then-changed atomically: a person can launch the child between this
 * read and the `gh` call that follows, and the window is one `gh` call wide.
 */
function guardUnlaunchedChild(issue: number, doing: string): void {
  const parentNum = nodeNumber();
  if (isPrRun() || parentNum === undefined) {
    mcpFail(
      `#${issue} was not touched: ${doing} is for an issue run that knows its own number, because it acts only ` +
        "on a child of the issue the run is on, and this run is on a pull request or has no node number.",
    );
  }
  const checked = childCheck(REPO, issue, parentNum);
  if (!checked.child) {
    mcpFail(
      checked.unreadable
        ? `Could not read the parent of #${issue} (${checked.what}), so ${doing} did nothing. Try again.`
        : `#${issue} is not a child of #${parentNum} (it is ${checked.what}), so ${doing} did nothing to it.`,
    );
  }
  const state = readTargetState(issue, REPO);
  if (!state.known) mcpFail(`Could not read the state of #${issue} (${state.why}), so ${doing} did nothing. Try again.`);
  if (state.state !== "open") mcpFail(`#${issue} is already closed, so ${doing} did nothing to it.`);
  let launched: boolean;
  try {
    launched = wasLaunchedOn(REPO, issue);
  } catch (e) {
    mcpFail(
      `Could not read the thread of #${issue} (${e}), so it is not known whether an agent was started on it, ` +
        `and ${doing} did nothing. Try again.`,
    );
  }
  if (launched) {
    mcpFail(
      `#${issue} is already launched (its thread holds a dispatch record), so ${doing} did nothing to it. ` +
        `If the plan changed, write it on #${issue}'s thread.`,
    );
  }
}

/**
 * Replace the body of a sub-issue no agent has been started on.
 *
 * The title stays: `create_sub_issue` treats an open issue with the same title as the
 * same issue, so a change big enough to need a new title is a close and a new child.
 * No comment records the edit; GitHub keeps the body's edit history.
 */
export async function editSubIssueBody(a: z.infer<typeof SUB_ISSUE_EDIT_SCHEMA>): Promise<string> {
  guardUnlaunchedChild(a.issue, "edit_sub_issue_body");
  const body = checkedIssueBody(
    a.body,
    "Use `launch_sub_agent` to start an agent on a sub-issue.",
    "A sub-issue's body is the work order the agent started on it is given.",
  );
  const { code, stdout, stderr } = gh("issue", "edit", String(a.issue), "--repo", REPO, "--body", body);
  if (code) mcpFail(stderr || stdout);
  logOp("edit_sub_issue_body", { number: a.issue });
  return JSON.stringify({ number: a.issue, edited: true });
}

/** Close a sub-issue no agent has been started on, as not planned, with the reason as its last comment. */
export async function closeSubIssue(a: z.infer<typeof SUB_ISSUE_CLOSE_SCHEMA>): Promise<string> {
  guardUnlaunchedChild(a.issue, "close_sub_issue");
  if (a.reason.trim() === "") {
    mcpFail(`#${a.issue} was not closed: \`reason\` is empty, and the comment it becomes is the only record of why.`);
  }
  refuseCommandLines(a.reason, "close reason", "Say why in plain prose.");
  const { code, stdout, stderr } = gh(
    "issue", "close", String(a.issue), "--repo", REPO, "--reason", "not planned", "--comment", withCheckedMentions(a.reason),
  );
  if (code) mcpFail(stderr || stdout);
  logOp("close_sub_issue", { number: a.issue });
  return JSON.stringify({ number: a.issue, closed: true, reason: "not planned" });
}

/**
 * Create an issue that is nobody's child.
 *
 * The tree is Issue -> sub-issue -> pull request, and every creating tool above lines
 * its issue up under the run's own. That leaves no route at all for the one kind of
 * issue that belongs to no node: a defect in the machinery itself, which is nobody's
 * child, or a decision somebody has to make before any work exists to decompose. A
 * pull request run -- which refuses `create_sub_issue` because it is not decomposing
 * anything -- is where such a report most often originates, and before this tool it had
 * nowhere to put one.
 *
 * What it deliberately does NOT do:
 *
 *   - no `atomaton/sub-issue` label, and no `gh label create` to provision it. That
 *     label is shown as a sub-issue marker, so a root issue wearing it would display as
 *     a child of a parent it does not have.
 *   - no `addSubIssue` mutation. The absence of a parent is the point, not a failure.
 *
 * Nor is it a by-product of `create_sub_issue` any more. That tool used to make one
 * when the run had no issue number, label and no link included, and warn in a `note`
 * that nothing would aggregate it -- an issue that looked like a child and belonged to
 * no tree. Refusing there and creating here is the same behaviour with the destination
 * named.
 */
export async function createRootIssue(a: z.infer<typeof ROOT_ISSUE_ARGS_SCHEMA>): Promise<string> {
  const title = a.title;
  const labels = a.labels ?? [];

  // `create_root_issue` is allowed on a pull request run, unlike `create_sub_issue`.
  // The reasons for that refusal do not apply here: nothing is linked under the pull
  // request's own node, and holding `atomaton/in-progress` on it is a question about
  // the chain, not about an issue with no parent. What does apply is that a defect in
  // a tool is found while reviewing a pull request more often than anywhere else.
  const body = checkedIssueBody(
    a.body ?? "",
    "A root issue is filed for a person to triage rather than dispatched from here, " +
      "so describe the work in prose.",
    "A root issue's body is what the person triaging it reads, and what an agent started " +
      "on it is given.",
  );

  // Asked for rather than merely not added. A caller passing the label by hand would
  // otherwise get the one outcome this tool exists to make impossible: an issue
  // marked as a parent's child while GitHub holds no edge to that parent.
  const subIssueLabel = getLabel("sub_issue");
  if (labels.includes(subIssueLabel)) {
    mcpFail(
      `create_root_issue creates an issue with no parent, so \`${subIssueLabel}\` -- the label a ` +
        "parent's aggregation counts its children by -- may not be applied to it. Call " +
        "create_sub_issue to file a child under this run's issue, or drop the label.",
    );
  }

  refuseTurnLabels(labels, "A root issue");

  const defectKey = a.defect === null ? undefined : checkedDefectKey(a.defect);
  if (a.path !== null) refuseDeliveredCopy(a.path, title, a.body ?? "");

  // Before anything is created. Two agents finding one defect used to file it twice,
  // and each filing now starts a run — so the duplicate check is what keeps that one
  // defect and one run. `null` is a search that could not be read, and the report is
  // filed anyway: losing a defect an agent found is worse than filing it twice, and a
  // refusal here would be a tool failure wearing the second one's clothes.
  const sameDefect = defectKey === undefined ? 0 : findOpenIssueWithDefect(REPO, defectKey);
  if (sameDefect !== null && sameDefect > 0) {
    // No run: the issue that carries this key has had its own.
    return linkToExisting(sameDefect, title, body, {
      filedBy: "create_root_issue",
      start: false,
      defectKey,
      waiting: a.waiting_issue,
    });
  }

  const duplicate = findOpenIssueWithTitle(REPO, title);
  if (duplicate !== null && duplicate > 0) {
    return linkToExisting(duplicate, title, body, { filedBy: "create_root_issue", start: true, waiting: a.waiting_issue });
  }
  const unchecked = duplicate === null || sameDefect === null;

  // The tag is how the close of this issue finds the one waiting for it
  // (`resume-waiting-issue.ts`). Written only when asked for, so a call without the
  // argument files a body byte-identical to before.
  const keyedBody = defectKey === undefined ? body : `${DEFECT_TAG.write(defectKey)}\n${body}`;
  const filedBody = a.waiting_issue === undefined ? keyedBody : `${keyedBody}\n\n${WAITING_ISSUE_TAG.write(a.waiting_issue)}`;
  const cmd = ["issue", "create", "--repo", REPO, "--title", title, "--body", filedBody];
  for (const l of labels) cmd.push("--label", l);

  const { code, stdout, stderr } = gh(...cmd);
  if (code) mcpFail(stderr || stdout);
  const num = Number(stdout.trim().split("/").pop());
  if (!Number.isFinite(num)) mcpFail(`gh issue create: unexpected output: ${stdout.slice(0, 300)}`);

  const autoStart = startAgentOn(num);

  logOp("create_root_issue", {
    number: num,
    title,
    duplicate_check: unchecked ? "unreadable" : "clear",
    ...(autoStart === undefined ? {} : { auto_started: autoStart }),
  });
  // `root: true` and `parent: null` both say the same thing, because the reader of a
  // result JSON should not have to infer "created as a root" from a missing field --
  // and the one-line note says it in words, since having no parent is what was asked
  // for rather than a link that failed.
  return JSON.stringify({
    number: num,
    url: stdout.trim(),
    parent: null,
    root: true,
    ...(unchecked ? { duplicate_check: "unreadable" as const } : {}),
    ...(autoStart === undefined ? {} : { auto_start: autoStart }),
    note: "Created as a root issue: it has no parent, by design rather than because a link failed.",
  });
}

/**
 * Refuse an issue about a file a release delivered here, and leave the text for upstream.
 *
 * Judged by where the file came from, not by the repository: a project's own workflow is an
 * update-overwritten path too, and filing about it here is its right. So a path is refused
 * only when the release manifest lists it. Upstream itself writes these files' sources, so
 * it files as before. The manifest is read from the machinery tree, which the branch under
 * work cannot edit, and an unreadable one refuses: it cannot be told whose the file is.
 *
 * Nothing is filed in another repository: a person checks upstream's issues and files there.
 */
function refuseDeliveredCopy(given: string, title: string, body: string): void {
  if (REPO === UPSTREAM_REPOSITORY) return;
  // The spellings a run reads a path in: absolute under the checkout or under the machinery
  // tree the tools run from, that tree's variable left unexpanded, `./`, or `file:line`.
  const unexpanded = new RegExp(`^\\$(\\{${MACHINERY_ROOT_VAR}[^}]*\\}|${MACHINERY_ROOT_VAR})/`);
  const bare = posix.normalize(given.replace(/(:\d+)+$/, "").replace(unexpanded, ""));
  const root = machineryRoot();
  const inMachinery = root === undefined ? "" : posix.relative(posix.resolve(root), posix.resolve(bare));
  const base = inMachinery && !inMachinery.startsWith("../") ? posix.resolve(root!) : process.cwd();
  const path = posix.isAbsolute(bare) ? posix.relative(base, bare) : bare;
  if (!isOverwrittenByUpdate(path)) return;

  let manifest: { version?: unknown; files?: unknown };
  try {
    manifest = JSON.parse(readFileSync(machineryPath(RELEASE_MANIFEST), "utf8"));
  } catch (error) {
    mcpFail(`Nothing was filed: ${RELEASE_MANIFEST} could not be read, so whether \`${path}\` is a delivered copy is unknown (${(error as Error).message}).`);
  }
  if (!Array.isArray(manifest.files)) {
    mcpFail(`Nothing was filed: ${RELEASE_MANIFEST} lists no files, so whether \`${path}\` is a delivered copy is unknown.`);
  }
  if (!manifest.files.includes(path)) return;

  // Fenced, so no mention, command line or tag in it acts from this thread; the fence is
  // longer than any the text holds.
  const filing = `Title: ${title}\n\nInstalled version: ${String(manifest.version)}\nPath: ${path}\n\n${withoutTags(body)}`;
  const fence = "`".repeat(Math.max(3, ...(filing.match(/`+/g) ?? []).map((run) => run.length + 1)));
  const comment = [
    `\`${path}\` is a copy a release delivered, so nothing was filed here and the copy is not to be patched.`,
    "",
    `**For a person:** check [${UPSTREAM_REPOSITORY}'s issues](https://github.com/${UPSTREAM_REPOSITORY}/issues?q=is%3Aissue), ` +
      "open and closed, for the same defect. If there is none, file the text below there.",
    "",
    fence,
    filing,
    fence,
  ].join("\n");

  const node = nodeNumber();
  const posted = node !== undefined && commentOnDetailed(REPO, node, comment).ok;
  let unmarked = "this run has no issue or pull request";
  if (node !== undefined) {
    try {
      // No hand-off check: the run is still going, and its own ending makes that one.
      applyTurnLabels("with-person", REPO, String(node), { handoffCheck: false });
      unmarked = "";
    } catch (error) {
      unmarked = (error as Error).message;
    }
  }
  logOp("create_root_issue_refused", { path, posted, marked: unmarked === "" });
  mcpFail(
    `Nothing was filed: \`${path}\` is a copy a release delivered. Do not patch it; stop the work this defect blocks. ` +
      (posted
        ? `The text to file in ${UPSTREAM_REPOSITORY} is now a comment on #${node}. `
        : `The text could NOT be posted as a comment, so put it in your closing message:\n\n${comment}\n\n`) +
      (unmarked && `The waiting-for-person mark could NOT be set (${unmarked}); say so in your closing message. `) +
      `If ${UPSTREAM_REPOSITORY} already has an issue for this (open or closed), give its number in your report. ` +
      "End with no agent call, so the issue waits for a person.",
  );
}

/**
 * The key as written on the issue, refused when `source` is not a name the machinery
 * knows: a free spelling ("bash" for `shell`) would never match the report before it.
 */
function checkedDefectKey(defect: DefectKey): string {
  const known = [
    ...new Set([
      ...Object.keys(toolDefaults(machineryPath(DEFAULTS_FILE)).servers),
      ...Object.keys(loadConfig().tools?.servers ?? {}),
      ...NON_SERVER_SOURCES,
    ]),
  ];
  if (!known.includes(defect.source)) {
    mcpFail(
      `Nothing was filed: \`defect.source\` '${defect.source}' is not a known source. Use one of ` +
        `${known.map((name) => `\`${name}\``).join(", ")}.`,
    );
  }
  return defectKeyText(defect);
}

/** The run this process is, as far as its environment says. */
function reportingRun(): ReportingRun {
  const node = nodeNumber();
  return {
    ...(node === undefined ? {} : { node }),
    runUrl: (process.env.ATOMATON_RUN_URL ?? "").trim(),
    agent: (process.env.AGENT ?? "").trim(),
  };
}

/**
 * The issue that owns the tree this run works in, or why this run is not inside one.
 *
 * The owner is the parent of the run's issue, from an issue run and a pull request run
 * alike. A pull request has nothing under it, so a pull request run's issue is the one it
 * delivers, named in its own body; that issue is the child, and the tree is its parent's.
 */
function treeOwner(node: number): { owner: number } | { problem: string } {
  let issue = node;
  if (isPrRun()) {
    const read = readPullRequest<{ body?: string }>(REPO, node, "body");
    const delivered = read.known ? PARENT_ISSUE_TAG.readProse(read.value.body ?? "") : undefined;
    if (delivered === undefined) {
      return { problem: `pull request #${node} names no issue it delivers, so there is no owner to report to.` };
    }
    issue = delivered;
  }
  const found = parentIssueOf(REPO, issue);
  if (!found.known) return { problem: `${found.why}, so the owner of the tree could not be found.` };
  if (found.parent === 0) {
    return { problem: `#${issue} has no parent: this run's issue owns its tree, so it decides about the defect itself.` };
  }
  return { owner: found.parent };
}

/**
 * Report a defect found in a work tree to the issue that owns the tree, and wake its agent.
 *
 * `create_root_issue` filed these as issues with no parent, which no tree counts and no
 * owner chose: the code belongs to a tree, and what happens to a tree's code is its
 * owner's decision. This writes the report on the owner's thread instead, asks the agent
 * that was on it to take it up, and creates no issue. It starts one run on an agent
 * already running work, never a new kind of one.
 *
 * A run with no owner is refused rather than redirected: a root issue's run IS the owner,
 * and `create_sub_issue` is how it hands a defect to a child.
 */
export async function reportToOwner(a: z.infer<typeof REPORT_TO_OWNER_SCHEMA>): Promise<string> {
  const node = nodeNumber();
  if (node === undefined) {
    mcpFail("report_to_owner finds the owner from the node this run sits on, and this run has no node number in its environment.");
  }
  const body = checkedIssueBody(
    a.body,
    "A report goes on the owner's thread for its agent to read, so describe the defect in prose.",
    "A report is what the owner's agent reads to decide about the defect.",
  );

  const found = treeOwner(node);
  if ("problem" in found) {
    mcpFail(`${found.problem} Use create_sub_issue under this run's issue for work of its own, or create_root_issue for a defect in the tools or the environment.`);
  }
  const owner = found.owner;

  const agent = mostRecentAgentOn(REPO, owner);
  const report: ReportingRun = {
    node,
    runUrl: (process.env.ATOMATON_RUN_URL ?? "").trim(),
    agent: (process.env.AGENT ?? "").trim(),
  };
  if (agent === "") {
    // Nobody to ask, but the report must still reach the thread: a person reads it there.
    const posted = commentOnDetailed(REPO, owner, `A defect was reported from #${node}; no agent is known on this issue to take it up.\n\n---\n\n${withoutTags(body)}`);
    if (!posted.ok) mcpFail(`The report could not be posted on #${owner}: ${(posted.stderr || posted.stdout).trim().slice(0, 300)}`);
    logOp("report_to_owner", { owner, from: node, outcome: "no-agent" });
    return JSON.stringify({ owner, reported: true, auto_start: { outcome: "no-agent" }, note: `The report is on #${owner}, but no agent was found there to start.` });
  }

  const outcome = dispatchAgentOnOwnerReport(REPO, owner, agent, {
    body,
    notify: (process.env.NOTIFY ?? "").trim(),
    report,
  });
  logOp("report_to_owner", { owner, from: node, agent, outcome });
  const note = filedIssueStartNote(outcome, agent);
  return JSON.stringify({
    owner,
    reported: outcome !== "failed",
    created: false,
    auto_start: { agent, outcome, ...(note === "" ? {} : { note }) },
    note: `The report was put on #${owner}'s thread; no issue was created. The owner decides whether to fix it or split it into a child.`,
  });
}

/**
 * What to tell the caller when an open issue already carries this title or defect key.
 *
 * `waiting` moves onto the comment as a tag, on its first line, because the existing
 * issue's body is not this call's to rewrite; `resume-waiting-issue.ts` reads both.
 *
 * The second report is not thrown away. Its body goes onto the issue that already
 * exists, ahead of the run that issue may start, because the run is the reader that
 * would otherwise never see it — and a report an agent took the trouble to write is
 * the one thing this path could lose.
 *
 * The comment says only what happened: the search, the decision not to file, and the
 * body it is posting. It used to end "the run on this issue will read it", written
 * before the dispatch was even attempted and never corrected when the dispatch failed
 * — so a person reading the thread was told about a run that never started (#1054).
 * Whether a run starts is `filedIssueStartNote`'s to say, on the issue, from the
 * attempt's own outcome.
 *
 * The body is stripped of tags where it is re-posted (#972). It is an agent's text,
 * and this comment is the machinery's: a report that quotes the wire form inline — as
 * #969's two did — would otherwise put a `took` marker on the thread in prose, where
 * the guard reads it as a claim and the node reads as an agent's until somebody closes
 * it by hand. `sub-issue-report.ts` gives a report the same treatment, and a fenced
 * sample survives it, which is where a sample usually is.
 *
 * Both creating tools come through here — `create_root_issue`, which files a defect
 * nobody's child, and `create_sub_issue`, which files a child of the run's own issue —
 * because "an open issue already carries this title" is one answer to one question.
 * What differs is only what follows: a root issue starts an agent on itself
 * (`agents.on_agent_issue`), and a sub-issue starts nobody, since a child is dispatched
 * by `launch_sub_agent`. `filedBy` is the tool's name, which the comment names so the
 * reader knows which search found it.
 *
 * `root` and `parent` are absent rather than `true`/`null`: this is an existing issue
 * that may well be somebody's child — the second filing happening under a different
 * parent is exactly how two agents came to file the same child twice — and answering
 * `root: true` or `parent: <this run's issue>` about it would be a claim about a node
 * this tool did not create and did not move.
 *
 * The post is checked here, and a failed one is reported as failed with GitHub's own
 * words. It used to go through `commentOnWithId`, which answers only with a comment id
 * and says nothing when it fails: the id was never used, and the note beside it claimed
 * the report "was put on that issue as a comment" whatever happened. A caller told that
 * had no reason to try again, and the report reached nobody.
 */
function linkToExisting(
  number: number,
  title: string,
  body: string,
  found: { filedBy: string; start: boolean; defectKey?: string; waiting?: number },
): string {
  const same = found.defectKey === undefined ? "this title" : `the defect key \`${found.defectKey}\``;
  const waiting = found.waiting === number ? undefined : found.waiting;
  const origin = reportedFromLine(reportingRun());
  const comment = [
    ...(waiting === undefined ? [] : [WAITING_ISSUE_TAG.write(waiting), `#${waiting} is waiting for this issue.`, ""]),
    `Filed again by an agent, under ${found.defectKey === undefined ? "a title this issue already carries" : same}.`,
    ...(origin === "" ? [] : [origin]),
    "",
    `\`${found.filedBy}\` found this open issue carrying ${same} and opened nothing new —`,
    "a second issue would have been a second run on one report. What the second filing",
    "would have carried is below.",
    "",
    "---",
    "",
    `**${withoutTags(title)}**`,
    ...(body ? ["", withoutTags(body)] : []),
  ].join("\n");
  const posted = commentOnDetailed(REPO, number, comment);
  if (!posted.ok) {
    logOp(`${found.filedBy}_duplicate_link_failed`, { number, title });
  }

  // One attempt, on the issue that will carry the work. `dispatchRunner` refuses when a
  // request is already outstanding there, which is the ordinary case for a defect some
  // earlier filing already started a run on -- and that refusal is reported, not worked
  // around.
  const autoStart = found.start ? startAgentOn(number) : undefined;

  logOp(found.filedBy, {
    number,
    title,
    duplicate_of: number,
    ...(autoStart === undefined ? {} : { auto_started: autoStart }),
  });
  return JSON.stringify({
    number,
    url: `https://github.com/${REPO}/issues/${number}`,
    created: false,
    duplicate_of: number,
    linked: posted.ok,
    ...(autoStart === undefined ? {} : { auto_start: autoStart }),
    note: posted.ok
      ? `#${number} already carries ${same} and is still open, so nothing new was filed: the ` +
        "report was put on that issue as a comment. Do not file it again."
      : `#${number} already carries ${same} and is still open, so nothing new was filed — but the ` +
        `report could NOT be posted on it as a comment (${(posted.stderr || posted.stdout).trim().slice(0, 300) || "gh exited non-zero and said nothing"}), ` +
        "so it reached nobody. Call this again with the same title and body to retry the comment; the " +
        "issue is not filed twice.",
  });
}

/**
 * Start the configured agent on `number`, if `agents.on_agent_issue` asks for one.
 *
 * The dispatch is direct rather than a `/agent` comment, because a comment this
 * process writes carries no event for any workflow to read — see
 * `adapters/actions/dispatch-targets.ts`. It never throws: the issue exists by the
 * time this runs, and a failure to start a run is a fact to report, not a reason to
 * claim the filing failed.
 */
function startAgentOn(
  number: number,
): { agent: string; outcome: DispatchOutcome; note?: string } | undefined {
  const setting = getAgentIssueLauncher();
  if (setting.problem !== undefined) {
    // A value the pull request's own check refuses, which means the config was changed
    // outside one. Said once, where this run's log will carry it: the issue is filed
    // and nothing will start, and this line is the only account of why.
    log(`create_root_issue filed #${number}, but ${setting.problem}, so no agent was started`);
    logOp("auto_start_skipped", { number, problem: setting.problem });
  }
  if (setting.agent === "") return undefined;

  const outcome = dispatchAgentOnFiledIssue(REPO, number, setting.agent, {
    notify: (process.env.NOTIFY ?? "").trim(),
    report: reportingRun(),
  });
  if (outcome !== "dispatched") {
    // Every other outcome has already been said on the issue where it belongs — the
    // refusal notice names the person, and `unconfirmed` is the one a person can retry
    // with `/agent`. Logged rather than thrown, for the reason above.
    log(`create_root_issue filed #${number}, but ${setting.agent} was not started on it (${outcome})`);
  }
  const note = filedIssueStartNote(outcome, setting.agent);
  return { agent: setting.agent, outcome, ...(note === "" ? {} : { note }) };
}

/**
 * A sub-issue as a reader wants it: without the labels the gates judge it by.
 *
 * `issueLinks` fetches those in the same request, because `sibling-check.ts` and the
 * work tree need them and a second read per child would be the alternative. Nothing a
 * model is shown asks "which labels does each child carry", so they are dropped here
 * rather than not fetched — the cost of carrying them is one array per child in a
 * response, and the cost of not fetching them is a round trip each.
 */
function shownChildren(children: readonly LinkedChild[]): LinkedIssue[] {
  return children.map(({ labels: _judgedBy, ...shown }) => shown);
}

/**
 * The issue itself, and what it is attached to — without the conversation.
 *
 * The comments used to come back here too, which made every lookup of an
 * issue's state or labels drag its whole discussion in with it. The runner
 * already puts the current issue's comments in the prompt, so for the common
 * case that payload was a second copy; for any other issue it was an unbounded
 * read nobody asked for. `get_issue_comments` returns them, in a range.
 */
export function getIssue(a: z.infer<typeof ISSUE_CONTEXT_NUMBER_ARG_SCHEMA>): string {
  const number = issueContextNumber(a);
  const issue = ghJsonOrThrow<{ body?: unknown }>(
    "issue", "view", String(number), "--repo", REPO,
    "--json", "number,title,body,state,labels,createdAt,closedAt",
  );
  const { body, ...rest } = issue ?? {};
  const links = issueLinks(REPO, number);
  // Counted on its own rather than asked for with the issue. `--json comments` returns
  // the page GitHub answers and gh hands on nothing else, so its length was how many
  // one read held -- 100 on any longer thread -- reported as how many there are. The
  // count alone is one small request, and cheaper than the comment bodies it replaces.
  const count = commentCount(REPO, number);
  return JSON.stringify({
    // `issue` or `pull_request`: issues and pull requests share one number space,
    // so a read pointed at the other kind resolves and the caller has to be told
    // which it got. Absent only when the links could not be read — `links_unavailable`
    // below then says so.
    ...(links.kind ? { kind: links.kind } : {}),
    ...rest,
    // An issue body is text a person wrote and has no bound. Most are short; the
    // ones that are not tend to be the ones with a log or a table pasted in, and
    // that arrives once per lookup and then stays in the session forever.
    body: typeof body === "string" ? capText(body).text : body,
    // GitHub's own count, or the reason there is none — never a page's length under
    // the same name, which is what made comments past the first hundred read as absent.
    ...("total" in count ? { total_comments: count.total } : { total_comments_unavailable: count.total_unavailable }),
    parent: links.parent,
    children: shownChildren(links.children),
    pull_requests: links.pullRequests,
    // Empty because there are none, or empty because nobody could look? The
    // three fields above cannot say, and the difference decides whether
    // "no open pull request" means the work landed or means nothing is known.
    ...(links.unavailable ? { links_unavailable: links.unavailable } : {}),
  });
}

/** The state names `gh issue list` takes, in GitHub's own vocabulary. */
const ISSUE_STATES: Record<string, string[]> = {
  open: ["OPEN"],
  closed: ["CLOSED"],
  all: ["OPEN", "CLOSED"],
};

/**
 * Issue summaries, with the filters actually applied and how many there are in all.
 *
 * The state, the limit and the labels are arguments this tool defaults silently, and the
 * old answer carried none of them: the result was a bare array, so a caller who left
 * `state` out got open issues with nothing saying `closed` was never searched, and one
 * who left `limit` out got 30 with nothing saying the repository held more. `returned`
 * beside `total` is what makes a capped answer readable as one.
 */
export function listIssues(a: z.infer<typeof LIST_ISSUES_SCHEMA>): string {
  const state = a.state ?? "open";
  const limit = a.limit ?? 30;
  const labels = a.labels ?? [];
  const cmd = ["issue", "list", "--repo", REPO, "--state", state, "--limit", String(limit), "--json", "number,title,state,labels"];
  for (const l of labels) cmd.push("--label", l);
  const issues = ghJsonOrThrow<unknown[]>(...cmd) ?? [];
  // A page short of `limit` is the whole set -- `gh` fetches up to `limit` and stops --
  // so there is nothing left to count, and a second request would only confirm it.
  const counts = issues.length < limit ? { total: issues.length } : filterCount("issues", ISSUE_STATES[state]!, labels);
  return JSON.stringify({ state, ...(labels.length ? { labels } : {}), limit, returned: issues.length, ...counts, issues });
}

/**
 * A range of one issue's comments, carrying enough of the issue to be read
 * alone.
 *
 * The header is not redundancy. This tool is reached from a search result that
 * named a comment number, so it is entirely normal for it to be the only call
 * made about that issue — and a comment read without knowing which issue it
 * belongs to, whether that issue is still open, whether it is part of something
 * larger, and whether the work has actually landed is a comment that can be
 * read to mean the opposite of what it says. "Implemented it" on a sub-issue
 * whose pull request is still open is a proposal, not a fact. Making the result
 * carry that costs a few dozen tokens and removes a whole class of confident
 * wrong answers; requiring a prior `get_issue` call instead would only work
 * when the caller happens to make it.
 *
 * Labels are deliberately not here. What a repository's labels mean is up to
 * whoever adopted this, so no claim can be made that knowing them changes how
 * the words are read.
 */
export function getIssueComments(a: z.infer<typeof ISSUE_COMMENTS_SCHEMA>): string {
  const number = issueContextNumber(a);
  const issue = ghJsonOrThrow<{ title?: string; state?: string }>(
    "issue", "view", String(number), "--repo", REPO, "--json", "title,state",
  );
  // Read from the connection rather than from `--json comments`, which is one page
  // GitHub caps at 100 in gh's own query: every comment past it was invisible, and the
  // page's length was what the answer reported as the conversation's length. See
  // `issue-comments.ts`.
  const read = readComments(REPO, number, { from: a.from, to: a.to });
  // The four interacting defaults, the clamping and the sentence are
  // `domain/work/comment-range.ts`'s truth table. The read decides the range from the
  // count it measured and hands it back, so what was fetched and what the answer says
  // about it cannot come apart.
  const range = read.range;

  // A continuation names ONE comment, because a character offset has no meaning
  // across several. Refused rather than silently applied to each: the caller would
  // get every comment in the range cut at an offset taken from one of them, and
  // nothing would say so.
  if (a.body_offset !== undefined && range.count !== 1) {
    mcpFail(
      "`body_offset` continues ONE comment, so the range has to name exactly one: " +
        (range.count === 0
          ? `${range.showing}.`
          : `this read selects comment(s) ${range.from}-${range.to} of ${read.total}.`) +
        " Pass `from` naming the comment whose cut marker gave the offset.",
    );
  }

  // The budget is divided among the comments this read selects, so a read of one
  // comment -- the shape a search hit leads to -- gets all of it. `PER_ITEM_BUDGET`'s
  // fixed fifth is what came back cut at 1,600 characters on #149, with the tail --
  // the decision being looked for -- the part that never arrived.
  const perCommentBudget = Math.max(
    MIN_COMMENT_BUDGET,
    Math.floor(TOOL_OUTPUT_BUDGET / Math.max(1, range.count)),
  );

  const selected = read.comments.map((comment) => {
    const body = (comment as { body?: unknown }).body;
    if (typeof body !== "string") return comment;
    const index = (comment as { index: number }).index;
    // Only a one-comment range can carry an offset, so no comment in a wider range
    // is ever read mid-body.
    const offset = range.count === 1 ? (a.body_offset ?? 0) : 0;
    if (offset > 0 && offset >= body.length) {
      mcpFail(
        `Comment ${index} is ${body.length} characters long; \`body_offset\` ${offset} is past its end. ` +
          "Pass the offset its cut marker named, or omit it to read from the beginning.",
      );
    }
    const segment = readCommentBody(body, { index, budget: perCommentBudget, offset });
    return { ...comment, body: segment.text };
  });

  const links = issueLinks(REPO, number);
  return JSON.stringify({
    issue: {
      number,
      // See `get_issue`: what the number resolved to, since a pull request's
      // number answers this read too.
      ...(links.kind ? { kind: links.kind } : {}),
      title: issue?.title,
      state: issue?.state,
      total_comments: read.total,
      parent: links.parent,
      // `children` was the one of the three this header did not carry, and nothing
      // said why: the same `issueLinks` call already has it, so it cost nothing to
      // leave out and nothing to put back. What it costs to omit is the question a
      // reviewer asks most often of a parent — "is anything under this still open"
      // — answered by the comments alone, which cannot answer it.
      children: shownChildren(links.children),
      pull_requests: links.pullRequests,
      // See `get_issue`: an unread link list is not an empty one, and this
      // header exists precisely so a comment is not read as settled work.
      ...(links.unavailable ? { links_unavailable: links.unavailable } : {}),
    },
    // Always stated, never implied. A truncated read that looks complete is how
    // a caller concludes something is absent when it was merely not shown -- and
    // an empty one has to say why it is empty, or it reads as "nothing is there".
    showing: range.showing,
    comments: selected,
  });
}

/**
 * What `closeIssue` answers: the issue is closed, a person was asked to close it, or
 * nobody could read whether either was needed.
 *
 * `"already-closed"` is not one of them, and that is the difference from the domain's
 * `CloseAsk`: an issue found closed is closed, so it is answered `"closed"` and the
 * caller goes on to tell the parent. The comment is simply not written.
 */
type CloseOutcome = "closed" | "asked" | "state-unreadable" | "branch-remains";

/**
 * Close the issue, or ask the person who opened it to.
 *
 * The github server's close used to answer a person-opened issue with a tool
 * ERROR -- "Refusing to close issue #N: opened by a human, not a bot" -- and
 * post nothing. Two things were wrong with that, and
 * `domain/work/close-request.ts` holds the measurement: the error arrived at the
 * moment the agent had decided it was finished, so it went into the report as a
 * paragraph about tools; and because an error posts no comment, nobody was ever
 * asked to close anything. The issue just stayed open with a merged pull request
 * against it.
 *
 * `request_close_issue` settled the shape for the same question, and this
 * internal path follows it: the close decides, it does not fail, and it leaves
 * the request where a person will read it. Its only caller is `merge_pr`,
 * through `closeParentAndReport` -- an agent concludes its own issue with
 * `request_close_issue`, which this tool surface no longer duplicates.
 *
 * It reads the issue's state before writing anything, the way `concludeIssue` does,
 * and for the same reason (#1054): a merge can land against an issue a person closed
 * themselves, and asking them to close it then is a sentence about a state nobody
 * looked at. Already closed is the one outcome with no comment at all -- the comment
 * here exists only to ask for a close, and there is nothing to ask.
 */
function closeIssue(a: z.infer<typeof ISSUE_NUMBER_ARG_SCHEMA>): CloseOutcome {
  const num = a[ISSUE_NUMBER_ARG];
  log(`closeIssue: #${num}`);
  // The same branch gate `request_close_issue` applies (#1760), ahead of the author: a
  // branch that is still there, or a list nobody could read, means the work may not be
  // taken in, and neither closing nor asking a person to close is right.
  const left = remainingIssueBranches(REPO, num);
  if (left.remains) {
    log(`closeIssue: #${num} not closed, ${left.unreadable ?? left.branches.join(", ")} remains`);
    logOp("close_issue", { number: num, closed: false, branch_remains: true });
    return "branch-remains";
  }
  // NOTE: `gh issue view --json author` returns {id, is_bot, login, name} --
  // there is NO `.type` field (that only exists on the REST
  // `gh api repos/OWNER/REPO/issues/N` endpoint, as `.user.type`). Use the
  // reliable `.author.is_bot` boolean instead.
  const d = ghJsonOrThrow<GhIssueAuthor>("issue", "view", String(num), "--repo", REPO, "--json", "author");
  const isBot = actorOfIsBot(d?.author?.is_bot) === "machinery";
  log(`closeIssue: author.is_bot=${isBot}`);
  if (!isBot) {
    const { comment, ask } = conclusionComment({
      notify: resolveNotify(REPO, num),
      body: "Atomaton: an agent finished the work on this issue and asked for it to be closed.",
      state: readTargetState(num, REPO),
    });
    if (ask === "already-closed") {
      // Nothing is posted. On this path the comment is the request and nothing else,
      // and a request for something done is what #1054 reported.
      log(`closeIssue: #${num} is already closed, nothing to ask`);
      logOp("close_issue", { number: num, closed: true });
      return "closed";
    }
    // `ended: "done"`, `audience: "person"`: this is the turn ending (the run is over and
    // the issue stays open for the person who was just asked, or nobody could tell it was
    // not), and it is addressed to that person rather than to the model. Both used to be
    // missing — the `exclude` tag was written by hand and the ending was not written at
    // all — and the missing ending is what let the guard delete the person's agreement to
    // close the issue. See `conclude-issue.ts`, which has the same bug, and
    // `turn-comment.ts`.
    const posted = commentOnDetailed(
      REPO, num,
      turnCommentBody({ ended: "done", audience: "person", body: comment, ...endingIdentity() }),
    );
    // The one failure still worth an error. Saying nothing here would leave an
    // issue that nobody has been asked to close and an agent that believes
    // somebody has -- which is the defect above with the comment removed.
    if (!posted.ok) mcpFail(`Could not ask for issue #${num} to be closed: ${posted.stderr || posted.stdout}`);
    logOp("close_issue", { number: num, closed: false, close_request: ask });
    return ask;
  }
  const { code, stdout, stderr } = gh("issue", "close", String(num), "--repo", REPO);
  if (code) mcpFail(stderr || stdout);
  logOp("close_issue", { number: num, closed: true });
  return "closed";
}

/**
 * Runs closeIssue()'s own logic, then -- whether this is a sub-issue closed
 * via the normal merge_pr path or via an origin-agent re-invocation
 * confirming its own work -- checks phase-gating/aggregation for its
 * parent, so it fires regardless of which path closed the issue.
 * dispatchOrchestratorIfSubIssueReady no-ops harmlessly if GitHub has #num under
 * nothing. Awaited by every caller (matching the original
 * Bun.spawnSync-based blocking behavior) so the tool response isn't
 * returned before phase-gating has actually run.
 *
 * The gate is skipped entirely when the close was only requested, or when nobody
 * could read whether it was needed. Aggregation asks whether every sibling is
 * closed, and on those two paths this one is not known to be -- running it would
 * either answer "not yet" pointlessly or, worse, re-invoke a parent on the strength
 * of an issue that is still open.
 */
async function closeIssueAndDispatch(
  a: z.infer<typeof ISSUE_NUMBER_ARG_SCHEMA>,
  options: { continuesChain?: boolean } = {},
): Promise<string> {
  const closed = closeIssue(a);
  const num = a[ISSUE_NUMBER_ARG];

  if (closed === "branch-remains") {
    return JSON.stringify({
      ok: true,
      closed: null,
      branch_remains: num,
      note: `Issue #${num} was not closed: its branch is still on the remote, or the branch list could not be read. Nothing further is needed from you; deliver or delete the branch and close the issue.`,
    });
  }
  if (closed !== "closed") {
    // Success, stated as what happened rather than as what was declined. It says
    // the close was requested because an agent that believed it had closed the
    // issue would go on to tell a person so -- the honest half of the old refusal,
    // kept, with the part that read as a failure to work around removed.
    //
    // The unread state is its own sentence, because "asked to close it" would be a
    // claim about an issue nobody read: the comment on the thread says the read
    // failed, and so does this.
    return JSON.stringify({
      ok: true,
      close_requested: num,
      close_request_state: closed,
      note:
        closed === "asked"
          ? "The issue's author was asked on the thread to close it."
          : "Whether the issue is still open could not be read; the comment on the thread says so.",
    });
  }

  // The parent's thread is where the agent about to be re-invoked reads what happened
  // here, and this path has no summary to carry: `merge_pr` closed the issue itself
  // because no origin agent was tagged on the pull request, so no run wrote one down.
  // What the report carries instead is what GitHub links to the issue -- above all the
  // pull request that delivered it -- read through `issueLinks` rather than searched
  // for.
  reportSubIssueToParent(REPO, num, "");

  // The aggregation outcome is part of what happened, so it goes in the result.
  // This used to be awaited and discarded, and `{ok: true}` was returned whether
  // the parent's atomaton had been re-invoked, had been left waiting, or had
  // been skipped because something could not be read. The last of those leaves a
  // parent that nothing will ever come back to -- and the agent that closed the
  // issue is the last thing in a position to notice.
  let aggregation: DispatchGateResult;
  try {
    aggregation = await dispatchOrchestratorIfSubIssueReady(REPO, num, options);
  } catch (e) {
    const why = (e as Error).message ?? String(e);
    log(`closeIssueAndDispatch: aggregation check failed for #${num}: ${why}`);
    aggregation = { kind: "undetermined", why };
  }

  return JSON.stringify({
    ok: true,
    closed: num,
    aggregation: aggregation.kind,
    ...(needsAttention(aggregation)
      ? { note: describeGateResult(aggregation, num) }
      : {}),
  });
}

/** closeIssueAndDispatch also triggers phase-gating/aggregation itself. Shared by mergePr()'s "close-directly" case and its "reinvoke failed" fallback. */
export async function closeParentAndReport(
  parentIssue: number,
  /** `stackedMergeFields`' answer, carried through to the merge's own output. */
  extra: Record<string, unknown> = {},
): Promise<string> {
  try {
    // Read, not discarded. `closeIssueAndDispatch` stopped throwing when the author
    // is a person: it asks them on the thread and reports success. A caller that
    // ignores the answer therefore reports a parent as closed while it is open --
    // which is the failure this change exists to remove, and discarding the return
    // value here would have moved it rather than fixed it.
    //
    // `continuesChain`, because this fallback is the same conclusion as the
    // re-invocation it replaces: the merge closed this run's own issue, and the
    // aggregation dispatch that may follow is that conclusion continuing -- not work
    // started under the pull request. See `RunnerDispatch.continuesChain`.
    const outcome = JSON.parse(
      await closeIssueAndDispatch({ [ISSUE_NUMBER_ARG]: parentIssue }, { continuesChain: true }),
    ) as {
      close_requested?: number;
      close_request_state?: Exclude<CloseOutcome, "closed" | "branch-remains">;
      branch_remains?: number;
    };
    if (outcome.branch_remains !== undefined) {
      return JSON.stringify({
        merged: true,
        closed_issue: null,
        parent_issue: parentIssue,
        parent_outcome: "branch-remains",
        ...extra,
        note: `The pull request merged. Issue #${parentIssue} was not closed: its branch is still on the remote, or the branch list could not be read. Delete the branch and close the issue, or use \`!close_with_remove_branch\`.`,
      });
    }
    if (outcome.close_requested !== undefined) {
      // Which of the two the thread says, not one sentence for both: the author was
      // asked only when the issue was read as open, and on the other path nobody
      // knows whether there was anything to close (#1054).
      const asked = outcome.close_request_state !== "state-unreadable";
      return JSON.stringify({
        merged: true,
        closed_issue: null,
        parent_issue: parentIssue,
        parent_outcome: "close-requested",
        ...extra,
        note: `The pull request merged. Issue #${parentIssue} was opened by a person, so it was not closed -- ${
          asked
            ? "they have been asked on the thread to close it"
            : "whether it is still open could not be read, and the comment on the thread says so"
        }. Nothing further is needed from you.`,
      });
    }
    return JSON.stringify({
      merged: true,
      closed_issue: parentIssue,
      parent_issue: parentIssue,
      parent_outcome: "closed",
      ...extra,
    });
  } catch (e) {
    const why = (e as Error).message ?? String(e);
    log(`mergePr: could not close parent issue #${parentIssue}: ${why}`);
    // The one outcome that leaves work undone. The merge happened, the parent
    // is still open, and nothing is scheduled to close it -- so the caller is
    // told, rather than being handed the same shape as "there was no parent".
    return JSON.stringify({
      merged: true,
      closed_issue: null,
      parent_issue: parentIssue,
      parent_outcome: "close-failed",
      ...extra,
      note: `The pull request merged, but issue #${parentIssue} could not be closed: ${why}. It is still open and nothing will retry. Close it with request_close_issue, or report it.`,
    });
  }
}
