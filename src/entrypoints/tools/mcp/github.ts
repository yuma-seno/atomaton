#!/usr/bin/env bun
/**
 * github.ts — the GitHub MCP server. This file registers the tools and starts the server;
 * the handlers live in `lib/github/`, one module per tool family.
 *
 * Transport: stdio, via the official @modelcontextprotocol/sdk.
 * Dependencies: `gh` CLI + `git`.
 *
 * Under `lib/`, which is what keeps these modules out of `build-dist.ts`'s entry-point
 * walk: a module elsewhere under the tools tree would be bundled as its own output file
 * and shipped, so every family would reach an adopter as a script nothing runs.
 *
 * - `plumbing.ts` — the process's own startup, the `gh` helpers every family calls, and
 *   the argument schemas the tools below are defined with
 * - `bodies.ts`   — what a body posted as an issue or a pull request has to survive first
 * - `issues.ts`   — the issue tree: filing, reading, children, comments, closing
 * - `conclude.ts` — concluding the run's own issue
 * - `pr-write.ts` — opening a pull request, updating one's body, and amending the
 *   machinery on the base branch
 * - `git.ts`      — the local git work on this run's branch: commit, push, sync, base merge
 * - `family.ts`   — the run's issue with its relatives, from the dashboard's data rather than the API
 * - `pr-read.ts`  — a pull request, its reviews, branches, checks and the readiness verdict
 * - `merge.ts`    — the merge, and the branch it leaves behind
 *
 * Every mutation is logged to $ATOMATON_OPS_LOG (see adapters/runner/ops-log.ts) as a
 * general audit trail. A dispatch entry records that the run started a run; whether one
 * is still on its way is read from the thread (`domain/work/turn-standing.ts`), not here.
 *
 * IMPORTANT: this process's `process.stdout` IS the JSON-RPC transport --
 * never `console.log()` anywhere in this file or in anything it calls
 * in-process; always `console.error()` (`log()` in `lib/github/plumbing.ts`) for logging.
 */
import { buildMcpTools, defineMcpTool, serveMcpServer, withoutBookkeeping, z } from "../../../adapters/mcp/mcp-tool.ts";
import { refuseWhileHeld } from "../lib/held-writes.ts";
import { getIssueFamily } from "./lib/github/family.ts";
import {
  COMMIT_AND_PUSH_SCHEMA,
  CREATE_PR_SCHEMA,
  HAND_OFF_AFTER_CI_SCHEMA,
  GET_BRANCH_SCHEMA,
  GET_CHECK_RUNS_SCHEMA,
  GET_JOB_LOG_SCHEMA,
  GET_WORKFLOW_RUN_SCHEMA,
  ISSUE_ARGS_SCHEMA,
  ISSUE_COMMENTS_SCHEMA,
  ISSUE_CONTEXT_NUMBER_ARG_SCHEMA,
  LIST_ISSUES_SCHEMA,
  LIST_PRS_SCHEMA,
  LIST_WORKFLOW_RUNS_SCHEMA,
  OPEN_BASE_EDIT_PR_SCHEMA,
  PR_CONTEXT_NUMBER_ARG_SCHEMA,
  REPO,
  ROOT_ISSUE_ARGS_SCHEMA,
  SEARCH_CODE_SCHEMA,
  SYNC_BRANCH_SCHEMA,
  UPDATE_PR_SCHEMA,
  log,
} from "./lib/github/plumbing.ts";
import { closeSubIssue, createRootIssue, createSubIssue, editSubIssueBody, getIssue, getIssueComments, listIssues, SUB_ISSUE_CLOSE_SCHEMA, SUB_ISSUE_EDIT_SCHEMA } from "./lib/github/issues.ts";
import { REQUEST_CLOSE_ISSUE_SCHEMA, requestCloseIssue } from "./lib/github/conclude.ts";
import { handOffAfterCi } from "./lib/github/hand-off.ts";
import { createPr, openBaseEditPr, updatePr } from "./lib/github/pr-write.ts";
import { commitAndPush, mergeBaseIntoBranch, syncBranch } from "./lib/github/git.ts";
import {
  checkMergeReadiness,
  getBranch,
  getCheckRuns,
  getJobLog,
  getWorkflowRun,
  getPr,
  getPrDiff,
  getPrReviews,
  listPrReviewComments,
  listPrs,
  listWorkflowRuns,
  searchCode,
} from "./lib/github/pr-read.ts";
import { mergePr } from "./lib/github/merge.ts";
import { RETURN_TO_PARENT_SCHEMA, returnToParentTool } from "./lib/github/return.ts";
import { WAIT_FOR_ISSUE_SCHEMA, waitForIssueTool } from "./lib/github/wait.ts";

const { tools: TOOLS, dispatch: rawDispatch } = buildMcpTools([
  defineMcpTool({
    name: "create_sub_issue",
    description:
      "Create a child sub-issue under this run's issue (sub-issue label added; refused on PR runs). " +
      "Use `create_root_issue` for defects/decisions. Needs non-empty `body`; never pass turn labels " +
      "(`atomaton/in-progress`, `atomaton/waiting-for-person`). Audit-logged.",
    schema: ISSUE_ARGS_SCHEMA,
    handler: createSubIssue,
  }),
  defineMcpTool({
    name: "edit_sub_issue_body",
    description:
      "Replace body (not title) of an open, unlaunched child sub-issue. Refused on PR runs, non-children, " +
      "closed/launched children, or unreadable threads. New title: close & recreate; launched: comment on its thread. Audit-logged.",
    schema: SUB_ISSUE_EDIT_SCHEMA,
    handler: editSubIssueBody,
  }),
  defineMcpTool({
    name: "close_sub_issue",
    description:
      "Close an unlaunched (or `return_to_parent`) child sub-issue as not planned, posting `reason`. " +
      "Same refusals as `edit_sub_issue_body`. Audit-logged.",
    schema: SUB_ISSUE_CLOSE_SCHEMA,
    handler: closeSubIssue,
  }),
  defineMcpTool({
    name: "request_close_issue",
    // Scoped to the issue whose work has been delivered, not to every issue a run
    // ends on (#209). It used to claim this was the ONLY way to finish a run, which
    // is exactly the reading a run asked for an opinion or an investigation acted on:
    // with the report having no exit of its own, the close was the only one left. The
    // exit it must not crowd out is the plain one the machinery already posts -- the
    // closing message becomes the comment -- so the description names it rather than
    // warning against silence.
    description:
      "Conclude YOUR CURRENT issue when work has been delivered (merged PR, published doc, a child's report on its way back to its parent). " +
      "Not for a question a person asked or an investigation they are waiting on: end by posting the report as your closing message, leaving the issue open for them. " +
      "`summary` is posted as the comment this call ends on; a sub-issue's close fires its parent's phase-gating. " +
      "Checks the branch first (a refusal keeps the turn); success ends the session when the call returns. Refused on a pull request run.",
    schema: REQUEST_CLOSE_ISSUE_SCHEMA,
    handler: requestCloseIssue,
    // `reason` was retired (#15): it was the same judgement `summary` carries, printed
    // one line above it. A run restored from an older session still holds the call, so
    // the refusal says where that sentence belongs rather than only that the key is
    // unknown.
    guidance: (args) =>
      "reason" in args
        ? "`reason` is no longer an argument of request_close_issue. Put that sentence at the top " +
          "of `summary` — the comment this call posts — and call it again."
        : undefined,
  }),
  defineMcpTool({
    name: "return_to_parent",
    description:
      "Return this sub-issue unfinished when root issue `needs` must finish first (ends session; branch kept, open PR closed, parent blocked). " +
      "`commit_and_push` first. Refused on root issues, unlaunched sub-issues, dirty/unpushed trees, open launched children, or invalid `needs`. Works on PR runs.",
    schema: RETURN_TO_PARENT_SCHEMA,
    handler: returnToParentTool,
  }),
  defineMcpTool({
    name: "wait_for_issue",
    description:
      "Park this issue until existing `issue` closes (ends session; resumes on close). " +
      "Use over `create_root_issue` if already filed; `commit_and_push` first. " +
      "Refused on self, PR, or closed issue (`merge_base_into_branch` if completed). " +
      "Sub-issues needing default-branch fixes use `return_to_parent`. No ancestor/mutual waits. Works on PR runs.",
    schema: WAIT_FOR_ISSUE_SCHEMA,
    handler: waitForIssueTool,
  }),
  defineMcpTool({
    name: "create_root_issue",
    description:
      "Create a root issue (no parent/sub-issue label) for tool/env defects or decisions; OK on PR runs. " +
      "NOT for work-tree defects (`atomaton/issue-*`/sub-issue): report that on your own issue or pull request. " +
      "Dedup by open `defect` or title (`created: false, duplicate_of`). No turn labels. " +
      "Auto-starts unless `on_agent_issue: off`. Returns `{number, url, parent: null, root: true}`.",
    schema: ROOT_ISSUE_ARGS_SCHEMA,
    handler: createRootIssue,
    // Zod's `defect: Required` does not say that `null` is an answer.
    guidance: (args) =>
      "defect" in args
        ? undefined
        : "create_root_issue needs `defect`: `{source, kind}` for a defect report, so that a second " +
          "report of it lands on the same issue, or `null` for anything else. Call it again with one of those.",
  }),
  defineMcpTool({ name: "get_issue", description: "Read one issue/PR metadata (`kind` tells which; no comments—use `get_issue_comments`), links, and `total_comments`.", schema: ISSUE_CONTEXT_NUMBER_ARG_SCHEMA, handler: getIssue }),
  defineMcpTool({ name: "list_issues", description: "List issue summaries (read-only): `{state, labels, limit, returned, total, issues}`.", schema: LIST_ISSUES_SCHEMA, handler: listIssues }),
  defineMcpTool({ name: "get_issue_comments", description: "Read 1-based issue/PR comments (read-only; defaults to latest few; `showing` reports range). Truncated comments name `body_offset` (single `from` only).", schema: ISSUE_COMMENTS_SCHEMA, handler: getIssueComments }),
  defineMcpTool({ name: "create_pr", description: "Open a PR from the checked-out branch (`commit_and_push` first; clean tree, HEAD synced). Base is automatic (parent branch or configured base). Dispatches CI, then `reviewer` on green or `on_red` on red. Ends session if `validation_dispatched` is true.",
    schema: CREATE_PR_SCHEMA,
    handler: createPr,
    // `reviewer` is required (#1107). Zod's own message for a missing key is
    // `reviewer: Required`, which says neither what the value is nor that `""` is one
    // -- so a caller that meant "a person takes it" would only be told that it forgot
    // something. The refusal names both answers instead.
    guidance: (args) =>
      "reviewer" in args
        ? undefined
        : "create_pr needs `reviewer`: name the pull request's next holder with one value -- an " +
          "existing agent's name (for example \"reviewer\") to have that agent dispatched once CI " +
          "passes, or \"\" to hand the pull request to a person. There is no default and no way to " +
          "leave it unnamed; call it again with one of those.",
  }),
  defineMcpTool({
    name: "hand_off_after_ci",
    description: "End PR run; dispatch `on_green`/`on_red` after CI on HEAD (`commit_and_push` first; notifies a person if cancelled/timeout/superseded). Use `/<agent>` to start immediately.",
    schema: HAND_OFF_AFTER_CI_SCHEMA,
    handler: handOffAfterCi,
  }),
  defineMcpTool({
    name: "update_pr",
    description:
      "Replace PR prose body (`pull_number` required; title unchanged). Omit `/<agent>`, tags, `Part of #N`, `Opened by`, closing keywords, or standalone `/command` lines (preserved automatically).",
    schema: UPDATE_PR_SCHEMA,
    handler: updatePr,
  }),
  defineMcpTool({
    name: "get_issue_family",
    description:
      "Cached snapshot of parent, siblings, children, linked PRs, and turn states (`needs`/`running`/`open`/`done`). " +
      "Reads dashboard `data.json` (no API call; may lag—use `get_issue`/`get_pr*` for live state).",
    schema: z.object({}),
    handler: getIssueFamily,
  }),
  defineMcpTool({ name: "get_pr", description: "Read PR metadata (state, base/head; read-only).", schema: PR_CONTEXT_NUMBER_ARG_SCHEMA, handler: getPr }),
  defineMcpTool({ name: "get_pr_diff", description: "Save PR unified diff to a file (overwrites previous; read-only). Returns `{saved_to, files_changed, insertions, deletions, truncated, dropped, omitted_patches?, unreadable_entries?}`; `truncated` covers file budget cuts and missing/unreadable file-list entries.", schema: PR_CONTEXT_NUMBER_ARG_SCHEMA, handler: getPrDiff }),
  defineMcpTool({ name: "list_prs", description: "List PR summaries (read-only): `{state, limit, returned, total, pull_requests}`.", schema: LIST_PRS_SCHEMA, handler: listPrs }),
  defineMcpTool({ name: "search_remote_code", description: "Search committed repo code via GitHub (read-only; excludes uncommitted).", schema: SEARCH_CODE_SCHEMA, handler: searchCode }),
  defineMcpTool({ name: "get_branch", description: "Read remote branch metadata (read-only): `{branch, exists, sha?, protected?}`.", schema: GET_BRANCH_SCHEMA, handler: getBranch }),
  defineMcpTool({
    name: "sync_branch",
    description: "Fast-forward branch with remote (no rebase/force-push; `remote_missing` = null counts). Does NOT merge base.",
    schema: SYNC_BRANCH_SCHEMA,
    handler: syncBranch,
  }),
  defineMcpTool({
    name: "merge_base_into_branch",
    description:
      "Merge base branch into current branch and push (no rebase/force-push). Empty sub-issue detaches at parent HEAD. " +
      "Returns `{status: 'up_to_date'|'merged'|'conflicts'}`; resolve conflicts (binaries: `git show :2:`/`:3:`) and `commit_and_push` with `resolved_paths`. Push refusals roll back.",
    schema: z.object({}),
    handler: mergeBaseIntoBranch,
  }),
  defineMcpTool({ name: "get_check_runs", description: "List check runs for a ref (no logs, no wait; read-only).", schema: GET_CHECK_RUNS_SCHEMA, handler: getCheckRuns }),
  defineMcpTool({
    name: "list_workflow_runs",
    description: "List workflow runs newest first (read-only; default 10, max 50).",
    schema: LIST_WORKFLOW_RUNS_SCHEMA,
    handler: listWorkflowRuns,
  }),
  defineMcpTool({
    name: "get_workflow_run",
    description: "Read workflow run and jobs (failed first, max 40 steps/job; `from` if truncated; read-only).",
    schema: GET_WORKFLOW_RUN_SCHEMA,
    handler: getWorkflowRun,
  }),
  defineMcpTool({
    name: "get_job_log",
    description: "Read workflow job log tail (read-only; `end_line` for earlier). Logs >4k chars save to a file.",
    schema: GET_JOB_LOG_SCHEMA,
    handler: getJobLog,
  }),
  defineMcpTool({
    name: "check_merge_readiness",
    description:
      "Check PR mergeability and list `blockers` (checks, conflicts, behind, protection, draft, author, governed paths, `merge.gates`, policy; read-only). " +
      "`validation-not-started` needs manual Validate PR; `checks-stale` = lag; `checks-pending` = in flight.",
    schema: PR_CONTEXT_NUMBER_ARG_SCHEMA,
    handler: checkMergeReadiness,
  }),
  defineMcpTool({ name: "get_pr_reviews", description: "List PR review summaries `{total, omitted, reviews}` (read-only).", schema: PR_CONTEXT_NUMBER_ARG_SCHEMA, handler: getPrReviews }),
  defineMcpTool({ name: "list_pr_review_comments", description: "List inline PR review comments `{total, omitted, comments}` (read-only; no code context).", schema: PR_CONTEXT_NUMBER_ARG_SCHEMA, handler: listPrReviewComments }),
  defineMcpTool({
    name: "commit_and_push",
    description:
      "Stage all changes, commit, and push (never rewrites history). Empty first sub-issue run returns `committed: false, pushed: false`. " +
      "Resolve conflicts (binaries: `git show :2:`/`:3:`) and pass all unmerged paths in `resolved_paths`. Push refusals roll back.",
    schema: COMMIT_AND_PUSH_SCHEMA,
    handler: commitAndPush,
  }),
  defineMcpTool({
    name: "open_base_edit_pr",
    description:
      "Open a separate PR amending `.github/atomaton/` on base branch (`config.yaml` refused) without touching checkout or ending run. " +
      "Pushes `atomaton/amend-<id>`; dispatches CI.",
    schema: OPEN_BASE_EDIT_PR_SCHEMA,
    handler: openBaseEditPr,
  }),
  defineMcpTool({
    name: "merge_pr",
    description:
      "Merge this PR run's PR (refused on issue runs). Queues & ENDS SESSION if only behind/CI-pending/queued (pass `report`). " +
      "Returns `merged: false` + `blockers` otherwise—check via `check_merge_readiness`.",
    schema: z.object({
      report: z.string().optional().describe("Closing report posted when the PR is queued (ends session)."),
    }),
    handler: mergePr,
  }),
]);

// The tools that hand back an issue, pull request, comment or review body: GitHub
// prose, carrying Atomaton's own state markers, which are not part of any answer an
// agent asked for. See `withoutBookkeeping`.
//
// `get_pr_diff` and `search_code` are deliberately absent. What `search_code` returns is
// the text under review, where a tag-shaped literal is part of the change rather than a
// note about it -- `adapters/bookkeeping.test.ts` holds one, and stripping it showed a
// reviewer a diff that was not the diff. `get_pr_diff` returns no text at all: the diff
// goes to a file and the result is that path and a summary, so the wrap has no prose to
// edit and putting it on the list would gain nothing.
//
// `list_issues` and `list_prs` are absent because they return no body at all.
/** The tools that write nothing to GitHub. Every other one is refused under a stop or a freeze. */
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

const dispatch = withoutBookkeeping(refuseWhileHeld(rawDispatch, READ_ONLY), [
  "get_issue",
  "get_issue_comments",
  "get_pr",
  "get_pr_reviews",
  "list_pr_review_comments",
]);

async function main(): Promise<void> {
  // Refused at startup, not per call.
  //
  // With `GITHUB_REPOSITORY` unset and a remote URL matching neither prefix,
  // `REPO` stays "" and every tool runs `gh … --repo ""`. Each one then fails
  // with a GitHub error about a malformed repository name, which reads as a
  // broken tool rather than a server that was never told which repository it is
  // for — and it reads that way once per call, for the whole run.
  //
  // `search.ts` already handles the same condition explicitly, and says exactly
  // this. Saying it once, before anything can be called, is the version that
  // costs nothing.
  if (!REPO) {
    log(
      "GITHUB_REPOSITORY is unset and no GitHub remote could be read, so there is no repository to act on. " +
        "Set GITHUB_REPOSITORY, or run where `git remote get-url origin` resolves to a github.com URL.",
    );
    process.exit(1);
  }
  log(`Starting for ${REPO}`);
  await serveMcpServer({ name: "atomaton-github-mcp", version: "1.0.0", tools: TOOLS, dispatch, log });
}

if (import.meta.main) void main();
