/**
 * declared-job.ts — the job a `domain/delivery/declared-jobs.ts` entry becomes.
 *
 * Two workflows build one from a matrix: `atomaton-check` for a check, `atomaton-deploy`
 * for a deployment. What they do with it differs — one judges a pull request, the
 * other ships — but the job itself is the same three things every time: it is named
 * after its entry, it runs on the machine that entry asked for, and it runs that
 * entry's commands with that entry's credentials and nobody else's.
 *
 * Written out twice, the third of those is the one that goes wrong quietly. A slot
 * keyed off the wrong expression hands a job a credential it did not declare, or
 * hands it none and fails somewhere further in; neither reads as a mistake in the
 * YAML. So the expressions are built here, once, from the same constants the
 * validator uses.
 */
import { type GeneratedWorkflowTypes as GWT } from "@github-actions-workflow-ts/lib";
import { DefinedJob, JobCondition } from "./base.ts";
import type { MachineryTree } from "./script-call.ts";
import { SECRET_NAMES_VAR, SECRET_SLOT_PREFIX, SECRET_SLOTS } from "../../domain/delivery/declared-secrets.ts";

/** The entry's commands, as JSON, for the loop below to run in order. */
export const COMMANDS_VAR = "ATOMATON_COMMANDS";

/**
 * Run the entry's commands in order, stopping at the first failure.
 *
 * `matrix.commands` rather than a script reading configuration: the list was already
 * decided by the planning job, from the tree that owns it, and reading it twice is
 * how the two answers come to disagree.
 *
 * One `bash -e` per element, whole. Each element travels as one line of JSON, because
 * splitting on the decoded text would cut a multi-line one apart. `-e` so that a line
 * in the middle of one still stops the job. `</dev/null` because a command reading
 * standard input would otherwise consume the elements the loop has yet to read.
 */
export const RUN_DECLARED_COMMANDS = [
  `echo "$${COMMANDS_VAR}" | jq -c ".[]" | while IFS= read -r element; do`,
  '  command=$(echo "$element" | jq -r .)',
  "  title=${command%%$'\\n'*}",
  '  echo "::group::$title"',
  '  if ! bash -e -c "$command" </dev/null; then',
  '    echo "::endgroup::"',
  '    echo "::error::${{ matrix.name }}: $title"',
  "    exit 1",
  "  fi",
  '  echo "::endgroup::"',
  "done",
  "",
].join("\n");

/**
 * The credentials this matrix entry declared, and no others.
 *
 * Each slot is keyed by a name the entry named, so a job is handed its own. An entry
 * naming fewer than the maximum leaves the rest empty, which is what an unset secret
 * looks like anyway. `renameSecretSlots()` puts the declared names back on before the
 * first command runs.
 */
export function matrixSecretEnv(): Record<string, string> {
  return {
    ...Object.fromEntries(
      Array.from({ length: SECRET_SLOTS }, (_, slot) => [
        `${SECRET_SLOT_PREFIX}${slot}`,
        `\${{ secrets[matrix.secrets[${slot}]] }}`,
      ]),
    ),
    [SECRET_NAMES_VAR]: "${{ toJSON(matrix.secrets) }}",
  };
}

/**
 * One GitHub job per entry a planning job published — one per wave slot.
 *
 * `fromJSON(matrix.runs_on)` always, so one label and a self-hosted runner's several
 * are consumed the same way -- see `domain/delivery/runner-label.ts`. The same is true
 * of `timeout-minutes`: it is the entry's own `timeout_minutes`, read from its matrix
 * entry, because one list can hold a two-minute lint and a forty-minute suite and a
 * number written here would be wrong for one of them.
 *
 * `if: … != '[]'`, because a matrix over an empty list is an error rather than an
 * empty job. A project that declared none of these publishes an empty list, so a wave
 * nobody put an entry in is skipped and the run is green.
 *
 * ## Why the `if:` is more than "not empty" once there are waves
 *
 * Waves run in order, so wave 2 `needs` wave 1 — but a SKIPPED dependency is not a
 * failed one, and GitHub skips a job whose `needs` skipped unless its condition says
 * otherwise. The first wave of a run is often empty (a selection need not include it),
 * and without saying so the second wave would be skipped behind it and a pull request
 * would go green having run nothing.
 *
 * So a wave after the first is `always() && !cancelled() && !failure() && <not empty>`:
 * `always()` is what makes the job evaluated at all rather than skipped on its
 * predecessor's result, `!failure()` is "no job before this one failed" — GitHub's own
 * aggregation over the chain, documented as "returns true if any ancestor job fails" —
 * and a wave that was not selected is `skipped`, which is not a failure, so it passes
 * through. `!cancelled()` keeps a cancelled run from starting more work.
 *
 * The per-prerequisite spelling (`needs.<job>.result == 'success' || …outputs.w<n> ==
 * '[]'`) said the same thing in a line per wave, and the line grew with the chain: one
 * of them reached 518 characters in `atomaton-deploy.yml`, came back from a YAML tool
 * folded at column 500, and was the invalid workflow behind #1328.
 *
 * `planJob` is the job itself, not its name. It was a name, and a name is a string
 * that nothing checks: a `needs:` entry naming nothing is not an error to GitHub,
 * it is a dependency that does not exist, so the matrix job would run immediately
 * and read `jobs` from a job that never ran. Taking the job is what makes the
 * typo a compile error, and it is the same argument `JobOutputRef` makes about
 * reading an output.
 */
export function matrixJob(
  jobName: string,
  planJob: DefinedJob<Record<string, string>>,
  options: {
    /**
     * Which of the planning job's outputs holds this matrix.
     *
     * One per wave slot, and `checks` publishes two per wave because it splits its
     * entries by whether they named a secret: the two jobs read `w1_uncredentialled` and
     * `w1_credentialled` from the same planning job.
     */
    readonly output: string;
    /**
     * The wave before this one, whose jobs this one waits for.
     *
     * Empty for the first wave, which waits for the planning job alone.
     */
    readonly after?: readonly DefinedJob<Record<string, string>>[];
    readonly failFast: boolean;
    readonly permissions: Readonly<Record<string, string>>;
    /** Where the job's machinery scripts come from; see `DefinedJobProps.machinery`. */
    readonly machinery?: MachineryTree;
    /** See `DefinedJobProps`. */
    readonly cacheMode?: "read";
  },
  steps: readonly unknown[],
): DefinedJob {
  const published = planJob.rawOutputs[options.output];
  if (published === undefined) {
    throw new Error(`${jobName}: the planning job ${planJob.name} publishes no \`${options.output}\` output`);
  }
  const after = options.after ?? [];
  let condition = JobCondition.isNot(published, "[]");
  // Only once there is something to chain: a first wave keeps the plain condition, and
  // with it the implicit `success()` GitHub applies — the planning job must have run.
  //
  // After that the condition is evaluated whatever the dependencies did, which is what
  // makes a skipped wave a pass and a failed one a stop. `!failure()` is then the
  // planning job's own result AND every wave before this one: `always()` switches the
  // implicit `success()` off, and a plan that failed publishes no matrices — so without
  // it the job would run against an empty output and fail on `fromJSON` instead of
  // skipping.
  if (after.length > 0) {
    condition = JobCondition.of("always() && !cancelled() && !failure()").and(condition);
  }

  return new DefinedJob(
    jobName,
    {
      // Named, because GitHub builds a matrix job's name from EVERY field of its
      // entry when it is not. Measured on the first run of this shape:
      //
      //   pull-request-checks (verify, ["ubuntu-latest"], bun run src/entrypoints/machinery/scan_…
      //
      // — truncated by the UI, and the one part a person needs is the entry's name,
      // which is buried among the commands and the runner. That name is also what a
      // failing job reports itself as, so it is the whole of what somebody sees when
      // they are looking for which one went wrong.
      name: `${jobName} (\${{ matrix.name }})`,
      needs: [planJob, ...after],
      if: condition,
      "runs-on": "${{ fromJSON(matrix.runs_on) }}" as unknown as string,
      "timeout-minutes": "${{ fromJSON(matrix.timeout_minutes) }}" as unknown as number,
      permissions: options.permissions,
      machinery: options.machinery,
      ...(options.cacheMode === undefined ? {} : { "cache-mode": options.cacheMode }),
      // Every matrix job runs a declared entry's commands, from the tree it checked out, as
      // this user: no store of kept answers for them to write (`gh-conditional.ts`).
      keptReads: false,
      strategy: {
        // No `max-parallel`: everything in a wave runs at the same time, and the batches
        // are the wave jobs' `needs` chain rather than one job's inner queue.
        "fail-fast": options.failFast,
        matrix: { include: `\${{ fromJSON(${published}) }}` },
      },
    },
    steps as never[],
  );
}
