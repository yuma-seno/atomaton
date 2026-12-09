/**
 * permissions.ts — Shared `GITHUB_TOKEN` permission set used across nearly
 * every Atomaton workflow file. `atomaton-entry`, `atoma-auto-trigger`,
 * `atomaton-manual-comment`, `atoma-pr-review`, `atomaton-runner`, and
 * `atomaton-sub-issue-closed` all need the identical full set (they may create
 * branches, manage labels, post comments, and dispatch follow-up runs) --
 * before this existed, that was 6 independently hand-copied object literals
 * with no compiler link between them, free to silently drift apart (e.g. one
 * file's permissions getting tightened/loosened without the others noticing).
 * Three are legitimate exceptions, and two of them are one key: `atomaton-pr-closed`
 * drops `pull-requests` to `read` (its PR metadata stays read-only, and since #352 its
 * close jobs also strip the turn labels, which is `issues: write` from the shared set,
 * not PR access), and `atomaton-pr-entry` drops `contents` to `read` (it starts a
 * workflow and comments, and writes nothing to the repository -- on a
 * `pull_request_target` trigger that difference is what a future edit could reach).
 * Spread `ATOMATON_WORKFLOW_PERMISSIONS` and override just that key there, rather than
 * duplicating the whole object.
 *
 * `atomaton-deploy-entry` declares its own two keys instead (`contents: read`,
 * `actions: write`) and must not be given the shared set: a `push` run takes its
 * workflow file from the pushed commit, so every permission it holds is one a pushed
 * copy of that file holds, and it has no reason to reach issues or pull requests at all.
 */
import type { GeneratedWorkflowTypes as GWT } from "@github-actions-workflow-ts/lib";

export const ATOMATON_WORKFLOW_PERMISSIONS: GWT.PermissionsEvent = {
  actions: "write",
  issues: "write",
  "pull-requests": "write",
  contents: "write",
  // Read-only, and added because `check_merge_readiness` reads the check runs on
  // a head commit to say which one is failing. Declaring any permission sets every other
  // one to `none`, and on a PUBLIC repository that still worked -- the data is public, so
  // the endpoint served it anyway. On a private repository it does not: the reviewer got
  // `Resource not accessible by integration` on the first run after this repository went
  // private, having succeeded 220 times before it. A template meant to be adopted cannot
  // depend on its own repository being public.
  checks: "read",
};
