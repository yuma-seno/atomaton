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
 */
import { ghRead } from "./gh.ts";
import { isMirrorCheckRun } from "./mirror-checks.ts";
import { actorOfIsBot } from "./actor.ts";
import { readPullRequest } from "./pull-request.ts";
import { readBranchRules } from "./branch-rules.ts";
import { branchOfIssue } from "./branch-names.ts";
import { parentIssueOf } from "./parent-issue.ts";
import { PARENT_ISSUE_TAG } from "./tags.ts";
import { getGovernedPaths, getMergeGates, getMergePolicy, getWorkflowName } from "../../adapters/runner/config.ts";
import { DEFAULT_CI_WORKFLOW } from "../../domain/delivery/shipped-workflows.ts";
import {
  governedPathsIn,
  type ActiveRun,
  type CheckOutcome,
  type CheckRun,
  type MergeSignals,
  type MergeVerdict,
  type StackedMerge,
} from "../../domain/delivery/merge-readiness.ts";
import { pathPatternListProblem, pathPatternProblem } from "../../domain/delivery/path-patterns.ts";
import {
  matchMergeGates,
  type ChangedFile,
  type FileStatus,
  type MergeGateMatch,
} from "../../domain/delivery/merge-gates.ts";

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
   * The pull request's author's login, from the same read as `authoredByAgent`.
   *
   * The one caller is `merge-execution.ts`, for the machinery's check that it is
   * merging a pull request it could have opened itself: a bot-authored one, or one
   * authored by the very identity it merges as. Nothing in the verdict reads it.
   */
  authorLogin: string;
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
}

/**
 * A check run as the listing reports it, cut to what a verdict reads.
 *
 * `external_id` is which kind of run it is and `completed_at` is when it last spoke —
 * both needed only because one name can carry several runs. See `reduceCheckRuns`.
 */
interface RawCheckRun {
  name: string;
  status: string;
  conclusion: string | null;
  external_id?: string | null;
  completed_at?: string | null;
  details_url?: string;
}

interface CheckRunsResponse {
  check_runs?: RawCheckRun[];
}

interface WorkflowRunsResponse {
  workflow_runs?: { name?: string; status?: string; display_title?: string }[];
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

/**
 * GitHub's conclusions that satisfy a check.
 *
 * `skipped` and `neutral` are not failures — GitHub's own reading, and the reason
 * this is a list rather than a comparison with `success`. A finished check whose
 * conclusion is not here FAILED: one that ends `cancelled` did not pass, and reading
 * an unlisted conclusion as anything else would let it through.
 */
const PASSING_CONCLUSIONS = new Set(["success", "neutral", "skipped"]);

/** The one check-run status that has a conclusion to read. */
const COMPLETED = "completed";

/**
 * What a check came to, from the two words GitHub reports it with.
 *
 * The single place either word is compared, so the decision reads `outcome` and
 * nothing else. A check that has not finished has no conclusion, whatever the field
 * holds.
 */
function checkOutcome(status: string, conclusion: string | null): CheckOutcome {
  if (status !== COMPLETED) return "pending";
  return PASSING_CONCLUSIONS.has((conclusion ?? "").toLowerCase()) ? "passing" : "failing";
}

/** How the three outcomes rank when one name carries several runs: the worst speaks. */
const OUTCOME_RANK: Record<CheckOutcome, number> = { passing: 0, pending: 1, failing: 2 };

const outcomeOf = (run: RawCheckRun): CheckOutcome => checkOutcome(run.status, run.conclusion);

/**
 * One check run per name, plus the names whose mirror holds an older verdict than CI's.
 *
 * A commit carries a run per validation, per re-run of a job and per check suite, all
 * possibly under one name — and the required context they answer is asked once. The
 * listing's own default (`filter=latest`) folds them to one per name, which is how
 * #807's failing mirror was invisible to this read: the newest run of `atomaton-check`
 * was a green job re-run while the mirror the ruleset reads still said failure.
 *
 * So the run allowed to speak for a name is the MIRROR's when there is one, and the
 * worst of them when there are several — a name whose verdict depends on which run is
 * read is not a verdict. A name Atomaton never mirrors has only GitHub's own runs, and
 * those speak instead; that is the fallback for a required context this repository does
 * not write, not a second reading of `atomaton-check`.
 *
 * `staleMirrors` is the other half: a name whose mirror is not passing while a run of
 * that name which is NOT a mirror concluded passing afterwards. That is a verdict CI has
 * already reached and the mirror has not caught up with, and it is the state #807's
 * merge was refused in. The caller dispatches the validation that rewrites the mirror.
 */
function reduceCheckRuns(runs: readonly RawCheckRun[]): { checks: CheckRun[]; staleMirrors: string[] } {
  const byName = new Map<string, RawCheckRun[]>();
  for (const run of runs) {
    const list = byName.get(run.name);
    if (list) list.push(run);
    else byName.set(run.name, [run]);
  }

  const checks: CheckRun[] = [];
  const staleMirrors: string[] = [];
  for (const [name, list] of byName) {
    const mirrors = list.filter((run) => isMirrorCheckRun(run));
    const candidates = mirrors.length > 0 ? mirrors : list;
    const spoken = candidates.reduce((a, b) => (OUTCOME_RANK[outcomeOf(b)] > OUTCOME_RANK[outcomeOf(a)] ? b : a));
    const outcome = outcomeOf(spoken);

    checks.push({
      name,
      outcome,
      // Quoted by a blocker; which word means which outcome was decided above.
      evidence: { status: spoken.status, conclusion: spoken.conclusion },
      ...(spoken.details_url ? { detailsUrl: spoken.details_url } : {}),
    });

    if (mirrors.length === 0 || outcome === "passing") continue;
    const caughtUp = list.some(
      (run) =>
        !isMirrorCheckRun(run) &&
        outcomeOf(run) === "passing" &&
        // Both are `Z`-suffixed and fixed-width, so this is a time comparison. A mirror
        // with no completion time has not concluded, and any concluded run is later.
        (run.completed_at ?? "") > (spoken.completed_at ?? ""),
    );
    if (caughtUp) staleMirrors.push(name);
  }
  return { checks, staleMirrors };
}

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
 * `checks-missing` blocker and one dispatch attempt. So a failure costs a duplicate run
 * at worst, where throwing would refuse a merge over a read that only refines a blocker.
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

/**
 * The check runs going for this commit that are running SOMEWHERE ELSE.
 *
 * Since #813 the check workflow is dispatched at the default branch with the pull
 * request's head commit as its input, so the run -- and every check run it produces --
 * records the default branch's head and never appears in `actions/runs?head_sha=`. The
 * commit under test is in the run's title instead, which is the same value
 * `validate-pull-request.ts` matches on to recognise the run it started.
 *
 * Without this read the whole CI window looks like `checks-missing`: the required
 * context is not written until the run finishes, nothing is active on the commit, so the
 * gate reports "nobody started it" and dispatches a second run on every call. The gate
 * is asking "is anything running that will write this context", and after #813 the
 * answer includes a run that names this commit in its title.
 *
 * Degrades to an empty list, for the same reason as `readActiveRuns`: an unfinished
 * question must not refuse a merge.
 */
function readCheckRunsNamingHead(repo: string, sha: string): ActiveRun[] {
  const workflow = getWorkflowName("ci", DEFAULT_CI_WORKFLOW);
  if (!workflow) return [];
  const { code, stdout, stderr } = ghRead("api", `repos/${repo}/actions/workflows/${workflow}/runs?per_page=100`);
  if (code) {
    log(`WARN could not list the runs of ${workflow} that name ${sha}: ${stderr || stdout}`);
    return [];
  }
  let answer: WorkflowRunsResponse;
  try {
    answer = stdout ? (JSON.parse(stdout) as WorkflowRunsResponse) : {};
  } catch {
    log(`WARN could not parse the runs of ${workflow}`);
    return [];
  }
  return (answer?.workflow_runs ?? [])
    .filter((run) => (run.display_title ?? "").includes(sha))
    .filter((run) => (run.status ?? "completed") !== "completed")
    .map((run) => ({
      name: run.name ?? "(unnamed workflow)",
      evidence: { status: run.status ?? "unknown" },
    }));
}

/**
 * Whether this pull request merges into a parent issue's branch, read from the tree.
 *
 * A stacked merge is not a name: it is a pull request whose base is the branch of the
 * parent of the issue it delivers. So three facts are read, and this answers the tree
 * only when all three are there and agree:
 *
 *   1. the issue the pull request delivers — `atomaton:parent-issue` in its body,
 *      written by `create_pr` for every pull request, stacked or not;
 *   2. that issue's parent — GitHub's own sub-issue link, through `parentIssueOf`;
 *   3. the base branch being the branch that parent owns — `branchOfIssue`.
 *
 * Every failure answers `null`, which leaves the delivery checks ON. Three of them
 * are worth naming: a body with no parent tag, which is a pull request `create_pr`
 * did not open, a root issue (no parent at all), and a lookup that could not be
 * answered — `known: false` is not a root, and `parentIssueOf` has already logged
 * why. The direction is the point: a merge whose target the tree does not establish
 * is exactly the merge `merge.policy`, `merge.governed_paths` and `merge.gates` least
 * want to skip. The same tree decides where the child's work was cut — `stackedBaseFor`
 * in `branch-placement.ts` cuts it from this parent's branch — so the branch this
 * answers for is the one the child was written against.
 */
export function stackedMergeOf(repo: string, body: string, baseRefName: string): StackedMerge | null {
  const deliveryIssue = PARENT_ISSUE_TAG.readProse(body);
  if (deliveryIssue === undefined) return null;
  const parent = parentIssueOf(repo, deliveryIssue);
  if (!parent.known || parent.parent === 0) return null;
  if (branchOfIssue(parent.parent) !== baseRefName) return null;
  return { deliveryIssue, parentIssue: parent.parent, baseRefName };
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
): { signals: MergeSignals; refs: PullRequestRefs } {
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

  const pr = readPullRequest<PullRequestView>(repo, num, [
    // `mergeable` is deliberately absent: `mergeStateStatus` is the verdict, and
    // requesting it is already what makes GitHub compute mergeability, so asking
    // for both only produced a field nothing read.
    //
    // `isDraft` is not that: it is an attribute of the pull request, not a second
    // opinion on mergeability. It is here because `mergeStateStatus` came back
    // `CLEAN` for a draft, so the verdict alone reported one as ready to merge.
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
  ]);
  // The one read whose failure ends the call. Naming the read is `pull-request.ts`'s
  // now, so the message an agent sees still says which call refused it.
  if (!pr.known) return throwOnFailure(pr.why);
  const view = pr.value;

  // Asked for on its own, because it is the field GitHub is most willing to refuse and
  // the only one whose refusal used to take the whole tool down with it. The reviewer
  // got `Resource not accessible by integration` here and returned nothing at all --
  // no draft check, no human-author check, no governed-path check, none of which need
  // this field.
  //
  // Missing reads as `UNKNOWN`, which `decideMergeReadiness` already treats as a
  // blocker. So the degraded answer refuses the merge and says it could not determine
  // mergeability, which is the honest answer and the safe one; it does not quietly
  // become a yes. That is the whole difference between this read and the one above:
  // not whether a failure is retried — `pull-request.ts` retries both — but what it
  // means.
  const mergeState = readPullRequest<{ mergeStateStatus?: string }>(repo, num, "mergeStateStatus");
  if (!mergeState.known) log(`WARN ${mergeState.why}`);
  const mergeStateStatus = mergeState.known ? (mergeState.value.mergeStateStatus ?? "UNKNOWN") : "UNKNOWN";

  // Check runs hang off the commit the RUN records, which is the pull request's head
  // only when the run was dispatched AT the pull request's branch. The checks are
  // dispatched at the DEFAULT branch now and name the head commit in their title, so
  // their own runs are found by `readCheckRunsNamingHead` below rather than here. What
  // this read answers is every check run that landed on the commit -- the mirror
  // validation writes, and a project's own `pull_request` CI.
  const sha = view.headRefOid ?? "";
  // `filter=all`, not the endpoint's default: the run a merge is blocked on is the one
  // a one-per-name answer leaves out. `reduceCheckRuns` is where the many become one.
  const runs = sha
    ? json<CheckRunsResponse>("api", `repos/${repo}/commits/${sha}/check-runs?filter=all&per_page=100`)
    : null;
  const reduced = reduceCheckRuns(runs?.check_runs ?? []);
  // Read every time, not only when a required context is absent: the question it
  // answers — is anything still running on this commit — is the one that turns an
  // absence into `checks-pending`, and a conditional read would put the condition in
  // two places. `signals.checks` is what the caller reads; this is what decides
  // whether an absence there is a missing run or a run that has not registered.
  const activeRuns = sha ? [...readActiveRuns(repo, sha), ...readCheckRunsNamingHead(repo, sha)] : [];

  const baseRefName = view.baseRefName ?? "";
  const state = view.state ?? "UNKNOWN";

  // One read, two gates. A failure to read it is a problem rather than an empty
  // list, so both gates block instead of quietly finding nothing.
  const required = readBranchRules(repo, baseRefName);
  if (!required.known) log(`WARN ${required.why}; blockers will be less specific`);

  const changed = readChangedFiles(repo, num);
  const gates = getMergeGates();
  const gateProblems = [...gates.problems, ...governedPathProblems()];
  if (changed.problem) gateProblems.push(changed.problem);

  const gateMatches: MergeGateMatch[] = changed.problem
    ? []
    : [
        ...matchMergeGates(gates.gates, {
          changedFiles: changed.files,
          labels: (view.labels ?? []).map((label) => label.name ?? "").filter(Boolean),
          title: view.title ?? "",
        }),
      ];

  return {
    signals: {
      verdict: mergeVerdict(mergeStateStatus),
      // The words behind the two answers above, for a blocker to quote. Nothing in
      // `merge-readiness.ts` reads them.
      evidence: { mergeStateStatus, state },
      isOpen: state.toUpperCase() === "OPEN",
      isDraft: view.isDraft ?? false,
      // Defaults to treating the author as a person. If the field is missing the
      // safe reading is "do not merge this for someone", not "merge it". The rule
      // is `domain/work/actor.ts`'s, shared with every other reader of the fact.
      authoredByAgent: actorOfIsBot(view.author?.is_bot) === "machinery",
      // Unknown reads as enforceable, which is the cautious direction: it keeps Atomaton
      // from standing in for GitHub on a repository where GitHub is in fact blocking,
      // and so from reporting one refusal twice.
      requiredChecksEnforceable: required.known ? required.enforceable : true,
      checks: reduced.checks,
      staleMirrorChecks: reduced.staleMirrors,
      activeRuns,
      // An unreadable rule list only costs specificity here: `mergeStateStatus`
      // is still GitHub's verdict, and `decideMergeReadiness` falls back to its
      // generic `blocked` blocker. So this is the one caller for which "unknown"
      // and "none required" lead to the same place, and it says so rather than
      // relying on a shared empty list to mean both.
      requiredChecks: required.known ? required.contexts : [],
      // An issue-tree fact, not a base-branch name. It used to be
      // `isIssueBranch(baseRefName)`, the same prefix test `dispatchCd` asks before
      // deploying a merge — but a name is something anyone can write, and this is
      // the one input that switches the delivery checks off. The tree agrees with
      // the name in the direction that matters: a branch `branchOfIssue` produced is
      // an `atomaton/issue-<n>` name, so a stacked merge here still deploys nothing
      // there.
      //
      // Read from the tree — the pull request's own delivery issue, that issue's
      // parent, and the branch that parent owns — and `null` when they do not agree:
      // a base that could not be read, a body with no parent tag, a root issue and an
      // unanswerable parent lookup all leave the delivery checks ON.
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
      authorLogin: view.author?.login ?? "",
    },
  };
}
