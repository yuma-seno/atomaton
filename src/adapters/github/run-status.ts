/**
 * run-status.ts — what the run infrastructure says about a run.
 *
 * The claim a run writes at start names it (`atomaton:took=<ask> run=<run>`), and that id
 * is the only thing that can answer "is anybody still working here" from outside a run. A
 * thread that says an agent holds the turn is telling the truth about who TOOK it and
 * nothing about who is still there — a run killed by its context budget, a lost runner, a
 * timeout leaves the claim standing and no step inside the run can say so.
 *
 * `actions/runs/{id}` is the outside answer, and it is the same fact a run's own
 * `workflow_run` completion carries — only fetched rather than delivered. That difference
 * is the whole point: GitHub starts no workflow run for an event its own token triggered,
 * so a runner dispatched by the machinery never fires a `workflow_run` at all, which is why
 * the watch that listens for one has never seen the runs it exists for.
 *
 * Read-only, retried (a `ghRead`), and never throws: a status that could not be read is
 * reported as such, and the callers treat it as "not an answer" rather than as "not
 * running" — releasing a live run's lock is the harm, so the unreadable case must not
 * resolve to it.
 *
 * ## The two questions one fact is made of (#1146)
 *
 * A run's life has two shapes a judgement asks about: has the run a claim NAMES finished
 * (`readRunStatus`), and does the node have a run that has not finished
 * (`liveRunForNode`). `runLivenessOn` makes both into the canonical `runLiveness` fact
 * (`domain/work/thread-standing.ts`), tagged `source: "run-infrastructure"` so nobody can
 * mistake it for the thread's own word. It is the one place those reads are assembled:
 * every judgement takes the fact, and `grep -rn "readRunStatus\|liveRunForNode" src` names
 * this module and the canonical read's wiring and nothing else.
 */
import { ghRead } from "./gh.ts";
import { QUEUED_ALERT_MINUTES } from "../../domain/delivery/runner-health.ts";
import { parseRunTitle } from "../../domain/work/run-title.ts";
import type { ClaimLiveness, EndedRunFact, RunPresenceRead, RunStatusRead } from "../../domain/work/stale-lock.ts";
import type { OpenClaim, RunLiveness } from "../../domain/work/thread-standing.ts";
import { runOutcomeSince, type EndedRun, type RunOutcome } from "../../domain/work/patrol-restart.ts";
import { RUNNER_WORKFLOW } from "../../domain/delivery/shipped-workflows.ts";

/**
 * The one status GitHub reports for a run that is over.
 *
 * Named, and everything else reads as live: GitHub reports `queued`, `in_progress`,
 * `requested`, `waiting` and `pending` for a run that has not finished, so the ONE
 * value that means "over" is named here and a value this file has not seen must not
 * resolve to "nothing is running here" — that releases a live run's claim, which is
 * the harm `domain/work/stale-lock.ts` guards against.
 *
 * Compared exactly rather than case-folded: this is GitHub's own lower-case
 * vocabulary, and a value that is not it is a value this file has not seen.
 */
const FINISHED_STATUS = "completed";

/**
 * Whether GitHub's status word means the run is over.
 *
 * The one comparison, named because two reads need it now: the status of one run
 * (`readRunStatus`) and whether a node has any run that has not finished
 * (`node-lock.ts`'s `liveRunForNode`, #985). Every other word GitHub reports — `queued`,
 * `in_progress`, `requested`, `waiting`, `pending` — is a run that is not over, and a
 * second comparison written by hand is where one of them gets missed.
 */
export function runFinished(status: string): boolean {
  return status === FINISHED_STATUS;
}

/** One run's own state, as GitHub reported it at the moment of the read. */
export interface RunStateRead {
  /** False when the read did not answer; `why` then says what came back instead. */
  read: boolean;
  /**
   * GitHub's own status word — `queued`, `in_progress`, `completed` — or "" when the
   * read did not answer.
   *
   * The WORD rather than a verdict about it, because two readers ask different
   * questions of it: `readRunStatus` wants "is it over", and the expiry notice
   * (`expire-checks-wait.ts`) has to write what a run is doing without calling a
   * queued run "in progress" (#1158).
   */
  status: string;
  /** The conclusion word once the run is over, "" while it is not — and when unread. */
  conclusion: string;
  /** GitHub's `created_at` for the run, "" when unread or absent. */
  createdAt: string;
  /** GitHub's `run_started_at`: this attempt's start, which a re-run moves and `created_at` does not. */
  startedAt?: string;
  /** Why the read did not answer; "" when it did. */
  why: string;
}

/** GitHub's own answer for one run, as its state and — once over — its conclusion. */
export function readRunState(repo: string, runId: number): RunStateRead {
  const read = ghRead("api", `repos/${repo}/actions/runs/${runId}`);
  if (read.code !== 0) {
    const why = (read.stderr || read.stdout || `gh exited ${read.code}`).trim().split("\n")[0] ?? "";
    return { read: false, status: "", conclusion: "", createdAt: "", why };
  }
  let body: { status?: unknown; conclusion?: unknown; created_at?: unknown; run_started_at?: unknown };
  try {
    body = JSON.parse(read.stdout || "{}") as typeof body;
  } catch {
    return { read: false, status: "", conclusion: "", createdAt: "", why: "the run read did not answer JSON" };
  }
  const status = typeof body.status === "string" ? body.status.trim() : "";
  // An empty status is not an answer. GitHub's "resource not accessible" is a 403 and lands
  // above; this is the other shape of "nobody told me" — a response with no status in it.
  // Reading it as a live run would hold a dead lock forever, and reading it as finished
  // would release a live one, so it is neither.
  if (status === "") return { read: false, status: "", conclusion: "", createdAt: "", why: "the run read returned no status" };
  const conclusion = typeof body.conclusion === "string" ? body.conclusion.trim() : "";
  const createdAt = typeof body.created_at === "string" ? body.created_at.trim() : "";
  const startedAt = typeof body.run_started_at === "string" ? body.run_started_at.trim() : undefined;
  return { read: true, status, conclusion, createdAt, startedAt, why: "" };
}

/** GitHub's own answer for one run, as whether the run is over. */
export function readRunStatus(repo: string, runId: number): RunStatusRead {
  const state = readRunState(repo, runId);
  return state.read ? { read: true, finished: runFinished(state.status) } : { read: false, why: state.why };
}

/** Whether GitHub created any job for a run; `read:false` is "not an answer", never "no jobs". */
export type RunJobsRead = { read: true; hasJobs: boolean } | { read: false; why: string };

/**
 * Whether the run has at least one job.
 *
 * A run GitHub accepted but never gave a job to (an outage) looks like a live run from its
 * status alone. An unreadable answer must not resolve to `hasJobs:false`: that would call
 * a healthy run stuck.
 */
export function runHasJobs(repo: string, runId: number): RunJobsRead {
  const read = ghRead("api", `repos/${repo}/actions/runs/${runId}/jobs?per_page=1`);
  if (read.code !== 0) {
    const why = (read.stderr || read.stdout || `gh exited ${read.code}`).trim().split("\n")[0] ?? "";
    return { read: false, why };
  }
  let body: { total_count?: unknown };
  try {
    body = JSON.parse(read.stdout || "{}") as typeof body;
  } catch {
    return { read: false, why: "the jobs read did not answer JSON" };
  }
  const count = body.total_count;
  if (typeof count !== "number" || !Number.isInteger(count) || count < 0) {
    return { read: false, why: "the jobs read returned no total_count" };
  }
  return { read: true, hasJobs: count > 0 };
}

/**
 * Whether a run is dead — it will never do work — alive, or could not be judged.
 *
 * `stranded` is a dead run that ended with no verdict a waiter could act on: cancelled,
 * `startup_failure`, or queued with no job. A finished `success`/`failure` run is dead too
 * (it is over) but it HAS a verdict, so whoever waits for it is answered rather than stranded.
 */
export type RunVerdict =
  | { kind: "dead"; why: string; stranded: boolean }
  | { kind: "alive" }
  | { kind: "unknown"; why: string };

/** What a run listing says about a run; every field the verdict reads. */
export interface RunFacts {
  status: string;
  conclusion: string;
  createdAt: string;
}

const NO_VERDICT_CONCLUSIONS: ReadonlySet<string> = new Set(["cancelled", "startup_failure"]);

/**
 * The one judgement of whether a run is dead, from visible facts only.
 *
 * Dead: over (completed, cancelled, `startup_failure`), or queued for `queuedMinutes` with
 * no job at all — GitHub accepted it and never created a job, so no runner can take it and
 * it cannot be cancelled. Alive: anything else, including a queued run that HAS jobs
 * (waiting for a self-hosted runner). Unknown: a queued run past the threshold whose jobs
 * could not be read (`jobs` is a function so a young or running run costs no request).
 * Unknown is never dead: calling a live run dead releases its claim.
 *
 * `queuedMinutes` is 15 for everything that judges a run by age; the dispatch that has just
 * started a run passes 0 and decides for itself how long to keep looking.
 */
export function judgeRun(
  run: RunFacts,
  jobs: () => RunJobsRead,
  nowMs: number = Date.now(),
  queuedMinutes: number = QUEUED_ALERT_MINUTES,
): RunVerdict {
  if (runFinished(run.status)) {
    return { kind: "dead", why: run.conclusion || "completed", stranded: NO_VERDICT_CONCLUSIONS.has(run.conclusion) };
  }
  if (run.status !== "queued") return { kind: "alive" };
  const created = Date.parse(run.createdAt);
  if (Number.isNaN(created)) return { kind: "unknown", why: "the run carries no readable creation time" };
  // At 0 age is not consulted: a dispatch's own run is seconds old, and GitHub's clock
  // against ours could put its creation in our future.
  if (queuedMinutes > 0 && (nowMs - created) / 60_000 < queuedMinutes) return { kind: "alive" };
  const read = jobs();
  if (!read.read) return { kind: "unknown", why: `the jobs could not be read: ${read.why}` };
  return read.hasJobs ? { kind: "alive" } : { kind: "dead", why: `queued ${queuedMinutes}+ minutes with no jobs`, stranded: true };
}

/**
 * Whether the newest validation run for a pull request since `sinceMs` is stranded (see
 * `RunVerdict`). A hold waiting on it is waiting for nothing. Unreadable is not stranded.
 */
export function validationStranded(repo: string, number: number, sinceMs: number, nowMs: number = Date.now()): boolean {
  const found = startedValidationRun(repo, number, sinceMs);
  if (!found.read || found.run === null) return false;
  const { id, status, conclusion, createdAt } = found.run;
  const verdict = judgeRun({ status, conclusion, createdAt }, () => runHasJobs(repo, id), nowMs);
  return verdict.kind === "dead" && verdict.stranded;
}

/**
 * Whether the CI of commit `sha` is stranded: it has runs, and every one is stranded.
 * Anything unreadable is not stranded: a launch is released only on what was seen.
 */
export function commitCiStranded(repo: string, sha: string, nowMs: number = Date.now()): boolean {
  const read = ghRead("api", `repos/${repo}/actions/runs?head_sha=${encodeURIComponent(sha)}&per_page=50`);
  if (read.code !== 0) return false;
  let runs: unknown;
  try {
    runs = (JSON.parse(read.stdout || "{}") as { workflow_runs?: unknown }).workflow_runs;
  } catch {
    return false;
  }
  if (!Array.isArray(runs) || runs.length === 0) return false;
  return runs.every((raw) => {
    const run = (typeof raw === "object" && raw !== null ? raw : {}) as Record<string, unknown>;
    if (typeof run.id !== "number" || typeof run.status !== "string") return false;
    const id = run.id;
    const facts = {
      status: run.status,
      conclusion: typeof run.conclusion === "string" ? run.conclusion : "",
      createdAt: typeof run.created_at === "string" ? run.created_at : "",
    };
    const verdict = judgeRun(facts, () => runHasJobs(repo, id), nowMs);
    return verdict.kind === "dead" && verdict.stranded;
  });
}

/**
 * The workflows whose runs can take a node's turn, by file name.
 *
 * The three the run watch triggers on (`atomaton-run-watch.wac.ts`), for the same
 * reason: the runner's own runs are the continuations a chain dispatches, and the two
 * entry workflows are the runs that START one — GitHub records no run for a CALLED
 * workflow, so a person's command's first run exists only as its caller's run.
 *
 * The fourth is not a turn and is here for the same question asked the other way
 * (#1318): a validation run IS what is running for a pull request whose turn is held
 * for its verdict. Without it here, "no run for this node has not finished" was true
 * while a validation was going, and the expiry for a wait that never concluded told a
 * person nothing was running (#1316). It carries a `run-name` of `#N` for exactly this
 * read — see `atomaton-validate-pr.wac.ts`.
 *
 * File names rather than the display names the watch uses, because `gh run list
 * --workflow` passes the value straight into `/actions/workflows/{workflow}/runs`, which
 * resolves a file name or a numeric id and not a display name.
 */
export const VALIDATION_WORKFLOW = "atomaton-validate-pr.yml";
/** The workflow that passes a comment on to the agent it calls. */
export const ROUTER_WORKFLOW = "atomaton-manual-comment.yml";

const TURN_WORKFLOWS = [RUNNER_WORKFLOW, "atomaton-entry.yml", ROUTER_WORKFLOW, VALIDATION_WORKFLOW] as const;

/**
 * The run making this read, from `GITHUB_RUN_ID`, so `liveRunForNode` does not count the
 * asker as a run that is coming (#985).
 *
 * `undefined` outside a run — unset, `0`, or unreadable — which is the honest answer:
 * there is no asker to exclude. The guard and the hand-off dispatch both ask from inside
 * a run whose own title names the node, so both pass this; a test that read its own CI
 * run id as the asker would answer "a run is coming" with the suite that is asking, and
 * the test harness removes the variable for exactly that reason.
 */
export function askingRunId(): number | undefined {
  const parsed = Number((process.env.GITHUB_RUN_ID ?? "").trim());
  return Number.isInteger(parsed) && parsed > 0 ? parsed : undefined;
}

/**
 * Whether GitHub lists a run for `number` that has not finished — queued or running —
 * and `read: false` when the listing could not be answered.
 *
 * Every run of those workflows is read, and the node comes out of the display title the
 * same way `parseRunTitle` reads it for the run watch: the runner's
 * "`agent` on `#N`" and the entry workflows' "`#N`". A title of any other shape is not a
 * node's run and is stepped over.
 *
 * ## The run that is asking is not a run that is coming
 *
 * `ownRunId` is the run making this read — `GITHUB_RUN_ID` — and it is excluded, because
 * the question is asked from INSIDE one of these very workflows: the guard is a step of
 * `atomaton-manual-comment`, whose issue runs are titled `#N`, and the hand-off dispatch
 * runs inside the runner. Counting the asker would answer "a run is coming" with the run
 * that is asking, always, and the device would never fire on the shape it exists for
 * (#984). It is a required argument rather than an optional one for the same reason: a
 * default here would let a caller leave the exclusion out and get a read that is quietly
 * always `live`, which is the defect and not a missing feature.
 *
 * Excluding it belongs in this function and not in the caller: a caller that filtered the
 * listing itself would be writing the second copy of "which runs are this node's".
 *
 * Fifty per workflow is enough and is not a bound on correctness: the runner's
 * concurrency group is per node (`atomaton-${{ inputs.type }}-${{ inputs.number }}`), so a
 * run queued for a node is at most one dispatch behind the node's previous run, and
 * `gh run list` answers newest first.
 *
 * A listing that failed, and one that is not the JSON it should be, are `read: false`:
 * this is the read that decides whether a dispatch's run is coming, and "the question
 * could not be asked" must not arrive as "no run exists".
 */
export function liveRunForNode(
  repo: string,
  number: number,
  ownRunId: number | undefined,
  listing?: LiveRunListing,
): RunPresenceRead {
  const read = listing ?? listLiveRuns(repo);
  if (!read.read) return { read: false, why: read.why };
  const listed = liveRunsFor(TURN_WORKFLOWS, repo, number, ownRunId, read);
  if (!listed.read) return { read: false, why: listed.why };
  const lastEnded = newestEndedFor(read.ended, number);
  return { read: true, live: listed.runs.length > 0, ...(lastEnded === undefined ? {} : { lastEnded }) };
}

/**
 * The newest finished run of a request's workflows for `number`. A validation is not a run of
 * the request, the same exclusion `runOutcomeFor` makes.
 */
function newestEndedFor(ended: readonly EndedRun[], number: number): EndedRunFact | undefined {
  let newest: EndedRun | undefined;
  for (const run of ended) {
    if (run.number !== number || run.workflow === VALIDATION_WORKFLOW) continue;
    if (newest === undefined || Date.parse(run.createdAt) > Date.parse(newest.createdAt)) newest = run;
  }
  return newest === undefined ? undefined : { failure: newest.conclusion === "failure", at: newest.createdAt };
}

/**
 * A validation run for the node that has not finished, and when GitHub created it (#1318).
 *
 * The dispatch funnel's read, not a second idea of liveness: `dispatchPrValidation` asks
 * it before it starts anything, so three paths starting a validation for one commit do
 * not start three runs that cancel each other in the workflow's `concurrency` group. The
 * creation time is part of the answer because "a validation run is live" does not say
 * WHICH commit it is validating — a run created before the hold that names the head being
 * dispatched was started for an older one, and cancelling it is the right thing to do.
 *
 * The earliest live run's time, because the comparison it feeds is "was a run for this
 * head started after this head's hold was written": the earliest is the one most likely
 * to fail that test, so an ambiguous listing dispatches rather than reuses.
 */
export interface ValidationPresenceRead {
  /** False when the listing did not answer; `why` then says what came back instead. */
  readonly read: boolean;
  readonly live: boolean;
  /** The `created_at` of the earliest live validation run, "" when there is none or the listing carried no time. */
  readonly createdAt: string;
  readonly why?: string;
}

export function liveValidationRun(repo: string, number: number, ownRunId: number | undefined): ValidationPresenceRead {
  const listed = liveRunsFor([VALIDATION_WORKFLOW], repo, number, ownRunId);
  if (!listed.read) return { read: false, live: false, createdAt: "", why: listed.why };
  const createdAt = listed.runs
    .map((run) => run.createdAt)
    .filter((time) => time !== "")
    .sort()[0] ?? "";
  return { read: true, live: listed.runs.length > 0, createdAt };
}

/** The newest validation run for a pull request created at or after `sinceMs`, finished or not. */
export type StartedValidationRead =
  | { read: true; run: { id: number; status: string; conclusion: string; createdAt: string } | null }
  | { read: false; why: string };

/**
 * The validation run a dispatch just started, found by its `run-name` (`#N`) and its creation time.
 *
 * Finished runs count, unlike `liveValidationRun`: a run that died at startup is complete and
 * is exactly the one the caller must see. `null` is "no such run yet", `read:false` is "could
 * not ask" — neither is a verdict about the run.
 */
export function startedValidationRun(repo: string, number: number, sinceMs: number): StartedValidationRead {
  const read = ghRead(
    "run", "list", "--repo", repo, "--workflow", VALIDATION_WORKFLOW, "--limit", "50",
    "--json", "databaseId,displayTitle,status,conclusion,createdAt",
  );
  if (read.code !== 0) {
    return { read: false, why: (read.stderr || read.stdout || `gh exited ${read.code}`).trim().split("\n")[0] ?? "" };
  }
  let runs: unknown;
  try {
    runs = JSON.parse(read.stdout || "[]");
  } catch {
    return { read: false, why: "the run listing was not JSON" };
  }
  if (!Array.isArray(runs)) return { read: false, why: "the run listing was not a list" };
  let newest: { id: number; status: string; conclusion: string; at: number } | null = null;
  for (const raw of runs) {
    if (typeof raw !== "object" || raw === null) continue;
    const run = raw as Record<string, unknown>;
    if (typeof run.databaseId !== "number" || typeof run.status !== "string" || typeof run.displayTitle !== "string") continue;
    if (parseRunTitle(run.displayTitle)?.number !== number) continue;
    const at = Date.parse(typeof run.createdAt === "string" ? run.createdAt : "");
    if (!Number.isFinite(at) || at < sinceMs) continue;
    if (newest === null || at > newest.at) {
      newest = { id: run.databaseId, status: run.status, conclusion: typeof run.conclusion === "string" ? run.conclusion : "", at };
    }
  }
  return { read: true, run: newest && { id: newest.id, status: newest.status, conclusion: newest.conclusion, createdAt: new Date(newest.at).toISOString() } };
}

/** One run a listing said has not finished: its id, the node its title names, and when GitHub created it. */
interface LiveRun {
  readonly id: number | undefined;
  readonly number: number | undefined;
  readonly createdAt: string;
  /** The workflow's file name. */
  readonly workflow: string;
  /** The agent the run's title names, when it names one. */
  readonly agent: string | undefined;
  /** GitHub's status word: `queued`, `in_progress`, ... */
  readonly status: string;
}

/**
 * Every unfinished run of the turn workflows, read once. A patrol judges every open node
 * and hands one of these to each `runLivenessOn`, so the number of listing calls does not
 * grow with the number of nodes.
 */
export type LiveRunListing =
  | { readonly read: true; readonly runs: readonly LiveRun[]; readonly ended: readonly EndedRun[] }
  | { readonly read: false; readonly why: string };

/**
 * One read per workflow, folded here so the questions above cannot disagree about what a listing means.
 *
 * The runs that are over are kept too (`ended`), from the same read: how the newest run for a
 * request ended — cancelled by a person, or never started — is what the patrol must not undo.
 */
export function listLiveRuns(repo: string, workflows: readonly string[] = TURN_WORKFLOWS): LiveRunListing {
  const found: LiveRun[] = [];
  const ended: EndedRun[] = [];
  for (const workflow of workflows) {
    const read = ghRead(
      "run",
      "list",
      "--repo",
      repo,
      "--workflow",
      workflow,
      "--limit",
      "50",
      "--json",
      "databaseId,displayTitle,status,conclusion,createdAt,url",
    );
    if (read.code !== 0) {
      return { read: false, why: (read.stderr || read.stdout || `gh exited ${read.code}`).trim().split("\n")[0] ?? "" };
    }
    let runs: unknown;
    try {
      runs = JSON.parse(read.stdout || "[]");
    } catch {
      return { read: false, why: "the run listing was not JSON" };
    }
    if (!Array.isArray(runs)) return { read: false, why: "the run listing was not a list" };
    for (const raw of runs) {
      if (typeof raw !== "object" || raw === null) continue;
      const run = raw as Record<string, unknown>;
      if (typeof run.displayTitle !== "string" || typeof run.status !== "string") continue;
      if (runFinished(run.status)) {
        ended.push({
          ...(typeof run.databaseId === "number" ? { id: run.databaseId } : {}),
          workflow,
          number: parseRunTitle(run.displayTitle)?.number,
          createdAt: typeof run.createdAt === "string" ? run.createdAt : "",
          conclusion: typeof run.conclusion === "string" ? run.conclusion : "",
          url: typeof run.url === "string" ? run.url : "",
        });
        continue;
      }
      const id = typeof run.databaseId === "number" ? run.databaseId : undefined;
      const title = parseRunTitle(run.displayTitle);
      const number = title?.number;
      const createdAt = typeof run.createdAt === "string" ? run.createdAt : "";
      // GitHub cannot cancel or delete a jobless queued run, and counting it would answer "a
      // run is coming" for ever. Only a dead verdict drops it: unknown stays live.
      if (id !== undefined && number !== undefined && run.status === "queued") {
        const verdict = judgeRun({ status: run.status, conclusion: "", createdAt }, () => runHasJobs(repo, id));
        if (verdict.kind === "dead") continue;
      }
      found.push({ id, number, createdAt, workflow, agent: title?.agent, status: run.status });
    }
  }
  return { read: true, runs: found, ended };
}

/**
 * How the newest run for `number` since `sinceMs` ended, when it did.
 *
 * A validation is not a run of the request (a cancelled one is a newer push's doing), so it is
 * left out; the runner and the two entry workflows are the runs a request starts.
 */
export function runOutcomeFor(listing: LiveRunListing, number: number, sinceMs: number): RunOutcome | undefined {
  if (!listing.read) return undefined;
  return runOutcomeSince(
    // A router that succeeded only passed a comment on: it was never going to claim.
    listing.ended.filter(
      (run) => run.workflow !== VALIDATION_WORKFLOW && !(run.workflow === ROUTER_WORKFLOW && run.conclusion === "success"),
    ),
    number,
    sinceMs,
    RUNNER_WORKFLOW,
  );
}

/**
 * The runs of `workflows` that have not finished for `number`, from `listing` when the
 * caller already read one and from a fresh read otherwise.
 */
function liveRunsFor(
  workflows: readonly string[],
  repo: string,
  number: number,
  ownRunId: number | undefined,
  listing?: LiveRunListing,
): { readonly read: true; readonly runs: readonly LiveRun[] } | { readonly read: false; readonly why: string } {
  const listed = listing ?? listLiveRuns(repo, workflows);
  if (!listed.read) return listed;
  // An id the listing did not carry cannot be the asker, so it is counted: reading it
  // as ours would assume the one fact this read exists to establish.
  return { read: true, runs: listed.runs.filter((run) => run.number === number && (run.id === undefined || run.id !== ownRunId)) };
}

/**
 * The ids of the unfinished runs `listing` holds for `number`, so a stop can cancel them.
 * Empty for a listing that could not be read: nothing is known to cancel.
 */
export function liveRunIdsFor(listing: LiveRunListing, number: number, ownRunId: number | undefined): number[] {
  if (!listing.read) return [];
  const ids: number[] = [];
  for (const run of listing.runs) {
    if (run.number === number && run.id !== undefined && run.id !== ownRunId && !ids.includes(run.id)) ids.push(run.id);
  }
  return ids;
}

/**
 * The canonical `runLiveness` fact, from the two questions the run infrastructure answers
 * (#1146): the run a claim names (`readRunStatus`), and whether a run for the node has not
 * finished (`liveRunForNode`).
 *
 * The split the parent fact makes visible is the point of this being here rather than in
 * each judgement: `claim` is asked about the run the THREAD named, and `node` is asked
 * about the node — neither is a status word somebody read for themselves, and `source`
 * says so. A claim naming no run answers `read: false` rather than a run id of 0: there
 * is nothing to ask about, and the judgement's fallback for that is its own timer
 * (`domain/work/stale-lock.ts`), not this read's guess.
 *
 * Both halves are read: the fact carries both, and a half left unread would either lie
 * about the other or have to be a second shape of the same fact. `claim` absent is the
 * thread leaving no claim open, which is the ask judgement's shape.
 */
export function runLivenessOn(repo: string, number: number, claim?: OpenClaim, listing?: LiveRunListing): RunLiveness {
  const anchor = { source: "run-infrastructure" } as const;
  return {
    ...(claim === undefined ? anchor : claimLivenessOn(repo, claim.run)),
    node: liveRunForNode(repo, number, askingRunId(), listing),
  };
}

/**
 * The claim's half of that fact, on its own (#1146).
 *
 * For the paths that ask about a run the thread NAMED and nothing about the node's
 * presence: the claim itself (`claim-turn.ts`'s "has the run behind this older claim
 * finished"), and `runLivenessOn`, which adds the presence read. One assembly, so a
 * caller cannot end up with a different idea of what `run > 0` means, and the presence
 * listing is not paid for by a path that never reads it.
 */
export function claimLivenessOn(repo: string, run: number): ClaimLiveness {
  return {
    source: "run-infrastructure",
    claim: run > 0 ? readRunStatus(repo, run) : { read: false, why: "the claim names no run" },
  };
}
