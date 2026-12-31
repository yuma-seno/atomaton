/**
 * merge-signals.ts — reads GitHub's view of a pull request into the input
 * `domain/delivery/merge-readiness.ts` decides on.
 *
 * The adapter half of that pair: everything here is I/O and shape-mapping,
 * everything there is decision. Keeping them apart is what lets the whole merge
 * truth table be tested against plain objects with no `gh` in the loop, and it is
 * the same split `domain/work/handoff.ts` already uses.
 *
 * It lived inside mcp/github.ts, which had grown to 870 lines and was by then the
 * gh plumbing, the tool schemas, the tool handlers, the dispatch helpers AND this.
 * Three GitHub calls that exist only to feed one pure function do not belong in a
 * server's tool registry.
 *
 * ## Two halves, because only one of them moves (#1149)
 *
 * What comes back is `standing` — the pull request's own attributes, the runs on its
 * head and the verdict the forge computed, as `domain/work/thread-standing.ts` carries
 * them — and `declared`: this project's configuration, and the tree facts derived from
 * the pull request's statement of what it delivers. The first is read facts and the
 * second is the project's word, and `decideMergeReadiness` takes them as the two things
 * they are. `adapters/github/merge-standing.ts` is where the first half is folded with
 * the thread, so the judgment over it is made at one call.
 */
import { ghRead } from "./gh.ts";
import { actorOfIsBot, actorOfUserType } from "./actor.ts";
import { listComments, type Comment } from "./thread.ts";
import { readPullRequest } from "./pull-request.ts";
import { readBranchRules } from "./branch-rules.ts";
import { ordinalOfBranch } from "./branch-names.ts";
import { parentChain, parentIssueOf } from "./parent-issue.ts";
import { HOLD_TAG, PARENT_ISSUE_TAG } from "./tags.ts";
import { getGovernedPaths, getMergeGates, getMergePolicy, getWorkflowName } from "../../adapters/runner/config.ts";
import { DEFAULT_CI_WORKFLOW } from "../../domain/delivery/shipped-workflows.ts";
import {
  governedPathsIn,
  type ActiveRun,
  type MergeDeclaration,
  type MergeVerdict,
  type StackedMerge,
} from "../../domain/delivery/merge-readiness.ts";
import { validationHoldStale } from "../../domain/work/stale-lock.ts";
import { validationStranded } from "./run-status.ts";
import type { MergeStanding } from "../../domain/work/thread-standing.ts";
import {
  isMirrorCheckRun,
  standingVerdicts,
  type CiRunVerdict,
  type ReportedCheckRun,
} from "../../domain/delivery/standing-verdict.ts";
import { CHECK_JOB_NAME } from "../../domain/delivery/required-check.ts";
import { pathPatternListProblem, pathPatternProblem } from "../../domain/delivery/path-patterns.ts";
import {
  matchMergeGates,
  type ChangedFile,
  type FileStatus,
  type MergeGateMatch,
} from "../../domain/delivery/merge-gates.ts";
import { pause } from "../runner/pause.ts";

export interface PullRequestRefs {
  headRefName: string;
  baseRefName: string;
  /**
   * The head commit. Carried because a check dispatch names the commit rather than the
   * branch -- the checks run from the default branch and take this as their input --
   * and this is where the caller already has it.
   */
  headRefOid: string;
  /**
   * What the pull request says of itself, from the same read as the verdict. The one caller is `merge-execution.ts`, for the machinery's
   * auto-merge eligibility (`domain/delivery/auto-merge.ts`); nothing in the verdict
   * reads it.
   */
  body: string;
}

interface PullRequestView {
  isDraft?: boolean;
  /** `is_bot` distinguishes an agent's pull request from a person's; `login` names it. */
  author?: { is_bot?: boolean; login?: string };
  /**
   * Read for one thing only: the `atomaton:parent-issue` line that says which issue
   * this pull request delivers, which with the issue tree is what makes a merge
   * stacked. See `stackedMergeOf`.
   */
  body?: string;
  state?: string;
  headRefOid?: string;
  headRefName?: string;
  baseRefName?: string;
  /** Both read only for `merge.gates` conditions; nothing else consults them. */
  title?: string;
  labels?: { name?: string }[];
  mergeStateStatus?: string;
}

interface CheckRunsResponse {
  check_runs?: ReportedCheckRun[];
}

interface WorkflowRunsResponse {
  workflow_runs?: {
    name?: string;
    status?: string;
    conclusion?: string | null;
    display_title?: string;
    created_at?: string;
    run_started_at?: string;
  }[];
}

function log(message: string): void {
  console.error(`[atomaton-merge-signals] ${message}`);
}

/**
 * Why this project's `merge.governed_paths` cannot be honoured as written.
 *
 * The same check `merge.gates` patterns get, on the gate that matters more.
 * `merge.governed_paths` decides which changes to the agent's own limits fall to a
 * person, so a pattern that matches nothing hands the agent exactly what the
 * setting was written to withhold — and does it in silence.
 *
 * Reported through the same `gate-config-invalid` blocker as a bad `merge.gates`
 * entry, because it is the same sentence to the person reading it: a gate this
 * project declared could not be evaluated, so the merge is theirs.
 */
function governedPathProblems(): string[] {
  const patterns = getGovernedPaths();
  const listProblem = pathPatternListProblem(patterns);
  return [
    ...patterns.map((pattern) => pathPatternProblem(pattern)),
    ...(listProblem ? [listProblem] : []),
  ]
    .filter((problem) => problem !== "")
    .map((problem) => `\`merge.governed_paths\`: ${problem}`);
}

/**
 * GitHub's per-file statuses, reduced to the three a gate can name.
 *
 * `copied` is an addition. `renamed` is an addition at the new path, and the
 * removal at the old one is added separately below. `changed` is GitHub's word
 * for a mode or type change, which is a modification.
 */
const STATUS_MAP: Record<string, FileStatus> = {
  added: "added",
  copied: "added",
  renamed: "added",
  removed: "removed",
  modified: "modified",
  changed: "modified",
};

/**
 * Statuses that are not a change at all.
 *
 * `unchanged` appears when GitHub lists a file whose content is identical to the
 * base. Mapping it to `modified` would fire a gate over a file nobody touched.
 */
const NOT_A_CHANGE = new Set(["unchanged"]);

/** How long to wait between re-reads of a `mergeStateStatus` GitHub has not computed yet. */
const MERGE_STATE_RETRY_DELAY_MS: readonly number[] = [2_000, 4_000, 8_000];

/**
 * GitHub's `mergeStateStatus`, translated to the verdict it means.
 *
 * `HAS_HOOKS` and every word this table does not know read as `unknown`: GitHub's
 * vocabulary grows, and an untranslated value must not arrive at the same thing as a
 * clean merge. `unknown` is the verdict the domain already has a blocker for, and the
 * evidence it quotes back is the word exactly as it came.
 *
 * Compared upper-cased, because the field is documented in capitals and this read has
 * always answered case-insensitively.
 */
const MERGE_VERDICTS: Record<string, MergeVerdict> = {
  CLEAN: "clear",
  UNSTABLE: "unrequired-failure",
  DRAFT: "draft",
  DIRTY: "conflicting",
  BEHIND: "behind",
  BLOCKED: "blocked",
  UNKNOWN: "unknown",
};

function mergeVerdict(reported: string): MergeVerdict {
  return MERGE_VERDICTS[reported.toUpperCase()] ?? "unknown";
}

/**
 * How many commits `base` holds that `head` does not, or `undefined` when it could not be read.
 *
 * Unreadable blocks the merge (`decideMergeReadiness`): into a parent's branch this compare
 * is the only guard, so a failed read cannot be taken for "level". The caller retries.
 */
function readBehindBy(repo: string, base: string, head: string): number | undefined {
  if (!base || !head) return undefined;
  const { code, stdout, stderr } = ghRead("api", `repos/${repo}/compare/${base}...${head}`, "--jq", ".behind_by");
  const behind = Number(stdout.trim());
  if (code || stdout.trim() === "" || !Number.isInteger(behind)) {
    log(`WARN could not compare ${base} with ${head}: ${stderr.trim()}`);
    return undefined;
  }
  return behind;
}

interface ChangedFilesRead {
  readonly files: readonly ChangedFile[];
  /** Why the read cannot be trusted, or "" when it can. */
  readonly problem: string;
}

/**
 * What this pull request changes, and what happened to each file.
 *
 * Fails CLOSED, unlike `readBranchRules` in `branch-rules.ts`, and the two differ because of
 * what each failure costs. An unreadable rule list only makes a refusal less
 * specific; an unreadable file list, treated as empty, would let an agent merge
 * exactly the change the governance gate and every declared merge gate exist to
 * stop. So a failure here comes back as a problem, and a problem blocks.
 *
 * One read serves both gates. They ask different questions of the same list, and
 * two calls would be two chances for one of them to silently see nothing.
 */
function readChangedFiles(repo: string, num: number): ChangedFilesRead {
  // `--jq` rather than parsing the response: with `--paginate` the pages arrive
  // as separate JSON documents, which `JSON.parse` cannot read, and dropping
  // `--paginate` would silently stop at 100 files — a large pull request could
  // then hide a workflow change on page two.
  //
  // One JSON array per line rather than `@tsv`, because a tracked path may
  // legitimately contain a tab or a newline and `@tsv` renders both as escapes
  // that split into the wrong fields — a file whose name held a tab would arrive
  // as a status with no path, which `readChangedFiles` reports as unrecognised
  // and turns into a blocker on an honest pull request.
  //
  // `@json` escapes them inside the string, so one file stays one line and
  // `JSON.parse` gives the exact bytes back. `previous_filename` is absent on all
  // but a rename, hence the `//` default.
  // Not `pull-request.ts`'s read, and the reason is the question: the list of files a
  // pull request changes is a paginated sub-resource (`pulls/<n>/files`), not a field of
  // the request, so it has its own endpoint, its own page loop, and its own failure
  // policy — this one fails CLOSED, where every projection of the request itself degrades.
  //
  // `ghRead`, like the pull-request reads in `gatherMergeSignals`: a transient failure
  // here is not an answer either. It comes back as `problem`, and a problem blocks the
  // merge — so on plain `gh` one `HTTP 504` refused a merge that was fine, which is the
  // same false refusal the retry on `mergeStateStatus` exists to prevent.
  const { code, stdout } = ghRead(
    "api",
    `repos/${repo}/pulls/${num}/files?per_page=100`,
    "--paginate",
    "--jq",
    '.[] | [.status, .filename, (.previous_filename // "")] | @json',
  );
  if (code) {
    log(`WARN could not read changed files for #${num}; treating the merge as a person's`);
    return { files: [], problem: `the changed files of #${num} could not be read` };
  }

  const files: ChangedFile[] = [];
  for (const line of stdout.split("\n")) {
    if (line.trim() === "") continue;
    let status = "";
    let path = "";
    let previous = "";
    try {
      [status, path, previous] = JSON.parse(line) as [string, string, string];
    } catch {
      // Fail closed, like every other unreadable answer here. A line this cannot
      // parse means the list is not the list, and guessing at the rest of it
      // would be guessing at which files a gate should have seen.
      return { files: [], problem: `the changed-file list of #${num} could not be parsed` };
    }
    if (NOT_A_CHANGE.has((status ?? "").trim())) continue;
    const mapped = STATUS_MAP[(status ?? "").trim()];
    if (!mapped || !path) {
      // Not a case to guess at. Treating an unrecognised status as "modified"
      // would let a `files_added` gate be walked past by whatever GitHub starts
      // calling an addition next, and the failure would be invisible.
      return {
        files: [],
        problem: `GitHub reported file status '${status}' for #${num}, which Atomaton does not recognise`,
      };
    }
    // A rename is an addition at the new path and a removal at the old one. Read
    // as a bare "renamed" it would be neither, and `git mv` into a gated
    // directory would add a file no `files_added` gate could see.
    files.push({ path, status: mapped });
    if ((status ?? "").trim() === "renamed" && previous) {
      files.push({ path: previous, status: "removed" });
    }
  }
  return { files, problem: "" };
}

/**
 * The workflow runs for a commit that have not finished.
 *
 * A second read of the same commit, and not a second spelling of the check-run one.
 * GitHub creates a status context when the job producing it starts, so between a run
 * starting and its first job registering there is a run and no context of that name.
 * `check-runs` cannot answer that question — the absence it reports is the very thing
 * being questioned.
 *
 * Degrades to an empty list rather than failing the call. Empty reads as "no run is
 * known to be going", which is what this module answered before the read existed: a
 * `checks-missing` blocker. So a failure costs a misleading blocker at worst, where
 * throwing would refuse a merge over a read that only refines a blocker.
 */
function readActiveRuns(repo: string, sha: string): ActiveRun[] {
  const { code, stdout, stderr } = ghRead("api", `repos/${repo}/actions/runs?head_sha=${sha}`);
  if (code) {
    log(`WARN could not list the workflow runs for ${sha}: ${stderr || stdout}`);
    return [];
  }
  let answer: WorkflowRunsResponse;
  try {
    answer = stdout ? (JSON.parse(stdout) as WorkflowRunsResponse) : {};
  } catch {
    log(`WARN could not parse the workflow runs for ${sha}`);
    return [];
  }
  // Anything not `completed` may still register a context: GitHub reports `queued`,
  // `in_progress` and, on some paths, `requested`, `waiting` or `pending`. Naming the
  // one value that is finished is what keeps a status this file has not seen from
  // reading as "there is nothing running here".
  return (answer?.workflow_runs ?? [])
    .filter((run) => (run.status ?? "completed") !== "completed")
    .map((run) => ({
      name: run.name ?? "(unnamed workflow)",
      // Quoted by the blocker, never compared: being in this list IS the verdict.
      evidence: { status: run.status ?? "unknown" },
    }));
}

/** What the CI runs that name a head say: those still going, whether any exists, and the newest. */
interface CiRunsNamingHead {
  active: ActiveRun[];
  namesHead: boolean;
  /** The latest attempt of the run that started last; `undefined` when none names the head. */
  latest?: CiRunVerdict;
}

const NO_CI_RUNS: CiRunsNamingHead = { active: [], namesHead: false };

/**
 * The runs of the CI workflow that name this commit in their title, and whether any of
 * them exists at all.
 *
 * Since #813 the check workflow is dispatched at the default branch with the pull
 * request's head commit as its input, so the run -- and every check run it produces --
 * records the default branch's head and never appears in `actions/runs?head_sha=`. The
 * commit under test is in the run's title instead, which is the same value
 * `validate-pull-request.ts` matches on to recognise the run it started.
 *
 * `active` is the unfinished ones: without it the whole CI window looks like
 * `checks-missing` — the required context is not written until the run finishes, nothing
 * is active on the commit, so the gate reports "nobody started it". The gate is asking "is anything running that will write this
 * context", and after #813 the answer includes a run that names this commit in its title.
 *
 * `namesHead` is the durable half of the same read: a run that has FINISHED still names
 * the commit, so it answers "has a CI dispatch ever covered this head" long after
 * `active` has emptied. That is what stops the recovery dispatch for a commit nothing was
 * ever started for (#1229) from starting a second run once the first has concluded — an
 * unfinished run alone cannot, and neither can a check run written an hour ago.
 *
 * Degrades to empty and `false`, for the same reason as `readActiveRuns`: an unfinished
 * question must not refuse a merge, and a failed read here costs one duplicate validation
 * at worst.
 */
function readCiRunsNamingHead(repo: string, sha: string): CiRunsNamingHead {
  const workflow = getWorkflowName("ci", DEFAULT_CI_WORKFLOW);
  const { code, stdout, stderr } = ghRead("api", `repos/${repo}/actions/workflows/${workflow}/runs?per_page=100`);
  if (code) {
    log(`WARN could not list the runs of ${workflow} that name ${sha}: ${stderr || stdout}`);
    return NO_CI_RUNS;
  }
  let answer: WorkflowRunsResponse;
  try {
    answer = stdout ? (JSON.parse(stdout) as WorkflowRunsResponse) : {};
  } catch {
    log(`WARN could not parse the runs of ${workflow}`);
    return NO_CI_RUNS;
  }
  const naming = (answer?.workflow_runs ?? []).filter((run) => (run.display_title ?? "").includes(sha));
  return {
    active: naming
      .filter((run) => (run.status ?? "completed") !== "completed")
      .map((run) => ({
        name: run.name ?? "(unnamed workflow)",
        evidence: { status: run.status ?? "unknown" },
      })),
    namesHead: naming.length > 0,
    // `status` and `conclusion` of a listed run are those of its LATEST attempt, and a
    // Re-run moves `run_started_at` to that attempt's start while `created_at` stays, so
    // the newest-started run is the one CI last spoke through, whichever attempt it is.
    latest: naming
      .map((run) => ({
        startedAt: run.run_started_at ?? run.created_at ?? "",
        status: run.status ?? "",
        conclusion: run.conclusion ?? null,
      }))
      // Equal start times keep the first listed (the API lists newest first), so the
      // answer does not depend on the sort's treatment of ties.
      .reduce<{ startedAt: string; status: string; conclusion: string | null } | undefined>(
        (best, run) => (best === undefined || run.startedAt > best.startedAt ? run : best),
        undefined,
      ),
  };
}

/**
 * Whether this pull request merges into a branch of the tree it delivers, read from
 * the tree.
 *
 * A stacked merge is not a name: it is a pull request whose base is a work branch
 * that an ancestor of the issue it delivers owns. So these facts are read, and this
 * answers the tree only when they are there and agree:
 *
 *   1. the issue the pull request delivers — `atomaton:parent-issue` in its body,
 *      written by `create_pr` for every pull request, stacked or not;
 *   2. that issue's parent, then its parent, and so on — GitHub's own sub-issue link,
 *      through `parentIssueOf`;
 *   3. the base branch being one of the branches one of them owns — `ordinalOfBranch`,
 *      so `atomaton/issue-12-2` counts as #12's the way `atomaton/issue-12` does.
 *
 * The walk is what makes a grandchild a stacked merge too. A parent whose own branch
 * was delivered upward leaves its children stacked on the branch that delivery landed
 * in, which belongs to a grandparent (`workBranchOf` in `branch-placement.ts`); a rule
 * that stopped at the immediate parent would judge that merge as a delivery to the
 * base, refusing it for a person under `merge.policy: manual` and reading it at the
 * wrong level under every other gate.
 *
 * The ordinal rather than the first name, because `workBranchOf` cuts a child from
 * whichever branch its parent is working on now, and once #12's first branch has been
 * delivered that is `atomaton/issue-12-2` (#1388). That base is still #12's branch, and
 * a rule matching only `atomaton/issue-12` would read the child's merge as a delivery
 * to the base branch — the exemption lost, and the gate back on top of a checkpoint.
 *
 * Every failure answers `null`, which leaves the delivery checks ON. Three of them
 * are worth naming: a body with no parent tag, which is a pull request `create_pr`
 * did not open, a root issue (no parent at all), and a lookup that could not be
 * answered — `known: false` is not a root, and `parentIssueOf` has already logged
 * why. The direction is the point: a merge whose target the tree does not establish
 * is exactly the merge `merge.policy`, `merge.governed_paths` and `merge.gates` least
 * want to skip. The same tree decides where the child's work was cut — `stackedBaseFor`
 * in `branch-placement.ts` cuts it from the branch this answers for.
 */
export function stackedMergeOf(repo: string, body: string, baseRefName: string): StackedMerge | null {
  const deliveryIssue = PARENT_ISSUE_TAG.readProse(body);
  if (deliveryIssue === undefined) return null;
  const above = parentChain<number>(deliveryIssue, (current) => ({
    data: current,
    parent: parentIssueOf(repo, current),
  }));
  for (const hop of above) {
    if (!hop.parent.known || hop.parent.parent === 0) return null;
    if (ordinalOfBranch(baseRefName, hop.parent.parent) > 0) {
      return { deliveryIssue, baseBranchOwner: hop.parent.parent, baseRefName };
    }
  }
  return null;
}

/**
 * Whether a validation of this pull request has been dispatched and not yet concluded.
 *
 * Read from the hold markers on the pull request (#965): the machinery's own statement
 * that it has asked for a run here. Every site that dispatches validation writes one, and
 * each only after the dispatch was ACCEPTED — `commit_and_push` strips the marker back off
 * its push comment when the dispatch is refused, `create_pr` posts
 * its after the dispatch succeeds. So a hold still standing is a dispatch that went
 * out, which is the one fact about a validation in progress that nothing else records.
 *
 * The MARKER, not the wording, and the machinery's comments only: a person quoting one in
 * prose has not dispatched anything.
 *
 * Degrades to `false`, the direction that costs one duplicate validation rather than
 * holding a head nothing is going to validate.
 */
function readValidationInFlight(repo: string, number: number, thread: () => Comment[]): boolean {
  let comments: Comment[];
  try {
    comments = thread();
  } catch (e) {
    log(`WARN could not read the thread on #${number} to see whether a validation is in flight: ${e}`);
    return false;
  }
  const newest = newestValidationHoldAt(comments);
  // A hold whose validation run is stranded waits for nothing, so it is not "in flight".
  return newest !== undefined && !validationHoldStale(newest, Date.now()) && !validationStranded(repo, number, newest);
}

/**
 * When the machinery last wrote a validation hold on this thread, in epoch milliseconds, and
 * `undefined` when it never did.
 *
 * The MARKER, not the wording, and the machinery's comments only: a person quoting one in
 * prose has not dispatched anything. Shared with the patrol, which asks the same question of
 * the same thread before it starts a validation again.
 */
export function newestValidationHoldAt(comments: readonly Comment[]): number | undefined {
  let newest: number | undefined;
  for (const comment of comments) {
    if (actorOfUserType(comment.user?.type) === "person") continue;
    if (!HOLD_TAG.hasProse(comment.body ?? "")) continue;
    const written = Date.parse(comment.created_at ?? "");
    if (!Number.isFinite(written)) continue;
    if (newest === undefined || written > newest) newest = written;
  }
  return newest;
}

/**
 * GitHub's view of one pull request, plus the check runs on its head commit.
 *
 * `throwOnFailure` is injected rather than imported so the caller keeps ownership
 * of how a hard failure surfaces — an MCP server turns it into a tool error.
 */
export function gatherMergeSignals(
  repo: string,
  num: number,
  throwOnFailure: (message: string) => never,
): {
  standing: MergeStanding;
  declared: MergeDeclaration;
  refs: PullRequestRefs;
  headVerdictWritten: boolean;
  /**
   * The pull request's comments, read once per gather however many ask. Only an answer is
   * kept: a failed read throws and the next asker reads again.
   */
  thread: () => Comment[];
} {
  let comments: Comment[] | undefined;
  const thread = (): Comment[] => (comments ??= listComments(repo, num));

  /**
   * The check runs' read — the one `gh` call left in this module that is not the pull
   * request itself.
   *
   * The pull request is `pull-request.ts`'s read now, so the retry it used to share
   * with this helper lives there. This one is a sub-resource of the head commit: a
   * different endpoint, a different question, and the same retrying `ghRead` because a
   * blip here must not read as "this commit has no check runs".
   */
  const json = <T>(...args: string[]): T => {
    const { code, stdout, stderr } = ghRead(...args);
    // Named, because the message GitHub sends does not name it. `Resource not
    // accessible by integration (HTTP 403)` says nothing about which call produced it,
    // and an error a reader cannot act on is worth as little here as it is in a tool
    // description.
    if (code) throwOnFailure(`gh ${args.slice(0, 3).join(" ")}: ${stderr || stdout}`);
    return stdout ? (JSON.parse(stdout) as T) : (null as T);
  };

  const fields = [
    // `isDraft` is not a second opinion on mergeability: `mergeStateStatus` came back
    // `CLEAN` for a draft, so the verdict alone reported one as ready to merge.
    //
    // `mergeable` is deliberately absent: `mergeStateStatus` is the verdict, and
    // requesting it is already what makes GitHub compute mergeability.
    //
    // `title` and `labels` are here for `merge.gates` only. They ride along on a
    // call already being made, so a project that declares no gate pays nothing
    // for the ones it could have declared.
    "isDraft",
    "author",
    "state",
    "headRefOid",
    "headRefName",
    "baseRefName",
    "title",
    "labels",
    // Which issue this pull request delivers. Only a stacked merge asks, and the
    // line it reads is one every pull request carries, so this rides along on a
    // call already being made.
    "body",
  ];
  // `mergeStateStatus` rides on the same read, and is dropped from it when the read
  // fails: it is the field GitHub is most willing to refuse (`Resource not accessible
  // by integration`), and its refusal must not take the draft, author and governed-path
  // checks down with it.
  let pr = readPullRequest<PullRequestView>(repo, num, [...fields, "mergeStateStatus"]);
  if (!pr.known) pr = readPullRequest<PullRequestView>(repo, num, fields);
  // The one read whose failure ends the call. Naming the read is `pull-request.ts`'s
  // now, so the message an agent sees still says which call refused it.
  if (!pr.known) return throwOnFailure(pr.why);
  const view = pr.value;

  // Missing reads as `UNKNOWN`, which `decideMergeReadiness` already treats as a
  // blocker. So the degraded answer refuses the merge and says it could not determine
  // mergeability; it does not quietly become a yes.
  //
  // `UNKNOWN` on an open pull request is GitHub still computing, usually just after the
  // base moved; the request itself starts the computation, so it is asked again a few
  // times. A closed one stays `UNKNOWN`, so it is not waited for.
  const readMergeState = () => readPullRequest<{ mergeStateStatus?: string }>(repo, num, "mergeStateStatus");
  let mergeState: ReturnType<typeof readMergeState> =
    view.mergeStateStatus === undefined ? readMergeState() : { known: true, value: view };
  for (const delay of MERGE_STATE_RETRY_DELAY_MS) {
    if (view.state !== "OPEN" || !mergeState.known || mergeState.value.mergeStateStatus !== "UNKNOWN") break;
    pause(delay);
    mergeState = readMergeState();
  }
  if (!mergeState.known) log(`WARN ${mergeState.why}`);
  const mergeStateStatus = mergeState.known ? (mergeState.value.mergeStateStatus ?? "UNKNOWN") : "UNKNOWN";

  // Check runs hang off the commit the RUN records, which is the pull request's head
  // only when the run was dispatched AT the pull request's branch. The checks are
  // dispatched at the DEFAULT branch now and name the head commit in their title, so
  // their own runs are found by `readCiRunsNamingHead` below rather than here. What
  // this read answers is every check run that landed on the commit -- the mirror
  // validation writes, and a project's own `pull_request` CI.
  const sha = view.headRefOid ?? "";
  // `filter=all`, not the endpoint's default: the run a merge is blocked on is the one
  // a one-per-name answer leaves out. `standingVerdicts` is where the many become one.
  const runs = sha
    ? json<CheckRunsResponse>("api", `repos/${repo}/commits/${sha}/check-runs?filter=all&per_page=100`)
    : null;
  // Read every time, not only when a required context is absent: the question it
  // answers — is anything still running on this commit — is the one that turns an
  // absence into `checks-pending`, and a conditional read would put the condition in
  // two places. `signals.checks` is what the caller reads; this is what decides
  // whether an absence there is a missing run or a run that has not registered.
  const ciRuns = sha ? readCiRunsNamingHead(repo, sha) : NO_CI_RUNS;
  // The mirror is judged against what CI's run says NOW (its latest attempt), not against
  // the attempt the mirror happened to copy: a Re-run changes the run and nothing on the head.
  const checks = standingVerdicts(runs?.check_runs ?? [], ciRuns.latest);
  const activeRuns = sha ? [...readActiveRuns(repo, sha), ...ciRuns.active] : [];
  // Whether anything at all says a run was started for this commit: a check run of any
  // name, a run still going on it, or a CI run whose title names it. See
  // `MergeSignals.headStarted` — the last is the only one that survives a completed CI
  // run dispatched at the default branch.
  const headStarted = checks.length > 0 || activeRuns.length > 0 || ciRuns.namesHead;

  // Whether a validation finished on this commit: its mirror is the last thing it owes the
  // head. CI's own check runs do not say so — they land whether or not it did (#2203).
  const headVerdictWritten = (runs?.check_runs ?? []).some(
    (run) => run.name === CHECK_JOB_NAME && isMirrorCheckRun(run) && run.status === "completed",
  );

  const baseRefName = view.baseRefName ?? "";
  const state = view.state ?? "UNKNOWN";

  // One read, two gates. A failure to read it is a problem rather than an empty
  // list, so both gates block instead of quietly finding nothing.
  const required = readBranchRules(repo, baseRefName);
  if (!required.known) log(`WARN ${required.why}; blockers will be less specific`);

  const behindBy = readBehindBy(repo, baseRefName, sha);

  const changed = readChangedFiles(repo, num);
  const gates = getMergeGates();
  const gateProblems = [...gates.problems, ...governedPathProblems()];
  if (changed.problem) gateProblems.push(changed.problem);

  // The labels travel on the standing (#1149), from this same read: `merge.gates` are
  // matched against them here, and a judgment that needs them beside the thread gets
  // them from what was read rather than from a second look at the pull request.
  const labels = (view.labels ?? []).map((label) => label.name ?? "").filter(Boolean);

  const gateMatches: MergeGateMatch[] = changed.problem
    ? []
    : [...matchMergeGates(gates.gates, { changedFiles: changed.files, labels, title: view.title ?? "" })];

  return {
    standing: {
      headSha: sha,
      verdict: mergeVerdict(mergeStateStatus),
      isOpen: state.toUpperCase() === "OPEN",
      isDraft: view.isDraft ?? false,
      // Defaults to treating the author as a person. If the field is missing the
      // safe reading is "do not merge this for someone", not "merge it". The rule
      // is `domain/work/actor.ts`'s, shared with every other reader of the fact.
      authoredByAgent: actorOfIsBot(view.author?.is_bot) === "machinery",
      // Unknown reads as enforceable, which is the cautious direction: it keeps Atomaton
      // from standing in for GitHub on a repository where GitHub is in fact blocking,
      // and so from reporting one refusal twice.
      behindBy,
      requiredChecksEnforceable: required.known ? required.enforceable : true,
      checks,
      activeRuns,
      headStarted,
      // Asked only where it can change the answer, because a pull request's thread is the
      // most expensive read in this module and the hold can only speak for a head that
      // nothing else covers: a validation's own first effect is to start the CI run that
      // `headStarted` above reads, and until then the hold is the only sign it exists.
      validationInFlight: headStarted ? false : readValidationInFlight(repo, num, thread),
      // An unreadable rule list only costs specificity here: `mergeStateStatus`
      // is still GitHub's verdict, and `decideMergeReadiness` falls back to its
      // generic `blocked` blocker. So this is the one caller for which "unknown"
      // and "none required" lead to the same place, and it says so rather than
      // relying on a shared empty list to mean both.
      requiredChecks: required.known ? required.contexts : [],
      labels,
    },
    declared: {
      // An issue-tree fact, not a base-branch name. It used to be
      // `isIssueBranch(baseRefName)`, the same prefix test `dispatchCd` asks before
      // deploying a merge — but a name is something anyone can write, and this is
      // the one input that switches the delivery checks off. The tree agrees with
      // the name in the direction that matters: a branch `branchOfIssue` produced is
      // an `atomaton/issue-<n>` name, so a stacked merge here still deploys nothing
      // there.
      //
      // Read from the tree — the pull request's own delivery issue, its ancestors, and
      // the branch one of them owns — and `null` when they do not agree: a base that
      // could not be read, a body with no parent tag, a root issue and an unanswerable
      // lookup all leave the delivery checks ON.
      stackedMerge: stackedMergeOf(repo, view.body ?? "", baseRefName),
      mergePolicy: getMergePolicy(),
      // Still fail-closed, and now truthfully. This used to put the literal
      // string "(could not read the changed files)" into `governancePaths`,
      // which blocked the merge -- correctly -- with the sentence "this pull
      // request changes how agents themselves run ((could not read the changed
      // files))". It may change nothing of the sort. `governanceUnknown` gets
      // its own blocker saying what is actually true.
      governancePaths: changed.problem
        ? []
        : governedPathsIn(
            changed.files.map((file) => file.path),
            getGovernedPaths(),
          ),
      governanceUnknown: changed.problem || undefined,
      gateMatches,
      gateProblems,
    },
    refs: {
      headRefName: view.headRefName ?? "",
      baseRefName,
      headRefOid: sha,
      body: view.body ?? "",
    },
    headVerdictWritten,
    thread,
  };
}
