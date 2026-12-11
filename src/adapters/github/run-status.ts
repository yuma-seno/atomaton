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
import { parseRunTitle } from "../../domain/work/run-report.ts";
import type { ClaimLiveness, RunPresenceRead, RunStatusRead } from "../../domain/work/stale-lock.ts";
import type { OpenClaim, RunLiveness } from "../../domain/work/thread-standing.ts";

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
  /** Why the read did not answer; "" when it did. */
  why: string;
}

/** GitHub's own answer for one run, as its state and — once over — its conclusion. */
export function readRunState(repo: string, runId: number): RunStateRead {
  const read = ghRead("api", `repos/${repo}/actions/runs/${runId}`);
  if (read.code !== 0) {
    const why = (read.stderr || read.stdout || `gh exited ${read.code}`).trim().split("\n")[0] ?? "";
    return { read: false, status: "", conclusion: "", why };
  }
  let body: { status?: unknown; conclusion?: unknown };
  try {
    body = JSON.parse(read.stdout || "{}") as typeof body;
  } catch {
    return { read: false, status: "", conclusion: "", why: "the run read did not answer JSON" };
  }
  const status = typeof body.status === "string" ? body.status.trim() : "";
  // An empty status is not an answer. GitHub's "resource not accessible" is a 403 and lands
  // above; this is the other shape of "nobody told me" — a response with no status in it.
  // Reading it as a live run would hold a dead lock forever, and reading it as finished
  // would release a live one, so it is neither.
  if (status === "") return { read: false, status: "", conclusion: "", why: "the run read returned no status" };
  const conclusion = typeof body.conclusion === "string" ? body.conclusion.trim() : "";
  return { read: true, status, conclusion, why: "" };
}

/** GitHub's own answer for one run, as whether the run is over. */
export function readRunStatus(repo: string, runId: number): RunStatusRead {
  const state = readRunState(repo, runId);
  return state.read ? { read: true, finished: runFinished(state.status) } : { read: false, why: state.why };
}

/**
 * The three workflows whose runs can take a node's turn, by file name.
 *
 * The same three the run watch triggers on (`atomaton-run-watch.wac.ts`), for the same
 * reason: the runner's own runs are the continuations a chain dispatches, and the two
 * entry workflows are the runs that START one — GitHub records no run for a CALLED
 * workflow, so a person's command's first run exists only as its caller's run.
 *
 * File names rather than the display names the watch uses, because `gh run list
 * --workflow` passes the value straight into `/actions/workflows/{workflow}/runs`, which
 * resolves a file name or a numeric id and not a display name.
 */
const TURN_WORKFLOWS = ["atomaton-runner.yml", "atomaton-entry.yml", "atomaton-manual-comment.yml"] as const;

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
export function liveRunForNode(repo: string, number: number, ownRunId: number | undefined): RunPresenceRead {
  for (const workflow of TURN_WORKFLOWS) {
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
      "databaseId,displayTitle,status",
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
      // An id the listing did not carry cannot be the asker, so it is counted: reading it
      // as ours would assume the one fact this read exists to establish.
      if (typeof run.databaseId === "number" && run.databaseId === ownRunId) continue;
      if (parseRunTitle(run.displayTitle)?.number !== number) continue;
      if (!runFinished(run.status)) return { read: true, live: true };
    }
  }
  return { read: true, live: false };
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
export function runLivenessOn(repo: string, number: number, claim?: OpenClaim): RunLiveness {
  const anchor = { source: "run-infrastructure" } as const;
  return {
    ...(claim === undefined ? anchor : claimLivenessOn(repo, claim.run)),
    node: liveRunForNode(repo, number, askingRunId()),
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
