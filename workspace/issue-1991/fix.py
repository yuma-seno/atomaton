def sub(p, old, new):
    s = open(p).read()
    assert s.count(old) == 1, (p, old)
    open(p, "w").write(s.replace(old, new))

p = "src/workflows/atomaton-validate-pr.wac.ts"
sub(p, '''      // The implicit `success()` stays: a verdict whose job failed is not merged.
      if: JobCondition.is(validateJob.rawOutputs.auto_merge, "true"),''', '''      // A status function is required. Without one GitHub adds `success()`, which is false
      // when ANY ancestor was skipped, and `definitions` is skipped on an ordinary pull
      // request. The result check keeps what `success()` was for: a verdict whose job
      // failed is not merged.
      if: JobCondition.of("!cancelled()")
        .and(JobCondition.is(validateJob.rawResult, "success"))
        .and(JobCondition.is(validateJob.rawOutputs.auto_merge, "true")),''')

p = "src/adapters/github/merge-signals.ts"
sub(p, '''  const mergeState = readPullRequest<{ mergeStateStatus?: string }>(repo, num, "mergeStateStatus");
  if''', '''  //
  // `UNKNOWN` on an open pull request is GitHub still computing, usually just after the
  // base moved; the request itself starts the computation, so it is asked again a few
  // times. A closed one stays `UNKNOWN`, so it is not waited for.
  const readMergeState = () => readPullRequest<{ mergeStateStatus?: string }>(repo, num, "mergeStateStatus");
  let mergeState = readMergeState();
  for (const delay of MERGE_STATE_RETRY_DELAY_MS) {
    if (view.state !== "OPEN" || !mergeState.known || mergeState.value.mergeStateStatus !== "UNKNOWN") break;
    Bun.sleepSync(delay);
    mergeState = readMergeState();
  }
  if''')
sub(p, '''/**
 * GitHub's `mergeStateStatus`, translated''', '''/** How long to wait between re-reads of a `mergeStateStatus` GitHub has not computed yet. */
const MERGE_STATE_RETRY_DELAY_MS: readonly number[] = [2_000, 4_000, 8_000];

/**
 * GitHub's `mergeStateStatus`, translated''')

p = "tests/contract/auto-merge-job.test.ts"
sub(p, '''    // No status function: a `validate` that failed is not merged.
    expect(job.if).toBe("needs.validate.outputs.auto_merge == 'true'");''', '''    // `!cancelled()` so a skipped `definitions` does not skip this job; the result check
    // so a `validate` that failed is not merged.
    expect(job.if).toBe(
      "((!cancelled()) && (needs.validate.result == 'success')) && (needs.validate.outputs.auto_merge == 'true')",
    );''')
s = open(p).read()
s += '''
/**
 * A job with no status function in its `if:` gets `success()`, which is false when any
 * ancestor was skipped -- also one behind a `needs` that itself ran past the skip.
 */
describe("a job behind one that runs past a skipped ancestor", () => {
  const STATUS = /\\b(always|cancelled|failure|success)\\(\\)/;

  test("says which results it accepts, in every workflow", () => {
    const skipped = readdirSync(DIR)
      .filter((file) => file.endsWith(".yml"))
      .flatMap((file) => {
        const jobs: Record<string, Job> = load(file).jobs;
        const needs = (name: string): string[] => [jobs[name]?.needs ?? []].flat();
        const ancestors = (name: string): string[] => needs(name).flatMap((n) => [n, ...ancestors(n)]);
        const hasStatus = (name: string): boolean => STATUS.test(String(jobs[name]?.if ?? ""));
        const runsPastASkip = (name: string): boolean =>
          hasStatus(name) && ancestors(name).some((a) => jobs[a]?.if !== undefined);
        return Object.keys(jobs)
          .filter((name) => !hasStatus(name) && ancestors(name).some(runsPastASkip))
          .map((name) => `${file}: ${name}`);
      });
    expect(skipped).toEqual([]);
  });
});
'''
open(p, "w").write(s)

p = "src/adapters/github/merge-signals.test.ts"
sub(p, '''  /**
   * Which merge the three merge-time checks describe.''', '''  /** The reads with `mergeStateStatus` answered by `states`, and how often it was asked. */
  function gatherWithMergeStates(states: unknown[]): { verdict: string | undefined; reads: number } {
    const { configDir, log, cleanUp } = fixture();
    try {
      const answer = gather(
        [
          { match: ["pr", "view", "7", "isDraft,author"], stdout: JSON.stringify(PR_VIEW) },
          ...states,
          ...REST_OF_THE_READS.filter((rule) => !rule.match.includes("mergeStateStatus")),
        ],
        { ATOMATON_MACHINERY_ROOT: configDir, FAKE_GH_LOG: log },
      );
      const reads = readFileSync(log, "utf8").split("\\n").filter((line) => line.includes('"mergeStateStatus"')).length;
      return { verdict: answer.verdict, reads };
    } finally {
      cleanUp();
    }
  }

  const MERGE_STATE = ["pr", "view", "7", "mergeStateStatus"];
  const answering = (mergeStateStatus: string) => JSON.stringify({ mergeStateStatus });

  test("an UNKNOWN that GitHub then computes is judged on the computed answer", () => {
    const answer = gatherWithMergeStates([
      { match: MERGE_STATE, attempt: 1, stdout: answering("UNKNOWN") },
      { match: MERGE_STATE, stdout: answering("CLEAN") },
    ]);
    expect(answer).toEqual({ verdict: "clean", reads: 2 });
  }, 30_000);

  test("an UNKNOWN that stays is given up on after a bounded number of reads", () => {
    const answer = gatherWithMergeStates([{ match: MERGE_STATE, stdout: answering("UNKNOWN") }]);
    expect(answer).toEqual({ verdict: "unknown", reads: 4 });
  }, 60_000);

  /**
   * Which merge the three merge-time checks describe.''')
