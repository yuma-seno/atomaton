/**
 * check-jobs.ts — the one list `checks` is made of.
 *
 * Every entry is a `domain/delivery/declared-jobs.ts` list entry. What an entry names
 * chooses a JOB, and the two kinds of job differ in one thing: where the pull request is.
 *
 * An entry that names no secret runs in the pull request's tree, executing the change
 * in place, with no secret slot in the job at all. An entry that names one runs in the
 * default branch's tree and reads the pull request at `$ATOMATON_PR_TREE`, so a relative
 * path in its commands is a file a person released rather than one the change wrote.
 *
 * The rule underneath is a sentence: **the list and the commands are the default
 * branch's; a pull request's tree is data.** A pull request cannot add a check, rename
 * one, or widen the secrets one receives, because the list it could edit is not the
 * list that runs. That is what makes an entry naming `secrets` safe anywhere in it.
 */
import type { DeclaredJob, DeclaredJobsResolution, DeclaredJobsRules } from "./declared-jobs.ts";
import { resolveDeclaredJobs } from "./declared-jobs.ts";
import { CHECK_JOB_RESERVED } from "./declared-secrets.ts";
import { resolveExtrasNames } from "./environment-extras.ts";
import { DEFAULT_CHECK_TIMEOUT_MINUTES } from "./wave-plan.ts";

/** What a check entry owns beyond the shared keys: the `environment.extras` it needs. */
export interface CheckExtras {
  readonly extras: readonly string[];
}

/**
 * The list of checks.
 *
 * Read from the default branch, always — the planning job checks that branch out and
 * nothing reads a pull request's copy — so an entry may name its own `secrets`, and the
 * job that takes it runs in the default branch's tree.
 */
export const CHECKS: DeclaredJobsRules<CheckExtras> = {
  where: "checks.jobs",
  secrets: CHECK_JOB_RESERVED,
  defaultTimeoutMinutes: DEFAULT_CHECK_TIMEOUT_MINUTES,
  waitedFor: true,
  extra: {
    keys: ["extras"],
    read: (entry, where, problems) => {
      const extras = resolveExtrasNames(entry.extras, where, problems);
      return extras === null ? null : { extras };
    },
  },
};

/**
 * The two jobs one check can become, and which entries land in which.
 *
 * Here rather than in the workflow file, where this was a `jq` split over the published
 * list. The rule is a fact about an entry — whether it named a secret decides which tree
 * its commands run in — and a workflow that re-derived it was a second copy of that fact
 * that could drift from `declared-secrets.ts`. The workflow now names each job's share
 * of a wave by the output it reads, and the split is decided once, here.
 */
export const CHECK_SPLITS = [
  /** The pull request's own tree, and no secret slots in the job at all. */
  { name: "uncredentialled", wants: (job: DeclaredJob) => job.secrets.length === 0 },
  /** The default branch's tree, and the secrets this one entry named. */
  { name: "credentialled", wants: (job: DeclaredJob) => job.secrets.length > 0 },
] as const;

/**
 * Every check this configuration declares.
 *
 * Takes the `checks` section rather than its list because both callers hold the section:
 * where the list sits inside it is this module's to know, and `your_workflow` sitting
 * beside it is `deliverable-integrity.ts`'s to judge.
 *
 * `keys` overrides the entry key set for a validator judging another release's tree --
 * see `DeclaredJobsRules.keys`.
 */
export function resolveChecks(
  section: unknown,
  keys?: readonly string[],
  defaultRunner?: readonly string[],
): DeclaredJobsResolution<CheckExtras> {
  const container = typeof section === "object" && section !== null ? (section as Record<string, unknown>) : {};
  return resolveDeclaredJobs(container.jobs, { ...CHECKS, keys, defaultRunner });
}

/**
 * Said when the list is empty, and only then.
 *
 * A project that declares nothing to verify a change with has a required check that
 * passes every pull request without looking at it, which is the shape this repository
 * keeps finding: cover that is not. A project that named `your_workflow` has its own
 * check and this one is not dispatched for it, so it is not surprising there.
 */
export const NO_CHECKS =
  "This check verified nothing: `checks.jobs` in .github/atomaton/config.yaml is empty, " +
  "so a pull request satisfying it has not been tested. Add the commands that check this project, " +
  "or point `checks.your_workflow` at a workflow of your own.";
