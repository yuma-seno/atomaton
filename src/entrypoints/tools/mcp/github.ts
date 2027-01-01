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
    description: "Create a GitHub issue and link it under the issue THIS RUN is working on, as a child of it. Use this for durable work items and for the sub-issues a decomposition is made of; the new issue is always linked under the current issue and always carries the sub-issue label, and the call is refused on a pull request run and on a run with no current issue. To file an issue that is nobody's child -- a defect in the tools, or a decision somebody has to make -- use create_root_issue. The two turn labels (`atomaton/in-progress`, `atomaton/waiting-for-person`) are moved by the machinery alone and a newly created issue carries neither, so never pass one in `labels`. A call with no body -- omitted, empty, or whitespace only -- creates nothing and is refused: a child's body is the work order the agent started on it is given. This mutates GitHub and records the operation in Atomaton's audit log.",
    schema: ISSUE_ARGS_SCHEMA,
    handler: createSubIssue,
  }),
  defineMcpTool({
    name: "edit_sub_issue_body",
    description: "Replace the body of a sub-issue of the issue THIS RUN is working on, before any agent has been started on it, so that the agent that is started later is given the new body. The title is not changed; a change big enough to need a new title is `close_sub_issue` and a new `create_sub_issue`. Refused, and nothing changed, when the issue is not a child of this run's issue (and on a pull request run), is already closed, or already launched -- launched is read from the issue's thread (a dispatch record), so a child a person started with `/engineer` counts, and a thread that cannot be read counts too. If the plan changed for a launched child, write it on that child's thread. The check and the edit are two calls: a person who launches the child between them has the new body written under a running agent. This mutates GitHub and records the operation in Atomaton's audit log.",
    schema: SUB_ISSUE_EDIT_SCHEMA,
    handler: editSubIssueBody,
  }),
  defineMcpTool({
    name: "close_sub_issue",
    description: "Close a sub-issue of the issue THIS RUN is working on as not planned, before any agent has been started on it, with `reason` posted as a comment on it. A closed child is not launched and no longer holds this issue open. It also withdraws a sub-issue that was returned unfinished (`return_to_parent`): `reason` is posted on it and it no longer holds this issue from being concluded. Otherwise refused, and nothing changed, in the same cases as `edit_sub_issue_body`: not a child of this run's issue (or a pull request run), already closed, already launched, or a thread that cannot be read. The check and the close are two calls: a person who launches the child between them has it closed under a running agent. This mutates GitHub and records the operation in Atomaton's audit log.",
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
      "Conclude work on YOUR CURRENT issue and end your session. Use it for an issue whose " +
      "work has been delivered -- a merged pull request, a published document, a child's " +
      "report on its way back to its parent. Not for a question a person asked or an " +
      "investigation they are waiting on: end those by posting the report as your closing " +
      "message, leaving the issue open for them. Your summary is posted " +
      "as the comment this call ends on; a sub-issue's close fires its parent's " +
      "phase-gating. The branch is checked first: a close is refused while work is " +
      "undelivered, and a refusal keeps the turn. A conclusion -- closed or author asked -- " +
      "ends the session when the call returns. Refused on a pull request run, whose " +
      "outcome is merge_pr and the post-merge dispatch.",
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
      "Give YOUR CURRENT sub-issue back to its parent unfinished, because another issue (`needs`, a " +
      "root issue of this repository) has to be completed first, and end your session. Use it, " +
      "rather than waiting, for a fix that has to land on this repository's default branch. The sub-issue " +
      "is closed as not planned with its branch kept, its open pull request is closed, and the " +
      "parent is told what it needs; the parent cannot be concluded while an unfinished sub-issue " +
      "stands. Push your work with commit_and_push first. Refused, with nothing written: on a root " +
      "issue; on a sub-issue no agent launched; with uncommitted or unpushed changes; while a " +
      "launched sub-issue of yours is open; and when `needs` is a pull request, is itself a " +
      "sub-issue, is the root of this tree, or was closed without being completed. Works from a " +
      "pull request run too, on the issue the pull request delivers.",
    schema: RETURN_TO_PARENT_SCHEMA,
    handler: returnToParentTool,
  }),
  defineMcpTool({
    name: "wait_for_issue",
    description:
      "Park YOUR CURRENT issue until another issue that already exists (`issue`) is closed, and end " +
      "your session. Once that one is closed, an agent is started on your issue again and told " +
      "whether it was completed. Use it instead of create_root_issue when the issue to wait for " +
      "is already filed. Push anything worth keeping with commit_and_push first. Refused, with " +
      "nothing written: when `issue` is your own, is a pull request, or is already closed -- if it " +
      "was completed, take the change in with merge_base_into_branch and carry on. Works from a pull " +
      "request run too, on the issue the pull request delivers. " +
      "A sub-issue does not wait here for a fix that has to land on this repository's default " +
      "branch: it uses return_to_parent. Never wait for an ancestor of your issue, or for an issue " +
      "that is waiting for yours: neither resolves by itself.",
    schema: WAIT_FOR_ISSUE_SCHEMA,
    handler: waitForIssueTool,
  }),
  defineMcpTool({
    name: "create_root_issue",
    description: "Create a GitHub issue that is nobody's child: no parent is linked, no sub-issue label is applied, and no aggregation will ever pick it up. NOT for a defect in the code of the work tree this run is in (a run on a `atomaton/issue-*` branch or on an issue that has a parent): report that on your own issue or pull request and leave the turn with a person. Pass `path` (the file the defect is in, or `null`): outside yuma-seno/atomaton, a file a release delivered is refused, and the tool posts the text for yuma-seno/atomaton on this run's issue or pull request, marks it waiting for a person, and returns an error. Use this to report a defect in the tools or the environment, and to raise a decision that has to be made before there is any work to decompose. Unlike create_sub_issue it may be called on a pull request run, which is where such a report most often originates. Two things happen around the filing. For a defect report pass `defect: {source, kind}`, and pass `defect: null` for anything else. An open issue filed with the same `defect` key, however differently it is worded, or one that already carries the same title, is not filed again: the report goes onto that issue as a comment and the result says `created: false, duplicate_of: <n>`, so do not file it again yourself — and `linked` says whether that comment landed: when it is false the report reached nobody, `note` carries the reason GitHub gave, and calling the tool again retries the comment without filing a second issue. And unless the repository sets `agents.on_agent_issue: off`, an agent is started on the issue right away (not on one matched by its `defect` key, which has had its own) — the machinery's own filing produces no event any workflow would react to. When this run's own issue cannot go on until the new one is fixed, pass `waiting_issue` (that issue's number; no other is accepted). THAT CALL ENDS THE SESSION: the issue starts waiting as it would for a child, so `commit_and_push` anything worth keeping first and do not plan further work after it. Once the new one is closed, the machinery comments on the waiting issue, saying whether it was completed, and starts an agent on it again. The one exception is a sub-issue that needs a fix that has to land on this repository's default branch, which waiting never brings into its branch: it omits `waiting_issue` and calls `return_to_parent` with the new issue as `needs`. For anything else, such as a person's decision or a fix in another repository, a sub-issue waits like any other issue. No agent is started on an issue while its sub-issues are still working, here or for a duplicate filed onto it. The result says which agent and what happened in `auto_start`. The two turn labels (`atomaton/in-progress`, `atomaton/waiting-for-person`) are moved by the machinery alone and a newly created issue carries neither, so never pass one in `labels`. A call with no body -- omitted, empty, or whitespace only -- creates nothing and is refused: the body is what the person triaging it reads and what an agent started on it is given. Returns {number, url, parent: null, root: true} when it filed one and {number, url, created: false, duplicate_of} when it did not, and mutates GitHub either way: a new issue, or a comment on the one that already carried the key or the title.",
    schema: ROOT_ISSUE_ARGS_SCHEMA,
    handler: createRootIssue,
    // Zod's `defect: Required` does not say that `null` is an answer.
    guidance: (args) =>
      "defect" in args
        ? undefined
        : "create_root_issue needs `defect`: `{source, kind}` for a defect report, so that a second " +
          "report of it lands on the same issue, or `null` for anything else. Call it again with one of those.",
  }),
  defineMcpTool({ name: "get_issue", description: "Retrieve one issue's — or, when the number names one, pull request's — title, body, state, labels, timestamps, comment count, and what it is attached to: its parent issue, its sub-issues, and the pull requests that say they close it (each marked merged or not). The result carries `kind` (`issue` or `pull_request`) because the two share one number space, so a read pointed at the other kind still resolves. It does NOT return the comments themselves — use get_issue_comments for those, which takes a range. `total_comments` is GitHub's own count of the whole conversation, and `total_comments_unavailable` says why instead when the count could not be read. Returns a JSON object and does not mutate GitHub.", schema: ISSUE_CONTEXT_NUMBER_ARG_SCHEMA, handler: getIssue }),
  defineMcpTool({ name: "list_issues", description: "List issue summaries in the current repository, optionally filtered by state and labels. Use this to discover or scan issues; use get_issue when full body and comments are needed. Returns {state, labels, limit, returned, total, issues} and does not mutate GitHub: `state` and `limit` are the values actually applied, defaults included, `returned` is how many `issues` holds, and `total` is how many match the same filter on GitHub -- a `total` above `returned` means this answer is one page of them. (`total_unavailable` says why instead, when the count could not be read.)", schema: LIST_ISSUES_SCHEMA, handler: listIssues }),
  defineMcpTool({ name: "get_issue_comments", description: "Read a range of one issue's comments, numbered from 1 in the order they were posted. Pass `from` (and optionally `to`) to read exactly the comment a search result pointed at; with no range it returns the last few, and `showing` always names which of how many against GitHub's count of the whole conversation, so a read that is not the whole of it says how to read the rest rather than looking like the end. A comment longer than the read's budget comes back as a marked segment; the marker names the `body_offset` that reads the rest, which needs `from` naming that one comment. Each result also carries the issue's title, state, `kind` (`issue` or `pull_request`), parent, and the pull requests that close it, so a comment read on its own is not mistaken for settled work when its pull request is still open. Returns JSON and does not mutate GitHub.", schema: ISSUE_COMMENTS_SCHEMA, handler: getIssueComments }),
  defineMcpTool({ name: "create_pr", description: "Create a pull request from the checked-out Atomaton branch and return its number, URL and base. The base is resolved from the tree and is not yours to choose: a sub-issue's pull request targets its parent's branch (created here if it is not on origin yet; the call is refused when that fails), and anything else targets the configured base branch. Call commit_and_push first: this tool requires a clean worktree and exact local/remote HEAD equality, and it never pushes for you. On success it dispatches CI validation -- NOT the reviewer directly: validation runs the checks and then dispatches whichever agent the result calls for, the one named in `reviewer` when CI passes and the one named in `on_red` when it does not. CI cancelled or never concluding starts nobody and leaves it to a person. Read `validation_dispatched`: when it is true the session ends here and you are re-invoked later; when it is false nothing is scheduled and the session stays open for you to act.",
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
    description: "End this pull request run by handing the pull request on once CI has judged its head: `on_green` is dispatched when CI passes and `on_red` when it does not. Call commit_and_push first: local HEAD must be the pull request's head, with a clean worktree. CI that already finished is used as it stands. CI cancelled or never concluding, or a newer commit arriving first, starts nobody and tells a person. Use a `/<agent>` line in your closing message instead when the next agent should start at once. THE SESSION ENDS: pass `report`, your closing report.",
    schema: HAND_OFF_AFTER_CI_SCHEMA,
    handler: handOffAfterCi,
  }),
  defineMcpTool({
    name: "update_pr",
    description:
      "Replace one pull request's body, keeping the parts of it the machinery wrote. Use this after a review round " +
      "or a conflict resolution has changed what the pull request does: its body is what a later reader reads " +
      "first, and this is the only tool that writes one. `pull_number` is required — the target is never inferred " +
      "from this run. The text you pass replaces the prose, and these are kept from the body being replaced and " +
      "written around it: the `/<agent>` reviewer line, the parent-issue, notify and origin-agent tags, the " +
      "`Part of #N` line and the `Opened by` footnote. None of those may appear in the body you pass — the call is " +
      "refused rather than duplicating one — and neither may a closing keyword (`Closes #N`) or a command on a " +
      "line of its own. The title is not changed. Returns {number, url}.",
    schema: UPDATE_PR_SCHEMA,
    handler: updatePr,
  }),
  defineMcpTool({
    name: "get_issue_family",
    description:
      "See the current state of this run's issue and its relatives in one call: the parent, the siblings, this issue and " +
      "its children, each with whose turn it is and how many of its own children are done, and each pull request with " +
      "OPEN/MERGED/CLOSED, draft, CI and whose turn. Takes no arguments; on a pull request run it starts from the issue " +
      "that pull request delivers. Turn words: needs (a person's), running (an agent run holds it), open (neither), done. " +
      "Makes no GitHub API call: it reads the dashboard's data.json over git, a snapshot, not live. The writes at the start and " +
      "end of agent runs and when an issue closes re-read only around their own issue and the recently updated items; the " +
      "patrol re-reads everything about once an hour. So an item, such as a sibling's CI result, can be older than the last " +
      "write, and the answer gives both the last write and the last read of everything. Something missing " +
      "from the data is not proof that it does not exist. To read one of them in detail or live, open it with get_issue, " +
      "get_issue_comments, get_pr, get_pr_diff, get_pr_reviews or list_pr_review_comments. Does not mutate GitHub.",
    schema: z.object({}),
    handler: getIssueFamily,
  }),
  defineMcpTool({ name: "get_pr", description: "Retrieve one pull request's metadata, including state and base/head branches. Use this for PR status and identity; use get_pr_diff or review tools for code and review details. Returns a JSON object and does not mutate GitHub.", schema: PR_CONTEXT_NUMBER_ARG_SCHEMA, handler: getPr }),
  defineMcpTool({ name: "get_pr_diff", description: "Retrieve one pull request's unified diff, saved to a file rather than returned as text: the result is that path and a summary, never the diff itself. The file holds the whole diff when it fits; past that it holds the first part, with a note where the cut falls and `truncated` plus `dropped` saying how much is missing, so read it as partial rather than as all of it. Read the part you need from that path with the `read` tool and a line range, and `grep -n '^diff --git' <path>` shows where each file's section starts. Calling it again for the same pull request overwrites the file with the diff as it is at that call. Returns {saved_to, files_changed, insertions, deletions, truncated, dropped} and does not change GitHub.", schema: PR_CONTEXT_NUMBER_ARG_SCHEMA, handler: getPrDiff }),
  defineMcpTool({ name: "list_prs", description: "List pull request summaries in the current repository, optionally filtered by state. Use this to discover PRs; use get_pr for full metadata. Returns {state, limit, returned, total, pull_requests} and does not mutate GitHub: `state` and `limit` are the values actually applied, defaults included, `returned` is how many `pull_requests` holds, and `total` is how many match the same filter on GitHub -- a `total` above `returned` means this answer is one page of them. (`total_unavailable` says why instead, when the count could not be read.)", schema: LIST_PRS_SCHEMA, handler: listPrs }),
  defineMcpTool({ name: "search_remote_code", description: "Search code through GitHub within the current repository. Use this for remote repository text or symbol discovery when local filesystem search is unavailable; do not use it for uncommitted changes. Returns GitHub CLI search text; a long result is truncated and says so where the cut falls.", schema: SEARCH_CODE_SCHEMA, handler: searchCode }),
  defineMcpTool({ name: "get_branch", description: "Retrieve GitHub's branch metadata for an exact branch name, or report that no such branch exists. Use this to inspect remote branch identity and protection information, not local worktree state. A branch that is not there is an answer, not an error: it returns `{branch, exists: false}`, so this is the tool for checking before you create one. When the branch does exist it returns `branch`, `exists`, `sha` and `protected` -- the head commit's SHA, not the commit itself; use get_pr_diff or bash git log for commit content. Does not mutate GitHub.", schema: GET_BRANCH_SCHEMA, handler: getBranch }),
  defineMcpTool({
    name: "sync_branch",
    description: "Synchronize the checked-out branch with its remote counterpart and report ahead/behind status. Use this after a non-fast-forward push failure or before retrying branch publication; it fast-forwards only when safe. It never rebases or force-pushes, and reports diverged branches for explicit resolution. A branch that is not on the remote reports `remote_missing` with `ahead` and `behind` null: neither was measured, so neither reads as an up-to-date branch. It does NOT bring the base branch in — a conflict with the base, or a change you need from it, is merge_base_into_branch's job.",
    schema: SYNC_BRANCH_SCHEMA,
    handler: syncBranch,
  }),
  defineMcpTool({
    name: "merge_base_into_branch",
    description:
      "Bring this run's base branch into the checked-out branch, as a merge commit, and push it. Use it for a conflict with the base, or for a change your work needs from it; a pull request that is only behind its base does not need it, because merge_pr queues it and the queue brings the base in. The base is resolved the way create_pr resolves it: a sub-issue's is its parent's branch, anything else the configured base branch, and a pull request run's is the base the pull request aims at. A sub-issue's run with no branch of its own yet gets none here and nothing is pushed: the parent's branch is checked out, detached, as it stands now, and the answer is 'up_to_date' with `branch` null; the first commit_and_push with a change makes the branch. It takes no arguments and writes to no branch but this one: no cascade, no writes to a child's or sibling's branch, no rebase, no force-push. Returns {status: 'up_to_date'} when the base is already an ancestor, {status: 'merged', base, base_sha, commit} after a clean merge, or {status: 'conflicts', base, base_sha, files} — in which case nothing is committed and the conflicts are left in the worktree: a text file holds git's markers, and both sides of every path stay in the index (`git show :2:<path>` this branch, `git show :3:<path>` the base), so a binary conflicted path is decided the same way. Resolve each one and call commit_and_push with resolved_paths naming it to close the merge. A push GitHub refuses permanently — a path this credential may not write, a protected branch — takes the merge commit back off the branch and leaves the worktree clean at the commit before it, rather than leaving a commit every later push carries into the same refusal. Every outcome is recorded in the ops log.",
    schema: z.object({}),
    handler: mergeBaseIntoBranch,
  }),
  defineMcpTool({ name: "get_check_runs", description: "Retrieve GitHub Actions and other check runs for a commit, branch, or tag. Use this to verify CI status after pushing or before merge decisions. Returns one object per check with `name`, `status`, `conclusion` and `html_url` -- follow the URL for a failing check's log, which is not included. Does not wait for incomplete checks.", schema: GET_CHECK_RUNS_SCHEMA, handler: getCheckRuns }),
  defineMcpTool({
    name: "list_workflow_runs",
    description:
      "List GitHub Actions workflow runs in this repository, newest first, optionally for one workflow file, branch or status. " +
      "Returns {limit, total, returned, runs}; each run is {id, name, status, conclusion, head_branch, head_sha, created_at, html_url}. " +
      "`limit` defaults to 10, maximum 50. `total` is GitHub's count of the same filter, and a `note` says when the list is a page of it or was cut to fit the output budget. " +
      "Use get_workflow_run with a run's `id` for its jobs and steps. Read-only.",
    schema: LIST_WORKFLOW_RUNS_SCHEMA,
    handler: listWorkflowRuns,
  }),
  defineMcpTool({
    name: "get_workflow_run",
    description:
      "Read one workflow run and its jobs. Returns the run's {id, name, status, conclusion, head_branch, head_sha, created_at, html_url} and `jobs`, each with {id, name, status, conclusion, failed_steps, steps}, " +
      "where `steps` are {name, status, conclusion} (at most 40 per job; `failed_steps` always names the failing ones). Failed and timed-out jobs come first, passed and skipped ones last. " +
      "When the answer is too large, `steps` are dropped from jobs before any job is; if jobs are still left over, the `note` names the `from` that reads them. " +
      "Use get_job_log with a job's `id` for its log. Read-only.",
    schema: GET_WORKFLOW_RUN_SCHEMA,
    handler: getWorkflowRun,
  }),
  defineMcpTool({
    name: "get_job_log",
    description:
      "Read the log of one workflow job as text: a header naming the line range, then the lines, with GitHub's per-line timestamps removed. " +
      "What comes back is the END of the log, where a failure is; the log is cut from the start, and the text says so and names the " +
      "`end_line` that reads the part before it. Pass `end_line` to read a window ending there. " +
      "A log over 4,000 characters is also saved whole to a file the text names, with its line and byte counts, and about 3,000 characters come back: " +
      "`grep` or `read` that file to find something in the middle. " +
      "Fails when the log has expired (GitHub keeps them for a limited time) or the token cannot read Actions. Read-only.",
    schema: GET_JOB_LOG_SCHEMA,
    handler: getJobLog,
  }),
  defineMcpTool({
    name: "check_merge_readiness",
    description:
      "Report whether a pull request can be merged right now, and every reason it cannot. Read the `blockers` array rather than assuming a fixed set: kinds include failing, pending and absent required checks, merge conflicts, a branch behind its base, branch protection, draft state, a human author, a change under a governed path, a condition this project declared in `merge.gates`, and merge policy. Call this before merge_pr, and to explain a refused merge. A head commit no validation was ever started for is `validation-not-started`: a person must start \"Atomaton Validate PR\", and this call starts nothing. A required check whose mirror on the head commit holds an older verdict than CI's own run of the same name is `checks-stale`. A required check that has not registered yet while a workflow run for the head commit is still going is `checks-pending`, not `checks-missing`: the run in flight will create it. Read-only.",
    schema: PR_CONTEXT_NUMBER_ARG_SCHEMA,
    handler: checkMergeReadiness,
  }),
  defineMcpTool({ name: "get_pr_reviews", description: "Retrieve submitted review summaries for one pull request. Use this to inspect review decisions and bodies; use list_pr_review_comments for line-level code comments. Returns { total, omitted, reviews } where each review has `author`, `state`, `submittedAt` and `body`; a non-zero `omitted` means the rest did not fit and you have not seen them all. Does not mutate GitHub.", schema: PR_CONTEXT_NUMBER_ARG_SCHEMA, handler: getPrReviews }),
  defineMcpTool({ name: "list_pr_review_comments", description: "Retrieve line-level review comments for one pull request. Use this to find file- and line-specific feedback; use get_pr_reviews for overall review decisions. Returns { total, omitted, comments } where each comment has `author`, `path`, `line`, `in_reply_to` and `body`; the surrounding code is not included, read it with the `read` tool or get_pr_diff, and a non-zero `omitted` means the rest did not fit. Does not mutate GitHub.", schema: PR_CONTEXT_NUMBER_ARG_SCHEMA, handler: listPrReviewComments }),
  defineMcpTool({
    name: "commit_and_push",
    description: "Stage all worktree changes, create one commit, and push the checked-out branch to origin. Use this after validation and before create_pr; do not call it with unrelated or unreviewed changes present. Returns JSON success status and fails rather than rewriting remote history. A sub-issue's branch is cut from its parent's branch and the work already written against the base branch is carried onto it; an issue run with no branch yet and nothing to publish gets none, and answers `committed: false, pushed: false`; where a file both sides changed, this refuses naming those files. A conflict is resolved by declaring it: pass resolved_paths naming each path, after writing the side you want into the file. Nothing else counts as a resolution — a text file's markers are a backstop, and a binary has none, so both sides sit in the index (`git show :2:<path>` the version already on the branch, `git show :3:<path>` the one this run brings) until you choose. While a merge is in progress it refuses until every conflicted path is declared, and closes the merge as a merge commit once they are (the message then records the base that was taken in). A push GitHub refuses permanently — a path this credential may not write, a protected branch — does not leave the commit stranded: the commit this call made is taken back off the branch, and the error says what was removed, where the work still is, and that the same content meets the same refusal.",
    schema: COMMIT_AND_PUSH_SCHEMA,
    handler: commitAndPush,
  }),
  defineMcpTool({
    name: "open_base_edit_pr",
    description:
      "Amend this project's own machinery on the BASE BRANCH and open a separate pull request for it, without touching " +
      "this run's checkout, HEAD or index — and without ending this run. Use it when what you found wrong is a prompt, a " +
      "skill, an agent definition or a script under `.github/atomaton/`: through commit_and_push that fix would be " +
      "reviewed as part of the issue's feature and would vanish with it. The commit is built from git objects on the " +
      "base branch's current tree, pushed to `atomaton/amend-<id>`, and the pull request targets the base branch with no " +
      "parent-issue link, so it belongs to no node and nothing waits on it. Each file takes `old`/`new` (the replacement " +
      "must match exactly once in the file as the base branch holds it now, or nothing is pushed) or `content` (the " +
      "whole new file). `config.yaml` is refused: it decides which credentials a run may reach. CI is dispatched, and `validation_dispatched` " +
      "says whether it started.",
    schema: OPEN_BASE_EDIT_PR_SCHEMA,
    handler: openBaseEditPr,
  }),
  defineMcpTool({
    name: "merge_pr",
    description: "Merge the pull request this run is on — the run's own node is the only pull request it will merge; the call is refused when this run is on an issue. When all that stands in the way is that the branch is behind its base or CI is still running, or other pull requests are already queued for the same base, it queues the pull request instead and ENDS THE SESSION: the queue merges the base in, waits for CI and merges, and hands it back on a conflict or a failing check. So pass `report`, your closing report, whenever you call it. Then continues Atomaton's issue handoff. Refuses and returns merged:false with a `blockers` list whenever the PR is neither mergeable nor queueable. The list is open-ended, so read it rather than assuming a fixed set: it covers failing, pending and absent required checks, conflicts, a branch behind its base, branch protection, draft state, a human author, a change under a governed path, a condition this project declared in `merge.gates`, and merge policy. A refusal is a decision or a real defect, never a condition to retry around — read `blockers`, and use check_merge_readiness for detail. On success this may merge the PR, close its linked issue, and dispatch follow-up work.",
    schema: z.object({
      report: z
        .string()
        .optional()
        .describe("Your report on this pull request. Posted as the run's comment when the pull request is queued, which ends the session."),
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
