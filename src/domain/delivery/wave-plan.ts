/**
 * wave-plan.ts — the batches one declared list runs in, and what a job waiting on them
 * has to allow.
 *
 * An entry in `checks.jobs` or in one of `deploy`'s lists carries a `wave`, and every
 * entry sharing one runs at the same time. It used to be one list run in order, so two
 * deployments that have nothing to do with each other waited for one another; a wave is
 * where a project says which of them do depend on each other. Waves run one after
 * another, so an entry in wave 2 sees what wave 1 shipped.
 *
 * ## The waves a list runs with are not the ones it declares
 *
 * A run selects part of the list — `on_demand` one target, `on_tag` the entries whose
 * pattern claims the tag, a pull request all of them — so wave 2 can be selected while
 * wave 1 is not. `wavePlan` packs the SELECTION again: the waves that survived are
 * renumbered from 1 and their order is kept, so the workflow's five slots are filled
 * from the front and an unselected wave is not a hole the run waits in. A gap in the
 * DECLARED list is a different thing and a fault: `declared-jobs.ts` reports it, because
 * a project that wrote wave 3 with no wave 2 meant something the run cannot honour.
 *
 * ## The ceiling belongs to whoever waits
 *
 * The validation's CI wait and the deploy's tag dispatch both wait on a whole plan, and
 * a ceiling shorter than the plan gives up while the thing it waits for is still
 * running — which reads afterwards as a failure with no defect behind it. So each
 * number is derived from the entries it waits for (`waitFor`), and a configuration the
 * answer cannot cover is refused (`waitProblem`). GitHub bounds one job at six hours and
 * nothing here can raise that, so the ceiling below is a fact about the platform rather
 * than a budget this project chose.
 */

/**
 * The waves a list may declare, and the number of matrix slots the shipped workflows
 * carry.
 *
 * Five because the slots are written out: a workflow cannot create a job per item of
 * data it does not have yet, so each slot is a job in the file, and a list wanting more
 * waves than there are slots would have entries no job ever reads. A `wave` above the
 * last slot is refused rather than silently ignored.
 */
export const WAVE_SLOTS = [1, 2, 3, 4, 5] as const;

/** How many waves a list may declare: one per slot above. */
export const WAVE_LIMIT = WAVE_SLOTS.length;

/** The most minutes one entry's job may be given. */
export const MAX_TIMEOUT_MINUTES = 360;

/** What an entry that names no `timeout_minutes` gets, by the list it is in. */
export const DEFAULT_CHECK_TIMEOUT_MINUTES = 30;
export const DEFAULT_DEPLOY_TIMEOUT_MINUTES = 60;

/**
 * What a waiter adds to the jobs' own timeouts.
 *
 * Two things it covers, both measured rather than guessed. A job's wall clock is its
 * `timeout-minutes` plus the minutes it waited for a runner: 34m18s against a 30-minute
 * ceiling on run 46879864483. And a dispatched run does its own planning before the
 * job that matters starts. Fifteen is what `dispatch-new-tags` already allowed over a
 * sixty-minute deployment, and it is what this keeps for both sides.
 *
 * Counted once PER WAVE, because a wave is a fresh set of jobs and each one may queue:
 * five waves of one thirty-minute entry are one hundred and fifty minutes of work plus
 * five queues, not one. The measurement is a single sample, so fifteen per wave is
 * deliberately generous against the four minutes it saw.
 */
export const WAVE_QUEUE_MINUTES = 15;

/**
 * The most a waiting job may be told to allow.
 *
 * GitHub's own ceiling for a job is six hours, so a wait longer than this cannot be
 * expressed at all: the job would be killed with the answer unwritten, which is worse
 * than a ceiling the configuration is checked against. What is left over the wait is
 * the waiter's own steps — a checkout, a script that writes one check run.
 */
export const WAIT_CEILING_MINUTES = 330;

/**
 * What a waiting job needs beyond the wait: its own checkouts, the verdict it writes,
 * the dispatch it makes.
 *
 * Also the margin over a validation's hold — the grace `domain/work/stale-lock.ts`
 * gives a node a validation is holding — because the hold ends when that job's last
 * step runs, not when the wait does.
 */
export const WAIT_MARGIN_MINUTES = 15;

/**
 * The plan output one wave slot's matrix is published under.
 *
 * Here rather than beside the publisher, because two generated workflows name it and a
 * workflow file may not import a module that touches the filesystem: the name is part of
 * the slot number's meaning, and this module is where that meaning lives.
 */
export function waveOutput(slot: number, split?: string): string {
  return split === undefined ? `w${slot}` : `w${slot}_${split}`;
}

/** One declared entry, as far as a plan cares: which wave, and how long it may take. */
export interface PlannedEntry {
  readonly wave: number;
  readonly timeoutMinutes: number;
}

/**
 * `selected`, grouped into waves, renumbered from 1 with the gaps closed.
 *
 * The order within a wave is the declared order, and the order of the waves is their
 * declared number: two runs selecting the same entries publish the same plan, so a
 * failure's job name means the same thing on the next run.
 */
export function wavePlan<T extends { readonly wave: number }>(selected: readonly T[]): readonly (readonly T[])[] {
  const waves = new Map<number, T[]>();
  for (const entry of selected) {
    const wave = waves.get(entry.wave);
    if (wave === undefined) waves.set(entry.wave, [entry]);
    else wave.push(entry);
  }
  return [...waves.keys()].sort((a, b) => a - b).map((wave) => waves.get(wave) as T[]);
}

/** How long the waves take one after another: each lasts as long as its slowest entry. */
export function waveMinutes(
  waves: ReadonlyArray<ReadonlyArray<{ readonly timeoutMinutes: number }>>,
): number {
  let total = 0;
  for (const wave of waves) {
    let longest = 0;
    for (const entry of wave) longest = Math.max(longest, entry.timeoutMinutes);
    total += longest;
  }
  return total;
}

/** A number of minutes, held to what one job can last. */
export function waitMinutes(totalMinutes: number): number {
  return Math.min(totalMinutes, WAIT_CEILING_MINUTES);
}

/**
 * What these waves cost a job waiting on them, before the ceiling.
 *
 * Each wave lasts as long as its slowest entry, and each one may wait for a runner before
 * it starts — hence a queue allowance per wave and not one for the plan. `at least one`
 * because a plan with no wave still has the planning job and the workflow's own work in
 * front of the answer, and a wait of nothing reports "no conclusion" on every run.
 */
export function planMinutes(waves: ReadonlyArray<ReadonlyArray<{ readonly timeoutMinutes: number }>>): number {
  return waveMinutes(waves) + WAVE_QUEUE_MINUTES * Math.max(waves.length, 1);
}

/** The wait for one list, as the job that waits on it reads it. */
export function waitFor(entries: readonly PlannedEntry[]): number {
  return waitMinutes(planMinutes(wavePlan(entries)));
}

/**
 * The wait a project that never raised a `timeout_minutes` needs: one default check, one
 * wave. What an unreadable configuration answers, and the number a validation's hold on
 * a node is measured from (`domain/work/stale-lock.ts`).
 */
export const DEFAULT_CHECK_WAIT_MINUTES = DEFAULT_CHECK_TIMEOUT_MINUTES + WAVE_QUEUE_MINUTES;

/** The same for a deployment list: one default deployment, one wave. */
export const DEFAULT_DEPLOY_WAIT_MINUTES = DEFAULT_DEPLOY_TIMEOUT_MINUTES + WAVE_QUEUE_MINUTES;

/**
 * How many polls a minute the tag dispatcher's wait makes: one read every ten seconds
 * (`adapters/github/workflow-runs.ts`). GitHub Actions expressions have no arithmetic,
 * so the attempts count is derived here and published as its own plan output rather
 * than computed in the workflow file — an expression like `wait_minutes * 6` fails the
 * whole workflow to parse (#1330).
 */
export const POLLS_PER_MINUTE = 6;

/** The poll budget, in attempts, for a wait of this many minutes. */
export function waitAttempts(totalMinutes: number): number {
  return totalMinutes * POLLS_PER_MINUTE;
}

/**
 * Why this plan cannot be waited for, or "" when it can.
 *
 * Reported rather than clamped where the caller can act on it: a wait that gives up
 * before the jobs it waits for writes a failing verdict for a check nobody has seen the
 * answer to, and the project that raised the timeout is the only thing that can fix it.
 */
export function waitProblem(entries: readonly PlannedEntry[]): string {
  const waves = wavePlan(entries);
  const work = waveMinutes(waves);
  const total = planMinutes(waves);
  if (total <= WAIT_CEILING_MINUTES) return "";
  return (
    `the entries add up to ${work} minute(s) of ` +
    `\`timeout_minutes\` one wave after another, plus ${WAVE_QUEUE_MINUTES} minute(s) of ` +
    `queue for each of the ${Math.max(waves.length, 1)} wave(s), and a job waiting on ` +
    `them cannot last longer than ${WAIT_CEILING_MINUTES}: GitHub stops a job at six ` +
    `hours, so a wait past that is killed with no answer written and the run reports a ` +
    `failure that no entry caused. Lower the timeouts, or move some entries into the ` +
    `same wave so they run at the same time.`
  );
}

/**
 * Why the declared waves are not 1..n, or "" when they are.
 *
 * A gap is a fault in the list rather than in the run: the entries in wave 3 would run
 * after wave 1 with nothing in between, which is what a project that meant "wave 2 still
 * to come" cannot have meant. The renumbering in `wavePlan` is about the SELECTION —
 * where a gap is ordinary — so it is deliberately not what judges this.
 */
export function waveGapProblem(waves: readonly number[]): string {
  const used = [...new Set(waves)].sort((a, b) => a - b);
  const missing = WAVE_SLOTS.slice(0, used.length).filter((wave) => !used.includes(wave));
  if (missing.length === 0) return "";
  return (
    `declares wave ${used.join(", wave ")} — wave ${missing.join(", ")} ` +
    `has no entry. Waves number from 1 with no gaps, because each one runs after the one ` +
    `before it, so a missing wave is a wait that nothing fills.`
  );
}
