/**
 * standing.ts — standings for the tests of the scripts that judge one (#1122 群1).
 *
 * The facts these tests used to pass as step-output strings are the thread's now, so a
 * test has to say which thread it means. It says it by building a real
 * `ThreadStanding` — `domain/work/thread-standing.ts`'s fold over the reads this file
 * hands it — so a test cannot assert a judgement about a state the fold could not
 * produce. The readers are the adapters' own (`adapters/github/thread.ts`), for the same
 * reason: the tag vocabulary under test is the one the product reads.
 */
import { readers } from "../../../../../adapters/github/thread.ts";
import type {
  CheckStanding,
  MergeSignalsRead,
  RunLiveness,
  SiblingsRead,
  ThreadStanding,
} from "../../../../../domain/work/thread-standing.ts";
import type { IdentifiedComment } from "../../../../../domain/work/thread.ts";
import { readThreadStanding } from "../../../../../domain/work/thread-standing.ts";

/** One comment, as GitHub hands it over. */
export function comment(id: number, body: string, over: { human?: boolean } = {}): IdentifiedComment {
  return { id, body, isHuman: over.human ?? false };
}

/**
 * A thread whose newest word asks for a run, and nothing has taken it up.
 *
 * The machinery's own dispatch marker: `holder` reads `machine`, which is the half of
 * "a run is still coming" the thread can answer.
 */
export const ASKING: readonly IdentifiedComment[] = [comment(40, "<!-- atomaton:dispatch=reviewer -->\n\nReview this.")];

/** What this file's tests mean by "the thread says nothing in particular". */
export interface StandingOptions {
  comments?: readonly IdentifiedComment[];
  nodeClosed?: boolean;
  checks?: readonly CheckStanding[];
  runLiveness?: RunLiveness;
  siblings?: SiblingsRead;
  mergeSignals?: MergeSignalsRead;
}

/**
 * A standing over the reads named, made by the real fold.
 *
 * A read left out is a read the caller did not ask for — which is the same thing the
 * caller's own path says by not passing it to `threadStandingOn`.
 */
export function standingOf(options: StandingOptions = {}): ThreadStanding {
  const liveness = options.runLiveness;
  const siblings = options.siblings;
  const merge = options.mergeSignals;
  const checks = options.checks;
  const nodeClosed = options.nodeClosed;
  return readThreadStanding({
    readers,
    thread: () => options.comments ?? [],
    nodeClosed: () => nodeClosed ?? false,
    ...(checks === undefined ? {} : { checks: () => checks }),
    ...(liveness === undefined ? {} : { runLiveness: () => liveness }),
    ...(siblings === undefined ? {} : { siblings: () => siblings }),
    ...(merge === undefined ? {} : { mergeSignals: () => merge }),
  });
}

/** A run is queued or going for this node — the second half of "a dispatch is coming". */
export const RUN_COMING: RunLiveness = {
  source: "run-infrastructure",
  node: { read: true, live: true },
};

/** The listing answered, and nothing is running for this node. */
export const NO_RUN: RunLiveness = {
  source: "run-infrastructure",
  node: { read: true, live: false },
};

/** The listing could not be read — never the same answer as "nothing is running". */
export const RUN_UNREAD: RunLiveness = {
  source: "run-infrastructure",
  node: { read: false, why: "the listing was refused" },
};

/**
 * `n` children of this node are open, and whether a run was started on each — the park's
 * own signal (#1118, #1278).
 *
 * `launched` is what makes an open child the park: one nobody started is not work in
 * progress, so a test meaning "the parent is held" has to say a run was started on it.
 */
function openChildrenWith(n: number, launched: boolean): SiblingsRead {
  return {
    source: "issue-tree",
    read: true,
    children: Array.from({ length: n }, (_, index) => ({
      number: 100 + index,
      state: "open",
      launched,
      reported: false,
      merged: false,
    })),
    pullRequests: [],
  };
}

/** `n` children of this node are open, launched and unfinished: the parent is held. */
export const openChildren = (n: number): SiblingsRead => openChildrenWith(n, true);

/**
 * `n` children of this node are open and NOBODY started them — a later phase of a plan,
 * waiting for the phase before it.
 *
 * This is the shape a parent used to park on and now hands back from: nothing is coming for
 * these children, so the completion mention is what reaches a person (#1277).
 */
export const unlaunchedChildren = (n: number): SiblingsRead => openChildrenWith(n, false);

/**
 * `n` pull requests open against this node and no children — the shape `create_pr` parks
 * in on a leaf issue, where there is no sub-issue to count (#1145 review).
 */
export function openPullRequests(n: number): SiblingsRead {
  return {
    source: "issue-tree",
    read: true,
    children: [],
    pullRequests: Array.from({ length: n }, (_, index) => ({ number: 200 + index, state: "open", working: true })),
  };
}

/** The issue tree could not be read: nobody knows whether work is open under the node. */
export const SIBLINGS_UNREAD: SiblingsRead = {
  source: "issue-tree",
  read: false,
  why: "the links were refused",
};

/**
 * A pull request whose head still owes a required check.
 *
 * One workflow run is going on the head and one check stands for it, still pending — the
 * shape `domain/delivery/merge-readiness.ts` would name `checks-pending`.
 */
export const CHECKS_NOT_LANDED: MergeSignalsRead = {
  source: "merge-signals",
  read: true,
  signals: {
    verdict: "blocked",
    isOpen: true,
    isDraft: false,
    authoredByAgent: true,
    checks: [{ name: "test", standing: "pending" }],
    activeRuns: [{ name: "Validate PR", evidence: { status: "in_progress" } }],
    headStarted: true,
    validationInFlight: false,
    requiredChecks: ["test"],
    requiredChecksEnforceable: true,
    labels: [],
  },
};

/** The same pull request with its required check concluded green. */
export const CHECKS_LANDED: MergeSignalsRead = {
  source: "merge-signals",
  read: true,
  signals: {
    verdict: "clear",
    isOpen: true,
    isDraft: false,
    authoredByAgent: true,
    checks: [{ name: "test", standing: "passing" }],
    activeRuns: [],
    headStarted: true,
    validationInFlight: false,
    requiredChecks: ["test"],
    requiredChecksEnforceable: true,
    labels: [],
  },
};

/** A required check that concluded red: a decision to return, not a wait. */
export const CHECKS_FAILING: MergeSignalsRead = {
  source: "merge-signals",
  read: true,
  signals: {
    verdict: "blocked",
    isOpen: true,
    isDraft: false,
    authoredByAgent: true,
    checks: [{ name: "test", standing: "failing" }],
    activeRuns: [],
    headStarted: true,
    validationInFlight: false,
    requiredChecks: ["test"],
    requiredChecksEnforceable: true,
    labels: [],
  },
};

/** The pull request's own record could not be read. */
export const CHECKS_UNREAD: MergeSignalsRead = {
  source: "merge-signals",
  read: false,
  why: "the pull request could not be read",
};
