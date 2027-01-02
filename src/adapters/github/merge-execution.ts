/**
 * merge-execution.ts — the one place a merge is made.
 *
 * ## Why one place
 *
 * There were three, and one of them asked whether the merge was allowed. `merge_pr`
 * gathered the signals and called `decideMergeReadiness` before it merged; the update
 * machinery waited for a check of its own and then ran `gh pr merge`; the release
 * workflow waited for the same check in bash and ran `gh pr merge` from a step. The
 * gate is what stops an agent merging a change to the machinery it runs on, and two of
 * the three paths went around it — not by deciding against it, but by never asking.
 *
 * So the call itself lives here, and this function asks. Not "the callers must
 * remember": the merge API is invoked in this file and nowhere else, which
 * `tests/contract/merge-sites.test.ts` enforces across `src/**` and every workflow.
 * A fourth path is now a call to `executeMerge`, and `executeMerge` cannot reach the
 * API without a verdict.
 *
 * ## The two actors, and what the second one may do
 *
 * `actor` is who is merging. An agent's merge is bounded by `merge.policy`, by
 * `merge.governed_paths` and by the project's `merge.gates`; the machinery's is the
 * update and the release, which change governed paths by design — see the `merge`
 * paragraph in `.github/atomaton/config.yaml`.
 *
 * That exemption is bounded by the pull request instead: the machinery merges only
 * one marked for auto-merge and proven by its own job. See `machineryMayMerge`.
 *
 * It is bounded a second time by the head commit: the machinery merges only a head
 * `atomaton-check` has passed (`decideMergeReadiness`'s machinery block). On the default
 * branch the ruleset requires the same context, so this changes nothing there; on a
 * stacked pull request's base, which no ruleset covers, it is the only thing that asks.
 *
 * ## What is deliberately not here
 *
 * The post-merge handoff — which issue the merged pull request delivers, whether to
 * close it or re-invoke the agent that started the work. That is `../post-merge.ts`'s,
 * and it is about the tree rather than about the merge.
 */

import type { Fresh, NodeRef } from "./fresh.ts";
import { deleteBranchFromView } from "./node-writes.ts";
import { ghRead, splitConcatenatedJson } from "./gh.ts";
import { createCommitStatus } from "./ops/commit-status.ts";
import { mergeAtHead } from "./ops/pull-request.ts";
import { AUTO_MERGE_TAG } from "./tags.ts";
import type { UpdateToken } from "./update-token.ts";
import type { PullRequestRefs } from "./merge-signals.ts";
import { mergeInputOn, type MergeInput } from "./merge-standing.ts";
import { dispatchCd } from "../actions/dispatch-targets.ts";
import {
  autoMergeEligibility,
  type AutoMergeEligibility,
  type AutoMergeFacts,
  type AutoMergeToken,
  PROVENANCE_CONTEXT,
} from "../../domain/delivery/auto-merge.ts";
import {
  decideMergeReadiness,
  formatBlockers,
  type MergeActor,
  type MergeDeclaration,
  type Blocker,
  type MergeReadiness,
} from "../../domain/delivery/merge-readiness.ts";
import type { MergeStanding, ThreadStanding } from "../../domain/work/thread-standing.ts";
import { freezeOn } from "./freeze-gate.ts";

function log(message: string): void {
  console.error(`[atomaton-merge] ${message}`);
}

export interface MergeRequest {
  repo: string;
  number: number;
  /** Who is asking. See `MergeActor` for what the two answers change. */
  actor: MergeActor;
  /**
   * The identity to merge as, for a caller that must act as one the workflow does not
   * hold — the update machinery's token. Absent means the ambient `GH_TOKEN`.
   *
   * `UpdateToken` and not `string`: this is one of the update lane's four writes, and
   * swapping the workflow's own token in — which merges without starting the check or
   * the deploy — is a type error rather than a silent no-event merge.
   */
  token?: UpdateToken;
  /**
   * The only head that may be merged, for a caller acting on something recorded on one
   * commit. A pull request found at another head is refused, whatever its verdict.
   */
  expectedHead?: string;
  /**
   * Asked with the verdict in hand, before anything is called on it. True leaves the pull
   * request unmerged (stage `held`): the merge queue takes it from here (#2190).
   */
  hold?: (gate: {
    readonly blockers: readonly Blocker[];
    readonly refs: PullRequestRefs;
    readonly validationInFlight: boolean;
  }) => boolean;
  /**
   * What to do when a read fails hard enough that no verdict is possible. Injected
   * rather than imported so each caller keeps ownership: an MCP server turns it into a
   * tool error, a workflow step into a red step.
   */
  throwOnFailure: (message: string) => never;
}

/**
 * What happened, in the terms the callers act on.
 *
 * `not-ready` is the gate's answer, with the blockers to report; `refused` is a merge
 * that was allowed and did not happen — the machinery's identity check, or the API
 * itself. The difference is what `merge_pr` must do with it: a `not-ready` answer is
 * the tool result an agent reads, and a `refused` one is the error it must not see as
 * a verdict.
 */
export interface MergeExecution {
  /** The thread as it stood, and the pull request beside it — what the verdict read. */
  standing: ThreadStanding;
  /** The project's own declarations, and the tree facts the same read produced. */
  declared: MergeDeclaration;
  refs: PullRequestRefs;
  /** The pull request as this call read it. */
  view: Fresh<NodeRef>;
  /** With `merged`: the comments the verdict read, for the hand-off not to read them again. */
  comments?: MergeInput["comments"];
  readiness: MergeReadiness;
  /** With a `not-ready` refusal: the blockers as the merge queue has to judge them. */
  queueBlockers?: readonly Blocker[];
  /** `frozen`: a freeze holds it. Nothing was written, and the caller writes nothing either. */
  stage: "not-ready" | "refused" | "merged" | "held" | "frozen";
  /** Set on a refusal because the head is not `expectedHead`. */
  headMoved?: true;
  /** Why it did not merge: the blockers numbered, or one sentence. Empty when merged. */
  detail: string;
  /**
   * The head branch a merged pull request left behind because deleting it failed. The
   * merge stands; the branch is what keeps the issue it belongs to from closing, so
   * `merge_pr` says so rather than leaving it in a log.
   */
  branchRemains?: string;
}

/**
 * The pull request as GitHub reported it, or `undefined` on a standing that carries none.
 *
 * Only the machinery's eligibility check reads this directly; the verdict reads it through
 * `decideMergeReadiness`, which refuses on the same absence with a blocker an agent can
 * act on.
 */
function verdictOn(standing: ThreadStanding): MergeStanding | undefined {
  if (!standing.readable) return undefined;
  const read = standing.mergeSignals;
  return read?.read === true ? read.signals : undefined;
}

/**
 * Merge one pull request, through the gate, or do not merge it.
 *
 * The order is the invariant: signals, then the verdict, then — only on `ready` — the
 * call. Nothing here can merge first and report afterwards, and nothing outside this
 * module can merge at all.
 */
export function executeMerge(request: MergeRequest): MergeExecution {
  const { repo, number, actor, token } = request;

  // Read at this call, once: the thread, and the pull request beside it. The judgment
  // cannot be reached without it, and nothing here reads either half separately — which
  // is the whole of #1149 for this path.
  const { standing, declared, refs, comments, view } = mergeInputOn(repo, number, request.throwOnFailure);
  const verdict = verdictOn(standing);
  const readiness = decideMergeReadiness(standing, declared, actor);
  // Ahead of every other answer: the callers write on each of them.
  const freeze = freezeOn(repo, number);
  if (freeze.kind === "frozen") {
    const detail = `#${freeze.node} is frozen, so #${number} is not merged`;
    log(`refusing #${number} (as ${actor}): ${detail}`);
    return { standing, declared, refs, view, readiness, stage: "frozen", detail };
  }
  // Ahead of the verdict, which would be about a commit the caller did not ask for.
  if (request.expectedHead !== undefined && refs.headRefOid !== request.expectedHead) {
    const detail = `#${number} is at ${refs.headRefOid}, not ${request.expectedHead}`;
    log(`refusing #${number} (as ${actor}): ${detail}`);
    return { standing, declared, refs, view, readiness, stage: "refused", headMoved: true, detail };
  }
  const signals = standing.readable && standing.mergeSignals?.read === true ? standing.mergeSignals.signals : undefined;
  const validationInFlight = signals?.validationInFlight === true;
  // A `behind` verdict stops the gate before it names the failing checks, and the queue has to
  // know: a red head goes back to its author rather than having the base merged into it (#2190).
  const red = signals?.requiredChecks.find((name) => signals.checks.some((c) => c.name === name && c.standing === "failing"));
  const queueBlockers: Blocker[] = [...readiness.blockers];
  if (red !== undefined && !queueBlockers.some((b) => b.kind === "checks-failing")) {
    queueBlockers.push({ kind: "checks-failing", detail: `required check "${red}" is failing on the head` });
  }
  // Ahead of `hold`, so that what the machinery may not merge is not queued either.
  if (actor === "machinery" && (readiness.ready || request.hold !== undefined)) {
    const permission = machineryMayMerge(
      verdict,
      refs,
      readProvenance(repo, refs.headRefOid),
      token === undefined ? "workflow" : "update",
    );
    if (!permission.ok) {
      log(`refusing #${number} for the machinery: ${permission.detail}`);
      return { standing, declared, refs, view, readiness, stage: "refused", detail: permission.detail };
    }
  }

  if (request.hold?.({ blockers: queueBlockers, refs, validationInFlight })) {
    log(`holding #${number} for the merge queue`);
    return { standing, declared, refs, view, readiness, stage: "held", detail: formatBlockers(readiness.blockers) };
  }
  if (!readiness.ready) {
    log(`refusing #${number} (as ${actor}): ${readiness.blockers.map((b) => b.kind).join(", ")}`);
    return { standing, declared, refs, view, readiness, queueBlockers, stage: "not-ready", detail: formatBlockers(readiness.blockers) };
  }

  // Here and not beside the freeze check: a pull request that is not ready is refused for
  // its own reasons, and only a merge must wait for a chain that can be read.
  if (freeze.kind === "unknown") {
    const detail = `whether a freeze holds #${number} could not be read, so it is not merged: ${freeze.why}`;
    log(`refusing #${number} (as ${actor}): ${detail}`);
    return { standing, declared, refs, view, readiness, stage: "refused", detail };
  }

  // A merge commit, so the commit that is released is the commit that was reviewed.
  // Squashing and rebasing both write a NEW commit, and a tag on one of them would not
  // deploy (docs/concepts/pipeline.md). The ruleset pins the method as well
  // (`allowed_merge_methods`), so this flag and that file say the same thing; passing it
  // is what keeps them saying it from both ends.
  //
  // `--match-head-commit` is what ties the verdict to the merge: every signal above was
  // read for `refs.headRefOid`, and a commit pushed since is one nothing judged, so
  // GitHub is told to refuse rather than take it in.
  const result = mergeAtHead(repo, number, refs.headRefOid, token);
  log(`merge #${number}: rc=${result.code}, out=${JSON.stringify(result.stdout)}, err=${JSON.stringify(result.stderr)}`);
  if (result.code) {
    return {
      standing,
      declared,
      refs,
      view,
      readiness,
      stage: "refused",
      detail: `gh pr merge failed (rc=${result.code}): ${result.stderr || result.stdout}`,
    };
  }

  // Only an agent's. The machinery's branches are its own bookkeeping — the release
  // branch and the update branch are pushed again by the next run of the same job —
  // while an issue's branch is what the next piece of work on that issue wants the
  // plain name of. See `deleteMergedBranch`.
  let branchRemains: string | undefined;
  if (actor === "agent") {
    if (!deleteMergedBranch(view, refs.headRefName)) branchRemains = refs.headRefName;
  }
  // Nothing else will: a merge made with the workflow's own token produces no `push`
  // event, because GitHub starts no workflow run for events that token triggered. That
  // is the agent's merge and the release's alike (`deploy.on_merge` relies on it), so it
  // follows the token and not the actor. A merge made with the update's personal access
  // token IS a push and needs no bridge — dispatching there would deploy twice.
  if (token === undefined) dispatchCd(refs.baseRefName);

  return { standing, declared, refs, view, readiness, stage: "merged", detail: "", ...(comments ? { comments } : {}), ...(branchRemains ? { branchRemains } : {}) };
}

/**
 * Whether the machinery may merge this pull request at all.
 *
 * Eligibility is `autoMergeEligibility`'s (marker kind, bot author, the provenance status
 * on the head); this adds the two things only a merge has: a standing
 * that could be read, and the credential the kind prescribes. The merge must be made with
 * the token the kind names, so a release cannot be merged as the update's personal token
 * nor the other way round.
 *
 * Every unreadable answer is a refusal: this must never become a way to merge somebody
 * else's change without the gate.
 */
export function machineryMayMerge(
  signals: MergeStanding | undefined,
  refs: PullRequestRefs,
  provenance: AutoMergeFacts["statuses"],
  mergingAs: AutoMergeToken,
): { ok: true } | { ok: false; detail: string } {
  if (signals === undefined) {
    return {
      ok: false,
      detail:
        "the machinery merges only the pull requests it opened itself, and what this one says of itself " +
        "could not be read — so whether it is one of them is unknown",
    };
  }
  const eligibility = autoMergeEligibility({
    markerKind: AUTO_MERGE_TAG.readProse(refs.body),
    authoredByBot: signals.authoredByAgent,
    headSha: refs.headRefOid,
    statuses: provenance,
  });
  if (!eligibility.ok) return eligibility;
  if (eligibility.token !== mergingAs) {
    return {
      ok: false,
      detail: `a \`${eligibility.kind}\` pull request merges with the ${eligibility.token} token, and this merge is made with the ${mergingAs} one`,
    };
  }
  return { ok: true };
}

/**
 * `autoMergeEligibility` for a caller holding no merge standing: the validation, asking
 * whether a green pull request belongs to the merge job. The statuses are read only for a
 * marked one.
 */
export function autoMergeEligibilityOn(
  repo: string,
  pull: { readonly body: string; readonly authoredByBot: boolean; readonly headSha: string },
): AutoMergeEligibility {
  const markerKind = AUTO_MERGE_TAG.readProse(pull.body);
  return autoMergeEligibility({
    markerKind,
    authoredByBot: pull.authoredByBot,
    headSha: pull.headSha,
    statuses: markerKind === undefined ? [] : readProvenance(repo, pull.headSha),
  });
}

/**
 * The commit statuses on `sha`, newest first, or undefined when they could not be read.
 *
 * The list endpoint (`/statuses`), not the combined one (`/status`): the combined answer
 * does not say who wrote a status, and that is what the eligibility asks. `sha` must be the
 * head itself, since the list does not name the commit it answers for.
 */
export function readProvenance(repo: string, sha: string): AutoMergeFacts["statuses"] {
  const read = ghRead("api", `repos/${repo}/commits/${sha}/statuses?per_page=100`, "--paginate");
  if (read.code) {
    log(`WARN could not read the statuses on ${sha}: ${read.stderr || read.stdout}`);
    return undefined;
  }
  try {
    const pages = splitConcatenatedJson(read.stdout);
    if (pages.length === 0 || !pages.every(Array.isArray)) {
      log(`WARN the statuses on ${sha} were not a list`);
      return undefined;
    }
    return (pages.flat() as { context?: string; state?: string; creator?: { login?: string } | null }[]).map((s) => ({
      context: s.context ?? "",
      state: s.state ?? "",
      creator: s.creator?.login,
    }));
  } catch {
    log("WARN the statuses were not JSON");
    return undefined;
  }
}

/** Writes the provenance status on `sha`; false when it was not written. Needs `statuses: write`. */
export function writeProvenance(repo: string, sha: string, description: string): boolean {
  const { code, stderr, stdout } = createCommitStatus(repo, sha, {
    state: "success",
    context: PROVENANCE_CONTEXT,
    description,
  });
  if (code) log(`WARN could not write the ${PROVENANCE_CONTEXT} status on ${sha}: ${stderr || stdout}`);
  return code === 0;
}

/**
 * Deletes the branch a merged pull request came from.
 *
 * A branch now appears only when a run commits, but an implemented issue still
 * leaves one behind for good, and they accumulate one per issue. Every CHANGE the
 * branch introduced is in the base by the time this runs — not in the form of the
 * branch's own commits, because the merge commits them under `--merge` and the merge
 * commit's tree is what the base holds, but nothing the branch carried is left out
 * of it.
 *
 * Deleting it is also what lets the next piece of work on the same issue take
 * the plain `atomaton/issue-N` name again: with the merged branch gone, nothing is
 * left to count up from, and the new branch is cut from the base rather than
 * from released history — the same outcome the suffix exists to produce.
 *
 * Never fails the merge. The merge is the outcome the agent was asked for. A branch
 * that outlives it keeps its issue from closing, so the answer says whether it is gone.
 */
function deleteMergedBranch(view: Fresh<NodeRef>, branch: string): boolean {
  if (!branch) return true;
  const { code, stderr, stdout } = deleteBranchFromView(view, branch);
  if (code) {
    // The merge is done and this does not undo it, but a token that cannot delete
    // a ref is an environment fault -- and this repository accumulated 72 stray
    // branches once already.
    log(`WARN merged, but could not delete the branch ${branch}: ${stderr || stdout}`);
    return false;
  }
  log(`deleted merged branch ${branch}`);
  return true;
}
