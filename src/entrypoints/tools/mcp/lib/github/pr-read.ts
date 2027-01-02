/**
 * pr-read.ts — the reading family: a pull request and its diff, its reviews and review
 * comments, branches, check runs, code search, and the readiness verdict that says
 * whether a pull request may be merged.
 */

import { ghRead, splitConcatenatedJson } from "../../../../../adapters/github/gh.ts";
import { searchCodeOnce } from "../../../../../adapters/github/ops/code-search.ts";
import { listPullRequestsOnce } from "../../../../../adapters/github/ops/pull-request.ts";
import { z } from "../../../../../adapters/mcp/mcp-tool.ts";
import { capText, fitItems } from "../../../../../shared/tool-output.ts";
import { readPullRequestDiff, readPullRequestOrThrow } from "../../../../../adapters/github/pull-request.ts";
import { savePrDiff } from "./pr-diff.ts";
import { saveOutput, savedNote } from "../saved-output.ts";
import { decideMergeReadiness, formatBlockers, type MergeDeclaration } from "../../../../../domain/delivery/merge-readiness.ts";
import { mergeInputOn, type MergeInput } from "../../../../../adapters/github/merge-standing.ts";
import { logOp } from "../../../../../adapters/runner/ops-log.ts";
import { REPO, mcpFail, ghJsonOrThrow, ghJsonPagesOrThrow, filterCount, PR_CONTEXT_NUMBER_ARG_SCHEMA, prContextNumber, LIST_PRS_SCHEMA, SEARCH_CODE_SCHEMA, GET_BRANCH_SCHEMA, GET_CHECK_RUNS_SCHEMA, LIST_WORKFLOW_RUNS_SCHEMA, GET_WORKFLOW_RUN_SCHEMA, GET_JOB_LOG_SCHEMA, pick } from "./plumbing.ts";
import { PER_ITEM_BUDGET, TOOL_OUTPUT_BUDGET } from "../../../../../shared/tool-output.ts";

export function getPr(a: z.infer<typeof PR_CONTEXT_NUMBER_ARG_SCHEMA>): string {
  const pr = readPullRequestOrThrow<{ body?: unknown }>(REPO, prContextNumber(a), [
    "number",
    "title",
    "body",
    "state",
    "baseRefName",
    "headRefName",
    "createdAt",
  ]);
  const { body, ...rest } = pr;
  // Same as `get_issue`: the description is the one unbounded field here.
  return JSON.stringify({ ...rest, body: typeof body === "string" ? capText(body).text : body });
}

export function getPrDiff(a: z.infer<typeof PR_CONTEXT_NUMBER_ARG_SCHEMA>): string {
  const number = prContextNumber(a);
  const read = readPullRequestDiff(REPO, number);
  if (!read.known) mcpFail(read.why);
  // The diff goes to a file and only its path and shape come back: a result is resent on
  // every later turn of the session, and the caller reads a few files of a diff rather
  // than all of it. `pr-diff.ts` says where the file goes, why there, and why nothing
  // falls back to the text when the write fails.
  return JSON.stringify(
    savePrDiff(REPO, number, read.diff, { omitted: read.omitted, lineCounts: read.lineCounts }),
  );
}

/**
 * The state names `gh pr list` takes, in GitHub's own vocabulary.
 *
 * `closed` is closed AND merged, not closed alone: GitHub's API leaves a merged pull
 * request's state at `CLOSED` and carries the merge in `merged` beside it, so `gh pr
 * list --state closed` asks its lister for `[CLOSED, MERGED]` and the rows it returns
 * include the merged ones. Counting `CLOSED` alone reported a total below the rows that
 * had just come back -- `total: 12` beside `returned: 20`. Do not narrow it.
 */
const PR_STATES: Record<string, string[]> = {
  open: ["OPEN"],
  closed: ["CLOSED", "MERGED"],
  merged: ["MERGED"],
  all: ["OPEN", "CLOSED", "MERGED"],
};

/**
 * Pull request summaries, with the filters actually applied and how many there are in
 * all — the same answer `list_issues` gives, for the same reason: `state` and `limit`
 * are silently defaulted, so a bare array said neither what was searched nor whether
 * the 30 it held were all of them.
 */
export function listPrs(a: z.infer<typeof LIST_PRS_SCHEMA>): string {
  const state = a.state ?? "open";
  const limit = a.limit ?? 30;
  const listed = listPullRequestsOnce(REPO, state, limit);
  if (listed.code) mcpFail(listed.stderr || listed.stdout);
  const pullRequests = listed.stdout ? (JSON.parse(listed.stdout) as unknown[]) : [];
  const counts = pullRequests.length < limit ? { total: pullRequests.length } : filterCount("pullRequests", PR_STATES[state]!, []);
  return JSON.stringify({ state, limit, returned: pullRequests.length, ...counts, pull_requests: pullRequests });
}

/**
 * How long to keep waiting out a rate limit before reporting one.
 *
 * GitHub allows ten code searches a minute, which is why this was the most-failed
 * read in the catalog: 30 refusals, all quota, none of them anything the query could
 * have avoided. A 429 names its own wait -- "try again in 2.32s" -- so most of these
 * are two seconds away from succeeding, and the agent was paying an iteration for
 * each one instead.
 *
 * Bounded, because the run holds a runner while it sleeps. Two minutes clears the
 * per-minute limit comfortably; the hourly installation limit it will not clear, and
 * sitting on a runner for an hour to find that out is worse than saying so.
 */
const SEARCH_WAIT_BUDGET_MS = 120_000;

/** The wait GitHub stated, in ms, when it stated one. */
function statedWait(text: string): number | undefined {
  const match = /try again in ([0-9.]+)s/i.exec(text);
  if (!match) return undefined;
  return Math.min(60_000, Math.ceil(Number(match[1]) * 1000));
}

export function searchCode(a: z.infer<typeof SEARCH_CODE_SCHEMA>): string {
  const backoff = [5_000, 15_000, 30_000, 60_000];
  let waited = 0;
  for (let attempt = 0; ; attempt += 1) {
    const { code, stdout, stderr } = searchCodeOnce(REPO, a.query);
    if (!code) return capText(stdout).text;
    const text = `${stderr} ${stdout}`;
    // Both shapes GitHub uses: 429 for the per-minute limit, 403 for the installation
    // quota. Anything else is a real failure and is reported as it always was.
    if (!/HTTP 429|rate limit/i.test(text)) mcpFail(stderr || stdout);
    const delay = statedWait(text) ?? backoff[Math.min(attempt, backoff.length - 1)] ?? 60_000;
    if (waited + delay > SEARCH_WAIT_BUDGET_MS) {
      mcpFail(
        `GitHub's code search quota is still exhausted after waiting ${Math.round(waited / 1000)}s, ` +
          "so this search did not run. For code in this repository use search_code, " +
          "which reads the checkout and has no quota. This tool is the one to use for a " +
          "repository that is not checked out, and it will be available again shortly.",
      );
    }
    Bun.sleepSync(delay);
    waited += delay;
  }
}

/**
 * Branch metadata, or a plain report that there is no such branch.
 *
 * The comment below used to describe this as serving "a caller asking whether a
 * branch exists" while the only available answer to that question was a thrown 404.
 * Six calls in the recorded sessions asked about `atomaton/issue-104`, `atomaton/issue-190`
 * and `atomaton/issue-219` before creating them, and each was charged an error for
 * asking. A tool that cannot say "no" makes every correct check look like a fault,
 * and it buries the 404s that ARE faults among them.
 *
 * Only 404 becomes an answer. A 403 or a 500 is still the absence of one, and
 * reporting "this branch does not exist" because GitHub was unreachable would be a
 * confident lie in the one place a caller is deciding whether to create something.
 */
export function getBranch(a: z.infer<typeof GET_BRANCH_SCHEMA>): string {
  const found = ghRead("api", `repos/${REPO}/branches/${a.branch}`);
  if (found.code) {
    const text = `${found.stderr} ${found.stdout}`;
    if (/HTTP 404|Branch not found|Not Found/i.test(text)) {
      return JSON.stringify({ branch: a.branch, exists: false });
    }
    mcpFail(found.stderr || found.stdout);
  }
  // 11,614 bytes to 81. The whole `commit` object -- author, committer, tree,
  // parents, verification and the message -- was 11,164 of it, for a caller asking
  // whether a branch exists and what its head is.
  const branch = (found.stdout ? JSON.parse(found.stdout) : {}) as {
    name?: string;
    commit?: { sha?: string };
    protected?: boolean;
  };
  return JSON.stringify({
    branch: branch.name,
    exists: true,
    sha: branch.commit?.sha,
    protected: branch.protected,
  });
}

export function getCheckRuns(a: z.infer<typeof GET_CHECK_RUNS_SCHEMA>): string {
  const d = ghJsonOrThrow<{ check_runs?: unknown[] }>("api", `repos/${REPO}/commits/${a.ref}/check-runs`);
  // `html_url` and not `output`: the summary GitHub puts in `output` is usually
  // empty and never the failure, and the URL is what a reader follows to the log.
  // `details_url` is dropped as a near-duplicate of it.
  return JSON.stringify((d?.check_runs ?? []).map((run) => pick(run, ["name", "status", "conclusion", "html_url"])));
}

/**
 * Workflow runs, newest first, projected to what picks the one to read next.
 *
 * `total` is GitHub's count of the same filter, so `returned` below it says the list is a
 * page and not everything. `workflow` goes into the path, not the query, because that is
 * the only place the API takes it; it is encoded so a name cannot add path segments.
 */
export function listWorkflowRuns(a: z.infer<typeof LIST_WORKFLOW_RUNS_SCHEMA>): string {
  const limit = a.limit ?? 10;
  const query = [`per_page=${limit}`];
  if (a.branch) query.push(`branch=${encodeURIComponent(a.branch)}`);
  if (a.status) query.push(`status=${a.status}`);
  const base = a.workflow ? `actions/workflows/${encodeURIComponent(a.workflow)}/runs` : "actions/runs";
  const d = ghJsonOrThrow<{ total_count?: number; workflow_runs?: unknown[] }>("api", `repos/${REPO}/${base}?${query.join("&")}`);
  const runs = (d?.workflow_runs ?? []).map((run) =>
    pick(run, ["id", "name", "status", "conclusion", "head_branch", "head_sha", "created_at", "html_url"]),
  );
  const { kept, omitted } = fitItems(runs);
  const total = d?.total_count ?? runs.length;
  const note =
    omitted > 0
      ? `${omitted} of the ${runs.length} runs fetched are not shown to stay within the output budget; ask for a smaller limit.`
      : total > runs.length
        ? `Showing the newest ${runs.length} of ${total} matching runs; narrow with workflow, branch or status to reach older ones.`
        : undefined;
  return JSON.stringify({ limit, total, returned: kept.length, ...(note ? { note } : {}), runs: kept });
}

/** Steps listed per job before the rest are summarised; a matrix job can carry dozens. */
const MAX_STEPS_PER_JOB = 40;

/**
 * One run and its jobs, each with its steps and the names of those that failed.
 *
 * Two reads, because the run object does not carry its jobs. `failed_steps` is derived so
 * the answer to "what broke" does not depend on the step list surviving the cap.
 */
export function getWorkflowRun(a: z.infer<typeof GET_WORKFLOW_RUN_SCHEMA>): string {
  const run = ghJsonOrThrow<unknown>("api", `repos/${REPO}/actions/runs/${a.run_id}`);
  // Not `ghJsonPagesOrThrow`: each page of this listing is an object around the array.
  const listing = ghRead("api", `repos/${REPO}/actions/runs/${a.run_id}/jobs?per_page=100`, "--paginate");
  if (listing.code) mcpFail(listing.stderr || listing.stdout);
  const jobs = (splitConcatenatedJson(listing.stdout) as { jobs?: unknown[] }[])
    .flatMap((page) => page.jobs ?? [])
    .map((job) => {
      const steps = ((job as { steps?: unknown[] }).steps ?? []).map((s) => pick(s, ["name", "status", "conclusion"]));
      const failed = steps.filter((s) => s.conclusion === "failure").map((s) => s.name);
      return {
        ...pick(job, ["id", "name", "status", "conclusion"]),
        failed_steps: failed,
        steps: steps.slice(0, MAX_STEPS_PER_JOB),
        ...(steps.length > MAX_STEPS_PER_JOB
          ? { steps_note: `${steps.length - MAX_STEPS_PER_JOB} further steps not listed; failed_steps names the failing ones.` }
          : {}),
      };
    });
  // What a reader came for goes first, so a cut falls on it last. `sort` is stable:
  // within a rank GitHub's order holds, which is what lets `from` continue a listing.
  const rank = (job: { conclusion?: unknown }) =>
    job.conclusion === "failure" || job.conclusion === "timed_out" ? 0 : job.conclusion === "success" || job.conclusion === "skipped" ? 2 : 1;
  jobs.sort((x, y) => rank(x) - rank(y));
  const from = a.from ?? 1;
  let shown: { conclusion?: unknown; steps?: unknown; steps_note?: string }[] = jobs.slice(from - 1);
  // Steps are most of a job's size, so they go before any job does: the passed jobs'
  // first, then everyone's (`failed_steps` stays).
  let stripped = false;
  for (const lowestRank of [2, 0]) {
    if (fitItems(shown).omitted === 0) break;
    shown = shown.map((job) => {
      if (rank(job) < lowestRank) return job;
      const { steps: _steps, steps_note: _note, ...rest } = job;
      stripped = true;
      return rest;
    });
  }
  const { kept, omitted } = fitItems(shown);
  const notes = [
    ...(stripped ? ["`steps` were left out of some jobs to fit; `failed_steps` still names the failing ones."] : []),
    ...(omitted > 0 || from > 1 ? [`Showing ${kept.length} of ${jobs.length} jobs from number ${from}, failed ones first.`] : []),
    ...(omitted > 0 ? [`get_workflow_run(run_id: ${a.run_id}, from: ${from + kept.length}) reads the rest.`] : []),
  ];
  return JSON.stringify({
    ...pick(run, ["id", "name", "status", "conclusion", "head_branch", "head_sha", "created_at", "html_url"]),
    jobs: kept,
    ...(notes.length ? { note: notes.join(" ") } : {}),
  });
}

/** A job log longer than this many characters is saved to a file, and this much of it returned. */
const JOB_LOG_SAVE_OVER = 4_000;
const JOB_LOG_SHOWN = 3_000;

/**
 * The end of a job's log, which is where a failure is, with the way to read what precedes it.
 *
 * A log is cut from the FRONT (`write-a-tool.md` rule 3). The window is whole lines ending
 * at `end_line`, so the marker can name the exact `end_line` that continues backwards;
 * a character cut could not be addressed by an argument. A long log is also saved whole
 * (`lib/saved-output.ts`), its line numbers the same as these, and the window narrows.
 * The per-line timestamp GitHub prefixes is dropped: it is ~28 characters of every line and the run page has the times.
 * Not `ghJsonOrThrow`: the body is text.
 */
export function getJobLog(a: z.infer<typeof GET_JOB_LOG_SCHEMA>): string {
  // gh refuses output holding terminal escapes (bun/tsc colour) unless told to pass it; they are stripped below.
  const { code, stdout, stderr } = ghRead("api", "--allow-escape-sequences", `repos/${REPO}/actions/jobs/${a.job_id}/logs`);
  if (code) mcpFail(stderr || stdout);
  const lines = stdout
    .replace(/\x1b\[[0-?]*[ -/]*[@-~]/g, "")
    .split("\n")
    .map((line) => line.replace(/^\d{4}-\d\d-\d\dT[\d:.]+Z /, ""));
  const total = lines.length;
  const whole = lines.join("\n");
  const saved = whole.length > JOB_LOG_SAVE_OVER ? saveOutput("job-log", whole) : undefined;
  const budget = saved?.saved ? JOB_LOG_SHOWN : TOOL_OUTPUT_BUDGET;
  const end = Math.min(a.end_line ?? total, total);
  let used = 0;
  let start = end;
  while (start > 0) {
    const length = (lines[start - 1] ?? "").length + 1;
    if (used + length > budget && start < end) break;
    used += length;
    start -= 1;
  }
  // A single line past the budget is cut on its own: the window is never empty.
  const body = capText(lines.slice(start, end).join("\n"), budget, "tail").text;
  const header = `job ${a.job_id} log, lines ${start + 1}-${end} of ${total}`;
  const before =
    start > 0
      ? `\n[lines 1-${start} not shown; get_job_log(job_id: ${a.job_id}, end_line: ${start}) reads the part before this]`
      : "";
  const after = end < total ? `\n[lines ${end + 1}-${total} follow this window]` : "";
  const where = saved ? `\n[${savedNote(saved)}]` : "";
  return `${header}${before}${where}\n${body}${after}`;
}

export function getPrReviews(a: z.infer<typeof PR_CONTEXT_NUMBER_ARG_SCHEMA>): string {
  const d = readPullRequestOrThrow<{ reviews?: unknown[] }>(REPO, prContextNumber(a), "reviews");
  // `reactionGroups`, `includesCreatedEdit` and `authorAssociation` are dropped:
  // nothing an agent does with a review depends on them. Each body is capped on its
  // own, because a count of reviews says nothing about the size of one.
  const reviews = (d?.reviews ?? []).map((review) => {
    const kept = pick(review, ["author", "state", "submittedAt"]);
    const body = (review as { body?: unknown }).body;
    return { ...kept, body: typeof body === "string" ? capText(body, PER_ITEM_BUDGET).text : body };
  });
  // Whole reviews go, not a slice of the JSON: cutting the array mid-string
  // returns text that no longer parses. `omitted` is what stops "not shown" being
  // read as "not there".
  const { kept, omitted } = fitItems(reviews);
  return JSON.stringify({ total: reviews.length, omitted, reviews: kept });
}

/**
 * The inline comments a pull request's review carries.
 *
 * Not `pull-request.ts`'s read, and not a second spelling of it: this is a paginated
 * sub-resource (`pulls/<n>/comments`) — a list of review objects, projected down to
 * where each comment is and what it says. The pull request's own object does not carry
 * them, and its projection is what a caller names fields of rather than a list.
 */
export function listPrReviewComments(a: z.infer<typeof PR_CONTEXT_NUMBER_ARG_SCHEMA>): string {
  // Every page, and `?per_page=100` so that "every page" is one or two requests: the
  // cost of this read is the number of requests, not of comments, and the default 30
  // turns a 200-comment pull request into seven of them.
  const comments = ghJsonPagesOrThrow<unknown>(
    "api", `repos/${REPO}/pulls/${prContextNumber(a)}/comments?per_page=100`,
  );
  // The raw REST review comment carries about thirty fields, including a `user`
  // object of roughly a kilobyte to convey one login and a `diff_hunk` repeating
  // code the caller can read from the diff. What acting on a review comment needs
  // is where it is and what it says.
  const projected = comments.map((comment) => {
    const record = (typeof comment === "object" && comment !== null ? comment : {}) as Record<string, unknown>;
    const user = record.user as { login?: unknown } | undefined;
    const body = record.body;
    return {
      author: user?.login,
      path: record.path,
      line: record.line ?? record.original_line,
      in_reply_to: record.in_reply_to_id,
      body: typeof body === "string" ? capText(body, PER_ITEM_BUDGET).text : body,
    };
  });
  const { kept, omitted } = fitItems(projected);
  return JSON.stringify({ total: projected.length, omitted, comments: kept });
}

export function checkMergeReadiness(a: z.infer<typeof PR_CONTEXT_NUMBER_ARG_SCHEMA>): string {
  const num = prContextNumber(a);
  // A read that failed is a different fact from "there is no blocker" (#947), and the
  // answer the runner decides a turn's ending from is the LAST entry of this op: an
  // empty blocker list says the merge is ready, which is the opposite of "nobody could
  // tell". So the failure is recorded as its own entry before it reaches the agent as a
  // tool error, and the turn waits for a validation to read it again rather than
  // falling through to `finished` with a ball nobody holds.
  //
  // The reason is cut short because it is a `gh` message, which can be a whole stderr —
  // and this log is read back by `summarize-run.ts` on every run.
  let gathered: MergeInput;
  try {
    // The thread and the pull request, read once at this call (#1149): the verdict below is
    // over what the node says now, not over a snapshot taken when the tool was written.
    gathered = mergeInputOn(REPO, num, mcpFail);
  } catch (error) {
    const reason = error instanceof Error ? error.message : String(error);
    logOp("merge-readiness", {
      number: num,
      read: "failed",
      blockers: [],
      error: reason.slice(0, 200),
    });
    throw error;
  }
  const { standing, declared } = gathered;
  // As an agent: this is the answer a run is given, and it is the stricter one — the
  // machinery's exemptions are for the merges the machinery makes itself, not for a
  // report about somebody else's pull request.
  const readiness = decideMergeReadiness(standing, declared, "agent");

  // The answer, recorded where the runner can read it (#937).
  //
  // A reviewer that is told a required check has not landed reports that and stops, and
  // that fact is nowhere on the thread: `summarize-run.ts` reads the last entry of this
  // op to decide whether the turn ended waiting for a check rather than handing the node
  // back. The kinds only, not the details: the reader compares kinds, and the details are
  // already in this result for whoever asked.
  logOp("merge-readiness", {
    number: num,
    blockers: readiness.blockers.map((b) => b.kind),
  });

  // The pull request as the standing carried it, when it carried any: a standing that
  // could not read the pull request reports the blocker above and nothing here, rather
  // than an empty list that would read as "nothing is required".
  const read = standing.readable ? standing.mergeSignals : undefined;
  const pulled = read?.read === true ? read.signals : undefined;

  return JSON.stringify({
    number: num,
    ready: readiness.ready,
    blockers: readiness.blockers,
    ...stackedMergeFields(declared),
    // The branch protection this verdict came from, so a refusal is auditable rather
    // than an assertion: `required_checks` is what the ruleset currently demands, and the
    // entries under `checks` are the runs that answer for those names.
    //
    // `merge_state_status` used to be here — GitHub's raw word, out of an `evidence`
    // object no rule read. It is gone with the object (#1149): the standing carries the
    // verdict the word was translated into (`standing.mergeSignals`), not the word, and a
    // field re-derived from the verdict to keep a name in this answer would be a copy
    // pretending to be a read.
    ...(pulled === undefined
      ? {}
      : {
          required_checks: pulled.requiredChecks,
          checks: pulled.checks.map((c) => ({
            name: c.name,
            status: c.evidence?.status ?? "",
            conclusion: c.evidence?.conclusion ?? null,
          })),
        }),
    summary: readiness.ready
      ? "Ready to merge."
      : `Not mergeable:\n${formatBlockers(readiness.blockers)}`,
  });
}

/**
 * What a merge into a work branch did NOT check, said in the answer rather than
 * left to be inferred.
 *
 * `merge.policy`, `merge.governed_paths` and `merge.gates` describe the merge that
 * carries the work to the base branch, so a stacked merge skips all three. An
 * answer that only said `ready: true` would be indistinguishable from one where the
 * three were consulted and found nothing — and that difference is the whole reason
 * a stacked pull request can merge without a person. A run that later asks "why did
 * nothing stop this?" has this field to read.
 */
export function stackedMergeFields(declared: MergeDeclaration): {
  stacked_merge: boolean;
  stacked_merge_note?: string;
} {
  const stacked = declared.stackedMerge;
  if (!stacked) return { stacked_merge: false };
  // The tree, named: what this pull request delivers, which issue's branch it merges
  // into, and that branch. Those are the whole basis of the exemption, so a reader can
  // check it against the issues rather than take the word "stacked".
  return {
    stacked_merge: true,
    stacked_merge_note:
      `this pull request delivers #${stacked.deliveryIssue} and merges into ${stacked.baseRefName}, ` +
      `the branch #${stacked.baseBranchOwner} owns — an ancestor of #${stacked.deliveryIssue} in the ` +
      "tree. That makes this a checkpoint inside the tree, not the merge that delivers the work: " +
      "`merge.policy`, `merge.governed_paths` and `merge.gates` describe the delivery merge and were not " +
      `applied here. The pull request that carries ${stacked.baseRefName} to the base branch is judged on ` +
      "that aggregate instead.",
  };
}
