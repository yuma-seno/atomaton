/**
 * branch-placement.ts — which branch a run's work goes on, and what its pull
 * request aims at.
 *
 * The naming rule itself is pure and lives in `domain/work/issue-branch.ts`. What is
 * here is everything that has to ask git or GitHub to apply it: whether a branch
 * already exists, whether this issue has a parent, where a new branch should be
 * cut from, and whether a parent's branch is there to stack on.
 *
 * `repo` is passed rather than read from the environment, so the decision is
 * never quietly about a different repository than the caller meant.
 */
import { gitRun, mustSucceed } from "./gh.ts";
import { gitFetch } from "./git-network.ts";
import { createBranch } from "./ops/branch.ts";
import { MAX_PARENT_HOPS, parentIssueOf, type ParentIssue } from "./parent-issue.ts";
import { isIssueRun, nodeNumber } from "../runner/run-node.ts";
import { nextOrdinal, newestFirst } from "../../domain/work/issue-branch.ts";
import { isUpdateBranch } from "../../domain/machinery/update-follow-up.ts";
import { collectIssueBranches, landingAt, listedIssueBranches, pullRequestsFrom } from "./issue-branches.ts";
import { baseBranch, checkedOutBranch, isLocalBranch, readOriginBranch } from "./branch-reads.ts";

// Re-exported because this module's own callers ask for it by this name. The
// definition is `parent-issue.ts`'s: it used to live here, and the same
// question was being answered in two other places by two other rules.
export { parentIssueOf, type ParentIssue };

function log(message: string): void {
  console.error(`[atomaton-github] ${message}`);
}

// The naming convention itself is `branch-names.ts`. Re-exported because these two
// are what the rest of the repository reaches for, and moving the definition should
// not move every import with it.
export { branchOfIssue, isIssueBranch } from "./branch-names.ts";
import { branchNameFor, branchOfIssue, isIssueBranch } from "./branch-names.ts";

/**
 * What to say when this run has no branch at all.
 *
 * The state, not the symptom. This used to be "Cannot determine branch name; set
 * BRANCH env", and before that the third route below handed git's own description
 * of a detached HEAD -- `(HEAD detached at pull/802/head)` -- to `git push -u
 * origin <that>`, which answered `fatal: invalid refspec`. An agent reading a raw
 * git failure concludes the tool is broken; what it needs to know is that this
 * checkout has no branch to push.
 *
 * What follows from that differs by run. An issue run has no branch only until its
 * first commit makes one (`branchForCommit`), so telling it the work cannot be
 * published would have it give the work up. No other run gets a branch made.
 */
function noBranchMessage(): string {
  const state = "This run is on a detached checkout with no local branch, so there is no branch to push";
  return runIssueNumber() === undefined
    ? `${state}: commit_and_push and create_pr cannot publish this run's work. Report the work on the issue instead.`
    : `${state} yet. Call commit_and_push first: it creates and pushes this issue's branch once there is a change to publish.`;
}

/**
 * The branch this run is checked out on, however it can be determined.
 *
 * Every route answers only with a name that resolves as `refs/heads/<name>`, and
 * nothing resolves to the literal `HEAD`, an empty string, or git's description of
 * a detached HEAD. A route that cannot answer falls through to the next; when none
 * can, the run has no branch and says so (see `noBranchMessage`).
 */
export function resolveBranch(): string {
  const fromEnv = (process.env.BRANCH ?? "").trim();
  if (isLocalBranch(fromEnv)) return fromEnv;

  // What git says is checked out, read in `branch-reads.ts` because two other
  // callers ask the same literal question.
  const checkedOut = checkedOutBranch();
  if (checkedOut) return checkedOut;

  {
    // The case this route allows: a detached HEAD at a commit that a LOCAL branch
    // points at, so there is a name the work belongs on and a branch to push.
    //
    // The case it rejects, and the one a `pr` run is in: a detached HEAD at a commit
    // that only a remote-tracking or `refs/pull/<n>/head` ref points at. That commit
    // is a tip of something, but nothing local names it, so there is no branch to
    // push and the honest answer is the refusal below rather than a string git will
    // reject as a refspec.
    //
    // `git branch --points-at HEAD` lists the allowed branch -- but its first line is
    // git's own pseudo-entry for the detached HEAD, `(HEAD detached at
    // pull/802/head)`, which `--format` does not suppress and which is a description
    // rather than a ref. Every line is therefore checked, not just the first: a name
    // beginning with `(` and a name that does not resolve as `refs/heads/<name>` are
    // both rejected.
    const { code, stdout } = gitRun("branch", "--format=%(refname:short)", "--points-at=HEAD");
    if (code === 0) {
      for (const line of stdout.split("\n")) {
        const name = line.trim();
        if (isLocalBranch(name)) return name;
      }
    }
  }
  throw new Error(noBranchMessage());
}


/**
 * The branch a sub-issue's work should be cut from, or "" for the base branch.
 *
 * Sub-issues of one parent are split from a single piece of work and usually
 * depend on each other — an interface one defines is what the next one consumes.
 * Cutting each from the base hides those from one another until every part has
 * landed separately, which is where integration surprises come from.
 *
 * So they stack: each is cut from the parent's branch and merges back into it,
 * and the parent's branch reaches the base as one reviewed change. The parent's
 * branch is created here, empty, if the first child gets there first — an
 * atomaton plans and dispatches without committing, so its branch would
 * otherwise not exist yet. It is created where the parent's own first commit
 * would have been cut from: its own stacked base, so a parent that is itself a
 * sub-issue starts from its parent's branch and not from the base's tip.
 *
 * The cut point is `workBranchOf`'s answer, which is the parent's branch only
 * while that branch still carries undelivered work. A parent whose own branch was
 * delivered away leaves its children on the branch that delivery landed in — the
 * tree they must not be cut without.
 *
 * Best-effort throughout. Every failure returns "" and the work is cut from the
 * base, which is the behaviour before stacking existed: a slower integration is
 * not worth failing a commit over.
 */
export function stackedBaseFor(repo: string, issue: number): string {
  const base = materialize(repo, cutPlanOf(repo, issue, 0));
  return base.known ? base.branch : "";
}

type StackedBase = { readonly known: true; readonly branch: string } | { readonly known: false; readonly why: string };

function unknownBase(why: string): StackedBase {
  log(`WARN ${why}; cutting from the base branch instead`);
  return { known: false, why };
}

/**
 * Where an issue's work is cut from, as read, before anything is made.
 *
 * - `base`: a root, or the parent's work has reached the base branch (`branch` `""` in
 *   `StackedBase` terms).
 * - `branch`: the parent's work branch is on origin.
 * - `create`: the parent has never committed; `parentBranch` is made from `from`'s tip.
 * - `unknown`: a read failed. Kept apart from `base` because the parent's branch is only
 *   created from an answer — creating it from a guess leaves the guess behind as a
 *   branch every later sibling stacks on.
 */
export type CutPlan =
  | { readonly kind: "base" }
  | { readonly kind: "branch"; readonly name: string }
  | { readonly kind: "create"; readonly parentBranch: string; readonly from: CutPlan }
  | { readonly kind: "unknown"; readonly why: string };

/**
 * Read-only: asks GitHub and origin, writes nothing to either.
 *
 * `hops` counts the issue levels climbed so far; the climb stops at `MAX_PARENT_HOPS`.
 */
export function cutPlanOf(repo: string, issue: number, hops = 0): CutPlan {
  // An unreadable parent falls in with every other failure here: cut from the
  // base. `parentIssueOf` has already logged why.
  const found = parentIssueOf(repo, issue);
  if (!found.known) return { kind: "unknown", why: found.why };
  if (!found.parent) return { kind: "base" };

  const work = workBranchOf(repo, found.parent);
  // NOT "the parent has no branch yet". The creation asks the same `origin` for
  // the base's tip, so a failed read here would fall through to cutting the parent's
  // branch at whatever this run has checked out; doing that on a failed read stacks
  // every sibling on a base nobody chose, and the parent's own pull request then
  // carries work it was never cut from. Cutting from the base is the pre-stacking
  // behaviour and the cheaper wrong answer.
  if (!work.known) return planUnknown(work.why);
  const parentBranch = work.branch;
  // Every branch the parent's work passed through has been delivered, all the way
  // up: the base branch holds it, so there is nothing of the parent's left to stack
  // on and cutting from the base is cutting from the tree that has it.
  if (!parentBranch) return { kind: "base" };
  if (work.present) return { kind: "branch", name: parentBranch };

  // Creating a branch is only ever the parent's OWN, where its first commit would
  // have been cut from — the state where the parent has never committed: no branch
  // of its own, and nothing landed from its name.
  //
  // A branch the walk reached by following a landing is a different thing: it belongs to
  // another issue, and it is absent because *that* branch was deleted at some merge that
  // left no record here (its own pull request closed rather than merged). Recreating it
  // would mint a name for that issue from a commit that never held its work, and the
  // child would be cut from the base wearing the parent's name. Cut from the base
  // outright instead.
  if (parentBranch !== branchOfIssue(found.parent)) {
    return planUnknown(`#${found.parent}'s work went into ${parentBranch} and no branch above that is there`);
  }

  // Where the parent's own commit would be cut from, asked of the same function so a
  // parent that is a sub-issue of an uncommitted grandparent lands on the grandparent's
  // branch (made there, the same way) rather than the base's tip. Cutting the parent
  // from the base while its pull request aims at the grandparent would hand the
  // grandparent the base's newer commits, and leave the child without the tree the
  // grandparent's other work built (#1513).
  if (hops >= MAX_PARENT_HOPS) {
    return planUnknown(`the issues above #${issue} are nested deeper than ${MAX_PARENT_HOPS} (or form a cycle)`);
  }
  const from = cutPlanOf(repo, found.parent, hops + 1);
  // Not creating the parent's branch on an unreadable answer: a branch made at the
  // wrong place stays, and every later sibling stacks on it. One child cut from the
  // base is the smaller error.
  if (from.kind === "unknown") return from;
  return { kind: "create", parentBranch, from };
}

function planUnknown(why: string): CutPlan {
  log(`WARN ${why}; cutting from the base branch instead`);
  return { kind: "unknown", why };
}

/**
 * The existing branch, or the base, that a plan ends on once its `create` steps are
 * followed upward — or the plan's own `unknown`. A branch made for a `create` is cut from
 * that tip, so the tree is the same as the one `materialize` would hand back. Writes nothing.
 */
export function startOf(plan: CutPlan): Exclude<CutPlan, { kind: "create" }> {
  let at = plan;
  while (at.kind === "create") at = at.from;
  return at;
}

/**
 * Makes what the plan says is missing, from the top down, and fetches the branch the
 * cut is from. `known: true` with `branch` `""` means the base branch is right.
 *
 * `headFallback` allows a branch to be made at `HEAD` when the base's tip cannot be read.
 * Only for a caller whose `HEAD` is still the checkout the run started on.
 */
export function materialize(repo: string, plan: CutPlan, headFallback = true): StackedBase {
  if (plan.kind === "base") return { known: true, branch: "" };
  if (plan.kind === "unknown") return { known: false, why: plan.why };
  if (plan.kind === "branch") {
    const fetched = gitFetch(`refs/heads/${plan.name}:refs/remotes/origin/${plan.name}`);
    if (fetched.code) return unknownBase(`could not fetch ${plan.name}`);
    return { known: true, branch: plan.name };
  }

  const { parentBranch } = plan;
  const above = materialize(repo, plan.from, headFallback);
  if (!above.known) return above;

  // Why the base's tip rather than HEAD: HEAD is the commit the dispatching run was
  // checked out at, so it is the base as it stood when that run planned. Anything that
  // landed on the base in between (another pull request merging, a regenerated workflow)
  // is missing from it, and a parent branch cut there hands every child the same older
  // base — whose push then carries the missed change as a rewind of it (#1247). The tip
  // is read with `ls-remote`, so no objects have to be fetched: `gh api` accepts a sha it
  // has never seen locally.
  let sha = "";
  if (above.branch) {
    // `above.branch` was fetched by the call that returned it.
    const read = gitRun("rev-parse", `refs/remotes/origin/${above.branch}`);
    if (read.code) return unknownBase(`could not read ${above.branch} to cut ${parentBranch} from it`);
    sha = read.stdout.trim();
  } else {
    const tip = baseTipOnOrigin();
    if (tip.known) {
      sha = tip.sha;
    } else if (!headFallback) {
      return unknownBase(tip.why);
    } else {
      // Best-effort, as everything here is. HEAD is the pre-#1247 answer — sometimes
      // stale — but not creating the parent branch also costs every child its stacking.
      // Reaching this needs origin to answer the absent-branch read and fail this
      // one, so it is the transient case rather than a state a run stays in.
      log(`WARN ${tip.why}; creating ${parentBranch} at this checkout's HEAD instead`);
      const head = gitRun("rev-parse", "HEAD");
      if (head.code) return { known: false, why: tip.why };
      sha = head.stdout.trim();
    }
  }
  const { code, stderr, stdout } = createBranch(repo, parentBranch, sha);
  if (code) return unknownBase(`could not create ${parentBranch}: ${stderr || stdout}`);
  const fetched = gitFetch(`refs/heads/${parentBranch}:refs/remotes/origin/${parentBranch}`);
  if (fetched.code) return unknownBase(`could not fetch the new ${parentBranch}`);
  log(`created parent branch ${parentBranch}`);
  return { known: true, branch: parentBranch };
}

/** Where an issue's own work lives now: `branch` is `""` when the base branch holds it. */
export type WorkBranchRead =
  | {
      readonly known: true;
      /** Where the work lives now. `""` means the base branch holds it. */
      readonly branch: string;
      /** Whether `branch` is on origin. False means this issue has never committed. */
      readonly present: boolean;
      /**
       * Every branch a delivery pull request from below this issue may aim at, ending at
       * `branch` (`""` for the base branch): each name this issue has used for a branch,
       * and each branch its first round's work was delivered into. The close gate reads
       * this rather than the last element — work that landed one hop ago has delivered,
       * even when that hop has since been delivered onward — and the earlier rounds are on
       * it because a child cut back then merged into the branch that was current then,
       * which is delivery all the same.
       */
      readonly chain: readonly string[];
    }
  | { readonly known: false; readonly why: string };

/**
 * The branch an issue's work lives on: the newest branch it owns — or, once that
 * branch's work has already been delivered, the branch the delivery landed in,
 * followed up for as long as each branch found has been delivered too.
 *
 * ## Why this is not `branchOfIssue(parent)`
 *
 * A merge deletes the head branch, so the branch a parent issue's children stack on
 * stops existing the moment the parent's work is delivered upward (hisho #305, #306).
 * Asking only for the name then says "the parent has no branch yet", and the child is
 * cut from the base branch's tip — a tree holding none of the parent's work, with the
 * parent's own pull request already merged and gone. The child then rewrites the
 * parent's changes as additions, its diff bloated and its next merge into the tree a
 * conflict, and every child cut after it inherits the same wrong tree.
 *
 * So absence is read as the question it is: where did this branch's work go? A merged
 * pull request from that name answers with its base ref, which is the parent's own
 * parent's branch — or the base branch, in which case the walk has reached the only
 * tree that has the work.
 *
 * ## Which branch it starts from
 *
 * The newest one the issue owns, not `branchOfIssue(issue)` (#1388). A merge whose head
 * deletion did not happen, or one made outside Atomaton, leaves `atomaton/issue-12`
 * present and its work delivered; the work that came after it is on
 * `atomaton/issue-12-2`, minted by `nextOrdinal`. Asked only for the first name, the
 * walk follows THAT branch's delivery and answers with the tree the first piece of work
 * went to — which holds none of what the issue has done since, and is the same wrong
 * tree the paragraph above is about, one round later.
 *
 * The first name is still where a walk starts when the issue owns no branch at all:
 * that is an issue whose work has been delivered and whose branch is gone, and its
 * landings are on that name.
 *
 * ## Why a branch that IS there is asked about too
 *
 * A merge that did not delete its branch, or a merge made outside Atomaton, leaves the
 * branch present and delivered — and stacking on merged history is what the tree's
 * rule forbids (see `docs/concepts/issue-tree.md`). It is
 * also a dead end: nothing merges that branch upward again, so a child's pull request
 * aimed at it would deliver nowhere. The delivered test is `tipDelivered`'s, asked of
 * the same landing in the one read here: the commit the branch points at NOW is one a
 * landing from it produced.
 *
 * ## Where it says whether it knows
 *
 * A read that failed answers `known: false`, which is not a branch with no work in it.
 * `stackedBaseFor` cuts from the base on that answer, the pull request base refuses, and the
 * close gate in `remaining-branches.ts` holds the close — each decides for itself, because
 * only it knows which way its own guess would cost.
 */
/** Where one branch's work went: the branch itself, then each branch a landing moved it to. */
type DeliveryPath =
  | { readonly known: true; readonly path: readonly string[]; readonly present: boolean }
  | { readonly known: false; readonly why: string };

/**
 * Follow `from` to where its work lives now: the branch itself, then the branch each
 * landing moved it to, ending at `""` when the work has gone all the way to the base
 * branch. `present` is whether the branch the path ends at is on origin — always true for
 * `""`, which is not a branch this issue could have failed to create.
 *
 * One walk, because every branch question here asks it the same way: the branch the issue
 * is on now is walked for the answer, and the branch its first round was on is walked for
 * the stops that round left on the chain.
 */
function deliveryPathOf(repo: string, from: string): DeliveryPath {
  const path: string[] = [from];
  while (path.length <= MAX_PARENT_HOPS) {
    const branch = path[path.length - 1]!;
    const read = readOriginBranch(branch);
    if (!read.known) return { known: false, why: read.why };
    const prs = pullRequestsFrom(repo, branch);
    if (!prs.known) return { known: false, why: prs.why };
    // Present, the branch is delivered only when the commit it points at now is one a
    // landing from it produced. Absent, there is no tip to compare against and any
    // landing from that name is the one that took the work away — the newest, if the
    // name was used more than once.
    const landed = read.present ? prs.merged.find((pr) => landingAt(pr, read.sha)) : prs.merged[0];
    if (!landed) return { known: true, path, present: read.present };
    // Delivered into something that is not a work branch: `base_branch`, or a branch
    // named by hand. Either way the work is on the delivery path and there is no
    // parent branch above this one to stack on.
    if (!isIssueBranch(landed.base)) return { known: true, path: [...path, ""], present: true };
    // A landing whose base is already on the path is a cycle the walk cannot leave.
    if (path.includes(landed.base)) break;
    path.push(landed.base);
  }
  const why = `the branches above ${from} form a chain longer than ${MAX_PARENT_HOPS} (or a cycle), so where its work lives is unknown`;
  log(`WARN ${why}`);
  return { known: false, why };
}

export function workBranchOf(repo: string, issue: number): WorkBranchRead {
  const listed = listedIssueBranches(repo, issue);
  if (!listed.known) return { known: false, why: listed.why };

  // Every name this issue has used for a branch, newest first — from the highest ordinal
  // the list holds, not from the list's names. A branch deleted at its merge is still a
  // stop work below it was delivered into, and the list only has what origin still has;
  // `nextOrdinal` is what minted the higher numbers, so the names in between were used.
  const newest = newestFirst(listed.branches)[0]?.ordinal;
  const owned = newest === undefined
    ? [branchOfIssue(issue)]
    : Array.from({ length: newest }, (_, at) => branchNameFor(issue, newest - at));

  const answer = deliveryPathOf(repo, owned[0]!);
  if (!answer.known) return { known: false, why: answer.why };

  // The first branch's own walk as well. Every round is cut from where the round before it
  // landed, so one walk covers where all of them went — and those branches are stops too:
  // a child of a parent whose first branch was already gone aimed its pull request at the
  // branch that work had been delivered into.
  let earlier: readonly string[] = [];
  if (newest !== undefined && newest > 1) {
    const first = deliveryPathOf(repo, branchOfIssue(issue));
    if (!first.known) return { known: false, why: first.why };
    // `""` is the base branch, and nothing is delivered into it from below.
    earlier = first.path.filter((branch) => branch !== "");
  }

  const branch = answer.path[answer.path.length - 1]!;
  // Every stop a delivery from below may have landed in: the earlier rounds' branch and
  // where that went, every name in between (deleted or not), then the path from the
  // branch the work is on now. `branch` is put at the end rather than left where it fell
  // — an earlier round can have reached the same branch, and the end of the chain is what
  // `readDestinationBranch` replaces with the base branch's name once the work has gone
  // all the way up.
  const stops = new Set([...earlier, ...owned.slice(1), ...answer.path.slice(0, -1)]);
  stops.delete(branch);
  return {
    known: true,
    branch,
    present: answer.present,
    chain: [...stops, branch],
  };
}

type BaseTipRead =
  | { readonly known: true; readonly sha: string }
  | { readonly known: false; readonly why: string };

/**
 * Where a parent branch that does not exist yet should be cut: the tip of the base
 * branch on `origin`, or the reason it could not be read.
 *
 * Asked of the remote rather than of this checkout, because `HEAD` is where the
 * dispatching run was checked out — the base as it stood when that run planned, which
 * a merge or a regenerated workflow can have moved since.
 *
 * `ls-remote` is enough for the creation that follows: `gh api`'s POST takes a sha, so
 * nothing has to be fetched into this clone first.
 */
function baseTipOnOrigin(): BaseTipRead {
  const base = baseBranch();
  if (!base.known) return base;
  const tip = readOriginBranch(base.branch);
  if (!tip.known) return tip;
  // A base branch `origin` does not have is no cut point, and its tip is as unknown as
  // a read that failed — answered the same way, so the caller falls back in one place.
  if (!tip.present) return { known: false, why: `origin has no '${base.branch}' branch` };
  return { known: true, sha: tip.sha };
}

/**
 * Cut `name` from the parent's branch `from`, carrying this run's uncommitted work
 * onto it.
 *
 * A sub-issue's run starts detached on the tip of the branch this cuts from
 * (`resolve-issue-branch.ts`), so normally the worktree already holds the parent's tree.
 * Where it started on the base instead (the start could not be read, or the parent's
 * branch was made after the run began), the worktree holds edits written against the base
 * — and the parent's branch may have moved in the same files. `git checkout -b` cannot
 * answer that: it refuses with
 * "Your local changes to the following files would be overwritten by checkout" when a
 * file it would switch is one the run edited, and there is nothing else to ask, so a
 * stacked run whose parent had touched any of its files simply could not commit.
 *
 * So the work is staged, stashed, and re-applied after the switch. `git stash pop` is
 * a three-way merge between the base the work was written against, the parent's tip,
 * and the work itself: what comes out is the parent's branch with this run's change on
 * top of it. A file both sides changed is a conflict — both versions in the index, and
 * git's markers in the worktree only where the file is text — rather than a refusal,
 * and no file the run did not touch keeps a base-branch version over the parent's.
 *
 * Staging first is what makes a file the run CREATED merge three ways. An untracked
 * file is not part of a stash's tracked diff: `stash pop` refuses to restore it over
 * the parent's copy of the same path and leaves the run's version in the stash entry
 * — work that has silently vanished from the worktree. Staged, it is an add/add
 * conflict, which the agent decides.
 */
function createStackedBranch(name: string, from: string): void {
  const worktree = gitRun("status", "--porcelain");
  mustSucceed(worktree, `read the worktree before creating branch '${name}'`);
  const dirty = worktree.stdout.trim() !== "";
  const local = commitsNotOnOrigin();
  const start = gitRun("rev-parse", "HEAD");
  mustSucceed(start, `read HEAD before creating branch '${name}'`);

  if (dirty) {
    const staged = gitRun("add", "-A");
    mustSucceed(staged, `stage this run's work before creating branch '${name}'`);
    const stashed = gitRun("stash", "push", "--message", `atomaton: this run's work, carried onto ${from}`);
    mustSucceed(stashed, `set this run's work aside to create branch '${name}' from '${from}'`);
  }

  const created = gitRun("checkout", "-b", name, `origin/${from}`);
  if (created.code) {
    // The work goes back where it was before the failure is reported: a branch that
    // was not created must not also cost the run its worktree.
    if (dirty) gitRun("stash", "pop");
  }
  mustSucceed(created, `create branch '${name}'`);

  // Cherry-picked rather than merged: commits made on the base branch would bring the
  // base's newer history into the child with them.
  if (local.length > 0) {
    const picked = gitRun("cherry-pick", "--ff", ...local);
    if (picked.code) {
      gitRun("cherry-pick", "--abort");
      gitRun("checkout", "--detach", start.stdout.trim());
      gitRun("branch", "-D", name);
      if (dirty) gitRun("stash", "pop");
      throw new Error(
        `This run's commits could not be carried onto '${from}', so branch '${name}' was not created and the ` +
          `work is where it was: ${picked.stderr || picked.stdout}`,
      );
    }
  }
  if (!dirty) return;

  const applied = gitRun("stash", "pop");
  if (!applied.code) {
    log(`commitAndPush: carried this run's work from the base branch onto ${from}`);
    return;
  }

  const conflicts = unmergedPaths();
  if (conflicts.length > 0) {
    throw new Error(
      `Branch '${name}' was created from '${from}', but ${conflicts.length} file(s) this run changed also ` +
        `changed on that branch: ${conflicts.join(", ")}. Both sides of each are in git's index ` +
        "(`git show :2:<path>` is the version on that branch, `git show :3:<path>` this run's) — a text file " +
        "also holds the conflict markers in the worktree, and a binary does not. Choose each side, then call " +
        "commit_and_push with resolved_paths naming them.",
    );
  }
  throw new Error(
    `Branch '${name}' was created from '${from}', but this run's work could not be re-applied to it: ` +
      `${applied.stderr || applied.stdout}. The work is in 'git stash list', not in the worktree.`,
  );
}

/**
 * The paths git holds as unmerged in the index, which is what a merge, a stash
 * application or a rebase leaves behind when it could not decide a file.
 */
function unmergedPaths(): string[] {
  const unmerged = gitRun("diff", "--name-only", "--diff-filter=U");
  if (unmerged.code) return [];
  return unmerged.stdout.split("\n").map((line) => line.trim()).filter(Boolean);
}

/** The checked-out branch, when it is one this run's commits go on as it is. */
export function checkedOutWorkBranch(): string | undefined {
  const onBranch = checkedOutBranch();
  if (onBranch && isIssueBranch(onBranch)) return onBranch;
  // A restoring run for an update's follow-up issue starts ON the update branch
  // (`resolve-issue-branch.ts`) and its commits belong there: a branch of its own
  // would split the restore away from the pull request that is already in review.
  if (onBranch && isUpdateBranch(onBranch)) return onBranch;
  return undefined;
}

/** Whether this is an issue run that has no branch of its own yet. */
export function awaitsBranch(): boolean {
  return runIssueNumber() !== undefined && checkedOutWorkBranch() === undefined;
}

/** The commits under HEAD that no branch of origin holds, oldest first. */
export function commitsNotOnOrigin(): string[] {
  const listed = gitRun("rev-list", "--reverse", "HEAD", "--not", "--remotes=origin");
  mustSucceed(listed, "look for this run's commits on origin");
  return listed.stdout.split("\n").map((line) => line.trim()).filter(Boolean);
}

/**
 * The branch this commit belongs on, creating one if the run has none yet.
 *
 * A run starts on the base branch unless it had work to resume, because most
 * runs never commit and creating a branch for those left one behind every time.
 * The first commit is what turns a run into work, so that is where the branch
 * appears.
 *
 * When every earlier branch for this issue has merged, the name counts up:
 * reusing a merged branch would build on history the base already contains.
 */
export function branchForCommit(repo: string): string {
  const own = checkedOutWorkBranch();
  if (own) return own;

  // Only an issue run may name a branch. On a pull request run `NUMBER` holds the
  // PR's number and the checkout is already the branch under review, so naming one
  // from it would move the work off the pull request.
  const issue = runIssueNumber();
  if (issue === undefined) return resolveBranch();

  const from = stackedBaseFor(repo, issue);
  // Refused rather than guessed. An unread list makes `nextOrdinal` answer with the
  // FIRST name, which is the one most likely to exist already -- and the run then fails
  // at the push, reporting a non-fast-forward instead of the read that caused it.
  const listed = collectIssueBranches(repo, issue);
  if (!listed.known) {
    throw new Error(
      `${listed.why}, so a new branch for #${issue} cannot be named without risking one that already exists.`,
    );
  }
  const name = branchNameFor(issue, nextOrdinal(listed.branches));
  if (from) {
    createStackedBranch(name, from);
  } else {
    const created = gitRun("checkout", "-b", name);
    mustSucceed(created, `create branch '${name}'`);
  }
  log(`commitAndPush: created branch ${name}${from ? ` from ${from}` : ""}`);
  return name;
}

/**
 * The branch a sub-issue's work merges into as things stand, or undefined for the base
 * branch. Read-only.
 *
 * Undefined for a root issue (the integration pull request, carrying every child's work,
 * is one), for a parent whose work has reached the base branch, and for a parent branch
 * that is not on origin. `createPrBase` does not accept that last one.
 *
 * Throws when a read failed, rather than answering undefined: unlike `stackedBaseFor`,
 * the callers cannot absorb the uncertainty, since guessing the base branch for a
 * sub-issue lands one child's half of a feature on the release branch and deploys it.
 */
export function stackedPrBase(repo: string): string | undefined {
  const work = parentWork(repo);
  return work?.branch && work.present ? work.branch : undefined;
}

/**
 * The branch this run's pull request is opened against, or undefined for the base branch.
 *
 * As `stackedPrBase`, except that a parent branch which is not there is made. "The child
 * has committed" does not imply "the parent's branch exists": `stackedBaseFor` cuts from
 * the base when a read fails, and aiming the pull request there too would merge the
 * child's work into the base branch ahead of its parent (#2094). So it is made here, the
 * way the first commit makes it, or the pull request is refused.
 */
export function createPrBase(repo: string): string | undefined {
  const issue = runIssueNumber();
  const work = parentWork(repo);
  if (issue === undefined || !work?.branch) return undefined;
  if (work.present) return work.branch;

  // No `HEAD` fallback: here `HEAD` is the child's own commit.
  const made = materialize(repo, cutPlanOf(repo, issue), false);
  if (!made.known) {
    throw new Error(
      `The parent branch ${work.branch} is not on origin and could not be created, so no pull request was opened: ` +
        `${made.why}. Retry the call; if it keeps failing, report it on the issue.`,
    );
  }
  return made.branch || undefined;
}

/** Where the work of this run's parent issue lives, or undefined when it has no parent. */
function parentWork(repo: string): Extract<WorkBranchRead, { known: true }> | undefined {
  const issue = runIssueNumber();
  if (issue === undefined) return undefined;

  const found = parentIssueOf(repo, issue);
  if (!found.known) {
    throw new Error(
      `Cannot tell whether issue #${issue} is a sub-issue, so the base branch for its pull request is unknown: ` +
        `${found.why}. Retry the call.`,
    );
  }
  if (!found.parent) return undefined;

  const work = workBranchOf(repo, found.parent);
  if (!work.known) {
    throw new Error(
      `Cannot tell where #${found.parent}'s work lives, so the base branch for this pull request is unknown: ` +
        `${work.why}. Retry the call.`,
    );
  }
  return work;
}

/**
 * The issue this run is working on, or undefined when it is not an issue run.
 *
 * The callers above need the same two conditions — the run is an issue run,
 * and the number is a real one — and both are wrong in the same way if either
 * is dropped: a pull request run's `NUMBER` is the pull request's number,
 * and treating it as an issue moves work off the branch under review.
 */
function runIssueNumber(): number | undefined {
  if (!isIssueRun()) return undefined;
  return nodeNumber();
}
