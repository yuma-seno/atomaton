/**
 * unfetched.ts — telling a job that stopped while fetching what it runs on from any
 * other job that did not finish.
 *
 * A job that did not finish has judged nothing, so what it leaves behind is never a
 * statement about the pull request. The cause is claimed only where the step it stopped
 * at is one of the shipped workflows' own fetches.
 */

/** A job of a workflow run, as far as this judgement reads one. */
export interface RunJob {
  readonly name: string;
  readonly conclusion: string | null;
  readonly steps: readonly { readonly name: string; readonly conclusion: string | null }[];
}

/** The shipped workflows name every checkout `Checkout …`; the other fetches are these. */
const FETCH_STEPS = new Set([
  "Restore Bun",
  "Setup Bun",
  "Restore Atoma CLI",
  "Install Atoma CLI",
  "Restore the environment extras' cache",
  "Receive the release's program, extracted from its asset",
  "Stop where the fetch for the update check did not finish",
]);

export function isFetchStep(name: string): boolean {
  return name.startsWith("Checkout ") || FETCH_STEPS.has(name);
}

const STOPPED = new Set(["failure", "cancelled", "timed_out"]);

const stopped = (conclusion: string | null): boolean => STOPPED.has(conclusion ?? "");

/** The fetch this job stopped at, in words; `undefined` when it stopped anywhere else, or nowhere. */
function fetchStopOf(job: RunJob): string | undefined {
  const step = job.steps.find((candidate) => stopped(candidate.conclusion));
  if (step === undefined || !isFetchStep(step.name)) return undefined;
  const how = step.conclusion === "failure" ? "failed" : "was cancelled";
  return `the \`${step.name}\` step of the \`${job.name}\` job ${how}`;
}

const unfetched = (stop: string, rerun: string): string =>
  `CI did not run. The fetch did not finish: ${stop}. ${rerun} is expected to fix it`;

/** Why this validation judged nothing, for a fetch a step reported itself. No full stop at the end. */
export function reportedStopWhy(stop: string): string {
  return unfetched(stop, "Re-running this validation");
}

/** Why the job named `job` of this validation did not finish. No full stop at the end. */
export function ownStopWhy(job: string, jobs: readonly RunJob[]): string | undefined {
  const found = jobs.find((candidate) => candidate.name === job);
  const stop = found && fetchStopOf(found);
  return stop === undefined ? undefined : unfetched(stop, "Re-running this validation");
}

/**
 * The job ahead of the verdict that left the definitions unjudged, from the two
 * `needs.<job>.result` words. A skipped `definitions` job is the ordinary pull request.
 */
export function unfinishedStage(machinery: string, definitions: string): { job: string; result: string } | undefined {
  if (machinery !== "" && machinery !== "success") return { job: "machinery", result: machinery };
  if (!["", "success", "skipped"].includes(definitions)) return { job: "definitions", result: definitions };
  return undefined;
}

/**
 * Why a CI run that did not pass says nothing about the work: every job that stopped,
 * stopped at a fetch. The verdict job failing because of the others is not counted.
 */
export function ciFetchStopWhy(jobs: readonly RunJob[], verdictJob: string): string | undefined {
  const stops = jobs
    .filter((job) => stopped(job.conclusion))
    .map((job) => ({ job, stop: fetchStopOf(job) }))
    .filter(({ job, stop }) => stop !== undefined || job.name !== verdictJob);
  const first = stops[0]?.stop;
  if (first === undefined || stops.some(({ stop }) => stop === undefined)) return undefined;
  return unfetched(first, "Re-running the failed jobs of the CI run, then this validation,");
}
