/**
 * merge-readiness.ts — decides whether a pull request may be merged, and says
 * why not when it may not.
 *
 * The verdict comes from the repository's own branch protection, not from an
 * opinion held here. The forge computes its merge state against whatever the active
 * ruleset requires, and the ruleset is a reviewed file
 * (`.github/atomaton/rulesets/*.json`), so changing what "mergeable" means is a change to
 * that file — this module and the tools built on it follow automatically, with no
 * second definition to keep in step.
 *
 * That matters because the previous version WAS a second definition: it decided
 * on its own that checks must be green and conflicts absent. Anything the
 * repository required but this file did not know about went unenforced, and it
 * governed only the agent path — a person merging from the GitHub UI walked past
 * it entirely. Protection now applies to both, and this reports it.
 *
 * The remaining local input is `merge.policy`, which is Atomaton's own concept and
 * has no GitHub equivalent.
 *
 * ## Who is merging
 *
 * That is a parameter here rather than a property of the signals, because the same
 * pull request can be a different question for a different asker: the machinery
 * merges the update and the release pull requests, which change governed paths on
 * purpose, and an agent merges everything else (`MergeActor`).
 *
 * What keeps the two from being a choice any caller can make on its own is that one
 * module makes every merge — `adapters/github/merge-execution.ts` — and this verdict
 * is reached inside it. Every path to the merge API goes through that module, which
 * `tests/contract/merge-sites.test.ts` holds.
 *
 * ## What it is given (#1149)
 *
 * The canonical read, `domain/work/thread-standing.ts`'s `ThreadStanding`, plus the
 * project's own declaration. The pull request's attributes and the runs on its head
 * arrive as that standing's `mergeSignals` fact — read by the entry, at the call, in
 * the same fold that reads the thread — rather than as a second read taken here or a
 * payload handed in. What is beside the thread on the standing is the thread's own
 * words: whose turn the node is on, and the open claim. So the merge refuses on what
 * the pull request says AND on what its thread says, and neither is a snapshot the
 * caller took earlier.
 *
 * What is not a read of the pull request's state stays in `MergeDeclaration`: this
 * project's own `merge.policy` and `merge.gates`, the governed paths, and the tree facts
 * the pull request's statement of parentage yields. Those are read once and cannot go
 * stale as the thread moves, which is what makes them a different kind of input from the
 * standing rather than a second helping of it.
 */

import type { MergePolicy } from "./declared-config.ts";
import type { MergeGateMatch } from "./merge-gates.ts";
import type { CheckStanding, MergeStanding, ThreadStanding } from "../work/thread-standing.ts";
import { pathClaimedBy } from "./path-patterns.ts";
import { CHECK_JOB_NAME } from "./required-check.ts";

/**
 * A workflow run on the head commit that has not finished.
 *
 * Deliberately not a `CheckVerdict`. A GitHub Actions status context — `atomaton-check` —
 * does not exist until the job that produces it starts, so for the first minutes of a
 * run the commit carries a workflow run and no check run of that name. Read as
 * `checks-missing` that window is a false statement about the commit ("has not run"
 * while it is in fact running) and it re-triggers the recovery dispatch, which starts a
 * second run of the very job already going. The two are therefore read separately, from
 * separate endpoints, because they answer different questions.
 */
export interface ActiveRun {
  /** The workflow's name — what the run is, not the context it will register. */
  name: string;
  /**
   * The status word as reported, carried only for a blocker to quote.
   *
   * A run is in this list because it has not finished, which the read that filled the
   * list decided; nothing here compares this word.
   */
  evidence: { status: string };
}

/**
 * What the forge's computed merge state came to.
 *
 * The verdict answers "does anything about this pull request's state stop the merge";
 * the rest of `MergeSignals` explains it.
 *
 *   - `clear` — nothing the active ruleset requires stands in the way.
 *   - `unrequired-failure` — something failed that no rule requires. Mergeable where
 *     rules CAN exist, because not requiring it was somebody's decision; not mergeable
 *     where they cannot, which is `requiredChecksEnforceable`'s question.
 *   - `draft` — the pull request is a draft. Read anyway, because not every forge
 *     computes that into the verdict and GitHub does not.
 *   - `conflicting` — it does not merge into its base as it stands.
 *   - `behind` — the base has moved, and the ruleset requires the branch be current.
 *   - `blocked` — something the ruleset requires is not satisfied; which thing is
 *     `explainRequiredChecks`'s question.
 *   - `unknown` — nobody could compute it. Blocks, because an unread answer is not a
 *     yes.
 */
export type MergeVerdict =
  | "clear"
  | "unrequired-failure"
  | "draft"
  | "conflicting"
  | "behind"
  | "blocked"
  | "unknown";

/**
 * A stacked merge, in the terms the issue tree is written in.
 *
 * Three facts, from three different places, and the exemption below is granted only
 * when they were read and agree:
 *
 *   - `deliveryIssue` — the issue this pull request delivers, from the
 *     `atomaton:parent-issue` line in its own body. Every pull request `create_pr`
 *     makes carries it, stacked or not, so its absence is not "not stacked" but
 *     "nobody wrote down which issue this is for".
 *   - `baseBranchOwner` — an ancestor of that issue in the tree, from GitHub's own
 *     sub-issue links. A root issue has none, and a lookup that could not be answered
 *     is not a root.
 *   - `baseRefName` — the branch the pull request merges into, which has to be the
 *     branch that ancestor owns. This is the fact that used to be the whole test.
 *
 * The same three reads decide where a child's work is CUT (`stackedBaseFor` in
 * `adapters/github/branch-placement.ts`): cut from the branch the parent's work lives
 * on, merged back into it. One rule, read here from the same tree it acts on.
 */
export interface StackedMerge {
  /** The issue this pull request delivers. */
  deliveryIssue: number;
  /**
   * The ancestor of `deliveryIssue` whose branch is the base — its parent in the
   * normal case, and a grandparent when the parent's own work has been delivered
   * upward and its branch merged away.
   */
  baseBranchOwner: number;
  /** The base branch, named so a refusal or an answer can quote it. */
  baseRefName: string;
}

/**
 * The half of the merge judgment's input that does not move while the thread does
 * (#1149).
 *
 * Two things are here: this project's own word about a merge — `merge.policy`, the
 * governed paths, `merge.gates` — and the facts about what the pull request DELIVERS,
 * which are its changed files and its statement of which issue it belongs to. Neither is
 * an answer to "what is true of this pull request right now": its state, the runs on its
 * head and the verdict the forge computed are the other half, and arrive through the
 * standing's `mergeSignals` fact, read at the call.
 *
 * The split is not cosmetic. A declaration is read once and cannot go stale, while every
 * fact on the standing can — and only the standing is therefore read at the moment of
 * the act.
 */
export interface MergeDeclaration {
  /** `merge.policy` from config.yaml. Atomaton's own gate, not GitHub's. */
  mergePolicy: MergePolicy;
  /**
   * The issue-tree fact that makes this a stacked merge — a sub-issue's pull request
   * into a work branch one of its ancestors owns, which is the normal shape of a
   * tree's delivery — or `null` when the tree does not say so.
   *
   * Read from the tree, not from the base branch's name. It was
   * `isIssueBranch(baseRefName)`, a prefix test, and that exempted a pull request
   * aimed at any branch spelled `atomaton/issue-<n>` whether or not an ancestor owned
   * it: a string somebody can type, deciding which of the checks below are asked.
   *
   * Everything from `mergePolicy` down describes ONE merge: the one that carries the
   * work to the base branch, where a change ships, becomes what every later run
   * obeys, and becomes what a person is asked to read before it does. A stacked
   * merge has reached none of that, and the pull request that carries that work
   * branch to the base branch is judged on the whole aggregate instead. So on a
   * stacked merge none of them is applied. What stands in their place is what covers
   * every pull request anyway: the required check, the reviewer, and the delivery
   * merge itself.
   *
   * `null` leaves every one of them ON, which is the direction a failure takes: see
   * `StackedMerge` for the three reads that have to agree, and
   * `adapters/github/merge-signals.ts` for what each unreadable one answers.
   */
  stackedMerge: StackedMerge | null;
  /**
   * Paths this pull request changes that govern how agents run — workflows,
   * agent definitions, tool configuration, rulesets.
   *
   * Empty for ordinary work, which is nearly every pull request. Non-empty means
   * the change alters the machinery that decides what an agent may do, including
   * the parts that hold credentials and the parts that gate this very merge.
   */
  governancePaths: string[];
  /**
   * Why the changed-file list could not be read, when it could not.
   *
   * Absent means it was read; `governancePaths` above is then the answer, empty
   * or not. Present means there is no answer, and the two must not share a
   * representation — `merge-signals.ts` used to put the literal string
   * `"(could not read the changed files)"` into `governancePaths`, which
   * produced the refusal "this pull request changes how agents themselves run
   * ((could not read the changed files))". The blocking was right. The sentence
   * was false: the pull request may change nothing of the sort, and what is
   * actually true is that nobody knows.
   */
  governanceUnknown?: string;
  /**
   * Gates from `merge.gates` that apply to this pull request.
   *
   * The project's own conditions, not Atomaton's. `governancePaths` above is the one
   * Atomaton declares for itself; these are whatever an adopter wanted kept out of
   * an agent's hands — a migration, a release note, a labelled change — said in
   * configuration rather than in code here.
   */
  gateMatches: MergeGateMatch[];
  /**
   * Why a declared gate could not be evaluated.
   *
   * Non-empty blocks. A gate that could not be read has not said yes, and the
   * whole point of declaring one is that the merge stops when it applies — so an
   * unusable declaration must not come to the same thing as no declaration.
   */
  gateProblems: string[];
}


export type BlockerKind =
  | "not-open"
  | "draft"
  | "conflicting"
  | "behind"
  | "blocked"
  | "checks-missing"
  | "checks-pending"
  | "checks-failing"
  | "checks-stale"
  | "mergeability-unknown"
  | "merge-policy"
  | "human-authored"
  | "governance-change"
  | "merge-gate"
  | "gate-config-invalid"
  | "governance-unknown"
  | "thread-unreadable"
  | "awaiting-person";

export interface Blocker {
  kind: BlockerKind;
  /** One line an agent can act on or relay to a human. */
  detail: string;
}

/**
 * Blockers that mean this head commit is going to change, so anything started against it
 * now is written on the wrong commit.
 *
 * The narrow rule, and the one both recovery paths below share: a draft, a conflict, a
 * branch behind its base, a closed pull request and a mergeability nobody has computed
 * are all about to move the head. Everything else leaves it exactly as it is.
 */
const HEAD_WILL_CHANGE: ReadonlySet<BlockerKind> = new Set([
  "not-open",
  "draft",
  "conflicting",
  "behind",
  "mergeability-unknown",
]);

/**
 * Blockers that mean a CI run started against this head commit would be thrown away.
 *
 * `needsCiDispatch` is the recovery path for a required check that never got
 * written -- the normal path is `create_pr` and `commit_and_push` dispatching
 * validation, and this exists for when that did not happen. It fires when a
 * check is missing and nothing in this list is in the way. What the caller starts is
 * a validation, because a validation is what writes the context: the check run of a
 * `workflow_dispatch` run on its own is not counted by a ruleset.
 *
 * It used to fire only when `checks-missing` was the sole blocker, which is a
 * different and much narrower rule: at the time `merge.policy` defaulted to
 * `"manual"`, and that added a `merge-policy` blocker to every pull request. So
 * on any project then using the default -- most of them -- the recovery path
 * could never run at all, and the person who has to do the merge was left
 * waiting on a required check that nothing was going to create.
 *
 * The rule is now about the commit rather than about the merge. `merge-policy`,
 * `human-authored`, `governance-change`, `merge-gate`, `gate-config-invalid`,
 * `governance-unknown` and `blocked` all stop the agent from merging and leave
 * the head commit exactly as it is -- so the check is still needed, and still
 * worth writing, by whoever ends up merging. The kinds below are the ones where
 * it is not: the commit must change first, or there is nothing to validate.
 *
 * `checks-pending` and `checks-failing` are here for the other reason: a run
 * already exists for this commit, so starting a second one duplicates it.
 *
 * That second reason is why a VALIDATION cannot use this set — see
 * `needsValidationDispatch`, which reads `HEAD_WILL_CHANGE` instead. A stale mirror is
 * itself a required check that is failing or pending, so sharing this set made the
 * validation guard fire exactly in the state it exists for: under `blocked`, which is
 * what a failing required check produces, `needsValidationDispatch` was false every
 * time. Not starting a second CI run is a reason about CI; it is not a reason to leave
 * the mirror holding a verdict CI has already replaced (#807).
 */
const CI_WOULD_BE_WASTED: ReadonlySet<BlockerKind> = new Set([
  ...HEAD_WILL_CHANGE,
  "checks-pending",
  "checks-failing",
]);

export interface MergeReadiness {
  ready: boolean;
  blockers: Blocker[];
  /**
   * True when a required check has never run on the head commit and nothing is
   * running there either.
   *
   * A required context that has not registered while a workflow run for the commit is
   * unfinished is `checks-pending`, not a reason to dispatch: the run in flight will
   * create it.
   */
  needsCiDispatch: boolean;
  /**
   * True when a validation would add something the head commit does not have, and the
   * head is not about to change.
   *
   * Two states ask for one. A mirror holding an older verdict than CI's own run of the
   * same name (#807): the recovery is a validation rather than CI, because the verdict
   * already exists and what is missing is the check run the ruleset reads, which
   * `validate-pull-request.ts` writes — one dispatch moves the mirror and the next
   * readiness check is clear. Before #807 this state was invisible: the listing's
   * default answer reported CI's own run as the context's verdict, so this module
   * reported the pull request ready and the merge call came back `Required status check
   * ... is failing`.
   *
   * And a head commit nothing was ever started for (#1229): no check run, no run on it,
   * no CI run naming it. On a base branch that requires a check, `needsCiDispatch` is
   * what notices an absent one — but a stacked pull request's base requires none, so
   * nothing noticed at all, and a lost `create_pr` dispatch left the commit unvalidated
   * with no reviewer ever started. `needsCiDispatch` stands down here rather than
   * stacking: one validation answers both, and `ci_dispatched` beside this is what says
   * which recovery it was.
   *
   * `validationInFlight` holds both reasons down while a dispatch of this pull request is
   * still on its way: the run that would answer either question is already coming, and a
   * second one would cancel it.
   */
  needsValidationDispatch: boolean;
}

/**
 * The deployed files that decide how an agent runs, and so what it may reach.
 *
 * Deployed paths, not source paths: this is what an adopter's repository looks
 * like. A template repository developing the same files under `src/` is doing
 * ordinary work on ordinary files, and adds its own patterns if it wants them
 * covered.
 *
 * One pattern rather than a list of the directories that matter, because the
 * list was wrong. It named `workflows`, `actions`, `atoma` and `rulesets` and
 * omitted `.github/scripts/**` — where the runner's own control logic lives, run
 * by a job holding `contents: write`, `issues: write`, `pull-requests: write`
 * and `actions: write`. An agent could rewrite the rule releasing the
 * in-progress guard, or the auto-dispatch loop limit, and merge it unreviewed.
 *
 * Nothing chose that; enumerating did. `.github/scripts/` arrived after the list
 * was written and nobody added it. A list of exceptions has to be revisited every
 * time the tree grows, and it silently fails when it is not — so this covers the
 * directory and lets a project narrow it, rather than naming parts and hoping the
 * next addition is noticed.
 *
 * It reaches a few files that are not an agent's limits — `dependabot.yml`,
 * `CODEOWNERS`, issue templates. Those change rarely, and the first two are
 * things a person should see change anyway.
 */
export const DEFAULT_GOVERNED_PATHS = [".github/**"] as const;

/** A file whose changer probably meant to change what CI or a deployment does. */
function isGeneratedWorkflow(path: string): boolean {
  return path.startsWith(".github/workflows/");
}

/**
 * Which of `files` the list governs.
 *
 * The matcher itself moved to `path-patterns.ts`, which explains the one pattern
 * form Atomaton accepts and why. `merge.gates` needed the same comparison, and two
 * copies of a security-shaped one is the arrangement that drifts.
 *
 * Read as a whole list rather than pattern by pattern, because `!` makes the order
 * part of the meaning: the last pattern claiming a file decides whether it is
 * governed. What the list does NOT do is claim a file no pattern names — an
 * exclusion list alone governs nothing, rather than everything.
 */
export function governedPathsIn(files: string[], patterns: readonly string[]): string[] {
  return files.filter((file) => pathClaimedBy(file, patterns));
}

/**
 * How many of `activeRuns` to name in a blocker detail.
 *
 * A head commit normally carries one or two runs, so this only matters when a
 * workflow has been re-dispatched several times against the same commit — the case
 * where the detail would otherwise grow a line per attempt. Two names the run that is
 * presumably the one producing the check, and the count says the rest are there.
 */
const RUNS_NAMED = 2;

/** The unfinished runs on the commit, as one clause a blocker can carry. */
function describeActiveRuns(activeRuns: readonly ActiveRun[]): string {
  const named = activeRuns.slice(0, RUNS_NAMED).map((run) => `"${run.name}" (${run.evidence.status})`);
  const rest = activeRuns.length - named.length;
  const more = rest > 0 ? `, +${rest} more` : "";
  // Said without a verb, so one run and several read alike: `unfinished on this
  // commit` is the predicate, and the subject's number does not change it.
  return `${named.length === 1 ? "workflow run" : "workflow runs"} ${named.join(", ")}${more}`;
}

/**
 * One required context's standing, from the checks the standing carried.
 *
 * `absent` when the head carries no run of that name — the same answer
 * `standing-verdict.ts` gives, arrived at here because the standing carries the
 * verdicts it already computed rather than the runs they were computed from.
 */
function checkOn(checks: readonly CheckStanding[], context: string): CheckStanding {
  return checks.find((check) => check.name === context) ?? { name: context, standing: "absent" };
}

/**
 * Explain a `blocked` verdict in terms of the required checks, so a refusal names
 * the check to fix rather than restating that the forge said no.
 */
function explainRequiredChecks(signals: MergeStanding): Blocker[] {
  const blockers: Blocker[] = [];

  for (const context of signals.requiredChecks) {
    const check = checkOn(signals.checks, context);
    if (check.standing === "absent") {
      // Absent is two different situations, and the difference is whether a run for
      // this commit is in flight. GitHub creates the context when the producing job
      // reaches it, so a commit that is being validated right now has its workflow
      // run and no check run of that name — reporting `checks-missing` there was
      // false when it was reported and dispatched a second run of the same work.
      if (signals.activeRuns.length > 0) {
        blockers.push({
          kind: "checks-pending",
          detail:
            `required check "${context}" has not registered yet; ${describeActiveRuns(signals.activeRuns)} ` +
            "unfinished on this commit, and dispatching CI would duplicate it",
        });
      } else {
        blockers.push({
          kind: "checks-missing",
          detail: `required check "${context}" has not run on the head commit`,
        });
      }
    } else if (check.standing === "pending") {
      blockers.push({
        kind: "checks-pending",
        detail: `required check "${context}" is ${check.evidence?.status ?? "pending"}`,
      });
    } else if (check.standing === "failing") {
      const where = check.detailsUrl ? ` (${check.detailsUrl})` : "";
      blockers.push({
        kind: "checks-failing",
        detail: `required check "${context}" concluded ${check.evidence?.conclusion ?? "failure"}${where}`,
      });
    }
  }
  return blockers;
}

/**
 * What Atomaton's own check requirement makes of `signals`, for a base no ruleset covers.
 *
 * Empty when the head carries a passing [`CHECK_JOB_NAME`], and one blocker naming the
 * state it is in otherwise.
 *
 * Absent is two states, exactly as it is for a required context: a commit being validated
 * right now carries a workflow run and no check run of that name yet, and calling that
 * "has not run" dispatched a second run of the same work. An absent run with nothing
 * running is the state a stacked pull request starts in — the machinery has pushed its
 * merge and the check on it has not been written — so this is a refusal the flow comes
 * back to rather than a fault in it.
 */
function unenforcedCheckBlockers(signals: MergeStanding): Blocker[] {
  // Said in every one of them, because it is the part a reader cannot see: on the default
  // branch a ruleset says this too, and on any other base this is the only thing saying it.
  const why =
    `Atomaton merges only a head "${CHECK_JOB_NAME}" has passed, and no rule of this pull request's base ` +
    "requires it: a ruleset names the contexts it wants and covers the default branch only, so on a base it " +
    "does not cover — or a repository without rules — the check on the head is what stands in";
  const check = checkOn(signals.checks, CHECK_JOB_NAME);
  if (check.standing === "absent") {
    if (signals.activeRuns.length > 0) {
      return [
        {
          kind: "checks-pending",
          detail:
            `"${CHECK_JOB_NAME}" has not registered on this head yet; ` +
            `${describeActiveRuns(signals.activeRuns)} unfinished on it, and dispatching CI would duplicate it. ` +
            why,
        },
      ];
    }
    return [
      {
        kind: "checks-missing",
        detail: `the head commit carries no "${CHECK_JOB_NAME}" run, so nothing has validated what this merge would land. ${why}`,
      },
    ];
  }
  if (check.stale === true) {
    return [
      {
        kind: "checks-stale",
        detail:
          `"${CHECK_JOB_NAME}" on this head is an older verdict than CI's own run of that name, so the run ` +
          `that speaks for it is not CI's answer. ${why}`,
      },
    ];
  }
  switch (check.standing) {
    case "passing":
      return [];
    case "pending":
      return [{ kind: "checks-pending", detail: `"${CHECK_JOB_NAME}" is ${check.evidence?.status ?? "pending"}. ${why}` }];
    case "failing": {
      const where = check.detailsUrl ? ` (${check.detailsUrl})` : "";
      return [
        {
          kind: "checks-failing",
          detail: `"${CHECK_JOB_NAME}" concluded ${check.evidence?.conclusion ?? "failure"}${where}. ${why}`,
        },
      ];
    }
  }
}

/**
 * Who is asking to merge.
 *
 * `agent` is a run — a reviewer, an engineer — merging with the run's own token.
 * `machinery` is Atomaton itself: the update machinery applying a release, and the
 * release workflow declaring one. Two actors and no third, because the difference
 * between them is exactly the set of questions the verdict asks (see
 * `decideMergeReadiness`), and a name that is not one of these is a caller that has
 * not decided who it is.
 */
export type MergeActor = "agent" | "machinery";

/**
 * The answer when the judgment cannot reach a verdict at all — one blocker, and no
 * recovery dispatch.
 *
 * `needsCiDispatch` and `needsValidationDispatch` are false deliberately: both start a
 * run against a head nobody has read, and a read that failed is not evidence about that
 * head. The caller reports the blocker and asks again.
 */
function stoodDown(blocker: Blocker): MergeReadiness {
  return { ready: false, blockers: [blocker], needsCiDispatch: false, needsValidationDispatch: false };
}

/**
 * The one refusal for a branch that does not hold its base's head. Merging the base in
 * starts CI again, and the merge waits for that run to be green.
 */
function behindBlocker(lead: string): Blocker {
  return {
    kind: "behind",
    detail:
      `${lead}; call merge_base_into_branch to bring it in, wait for CI on the result, then merge ` +
      "(sync_branch only fast-forwards this branch from its own remote branch)",
  };
}

export function decideMergeReadiness(
  standing: ThreadStanding,
  declared: MergeDeclaration,
  actor: MergeActor,
): MergeReadiness {
  // A thread nobody could read is not a thread that says nothing (#1149). The judgment
  // stands down, the same rule every other judgment over the canonical read follows:
  // the node's newest word is part of what this decides, and a read that failed is not
  // the absence of one.
  if (!standing.readable) {
    return stoodDown({
      kind: "thread-unreadable",
      detail:
        "the pull request's thread could not be read, so what it says now is unknown; " +
        "nothing is merged on a guess — ask again once the read works",
    });
  }

  // The read facts, from the standing that was made at this call. `undefined` means the
  // path never asked, and a path that never asked has not answered whether this pull
  // request may merge — so it is the same refusal as a read that failed, said once.
  const read = standing.mergeSignals;
  if (read === undefined) {
    return stoodDown({
      kind: "mergeability-unknown",
      detail: "the pull request's own state was not read on this path, so no verdict is possible",
    });
  }
  if (read.read === false) {
    return stoodDown({
      kind: "mergeability-unknown",
      detail: `the pull request could not be read (${read.why}); retry shortly`,
    });
  }
  const signals = read.signals;

  const blockers: Blocker[] = [];

  if (!signals.isOpen) {
    blockers.push({
      kind: "not-open",
      detail: "the pull request is closed, not open",
    });
  }

  // Before the verdict, because the verdict does not carry this. A forge may report a
  // draft as clean — GitHub does — so relying on the `draft` case below reported a
  // draft as ready and left the refusal to come back from the merge call as a raw API
  // error no blocker kind described.
  if (signals.isDraft) {
    blockers.push({ kind: "draft", detail: "pull request is a draft; mark it ready for review first" });
  }

  switch (signals.verdict) {
    case "clear":
      break;
    case "unrequired-failure":
      // A check is failing and no rule requires it. On a repository that HAS rules
      // that is a decision -- somebody chose not to require this one -- and merging is
      // allowed. Where rules cannot exist, nobody decided anything: it is just a red
      // build with nothing standing in front of it, and letting an agent merge that
      // would make "we handle the free private case" mean "we quietly stopped
      // checking". Atomaton refuses in GitHub's place.
      if (!signals.requiredChecksEnforceable) {
        for (const run of signals.checks) {
          if (run.standing !== "failing") continue;
          const where = run.detailsUrl ? ` (${run.detailsUrl})` : "";
          blockers.push({
            kind: "checks-failing",
            detail:
              `check "${run.name}" concluded ${run.evidence?.conclusion ?? "failure"}${where}. ` +
              "Branch rules are unavailable on this repository, so GitHub does not " +
              "block this merge and Atomaton does.",
          });
        }
      }
      break;
    case "draft":
      // Kept although `isDraft` above already covers it, so this does not break if a
      // forge starts computing it into the verdict. Guarded to avoid reporting the
      // same blocker twice when it does.
      if (!signals.isDraft) {
        blockers.push({ kind: "draft", detail: "pull request is a draft; mark it ready for review first" });
      }
      break;
    case "conflicting":
      blockers.push({
        kind: "conflicting",
        detail:
          "branch conflicts with the base; call merge_base_into_branch, resolve the conflicts it leaves, " +
          "then commit_and_push before merging",
      });
      break;
    case "behind":
      blockers.push(behindBlocker("branch is behind the base and the ruleset requires it current"));
      break;
    case "blocked": {
      // Blocked by branch protection. Name the specific required checks when we
      // can; fall back to the raw verdict when the cause is something else the
      // ruleset requires (a review, an unresolved thread).
      const explained = explainRequiredChecks(signals);
      if (explained.length > 0) blockers.push(...explained);
      else
        blockers.push({
          kind: "blocked",
          detail:
            "branch protection blocks this merge for a reason outside the required checks " +
            "(for example a required review or an unresolved conversation); inspect the pull request",
        });
      break;
    }
    default:
      blockers.push({
        kind: "mergeability-unknown",
        detail: "GitHub could not compute a merge state for this pull request; retry shortly",
      });
  }

  // The same fact as the `behind` verdict, read from the commits themselves for the bases
  // that verdict cannot cover: a repository with no rulesets, and a stacked pull request's
  // work branch. Guarded on the verdict so a ruleset repository reports it once. Only an
  // agent's merge is asked: the machinery's own pull requests (the update, the release)
  // have no run that could bring the base in, and would be refused for good.
  //
  // A distance that could not be read blocks too: for a stacked pull request this compare is
  // the only guard, and a guard that lets the merge through when it cannot answer is no guard.
  if (actor === "agent" && signals.verdict !== "behind") {
    if (signals.behindBy === undefined) {
      blockers.push(behindBlocker("the difference from the base could not be checked (向き先との差を確かめられなかった)"));
    } else if (signals.behindBy > 0) {
      blockers.push(behindBlocker(`branch is ${signals.behindBy} commit(s) behind its base`));
    }
  }

  // A mirror that holds an older verdict than CI's own run of the same name. Outside the
  // switch above, deliberately: this is refused on the evidence rather than on GitHub's
  // computed state, because a state is what #807 caught agreeing with a merge the API
  // then refused. CI reached `passing` afterwards and the mirror has not caught up, so
  // the verdict the ruleset would read is the older one — and that is the refusal.
  for (const context of signals.requiredChecks) {
    if (checkOn(signals.checks, context).stale !== true) continue;
    blockers.push({
      kind: "checks-stale",
      detail:
        `required check "${context}" on the head commit is an older verdict than CI's own run of that name, ` +
        "which concluded passing later; the ruleset reads the mirror and not that run, so this merge is " +
        "refused until the mirror is written again with the newer conclusion",
    });
  }

  // Atomaton's own bound where no ruleset stands in front of the merge (#1436, #1852): a
  // head it has not seen pass `atomaton-check` is not one it merges. Whether GitHub's
  // verdict can be trusted is the base's question, not the actor's and not the issue
  // tree's: where a ruleset requires the check, GitHub holds the merge until the run has
  // finished, and the two blocks above have already said so — hence the guard, which keeps
  // this from being the same refusal twice. Where none does — a work branch the ruleset's
  // `~DEFAULT_BRANCH` does not name, or a repository that cannot have rules at all —
  // GitHub answers "clear" over a run still in progress, and this is what refuses: a
  // check that is running, absent, stale or red.
  const rulesetRequiresChecks = signals.requiredChecksEnforceable && signals.requiredChecks.length > 0;
  if (!rulesetRequiresChecks) {
    blockers.push(...unenforcedCheckBlockers(signals));
  }

  // A person's pull request is theirs to merge, whatever the policy says. They
  // opened it to hear what a reviewer makes of it, and merging it for them ends
  // that before they have read the answer.
  //
  // `actor` is who is merging, and the four groups from here down are the questions
  // only an AGENT's merge is asked. They are all of one kind: is this merge the
  // agent's to make. The checks, the conflicts, the draft, the stale mirror above
  // are a different kind — what the merge itself would do — and they are asked
  // whoever is asking.
  //
  // The machinery actor is the update machinery applying a released version onto
  // `.github/**`, and the release workflow declaring that version in `package.json`.
  // Both are governed paths and both are the design rather than a hole, which
  // `config.yaml`'s `merge` comment says in as many words; this parameter is that
  // paragraph, in the one place it is enforced. What bounds it is not a path list
  // but the pull request it is allowed to touch: the machinery merges only what it
  // opened itself, and `adapters/github/merge-execution.ts` refuses anything else
  // before this function is called.
  if (actor === "agent" && !signals.authoredByAgent) {
    blockers.push({
      kind: "human-authored",
      detail: "a person opened this pull request; review it and report, but leave the merge to them",
    });
  }

  // The thread's own word, which nothing else here reads (#1149). Every gate above is
  // about the pull request and its head; this is about whose the node's turn is. A run
  // that ended `returned` — a refusal, a review handed back — gave the pull request to a
  // person, and merging it for them takes the decision they were handed, the same harm
  // `human-authored` above prevents from the other side.
  //
  // `newestTurnEvent` is what makes that different from a thread nobody has spoken on: a
  // pull request whose comments are empty also reads `person` (nothing has made it an
  // agent's), and refusing ITS merge would refuse every merge made before the first
  // comment — which is most of them. Nothing turned here means nobody handed anything
  // back, so nothing is owed.
  //
  // Only the agent's merge is asked: a machinery merge is the update and the release,
  // which are the machinery's own pull requests.
  const handedBack = standing.holder === "person" && standing.newestTurnEvent !== undefined;
  if (actor === "agent" && handedBack) {
    blockers.push({
      kind: "awaiting-person",
      detail:
        "the thread's newest turn event handed this pull request back to a person; " +
        "review it and report, but leave the merge to them",
    });
  }

  // Everything below describes one merge: the one that carries the work to the
  // base branch. A stacked merge is a checkpoint in the tree, not a delivery --
  // nothing ships, no run obeys it yet, and the parent's own pull request carries
  // the whole aggregate through every check below. Applying them here would judge
  // the same change twice, the first time on something that is not in effect, and
  // under `merge.policy: manual` it would put every child of a decomposition in
  // front of a person before the parent could be judged at all.
  //
  // The exemption is the pull request's BASE, not its diff: the change itself is
  // read at both levels by the reviewer, and the delivery merge is where all of
  // this is decided for real.
  //
  // `actor === "agent"` and not the tree: everything inside is about what an agent
  // may merge, and the machinery's merges are the delivery merges themselves.
  if (actor === "agent" && !declared.stackedMerge) {
    if (declared.mergePolicy !== "auto") {
      blockers.push({
        kind: "merge-policy",
        detail: `merge.policy is '${declared.mergePolicy}', not 'auto'; a human performs the merge`,
      });
    }

    // Every other gate here is something an agent may satisfy and then merge. This
    // one it may not, because the change would alter the gates themselves.
    //
    // Workflows, agent definitions, tool configuration and rulesets are where an
    // agent's limits live — which credentials reach a run, which commands a hook
    // refuses, what a ruleset requires before a merge. An agent that can merge a
    // change to those can widen its own reach, and no later check catches it: the
    // next run already obeys the new file.
    //
    // Not a suspicion that an agent means to. A prompt injection carried in an
    // issue body, or a plain mistake, reaches just as far, and both stop at a
    // person reading the diff.
    // Same fail-closed outcome as the gate below, with a true sentence. The
    // changed files are what decides whether this touches governance, so not
    // having them means the question is open, and an open question about the
    // machinery agents run on is a person's to close.
    if (declared.governanceUnknown) {
      blockers.push({
        kind: "governance-unknown",
        detail:
          "whether this pull request changes how agents themselves run could not be determined " +
          `(${declared.governanceUnknown}), so the merge falls to a person`,
      });
    }

    if (declared.governancePaths.length > 0) {
      const shown = declared.governancePaths.slice(0, 5).join(", ");
      const rest = declared.governancePaths.length - 5;
      blockers.push({
        kind: "governance-change",
        detail:
          `this pull request changes how agents themselves run (${shown}${rest > 0 ? `, +${rest} more` : ""}); ` +
          "review it and report, but leave the merge to a person" +
          // Said here because this is the moment someone is looking. The commonest
          // reason to touch a generated workflow is to change what CI or a
          // deployment does, and under Atomaton that is not where those live -- so
          // name the place it does live rather than only refusing the merge.
          (declared.governancePaths.some(isGeneratedWorkflow)
            ? ". If the intent was to change what CI or deployment does, that belongs in " +
              "`.github/atomaton/config.yaml` (`checks.jobs`, `deploy.on_merge`) rather than in a " +
              "workflow file — an agent can write config and cannot write a workflow. If this is an " +
              "upgrade of the generated deliverable, it is exactly what a person should be merging"
            : ""),
      });
    }

    // The project's own version of the gate above. Same shape, same outcome — the
    // agent reviews and reports, a person merges — but the condition comes from
    // `merge.gates` in config.yaml rather than from this file, because what must
    // not be merged unread is a property of the project and not of Atomaton. A
    // migration, a change to a pricing table, a release note: nothing here could
    // have guessed them.
    //
    // The reason is relayed verbatim, in whatever language it was written in. It is
    // addressed to the person who will merge, and they wrote it.
    for (const match of declared.gateMatches) {
      const shown = match.evidence.slice(0, 5).join(", ");
      const rest = match.evidence.length - 5;
      const because = shown ? ` (matched ${shown}${rest > 0 ? `, +${rest} more` : ""})` : "";
      blockers.push({
        kind: "merge-gate",
        detail:
          `a merge gate declared by this project applies${because}: ${match.reason}` +
          " — review it and report, but leave the merge to a person",
      });
    }

    // Fail closed. An unreadable gate is the case this whole mechanism exists for:
    // if a broken declaration merely disappeared, the way to merge past a gate
    // would be to break it, and the diff that breaks it would be merged by the
    // agent the gate was meant to stop.
    for (const problem of declared.gateProblems) {
      blockers.push({
        kind: "gate-config-invalid",
        detail:
          `a declared merge gate could not be evaluated, so this merge falls to a person: ${problem}`,
      });
    }
  }

  // Only where a ruleset reads the missing context: there a CI run writes it. Where none
  // does, the missing context is `atomaton-check` itself, which only a validation writes.
  const needsCiDispatch =
    rulesetRequiresChecks &&
    blockers.some((b) => b.kind === "checks-missing") && !blockers.some((b) => CI_WOULD_BE_WASTED.has(b.kind));

  // The other recovery path, and the NARROWER guard. `CI_WOULD_BE_WASTED` cannot stand in
  // here: a stale mirror is a required check that is failing or pending, so that set
  // holds in exactly the state this exists for, and the dispatch never happened. Only a
  // head that is going to change stops it.
  //
  // `!headStarted` is the second state that asks for one — see `needsValidationDispatch`.
  // It is subordinate to `needsCiDispatch` rather than an alternative to it: a commit
  // with a required check missing is the CI recovery's, and saying both had fired would
  // make one dispatch read as two.
  //
  // `!validationInFlight` is the repeat call: a validation dispatched a minute ago is
  // already answering whichever question is open here, and the workflow replaces a running
  // validation rather than joining it — so the second dispatch destroys the first instead
  // of being redundant.
  const needsValidationDispatch =
    !needsCiDispatch &&
    !signals.validationInFlight &&
    (blockers.some((b) => b.kind === "checks-stale") || !signals.headStarted) &&
    !blockers.some((b) => HEAD_WILL_CHANGE.has(b.kind));

  return { ready: blockers.length === 0, blockers, needsCiDispatch, needsValidationDispatch };
}

/** Render blockers as a numbered list for a tool result or an issue comment. */
export function formatBlockers(blockers: Blocker[]): string {
  return blockers.map((b, i) => `${i + 1}. [${b.kind}] ${b.detail}`).join("\n");
}
