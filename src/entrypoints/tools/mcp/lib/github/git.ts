/**
 * git.ts — the local `git` work a run does on its own branch: the commit and push that
 * carry the work, the fast-forward that recovers a rejected push, and bringing the base
 * branch in when it has moved ahead. Conflicts are declared here, so the rules for what
 * counts as unresolved live here too.
 *
 * One family because the calls are one sequence: `commit_and_push` refuses on a
 * conflict, `merge_base_into_branch` leaves one, and `sync_branch` is what a rejected
 * push is recovered with. `create_pr` is the step these lead to, and it is in
 * `pr-write.ts`.
 */

import { readFileSync } from "node:fs";
import { join } from "node:path";
import { gitRun, nothingToCommit } from "../../../../../adapters/github/gh.ts";
import { gitFetch, gitPush } from "../../../../../adapters/github/git-network.ts";
import { listOpenPullRequestsOnHeadOnce } from "../../../../../adapters/github/ops/pull-request.ts";
import { commentOnWithIdDetailed, updateCommentDetailed } from "../../../../../adapters/github/ops/comment.ts";
import { logOp } from "../../../../../adapters/runner/ops-log.ts";
import { report } from "../../../../../adapters/mcp/mcp-report.ts";
import { HOLD_TAG, withLLMContext } from "../../../../../adapters/github/tags.ts";
import { z } from "../../../../../adapters/mcp/mcp-tool.ts";
import {
  awaitsBranch,
  branchForCommit,
  checkedOutWorkBranch,
  commitsNotOnOrigin,
  resolveBranch,
  stackedPrBase,
} from "../../../../../adapters/github/branch-placement.ts";
import { baseBranch, checkedOutBranch } from "../../../../../adapters/github/branch-reads.ts";
import { readPullRequestOrThrow } from "../../../../../adapters/github/pull-request.ts";
import { isPrRun, nodeNumber } from "../../../../../adapters/runner/run-node.ts";
import { dispatchPrValidation, holdAnnouncing } from "../../../../../adapters/actions/dispatch-targets.ts";
import { log, REPO, mcpFail, SYNC_BRANCH_SCHEMA, COMMIT_AND_PUSH_SCHEMA } from "./plumbing.ts";
import { refuseClosingKeywords } from "./bodies.ts";
import { endingIdentity } from "../../../lib/turn-identity.ts";

/**
 * The first line of git's own record of the merge in progress, or "".
 *
 * Read rather than recomposed. `git merge -m` writes the message into `MERGE_MSG`, so
 * a merge `merge_base_into_branch` started leaves `Merge base branch 'main' (abc1234)
 * into 'atomaton/issue-3'` there, and git's own default leaves what it decided. The
 * base a conflicted merge came from was fixed when that merge started, and asking the
 * configuration again later can answer a different branch.
 */
function mergeMessage(): string {
  const dir = gitRun("rev-parse", "--git-dir");
  if (dir.code) return "";
  try {
    const text = readFileSync(join(dir.stdout.trim(), "MERGE_MSG"), "utf8");
    return text.split("\n").map((line) => line.trim()).find((line) => line && !line.startsWith("#")) ?? "";
  } catch {
    return "";
  }
}

/**
 * The paths git still holds as unresolved in the index.
 *
 * Asked of the INDEX and nothing else. This used to narrow that answer to the paths
 * whose FILE still held `<<<<<<<` markers, so that an agent could resolve a text
 * conflict by editing without staging it -- raw `git add` is a mutation the shell guard
 * refuses. The narrowing was a text-only heuristic, and it lost the other kind silently
 * (#381): a conflicted binary never holds markers, the worktree copy is the OTHER side's
 * bytes, so the filter read the path as resolved, `git add -A` staged that side, and the
 * run's own version was committed away without a word.
 *
 * So resolution is DECLARED now, not inferred: `commit_and_push` takes `resolved_paths`,
 * stages exactly those, and asks the index again. A declaration is the one thing the
 * worktree cannot answer for itself -- bytes written into a binary are indistinguishable
 * from the bytes that were never touched.
 *
 * Read BEFORE `git add -A`, which is what stages a conflicted path and so tells git the
 * conflict is resolved.
 */
function unresolvedConflictPaths(): string[] {
  const unmerged = gitRun("diff", "--name-only", "--diff-filter=U");
  if (unmerged.code) return [];
  return unmerged.stdout.split("\n").map((line) => line.trim()).filter(Boolean);
}

/**
 * Whether a file still holds git's conflict markers.
 *
 * The backstop on a declaration, and nothing else: staging a path is what tells git it
 * is resolved, so a careless declaration would commit `<<<<<<<` into the branch. Binary
 * is skipped by git's own test for it, a NUL byte -- a resolved binary holds whichever
 * side the agent wrote there, and no byte pattern in it means anything.
 */
function holdsConflictMarkers(path: string): boolean {
  try {
    const bytes = readFileSync(path);
    if (bytes.includes(0)) return false;
    return /^(?:<{7} |>{7} )/m.test(bytes.toString("utf8"));
  } catch {
    // Gone from the worktree, which is a resolution: `add -A` stages the deletion.
    return false;
  }
}

/**
 * The refusal for conflicts no declaration has claimed yet.
 *
 * Says where both sides actually are. `:2` is the version already on this branch and `:3`
 * the one this run brings, and the index holds both for a binary exactly as it does for
 * text -- which the worktree does not: there, a text file carries markers and a binary
 * carries one side's bytes with no sign that the other exists. Promising markers for
 * every path is what made the binary case invisible, so the wording separates the two.
 */
function unresolvedConflictRefusal(paths: string[], merge: boolean): string {
  return (
    `${merge ? "The merge in progress" : "The worktree"} still has unresolved conflicts: ${paths.join(", ")}. ` +
    "Nothing was committed. Both sides of each are in git's index: `git show :2:<path>` is the version " +
    "already on this branch, `git show :3:<path>` the one this run brings. Write the one you want into " +
    "the file (a text file also holds git's conflict markers; a binary holds one side's bytes and no " +
    "markers, so the index is where you see the other), then call commit_and_push again with " +
    `resolved_paths naming each path you resolved${merge ? " to close the merge" : ""}.`
  );
}

/**
 * The merge an unfinished `merge_base_into_branch` left behind, if there is one.
 *
 * `MERGE_HEAD` is git's own record that the next commit has two parents. A merge is
 * not the only way to reach a conflicted index, so "is there a merge in progress" and
 * "is anything unresolved" are asked separately: `createStackedBranch` in
 * `branch-placement.ts` re-applies a run's work onto its parent's branch through
 * `git stash pop`, which conflicts the same way and records no `MERGE_HEAD`.
 */
function unfinishedMerge(): { head: string; description: string } | undefined {
  const head = gitRun("rev-parse", "-q", "--verify", "MERGE_HEAD");
  if (head.code !== 0) return undefined;
  return { head: head.stdout.trim(), description: mergeMessage() };
}

/**
 * The commit a push is about to publish, and what undoing it costs.
 *
 * `to` is what `HEAD` named before the commit this push carries. A `soft` undo keeps that
 * commit's tree in the index, which is exactly where `commit_and_push`'s work lives: the
 * files go back to being staged, so the next commit carries them. A `hard` undo is for
 * `merge_base_into_branch`, whose merge only ever runs on a clean worktree — there is
 * nothing there to keep, and the merge itself is reproducible by running it again.
 */
interface CommitUndo {
  to: string;
  mode: "soft" | "hard";
}

/**
 * Whether git's words are a rejection that retrying cannot change.
 *
 * Deliberately narrow, and the narrowness is the point. `refusing to allow` is GitHub's
 * own template for a credential that may not write a path it was handed — observed on a
 * GitHub App with no `workflows` permission against a commit touching `.github/workflows/`
 * (#799) — and `protected branch` and `resource not accessible` are GitHub's words for a
 * boundary of the same kind, recorded from its documented messages rather than measured
 * here.
 *
 * A non-fast-forward is NOT one of these, and that is the case the boundary was drawn
 * around. It is recoverable through `sync_branch`, and undoing a commit for it would leave
 * a dirty worktree that both `sync_branch` and `merge_base_into_branch` refuse — turning a
 * recoverable rejection into a dead end. A false negative costs the agent what it always
 * cost, a stranded commit; a false positive costs it work it could have kept, so anything
 * uncertain is left out.
 */
function permanentPushRejection(text: string): boolean {
  return /refusing to allow|protected branch|resource not accessible/i.test(text);
}

/**
 * Take the commit a permanently refused push carried back off the branch, and say what is
 * left.
 *
 * The removal happens here because the shell guard refuses a raw `git reset`, and rightly:
 * a reset is a history rewrite nobody asked for. This is the narrower statement of it — the
 * commit THIS call just made, and only while nothing has reached the remote, so nothing
 * outside this checkout can have observed it.
 *
 * The op is `push_rollback` rather than a form of `commit_and_push` because `changedSoFar`
 * (`machinery/lib/agent-env.ts`) reads any `commit_and_push` line as a run that moved its
 * work along, and an undone commit moved nothing.
 */
function undoRefusedPush(refusal: string, branch: string, undo: CommitUndo): string {
  const head = gitRun("rev-parse", "HEAD");
  if (head.code) {
    return (
      `${refusal}\n\nGitHub refused this push permanently, and the commit it carried could not be read back ` +
      `to remove it: ${head.stderr || head.stdout}`
    );
  }
  const from = head.stdout.trim();
  const reset = gitRun("reset", undo.mode === "soft" ? "--soft" : "--hard", undo.to);
  if (reset.code) {
    return (
      `${refusal}\n\nGitHub refused this push permanently. The commit it carried (${from.slice(0, 12)}) is still ` +
      `on '${branch}': removing it failed (${reset.stderr || reset.stdout}), so every later push of this branch ` +
      `carries it and meets the same refusal.`
    );
  }
  logOp("push_rollback", { branch, from, to: undo.to, mode: undo.mode });

  const where =
    undo.mode === "soft"
      ? "Nothing was lost: those changes are still in the worktree and staged in the index, so a commit that " +
        "leaves the refused path out carries them."
      : "The worktree is clean at that commit again, and merge_base_into_branch rebuilds the merge — which meets " +
        "the same refusal while its cause stands.";
  return (
    `${refusal}\n\nGitHub refused this push permanently, so the commit it carried (${from.slice(0, 12)}) was taken ` +
    `back off '${branch}', which is at ${undo.to.slice(0, 12)} again. ${where} Retrying the same content meets the ` +
    `same refusal: the message above names the path and the permission, and neither changes on its own.`
  );
}

/**
 * Push the checked-out branch, and make GitHub run the required check on its new head.
 *
 * One copy for both callers that publish: `commit_and_push`, and
 * `merge_base_into_branch`'s merge commit. A second copy would be a second place for
 * the validation dispatch below to be forgotten — and forgetting it is invisible: the
 * pull request keeps the check its previous head commit had, so the ruleset reads the
 * required context as missing and the merge stays refused.
 *
 * A push to a branch that already has a pull request has to be validated the same way
 * the first push was. Nothing else will do it: GitHub raises no event for a push made
 * with GITHUB_TOKEN, so neither CI nor any routing workflow hears about this commit.
 *
 * Skipped when there is no pull request yet, which is the ordinary first push:
 * `create_pr` dispatches validation itself once the pull request exists, and
 * validating a branch with nothing to merge into would only burn a CI run.
 *
 * Repeated pushes within one run each dispatch, and the validation workflow's own
 * concurrency group collapses them, keeping the last.
 *
 * Returns whether the remote moved, so a caller can report honestly that it pushed
 * nothing. `undo` is the commit to take back when GitHub refuses the push for a reason
 * that retrying cannot change; without it, a refusal is reported as it always was.
 */
function pushBranch(branch: string, undo?: CommitUndo): boolean {
  const { code, stdout, stderr } = timed("push", () => gitPush(branch));
  if (code) {
    const refusal = stderr || stdout;
    mcpFail(undo && permanentPushRejection(refusal) ? undoRefusedPush(refusal, branch, undo) : refusal);
  }
  trackPushed(branch);
  const pushed = !/Everything up-to-date/i.test(`${stdout} ${stderr}`);
  // An up-to-date push still dispatches: a call that timed out may have pushed already,
  // and its retry sees "up to date" with nothing validating the head.
  timed("dispatch", () => dispatchAfterPush(branch, { retried: !pushed }));
  return pushed;
}

/**
 * What `git push -u origin <branch>` would have left in the work tree. The push itself
 * runs on a git directory of the machinery's own, which moves no ref here.
 */
function trackPushed(branch: string): void {
  gitRun("update-ref", `refs/remotes/origin/${branch}`, `refs/heads/${branch}`);
  gitRun("config", `branch.${branch}.remote`, "origin");
  gitRun("config", `branch.${branch}.merge`, `refs/heads/${branch}`);
}

/**
 * Hold comment plus validation dispatch for the pull request open on `branch`, if any.
 *
 * `retried` is a call that moved nothing, so the head may already have its validation:
 * it is skipped when a hold naming this head stands (never a second hold for one head),
 * and otherwise names `head` so a live run is reused.
 */
function dispatchAfterPush(branch: string, options: { retried?: boolean } = {}): void {
  const retried = options.retried === true;
  const open = listOpenPullRequestsOnHeadOnce(REPO, branch);
  if (!open.code) {
    try {
      // A branch name is not unique across a repository and its forks, and `--head` takes
      // only the name (#1216), so ownership is read beside the number: only a pull request
      // whose head branch lives in THIS repository is this run's, the same fact
      // `prOnHead` filters an update run on (#1212). A fork's same-named branch puts
      // its pull request in this list, and a push comment or a validation dispatch on that
      // number would land on a stranger's thread and start a run on this branch for it.
      const listed = JSON.parse(open.stdout || "[]") as { number: number; isCrossRepository?: boolean }[];
      const pr = listed.find((candidate) => candidate.isCrossRepository === false);
      // No reviewer argument. This dispatch exists to refresh the required check on
      // the new head commit, which is about whether the pull request CAN merge -- a
      // different question from whether anyone should look at it. The name is read
      // from the pull request's own body by the validation, so a push does not have
      // to carry it.
      //
      // `pull_request.synchronize` used to start a reviewer here, and only for a
      // person's push. It was removed: nothing starts unless someone asks. An
      // agent that pushed a fix and wants it reviewed hands off by naming the
      // reviewer as its directive, which is the ordinary handoff path.
      //
      // The ask the re-validated run claims is a FRESH comment, posted here — the
      // shape `create_pr` uses for its `waiting` ending (#285). Quoting the pushing
      // run's own ask was the first cut, and it deadlocks the fix cycle: that ask
      // carries THIS run's claim, older than anything the dispatch could write, so
      // the run the validation starts loses the claim race every time and posts
      // nothing — green CI with no verdict, red CI with no fix. The push comment is
      // the record of what this dispatch is answering (the head moved), no earlier
      // claim can hold it, and two validations for one push race on it the way two
      // validations for one command race on the command.
      let pushAsk: string | undefined;
      let pushBody: string | undefined;
      let pushHold: string | undefined;
      let head = "";
      if (pr) {
        const sha = gitRun("rev-parse", "HEAD");
        head = sha.code === 0 ? sha.stdout.trim() : "";
        if (retried && head !== "" && holdAnnouncing(REPO, pr.number, head) !== undefined) return;
        // The hold (#965): while the validation this comment dispatches is running,
        // nothing has claimed anything ON the pull request — the run it starts claims
        // this comment — so without this the pull request's thread reads as a person's
        // and a comment there is kept for a run that is already going. See
        // `adapters/github/tags.ts`'s `HOLD_TAG`.
        //
        // It names the head this push is validating and this run's own #285 identity
        // (#1318): the head is what a later dispatch for the same commit recognises the
        // validation by, and the identity is what keeps the hold from standing this run's
        // own result comment down.
        const run = endingIdentity();
        pushHold = HOLD_TAG.write({ ...(head === "" ? {} : { head }), ask: run.answers, run: run.run });
        pushBody = withLLMContext(
          "exclude",
          `${pushHold}\nAtomaton: pushed ${head.slice(0, 7)} to this pull request. Running CI; the result routes what happens next.`,
        );
        const posted = commentOnWithIdDetailed(REPO, pr.number, pushBody);
        if (posted.code === 0) pushAsk = posted.stdout.trim() || undefined;
        // gh's own words are the only way to tell a rate limit from a permission gap from
        // a 404 — they fail identically from here — so the warning carries them, the way
        // the sibling `gh pr list` failure below does (#1220).
        //
        // The dispatch still goes out (below): since #1230 an ask-less validation reads
        // the request off the pull request's own thread, so a failed comment costs the
        // record, not the run. What is lost, and what the warning says: nothing on the
        // thread names the head this validation is for, and no hold stands there while it
        // runs (#965) — the take-down anchor (#822) the comment would have been is gone
        // with it. Starting nothing would cost those two AND the check AND the hand-off.
        //
        // What the run answers with no ask is the request the thread still carries, and
        // since #1402 that is not the pull request's body line once a dispatch has served
        // it: on a reviewed pull request whose newest run named nobody, the verdict
        // dispatches nobody and the pull request goes to a person. The warning says so
        // rather than promising the reviewer back.
        else
          report(
            "warning",
            `could not post the push comment (${(posted.stderr || posted.stdout || "").trim().slice(0, 300)}); ` +
              "the validation this push starts still goes out, ask-less — it answers the request the pull " +
              "request's thread still carries, and where that is nobody (a body line a dispatch already " +
              "served, a newest run whose closing comment named no agent) it dispatches nobody and the pull " +
              "request waits for a person (#1402). What the failed comment costs is the record and the hold, " +
              "not the run: nothing on the thread names the head this validation is for, and while it runs a " +
              "comment a person posts on the pull request is kept rather than removed with a wait notice (#965).",
          );
      }
      if (pr && pushBody !== undefined) {
        // `pushBody` is always set when `pr` exists, so the second clause is only the
        // narrowing TS cannot see past `pr`; the ask may be undefined here — the comment
        // POST above failed — and the dispatch does not need one any more (#1230): see
        // what the failed-comment warning above says is lost without one.
        // This function's boolean says whether the PUSH moved the remote, not whether
        // the dispatch was sent: a false here means the push is out and nothing will
        // validate it, so the pushing run is told through the report channel (#917).
        // A validation dispatched with no ask answers whatever the pull request's own thread
        // still asks for (`domain/work/turn.ts`, #1230). Since #1402 that excludes the body
        // line once a dispatch has served it: a thread whose newest run named nobody needs
        // the person, which is what the warning below says.
        // No `head`: this dispatch is the first word about the commit it just pushed, so
        // there is nothing an earlier run could be validating for it — the hold above is
        // newer than any run that exists. See `dispatchPrValidation`'s `head`.
        // A retried call names the head: it may already have a run to reuse.
        if (!dispatchPrValidation(REPO, pr.number, branch, { ask: pushAsk, ...(retried && head !== "" ? { head } : {}) })) {
          // The hold comes off with the dispatch that never happened (#965): the marker
          // says the machinery holds this pull request for a validation, and there is
          // none. Left standing it would be the newest turn event for good, and the
          // guard would remove every comment a person writes there waiting for a run
          // nobody started. The comment itself stays, unmarked: the warning below names
          // it, because while its marker stands readiness reads a validation as on its way.
          // No comment, no hold standing — the POST failed — so nothing to clear.
          const cleared = pushAsk === undefined || pushHold === undefined ||
            updateCommentDetailed(REPO, pushAsk, pushBody.replace(`${pushHold}\n`, "")).ok;
          report(
            "warning",
            `CI validation for PR #${pr.number} was NOT dispatched after this push: the push is out on ${branch}, ` +
              `but nothing validates it and no agent is scheduled. Nothing this run can call starts one: ` +
              `check_merge_readiness only reads, and reports validation-not-started for this head until ` +
              `a person starts "Atomaton Validate PR" for the pull request, so tell the person this work belongs to.` +
              (cleared
                ? ""
                : ` The push comment still says this pull request is held for a validation and could not be ` +
                  `edited, which cuts both ways: until a validation runs, a comment a person posts there is ` +
                  "removed with a notice to wait, and `check_merge_readiness` reads that marker as a validation " +
                  `already on its way, so it reports checks-missing rather than validation-not-started. ` +
                  `Removing comment #${pushAsk} clears it — the read stops trusting the marker after twenty ` +
                  "minutes either way."),
          );
        }
      }
    } catch {
      // This call's result is `{ok: true}` and validation was not started. An
      // agent that pushed and expects CI to run would be waiting for something
      // that is not coming, so the discrepancy has to reach it, not the log.
      report(
        "warning",
        "could not read the open pull request list, so CI validation was NOT dispatched for this push",
      );
    }
  } else {
    // One step earlier than the catch: `gh pr list` itself failed, so the block above
    // was never reached and neither the push comment nor the dispatch happened, while
    // the push itself is already out and the call still reports success. Same recovery
    // as the refused dispatch above (#917): nothing in a run starts the validation, and a
    // person's ask-less one reads the request off the pull request's own thread (#1230).
    report(
      "warning",
      `gh pr list failed after the push (${(open.stderr || open.stdout || "").trim().slice(0, 300)}), ` +
        `so whether a pull request is open on ${branch} is unknown: the push comment was not posted and CI ` +
        `validation was NOT dispatched for this push. Retrying this call does not reach the dispatch again ` +
        `while the branch is already up to date. Nothing this run can call starts a validation: ` +
        `check_merge_readiness only reads, and reports validation-not-started for this head until a person ` +
        `starts one, so tell the person this work belongs to. `+
        `The person's route is gh workflow run atomaton-validate-pr.yml -f number=<the PR number on ${branch}> ` +
        `-f branch=${branch} (it starts the validation, ask-less, and restores the hand-off).`,
    );
  }
}

/** Seconds spent per stage of the current call, so a slow one can be named afterwards. */
const stageSecs: Record<string, number> = {};

function secondsSince(start: number): number {
  return Math.round((Date.now() - start) / 100) / 10;
}

function timed<T>(stage: string, run: () => T): T {
  const start = Date.now();
  try {
    return run();
  } finally {
    stageSecs[stage] = (stageSecs[stage] ?? 0) + secondsSince(start);
  }
}

function worktreeIsClean(): boolean {
  const status = gitRun("status", "--porcelain");
  if (status.code) mcpFail(status.stderr || status.stdout);
  return status.stdout.trim() === "";
}

export function commitAndPush(a: z.infer<typeof COMMIT_AND_PUSH_SCHEMA>): string {
  const message = a.message;
  // Before anything is written. A commit message is the other place GitHub acts on a
  // closing keyword, and the harder of the two to notice afterwards: it is not in the
  // pull request's diff, and nobody opens the commit list to check.
  refuseClosingKeywords(message, "commit message");
  // A branch with no commit of its own would stay on origin and keep the issue from
  // being closed (#2523), so none is made for a call that has nothing to publish.
  if (awaitsBranch() && worktreeIsClean() && commitsNotOnOrigin().length === 0) {
    return JSON.stringify({ ok: true, committed: false, pushed: false });
  }
  // Before the commit, so a failure to name a branch does not leave a commit
  // stranded on the base branch.
  const branch = branchForCommit(REPO);
  // Before `git add -A` below, which would stage the conflict markers and so tell git
  // every conflict is resolved. `merge_base_into_branch` stops on a conflict and
  // leaves the work in the worktree; this is the only way that merge is ever
  // concluded, so refusing here is what keeps a marker file out of the branch. The
  // same applies to the conflicts that carrying a run's work onto its parent's branch
  // leaves, which is why the paths are asked for first and the merge only decides how
  // the refusal is worded.
  //
  // Declared paths are staged here rather than by the `add -A` below, because for a
  // binary there is nothing in the file to distinguish a resolution from the state the
  // conflict left behind (#381). The declaration is the resolution; the staging is what
  // tells git so, and the index is asked again afterwards.
  const merge = unfinishedMerge();
  const unresolved = unresolvedConflictPaths();
  if (unresolved.length > 0) {
    const declared = new Set(a.resolved_paths ?? []);
    const undeclared = unresolved.filter((path) => !declared.has(path));
    if (undeclared.length > 0) mcpFail(unresolvedConflictRefusal(undeclared, merge !== undefined));

    const marked = unresolved.filter(holdsConflictMarkers);
    if (marked.length > 0) {
      mcpFail(
        `${marked.join(", ")} was declared resolved, but still holds git's conflict markers. Nothing was ` +
          "committed. Remove them and settle on the version you want, then declare the path again.",
      );
    }
    const staged = gitRun("add", "--", ...unresolved);
    if (staged.code) mcpFail(staged.stderr || staged.stdout);
    const still = unresolvedConflictPaths();
    if (still.length > 0) {
      mcpFail(
        `${still.join(", ")} is still unmerged in git's index after staging the paths declared in resolved_paths. ` +
          "Nothing was committed.",
      );
    }
  }
  {
    const { code, stdout, stderr } = gitRun("add", "-A");
    if (code) mcpFail(stderr || stdout);
  }
  // "nothing to commit" is not a failure to commit; it is having nothing to commit.
  // It happened 23 times, and failing here skipped the push below -- so an agent that
  // had committed through the shell and called this to publish the work got an error
  // and a branch that never reached origin. The push is the part that still had
  // something to do, so fall through to it and report honestly that nothing was
  // committed. `git push` on an already-published branch exits 0 saying so.
  //
  // The message a merge is concluded with carries what was brought in -- the base
  // branch, in git's own words from `MERGE_MSG`. The agent decides the rest of the
  // commit message; what it cannot be expected to know is which merge it is closing,
  // because the call that stopped for conflicts is not this one.
  const commitMessage = merge ? `${message}\n\n${merge.description || `Merge ${merge.head}`}` : message;
  // Where a commit this call makes goes back to if GitHub refuses the push forever.
  // Measured BEFORE the commit, because the commit is the thing a refusal undoes.
  const beforeCommit = gitRun("rev-parse", "HEAD");
  let committed = true;
  {
    const result = gitRun("commit", "-m", commitMessage);
    if (result.code) {
      if (!nothingToCommit(result)) mcpFail(result.stderr || result.stdout);
      committed = false;
    }
  }
  // Only a commit this call made is this call's to take back. With nothing committed the
  // push still carries whatever was already on the branch, and undoing that would discard
  // work this run did not create.
  const undo: CommitUndo | undefined =
    committed && beforeCommit.code === 0 ? { to: beforeCommit.stdout.trim(), mode: "soft" } : undefined;
  const pushed = pushBranch(branch, undo);

  // Only when something moved.
  //
  // The runner reads this log to decide whether a run changed anything, and stops a
  // chain that has stopped moving. Letting the commit through when the tree was clean
  // was right -- there was a commit waiting to be pushed -- but a call that commits
  // nothing AND pushes nothing must not register as progress, or the fix to one
  // failure would have quietly disarmed a guard against another.
  if (committed || pushed) logOp("commit_and_push", { committed });

  // `committed: false, pushed: false` is the honest report of a call that found nothing
  // to do. It used to be an error, which stopped the run; it is a fact the agent can
  // read and act on, and saying it plainly is better than either failing or implying
  // work was published.
  return JSON.stringify({ ok: true, committed, pushed, ...(merge ? { merge_head: merge.head } : {}) });
}

export function syncBranch(a: z.infer<typeof SYNC_BRANCH_SCHEMA>): string {
  const branch = a.branch?.trim() || resolveBranch();
  const valid = gitRun("check-ref-format", "--branch", branch);
  if (valid.code) mcpFail(`Invalid branch name '${branch}': ${valid.stderr || valid.stdout}`);
  const current = checkedOutBranch();
  if (current !== branch) {
    mcpFail(`Cannot synchronize '${branch}' while '${current || "detached HEAD"}' is checked out.`);
  }

  const worktree = gitRun("status", "--porcelain");
  if (worktree.code) mcpFail(worktree.stderr || worktree.stdout);
  if (worktree.stdout.trim()) {
    mcpFail("Cannot synchronize a branch with uncommitted changes. Commit or discard them first.");
  }

  const remoteRef = `refs/remotes/origin/${branch}`;
  const fetch = gitFetch(`refs/heads/${branch}:${remoteRef}`);
  if (fetch.code) {
    if (/couldn't find remote ref|not our ref/i.test(fetch.stderr)) {
      // There is no remote branch to compare with, so neither count was measured.
      // Both used to be reported as 0, which reads as "nothing to push, nothing to
      // pull" -- the branch that was never published looked synchronized, and the
      // caller had no reason to publish it. `null` is the only honest answer here:
      // ahead is measured against a remote tip that does not exist, and behind has
      // no commits on its side to be behind by.
      return JSON.stringify({
        branch,
        status: "remote_missing",
        ahead: null,
        behind: null,
        note: `origin/${branch} does not exist, so ahead/behind were not measured: nothing is known about how this branch stands against it.`,
      });
    }
    mcpFail(`Failed to fetch remote branch '${branch}': ${fetch.stderr || fetch.stdout}`);
  }

  const counts = gitRun("rev-list", "--left-right", "--count", `HEAD...${remoteRef}`);
  if (counts.code) mcpFail(`Failed to compare branch '${branch}': ${counts.stderr || counts.stdout}`);
  const [ahead, behind] = counts.stdout.trim().split(/\s+/).map(Number);
  if (!Number.isFinite(ahead) || !Number.isFinite(behind)) {
    mcpFail(`Unexpected rev-list output for branch '${branch}': ${counts.stdout}`);
  }

  if (ahead === 0 && behind! > 0) {
    const fastForward = gitRun("merge", "--ff-only", remoteRef);
    if (fastForward.code) mcpFail(`Failed to fast-forward branch '${branch}': ${fastForward.stderr || fastForward.stdout}`);
    logOp("sync_branch", { branch, status: "fast_forwarded", ahead, behind });
    return JSON.stringify({ branch, status: "fast_forwarded", ahead, behind });
  }

  const status = ahead! > 0 && behind! > 0 ? "diverged" : ahead! > 0 ? "ahead" : "up_to_date";
  logOp("sync_branch", { branch, status, ahead, behind });
  return JSON.stringify({ branch, status, ahead, behind });
}

/**
 * The branch this run's work is based on: the one a merge brings in.
 *
 * The same rule `create_pr` states, applied to the node this run is actually on. An
 * issue run resolves it from the tree — a sub-issue's base is its parent's branch, and
 * anything else targets the configured base branch — because that is where its own
 * pull request will aim. A pull request run has no issue to ask about: its `NUMBER` is
 * the pull request, and the base that pull request aims at is the one base this branch
 * must take in. Reading it from the pull request rather than re-deriving it is what
 * makes a stacked pull request bring in its parent's branch and not the release branch
 * underneath it.
 *
 * `base_branch` is unset for "the repository's default branch", which `gh pr create`
 * resolves on its own and a merge has to name: there is nothing to fetch from an
 * empty name. `baseBranch` is where that empty answer becomes the remote's default
 * branch, once for every caller.
 */
function baseBranchForMerge(): string {
  const number = nodeNumber();
  if (isPrRun() && number !== undefined) {
    const pr = readPullRequestOrThrow<{ baseRefName?: string }>(REPO, number, "baseRefName");
    const fromPullRequest = (pr.baseRefName ?? "").trim();
    if (fromPullRequest) return fromPullRequest;
  }

  // The tree's answer first (a sub-issue takes in its parent's branch), then the
  // project's base: `base_branch`, or origin's default branch when nothing is set.
  const fromTree = stackedPrBase(REPO);
  if (fromTree) return fromTree;

  const base = baseBranch();
  if (!base.known) {
    mcpFail(
      `Cannot tell which branch this work is based on: no base branch is configured, and ${base.why}.`,
    );
  }
  return base.branch;
}

/** Whether this checkout's history stops short of its roots. */
function isShallowCheckout(): boolean {
  return gitRun("rev-parse", "--is-shallow-repository").stdout.trim() === "true";
}

/**
 * The commit `ref` and HEAD share, or undefined when this checkout shows none.
 *
 * Asked with `merge-base` rather than read off `--is-ancestor`, whose exit code 1
 * means either "not an ancestor" or "no common ancestor at all" — and the two need
 * opposite things done about them.
 */
function mergeBaseWith(ref: string): string | undefined {
  const base = gitRun("merge-base", ref, "HEAD");
  return base.code === 0 && base.stdout ? base.stdout.trim() : undefined;
}

/**
 * Deepen a shallow checkout until the merge base with the base branch is present.
 *
 * Returns whether the merge base is reachable afterwards. #372: a depth-1 checkout,
 * which is what `actions/checkout` leaves when no workflow asks for more, has no
 * ancestry for the branch's own tip, so `git merge` finds no common ancestor and
 * refuses with `fatal: refusing to merge unrelated histories` — a fact about this
 * checkout said as if it were a fact about the branches, when GitHub has the merge
 * base all along.
 *
 * The refspec is explicit because `actions/checkout` writes a narrow one into
 * `.git/config`: `git fetch --unshallow origin` on its own deepens that one ref and
 * leaves everything else where it was. `--unshallow` rather than a bounded
 * `--deepen`: how far back the merge base lies cannot be known from here, and a
 * deepening loop is several round trips to a remote that can answer once. A checkout
 * that can already answer `merge-base` never reaches this, so the ordinary merge pays
 * nothing for it.
 *
 * The alternative — checking every machinery run out at `fetch-depth: 0` — was
 * rejected: it charges every run the full history of the repository, when the tools
 * that need it (`merge-base` here, the credential scan's branch range) are the ones
 * that can say so and ask.
 */
function deepenToMergeBase(base: string, branch: string): boolean {
  // Only the two histories whose merge base is wanted, not `+refs/heads/*`: this
  // repository keeps one branch per issue, and unshallowing all of them is the one
  // slow step of a merge, long enough to outlast the caller's request timeout (#2007).
  // The branch is named without a destination, so it only feeds the shallow update.
  const remoteRef = `refs/remotes/origin/${base}`;
  const fetch = gitFetch("--unshallow", `+refs/heads/${base}:${remoteRef}`, `refs/heads/${branch}`);
  if (fetch.code) {
    log(`this checkout is shallow, and deepening it failed: ${fetch.stderr || fetch.stdout}`);
    return false;
  }
  return mergeBaseWith(remoteRef) !== undefined;
}

/**
 * Bring this branch's base into it, as a merge commit, and push.
 *
 * The route `git merge` never had. #264: a pull request whose base had moved ahead
 * could be brought up to date by no tool at all — `sync_branch` fast-forwards THIS
 * branch from its OWN remote branch, which is the other question, and the shell guard
 * refused a raw merge by saying to use the github tools. The run that hit it built the
 * merge out of `commit-tree` and `update-ref`, and that merge reached no ops log, so
 * the only record of it was the transcript.
 *
 * One node, one branch, one direction. The base comes INTO the checked-out branch;
 * nothing is pushed anywhere else, no child's or sibling's branch is touched, and
 * nothing cascades. A merge up the tree is what closing an issue and merging the pull
 * request into the parent branch already do.
 *
 * A conflict commits nothing and leaves the markers in the worktree, because which side
 * wins is a judgement about the code. A `package.json` version is the case that shows
 * why no rule belongs here: both sides are plausible, and a machine choosing one
 * silently rolls a release back.
 */
export function mergeBaseIntoBranch(): string {
  for (const stage of Object.keys(stageSecs)) delete stageSecs[stage];
  try {
    return mergeBaseIntoBranchOrThrow();
  } catch (error) {
    // Every result, including this one: a merge that failed half-way is the entry
    // someone reading the log most needs, and it is the one an early return loses.
    logOp("merge_base_into_branch", { status: "failed", reason: (error as Error).message });
    throw error;
  } finally {
    // Seconds per stage (fetch, deepen, merge, push, dispatch), written even when the
    // caller has already given up: the handler runs on after a client timeout, and this
    // entry is what says which stage was the slow one.
    logOp("merge_base_into_branch_timing", { ...stageSecs });
    log(`merge_base_into_branch stage seconds: ${JSON.stringify(stageSecs)}`);
  }
}

/** `merge_base_into_branch` for a run with no branch: the parent's tip, detached. */
function moveToParentTip(parent: string): string {
  if (commitsNotOnOrigin().length > 0) {
    mcpFail("This run has commits that are on no branch of origin yet. Call commit_and_push first.");
  }
  const remoteRef = `refs/remotes/origin/${parent}`;
  const fetch = timed("fetch", () => gitFetch(`refs/heads/${parent}:${remoteRef}`));
  if (fetch.code) mcpFail(`Cannot fetch base branch '${parent}': ${fetch.stderr || fetch.stdout}`);
  const moved = gitRun("checkout", "--detach", remoteRef);
  if (moved.code) mcpFail(`Cannot check out '${parent}': ${moved.stderr || moved.stdout}`);
  const head = gitRun("rev-parse", "HEAD");
  if (head.code) mcpFail(`Cannot resolve HEAD: ${head.stderr || head.stdout}`);
  const baseSha = head.stdout.trim();
  logOp("merge_base_into_branch", { base: parent, status: "up_to_date", base_sha: baseSha });
  return JSON.stringify({
    status: "up_to_date",
    branch: null,
    base: parent,
    base_sha: baseSha,
    note: "This run has no branch yet, so none was made or pushed. The worktree is at the base branch's tip.",
  });
}

function mergeBaseIntoBranchOrThrow(): string {
  if (unfinishedMerge()) {
    mcpFail(
      "A merge is already in progress on this branch. Resolve its conflicts and call commit_and_push to close " +
        "it before bringing another base in.",
    );
  }
  const worktree = gitRun("status", "--porcelain");
  if (worktree.code) mcpFail(worktree.stderr || worktree.stdout);
  if (worktree.stdout.trim()) {
    mcpFail("Cannot merge the base branch into a branch with uncommitted changes. Call commit_and_push first.");
  }

  // A sub-issue run may have no branch of its own yet: detached on its parent's tip, or on
  // the base branch when the parent's branch was made after the run began. Merging there
  // would push the parent's work into the base, and making a branch to merge into leaves
  // one with no commit of its own (#2523).
  const parent = stackedPrBase(REPO);
  const own = parent ? checkedOutWorkBranch() : undefined;
  if (parent && !own) return moveToParentTip(parent);
  const branch = own ?? resolveBranch();
  const base = baseBranchForMerge();
  if (base === branch) {
    mcpFail(`'${base}' is both the branch this run is on and its base, so there is nothing to bring in.`);
  }
  const remoteRef = `refs/remotes/origin/${base}`;
  const fetch = timed("fetch", () => gitFetch(`refs/heads/${base}:${remoteRef}`));
  if (fetch.code) mcpFail(`Cannot fetch base branch '${base}': ${fetch.stderr || fetch.stdout}`);
  const remoteTip = (): string => {
    const resolved = gitRun("rev-parse", remoteRef);
    if (resolved.code) mcpFail(`Cannot resolve base branch '${base}': ${resolved.stderr || resolved.stdout}`);
    return resolved.stdout.trim();
  };
  let baseSha = remoteTip();

  // Before the ancestry question, because a truncated checkout cannot answer that one
  // either: `--is-ancestor` reads history it does not have as "not an ancestor".
  let deepened = false;
  if (mergeBaseWith(remoteRef) === undefined) {
    if (!isShallowCheckout()) {
      mcpFail(
        `'${branch}' and '${base}' share no common ancestor in this checkout, so git would refuse the merge ` +
          `with "fatal: refusing to merge unrelated histories". Nothing was merged.`,
      );
    }
    deepened = timed("deepen", () => deepenToMergeBase(base, branch));
    if (!deepened) {
      mcpFail(
        `Cannot find the merge base between '${branch}' and '${base}': this checkout is shallow (the workflow ` +
          `clones at fetch-depth 1) and deepening it did not reach one. That is what "fatal: refusing to merge ` +
          `unrelated histories" would have been describing — the truncated checkout, not the branches. Nothing ` +
          `was merged.`,
      );
    }
    // The deepening fetched the base again, so where its tip is now is worth
    // re-reading rather than carrying the sha resolved before it.
    baseSha = remoteTip();
  }

  // Recorded only when it happened: an ordinary merge says nothing, and a reader
  // wondering why one merge was slow has the answer in the entry.
  const deepening = deepened ? { deepened: true } : {};

  const ancestor = gitRun("merge-base", "--is-ancestor", remoteRef, "HEAD");
  if (ancestor.code === 0) {
    // A timed-out earlier call may have pushed the merge, or merged without pushing; its
    // retry lands here. The push finishes the second and, like every push, dispatches the
    // validation the head is owed (#2007).
    pushBranch(branch);
    logOp("merge_base_into_branch", { branch, base, status: "up_to_date", base_sha: baseSha, ...deepening });
    return JSON.stringify({ status: "up_to_date", branch, base, base_sha: baseSha });
  }
  if (ancestor.code !== 1) {
    mcpFail(`Cannot compare '${branch}' with '${base}': ${ancestor.stderr || ancestor.stdout}`);
  }

  // Where the merge commit goes back to if GitHub refuses the push forever. `--hard` at
  // the other end, because this path refuses to start on a dirty worktree, so the tree
  // this restores is the one the run had and the merge is reproducible from it.
  const beforeMerge = gitRun("rev-parse", "HEAD");
  // `--no-ff` so the result is always a merge commit: it records that the base was
  // taken in, and it is one shape for every case rather than a fast-forward whose
  // history says nothing about why it moved.
  const merge = timed("merge", () =>
    gitRun(
      "merge", "--no-ff",
      "-m", `Merge base branch '${base}' (${baseSha.slice(0, 12)}) into '${branch}'`,
      remoteRef,
    ));
  // Asked of the index rather than read from the merge's exit code: that code is 1 for
  // a conflict and for several failures that are not one.
  const unmerged = gitRun("diff", "--name-only", "--diff-filter=U");
  const files = unmerged.stdout.split("\n").map((line) => line.trim()).filter(Boolean);
  if (files.length > 0) {
    // Not committed, and deliberately not `merge --abort`: the markers are the work.
    logOp("merge_base_into_branch", { branch, base, status: "conflicts", base_sha: baseSha, files, ...deepening });
    return JSON.stringify({
      status: "conflicts",
      branch,
      base,
      base_sha: baseSha,
      files,
      note:
        "Nothing was committed. The conflicts are in the worktree: a text file with git's markers, and every " +
        "one of them with both sides in the index (`git show :2:<path>` for this branch, `git show :3:<path>` " +
        "for the base). Resolve each and declare it in resolved_paths on commit_and_push, which closes the merge.",
    });
  }
  if (merge.code) mcpFail(`Merging '${base}' into '${branch}' failed: ${merge.stderr || merge.stdout}`);

  const head = gitRun("rev-parse", "HEAD");
  if (head.code) mcpFail(`Cannot resolve HEAD after the merge: ${head.stderr || head.stdout}`);
  const commit = head.stdout.trim();
  pushBranch(branch, beforeMerge.code === 0 ? { to: beforeMerge.stdout.trim(), mode: "hard" } : undefined);
  logOp("merge_base_into_branch", { branch, base, status: "merged", base_sha: baseSha, commit, ...deepening });
  return JSON.stringify({ status: "merged", branch, base, base_sha: baseSha, commit });
}
