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
      "Create a child sub-issue under this run's issue (always gets sub-issue label; refused on PR runs). " +
      "Use `create_root_issue` for root issues/defects/decisions. Requires non-empty Markdown `body`. " +
      "Never pass turn labels (`atomaton/in-progress`, `atomaton/waiting-for-person`). Audit-logged.",
    schema: ISSUE_ARGS_SCHEMA,
    handler: createSubIssue,
  }),
  defineMcpTool({
    name: "edit_sub_issue_body",
    description:
      "Replace the body (not title) of an open, unlaunched child sub-issue of this run's issue. " +
      "Refused on PR runs, non-children, closed or launched children (check reads thread dispatch records; " +
      "unreadable thread also refuses). For a new title, close and recreate; for a launched child, comment on its thread. Audit-logged.",
    schema: SUB_ISSUE_EDIT_SCHEMA,
    handler: editSubIssueBody,
  }),
  defineMcpTool({
    name: "close_sub_issue",
    description:
      "Close an open, unlaunched child sub-issue (or one returned via `return_to_parent`) as not planned, posting `reason`. " +
      "Same refusals as `edit_sub_issue_body` (PR run, non-child, closed, launched, unreadable thread). Audit-logged.",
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
      "Return this sub-issue to its parent unfinished when another root issue (`needs`) must finish first (use instead of waiting for default-branch fixes), ending this session. " +
      "Closes as not planned (branch kept), closes its open PR, and blocks the parent until resolved. `commit_and_push` first. " +
      "Refused on root issues, unlaunched sub-issues, dirty/unpushed trees, open launched children, or invalid `needs` (PR, sub-issue, tree root, or closed-not-completed). Works on PR runs.",
    schema: RETURN_TO_PARENT_SCHEMA,
    handler: returnToParentTool,
  }),
  defineMcpTool({
    name: "wait_for_issue",
    description:
      "Park this issue until an existing issue (`issue`) closes, ending this session (resumes when closed with completion status). " +
      "Use instead of `create_root_issue` when already filed; `commit_and_push` first. " +
      "Refused if `issue` is self, a PR, or already closed (use `merge_base_into_branch` if completed). " +
      "Sub-issues needing default-branch fixes use `return_to_parent` instead. Never wait on an ancestor or mutual waiter. Works on PR runs.",
    schema: WAIT_FOR_ISSUE_SCHEMA,
    handler: waitForIssueTool,
  }),
  defineMcpTool({
    name: "create_root_issue",
    description:
      "Create a root issue (no parent, no sub-issue label) for tool/env defects or pre-work decisions; allowed on PR runs. " +
      "NOT for defects in this run's work tree (`atomaton/issue-*` or sub-issue): report that on your own issue or pull request for a person. " +
      "Dedups by open `defect` key or title (comments instead: `created: false, duplicate_of`; check `linked`). " +
      "Never pass turn labels (`atomaton/in-progress`, `atomaton/waiting-for-person`). " +
      "Auto-starts an agent unless `agents.on_agent_issue: off` (or defect-key dedup / active sub-issues). " +
      "Returns `{number, url, parent: null, root: true}` or `{number, url, created: false, duplicate_of}`.",
    schema: ROOT_ISSUE_ARGS_SCHEMA,
    handler: createRootIssue,
    // Zod's `defect: Required` does not say that `null` is an answer.
    guidance: (args) =>
      "defect" in args
        ? undefined
        : "create_root_issue needs `defect`: `{source, kind}` for a defect report, so that a second " +
          "report of it lands on the same issue, or `null` for anything else. Call it again with one of those.",
  }),
  defineMcpTool({ name: "get_issue", description: "Read one issue or PR (`kind` tells which; no comments—use `get_issue_comments`), including title, body, state, labels, parent, sub-issues, closing PRs, and `total_comments`.", schema: ISSUE_CONTEXT_NUMBER_ARG_SCHEMA, handler: getIssue }),
  defineMcpTool({ name: "list_issues", description: "List issue summaries (read-only). Returns `{state, labels, limit, returned, total, issues}`; `total > returned` means paginated (`total_unavailable` if unreadable).", schema: LIST_ISSUES_SCHEMA, handler: listIssues }),
  defineMcpTool({ name: "get_issue_comments", description: "Read 1-based comments on an issue/PR (read-only). Omitting `from`/`to` returns the latest few (`showing` reports the range). Truncated comments name a `body_offset` (requires `from` selecting one comment). Also returns issue metadata.", schema: ISSUE_COMMENTS_SCHEMA, handler: getIssueComments }),
  defineMcpTool({ name: "create_pr", description: "Open a PR from the checked-out branch (`commit_and_push` first: clean tree and local/remote HEAD match required). Base is automatic (parent branch for sub-issues, else configured base). Dispatches CI validation, which then dispatches `reviewer` on green or `on_red` on red. If `validation_dispatched` is true, this session ends; if false, it stays open.",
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
    description: "End this PR run and dispatch `on_green`/`on_red` once CI finishes on HEAD (`commit_and_push` first; uses existing CI result if done; cancelled/timed-out/superseded notifies a person). Use `/<agent>` in your closing message to start immediately. Pass `report`.",
    schema: HAND_OFF_AFTER_CI_SCHEMA,
    handler: handOffAfterCi,
  }),
  defineMcpTool({
    name: "update_pr",
    description:
      "Replace a PR's prose body (`pull_number` required; title unchanged). Preserves `/<agent>`, tags, `Part of #N`, and `Opened by`—do not include those, closing keywords (`Closes #N`), or standalone `/command` lines in `body`. Returns `{number, url}`.",
    schema: UPDATE_PR_SCHEMA,
    handler: updatePr,
  }),
  defineMcpTool({
    name: "get_issue_family",
    description:
      "Snapshot of this issue's parent, siblings, children, and linked PRs with turn states (`needs`/`running`/`open`/`done`). " +
      "Reads dashboard `data.json` (no API call; may lag live state—timestamps included; missing ≠ nonexistent). Use `get_issue`/`get_pr*` for live detail.",
    schema: z.object({}),
    handler: getIssueFamily,
  }),
  defineMcpTool({ name: "get_pr", description: "Read one PR's metadata (state, base/head branches; read-only). Use `get_pr_diff` or review tools for diff/reviews.", schema: PR_CONTEXT_NUMBER_ARG_SCHEMA, handler: getPr }),
  defineMcpTool({ name: "get_pr_diff", description: "Save a PR's unified diff to a file (overwrites previous; read-only). Returns `{saved_to, files_changed, insertions, deletions, truncated, dropped}`. Use `read` on `saved_to` (`grep -n '^diff --git'`).", schema: PR_CONTEXT_NUMBER_ARG_SCHEMA, handler: getPrDiff }),
  defineMcpTool({ name: "list_prs", description: "List PR summaries (read-only). Returns `{state, limit, returned, total, pull_requests}`; `total > returned` means paginated.", schema: LIST_PRS_SCHEMA, handler: listPrs }),
  defineMcpTool({ name: "search_remote_code", description: "Search committed code in this repo via GitHub (read-only; excludes uncommitted changes; long results truncate).", schema: SEARCH_CODE_SCHEMA, handler: searchCode }),
  defineMcpTool({ name: "get_branch", description: "Read remote branch metadata (read-only): `{branch, exists: false}` if absent, else `{branch, exists, sha, protected}` (SHA only—not commit content).", schema: GET_BRANCH_SCHEMA, handler: getBranch }),
  defineMcpTool({
    name: "sync_branch",
    description: "Fast-forward checked-out branch with remote and report ahead/behind (no rebase/force-push; `remote_missing` returns null counts). Does NOT merge base—use `merge_base_into_branch` for that.",
    schema: SYNC_BRANCH_SCHEMA,
    handler: syncBranch,
  }),
  defineMcpTool({
    name: "merge_base_into_branch",
    description:
      "Merge this run's base branch into the checked-out branch and push (no rebase/force-push; no other branches touched). " +
      "Sub-issues without a branch yet detach at parent's HEAD (`up_to_date`, `branch: null`). " +
      "Returns `{status: 'up_to_date' | 'merged' | 'conflicts'}`. On conflicts, resolve files (use `git show :2:<path>` / `:3:<path>` for binaries) and call `commit_and_push` with `resolved_paths`. " +
      "Permanent push refusals roll back the merge commit. Not needed just for being behind before `merge_pr`.",
    schema: z.object({}),
    handler: mergeBaseIntoBranch,
  }),
  defineMcpTool({ name: "get_check_runs", description: "List check runs for a ref (`name`, `status`, `conclusion`, `html_url`; no logs, no wait; read-only).", schema: GET_CHECK_RUNS_SCHEMA, handler: getCheckRuns }),
  defineMcpTool({
    name: "list_workflow_runs",
    description: "List Actions workflow runs newest first (read-only; default limit 10, max 50). Returns `{limit, total, returned, runs}`. Use `get_workflow_run` for jobs.",
    schema: LIST_WORKFLOW_RUNS_SCHEMA,
    handler: listWorkflowRuns,
  }),
  defineMcpTool({
    name: "get_workflow_run",
    description: "Read one workflow run and its jobs (failed/timed-out first, max 40 steps/job; `failed_steps` preserved; use `from` if truncated; read-only). Use `get_job_log` for logs.",
    schema: GET_WORKFLOW_RUN_SCHEMA,
    handler: getWorkflowRun,
  }),
  defineMcpTool({
    name: "get_job_log",
    description: "Read the tail of one workflow job's log (timestamps stripped; read-only). Pass `end_line` to read earlier lines. Logs >4,000 chars are saved whole to a file (use `read`/`grep`). Fails if expired.",
    schema: GET_JOB_LOG_SCHEMA,
    handler: getJobLog,
  }),
  defineMcpTool({
    name: "check_merge_readiness",
    description:
      "Check if a PR can merge now and list all `blockers` (open-ended: checks, conflicts, behind base, protection, draft, author, governed paths, `merge.gates`, policy). " +
      "`validation-not-started` needs a person to start Atomaton Validate PR; `checks-stale` means mirror lags CI; `checks-pending` means run in flight. Read-only.",
    schema: PR_CONTEXT_NUMBER_ARG_SCHEMA,
    handler: checkMergeReadiness,
  }),
  defineMcpTool({ name: "get_pr_reviews", description: "List PR review summaries `{total, omitted, reviews}` (read-only). Use `list_pr_review_comments` for inline comments.", schema: PR_CONTEXT_NUMBER_ARG_SCHEMA, handler: getPrReviews }),
  defineMcpTool({ name: "list_pr_review_comments", description: "List inline PR review comments `{total, omitted, comments}` (read-only; no surrounding code—use `read`/`get_pr_diff`).", schema: PR_CONTEXT_NUMBER_ARG_SCHEMA, handler: listPrReviewComments }),
  defineMcpTool({
    name: "commit_and_push",
    description:
      "Stage all changes, commit, and push the checked-out branch (never rewrites history; clean unreviewed changes first). " +
      "Sub-issue branches cut from parent; empty first run returns `committed: false, pushed: false`. " +
      "To resolve merge conflicts, edit files (binaries: `git show :2:<path>` / `:3:<path>`) and pass all unmerged paths in `resolved_paths`. " +
      "Permanent push refusals roll back the local commit.",
    schema: COMMIT_AND_PUSH_SCHEMA,
    handler: commitAndPush,
  }),
  defineMcpTool({
    name: "open_base_edit_pr",
    description:
      "Open a separate PR amending `.github/atomaton/` on the base branch (`config.yaml` refused) without touching this checkout or ending the run. " +
      "Commits directly on base tree, pushes `atomaton/amend-<id>`, and dispatches CI (`validation_dispatched`). Each file takes unique `old`/`new` or `content`.",
    schema: OPEN_BASE_EDIT_PR_SCHEMA,
    handler: openBaseEditPr,
  }),
  defineMcpTool({
    name: "merge_pr",
    description:
      "Merge this PR run's own PR (refused on issue runs). If only behind base, CI pending, or queued behind others, queues it and ENDS THE SESSION " +
      "(pass `report` as closing comment). Returns `merged: false` with open-ended `blockers` if unmergeable/unqueuable (do not retry blindly; inspect via `check_merge_readiness`).",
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
