/**
 * publish-matrix.ts — hand a list of declared jobs to GitHub as wave matrices.
 *
 * Both planning scripts end the same way, and the shape of what they publish is a
 * contract with the generated workflow rather than a detail of either: the matrix
 * `include` entries have to carry exactly the fields `actions/declared-job.ts` reads
 * back out of `matrix.*`. Two copies of that would agree until one of them gained a
 * field.
 *
 * ## One output per wave slot, not one per list
 *
 * A workflow cannot open a job per item of data it does not have, so its wave jobs are
 * written out in the file and each one reads its own output. The selection is packed
 * again here (`domain/delivery/wave-plan.ts`): the waves that survived a run's selection
 * are renumbered from 1, so `w1` is the first wave this run has rather than a hole where
 * the first declared one used to be. Every slot is published, empty ones included — a
 * workflow reads a slot's output to decide whether to run it, and an absent output and
 * an empty matrix are not the same thing to `fromJSON`.
 */
import type { DeclaredJob } from "../../../domain/delivery/declared-jobs.ts";
import { runsOnOutput } from "../../../domain/delivery/runner-label.ts";
import { WAVE_SLOTS, waveOutput, wavePlan } from "../../../domain/delivery/wave-plan.ts";
import { writeStepOutput } from "./step-output.ts";

/**
 * A declared job, and optionally the tree it operates on.
 *
 * `ref` is a deployment's: a tag deployment selected by a merge still has to check
 * the TAG out, or the job ships the branch while reporting the tag's name. A check
 * has no such choice — it runs on the tree its arm already decided — so the field is
 * absent there rather than set to something meaningless.
 */
export type PublishableJob = { readonly job: DeclaredJob; readonly ref: string } | DeclaredJob;

function partsOf(entry: PublishableJob): { job: DeclaredJob; ref: string } {
  return "job" in entry ? entry : { job: entry, ref: "" };
}

/** One of the jobs a list's entries can become, and which of them belong to it. */
export interface WaveSplit {
  /** Appended to the output's name: `w1_<name>`. */
  readonly name: string;
  readonly wants: (job: DeclaredJob) => boolean;
}

export interface WaveMatrixOptions {
  /** What one entry is, for the line saying how many there were — "`deploy` job". */
  readonly what: string;
  /**
   * Said instead of the ordinary line when the list is empty, where empty is
   * surprising. Most lists are ordinarily empty and say nothing.
   */
  readonly warnWhenEmpty?: string;
  /**
   * The jobs an entry can become, when the list is split further by something the
   * workflow's own shape carries — `checks` splits on whether an entry named a secret.
   *
   * Absent means one matrix per wave. The published name says which is which, so the
   * workflow's job and this split are the same fact written once.
   */
  readonly splits?: readonly WaveSplit[];
}

/** Publish one matrix per wave slot, and say on the log what was published. */
export function publishWaves(entries: readonly PublishableJob[], options: WaveMatrixOptions): void {
  // The wave travels with the entry it came from: the plan is made over the jobs, and
  // what is published is the pairing `partsOf` made — a deployment's `ref` included.
  const planned = entries.map((entry) => {
    const parts = partsOf(entry);
    return { ...parts, wave: parts.job.wave };
  });
  const waves = wavePlan(planned);
  const splits = options.splits ?? [{ name: undefined, wants: () => true }];

  // Each entry carries everything its job needs: the name GitHub shows, the machine,
  // the commands, the secret names that job -- and only that job -- is handed, and the
  // budget the job's own `timeout-minutes` is read from.
  //
  // `runs_on` is JSON rather than a bare label so the consumer is always
  // `fromJSON(...)`, with no branch that behaves differently for one label than for
  // three. See `runsOnOutput`.
  const outputs: Record<string, string> = {};
  for (const slot of WAVE_SLOTS) {
    const inSlot = waves[slot - 1] ?? [];
    for (const split of splits) {
      outputs[waveOutput(slot, split.name)] = JSON.stringify(
        inSlot.filter((entry) => split.wants(entry.job)).map(({ job, ref }) => ({
          name: job.name,
          runs_on: runsOnOutput(job.runsOn),
          commands: job.commands,
          // Always an array, like `ref`: only a check entry can name extras, and a
          // deployment's matrix carries none.
          extras: "extras" in job ? job.extras : [],
          secrets: job.secrets,
          wave: job.wave,
          timeout_minutes: job.timeoutMinutes,
          // Always present, empty where the job has no say: a matrix whose entries carried
          // different key sets would make `matrix.ref` undefined for some of them, and an
          // undefined `ref` on `actions/checkout` is not the same as an absent one.
          ref,
        })),
      );
    }
  }

  // A planning script a person may run by hand, so the value also goes to stdout when
  // there is no step to hand it to.
  writeStepOutput(outputs, { stdout: true });

  if (planned.length === 0) {
    console.error(
      options.warnWhenEmpty ? `::warning::${options.warnWhenEmpty}` : `No ${options.what}s to run.`,
    );
    return;
  }
  // Waves, because that is what a person reads this for: which entries run together.
  const described = waves
    .map((wave, index) => `w${index + 1} [${wave.map((entry) => entry.job.name).join(", ")}]`)
    .join(", ");
  console.error(`${planned.length} ${options.what}(s) in ${waves.length} wave(s): ${described}`);
}
