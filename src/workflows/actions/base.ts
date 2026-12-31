/**
 * base.ts — the typed building blocks every `.wac.ts` file composes workflows
 * from.
 *
 * One theme runs through all of them: in GitHub Actions, everything refers to
 * everything else by a string that nothing checks. `steps.foo.outputs.bar`,
 * `needs.foo.outputs.bar`, `needs: [foo]` — each is a name written twice, in two
 * files, with no error if the two stop agreeing. GitHub resolves an unknown
 * reference to the empty string, so the failure is not a broken workflow but a
 * green one that skipped the work.
 *
 * Each export closes one of those gaps by making the definition the only place
 * the name is written, and every use a TypeScript property:
 *
 *   - `TypedOutputsStep` — a step's own `$GITHUB_OUTPUT` values and `outcome`,
 *     as `.outputs` / `.rawOutputs` / `.outcome` / `.rawOutcome`.
 *   - `DefinedJob` — a job's `outputs:` map doubling as the reference surface,
 *     so `needs.<job>.outputs.<name>` cannot name an output the job lacks.
 *   - `startJob` / `JobChain` — the `needs:` graph derived from the order jobs
 *     are chained in, rather than restated as a list of job-name strings.
 *   - `CustomAction` — a typed `with:` for third-party actions outside the
 *     `@github-actions-workflow-ts/actions` registry. See its own comment for
 *     why it skips that package's semver-tag validation.
 */
import { NormalJob, ReusableWorkflowCallJob, Step } from "@github-actions-workflow-ts/lib";
import type { GeneratedWorkflowTypes as GWT } from "@github-actions-workflow-ts/lib";
import { endpointKey } from "../../domain/delivery/api-usage.ts";
import { GH_CALLS_FILE_ENV, ghCallLine } from "../../domain/record/gh-calls.ts";
import { GH_ETAG_DIR_ENV } from "../../adapters/github/gh-conditional.ts";
import { callsArtifactName } from "../../domain/record/metric-records.ts";
import { ref as recordGhCallsRef } from "../../entrypoints/machinery/record-gh-calls.ts";
import { scriptCommandWithArgs, WORKTREE_MACHINERY, type MachineryTree } from "./script-call.ts";

/**
 * The props a step accepts.
 *
 * `if:` accepts a `StepCondition` as well as the library's plain string, unlike
 * `DefinedJobProps.if`, which is a `JobCondition` and nothing else.
 *
 * The asymmetry is the point. A job-level `if:` reading `steps.` makes GitHub
 * refuse the whole file, so there the type has to be the only way in. A
 * step-level `if:` may read `steps.` freely, so a string is not a hazard — and
 * most step conditions here are `always()` or `inputs.type == 'issue'`, which
 * read no reference at all and gain nothing from being built. Where a step
 * condition does read a reference, `Condition` is available and typo-checked.
 */
export type StepBaseProps = Omit<GWT.Step, "if"> & { if?: StepCondition | string };

/**
 * Base for any step (plain `run:` script or `uses:` action) that wants
 * typo-checked, refactor-safe references to its own `$GITHUB_OUTPUT` values
 * from other steps -- each key in `outputNames` becomes a property on
 * `.outputs` resolving to `${{ steps.<id>.outputs.<name> }}` (for use as an
 * ordinary value, e.g. in `with:`/`env:`/`run:`) and on `.rawOutputs`
 * resolving to the bare `steps.<id>.outputs.<name>` (for composing `if:`
 * conditions -- GitHub Actions explicitly warns that partially wrapping an
 * `if:` expression in `${{ }}` and concatenating literal text around it
 * produces unpredictable results, so `if:` conditions must stay either fully
 * bare or fully `${{ }}`-wrapped, never mixed).
 */
export class TypedOutputsStep<TOutputs extends string = never> extends Step {
  readonly outputs: Record<TOutputs, string>;
  readonly rawOutputs: Record<TOutputs, StepOutputRef>;
  /**
   * This step's `outcome`, in the same two forms as its outputs.
   *
   * `outcome` is not a `$GITHUB_OUTPUT` value -- GitHub sets it -- but it is
   * referenced by step id exactly like one, so it belongs to the same problem
   * this class exists to solve. Seven `if:` conditions in `atomaton-runner.wac.ts`
   * spelled `steps.atoma.outcome` as a literal, which is the one thing renaming
   * a step id does not update.
   *
   * That failure is silent and total: GitHub resolves an unknown step reference
   * to the empty string, `'' == 'success'` is false, and the five steps guarded
   * that way -- the result comment, the run metadata, the saved session, the
   * dirty-worktree notice, the loop control -- simply do not run. The job stays
   * green, having done none of them.
   *
   * Empty when the step has no id, matching `outputs` above: an unidentified
   * step cannot be referenced at all, and an empty string in a condition is
   * visibly wrong where a plausible-looking `steps.undefined.outcome` is not.
   */
  readonly outcome: string;
  readonly rawOutcome: StepOutputRef;

  constructor(stepProps: StepBaseProps, outputNames: readonly TOutputs[] = []) {
    // `if:` is normalised here for the same reason `DefinedJob` does it: the
    // library types the field as `string | number | boolean`, and a `StepCondition`
    // is a class. A plain string passes through unchanged.
    const { if: condition, ...rest } = stepProps;
    super({ ...rest, ...(condition === undefined ? {} : { if: condition.toString() }) } as GWT.Step);
    this.outputs = {} as Record<TOutputs, string>;
    this.rawOutputs = {} as Record<TOutputs, StepOutputRef>;
    for (const name of outputNames) {
      const ref = this.id ? `steps.${this.id}.outputs.${name}` : "";
      this.outputs[name] = ref ? `\${{ ${ref} }}` : "";
      this.rawOutputs[name] = new StepOutputRef(ref);
    }
    this.rawOutcome = new StepOutputRef(this.id ? `steps.${this.id}.outcome` : "");
    this.outcome = this.id ? `\${{ steps.${this.id}.outcome }}` : "";
  }
}

/**
 * A reference GitHub resolves at run time.
 *
 * The text is what reaches the YAML; the type is what says WHERE the text may be
 * read. `steps.<id>.outputs.<name>` is resolved inside a job, so a job-level `if:`
 * cannot read it — and GitHub does not report that as a wrong answer, it refuses
 * the whole file with "Unrecognized named-value: 'steps'". See `Condition`.
 */
export abstract class Ref {
  constructor(private readonly text: string) {}

  toString(): string {
    return this.text;
  }
}

/** `steps.<id>.outputs.<name>` — a step's own output. Readable in a step's `if:` only. */
export class StepOutputRef extends Ref {}

/** `needs.<job>.outputs.<name>` — a job's published output. Readable in both. */
export class JobOutputRef extends Ref {}

/**
 * `needs.<job>.result` — a job's outcome, which GitHub sets rather than the job.
 *
 * Not a `$GITHUB_OUTPUT` value, but referenced by job name exactly like one, so it
 * belongs to the same problem `JobOutputRef` solves: `needs.deploy.result` spelled
 * as a literal is a name renaming the job does not update, and GitHub resolves an
 * unknown job reference to the empty string — `'' == 'success'` is false, and the
 * job guarded that way silently does not run.
 */
export class JobResultRef extends Ref {}

/** `github.event.<path>` — the event payload. Readable in both. */
export class EventRef extends Ref {}

/** What a JOB-level `if:` may read. */
export type JobRef = JobOutputRef | JobResultRef | EventRef;

/** What a STEP-level `if:` may read. */
export type StepRef = StepOutputRef | JobRef;

/**
 * A comparison value, as GitHub Actions writes it.
 *
 * A string is quoted and a boolean is not, and the difference is not cosmetic:
 * `github.event.pull_request.merged` is a boolean, so `== true` is the test and
 * `== 'true'` is always false — a condition that silently never fires. Taking
 * `string | boolean` here is what lets the caller write the value it means.
 */
function literal(value: string | boolean): string {
  return typeof value === "boolean" ? String(value) : `'${value}'`;
}

/**
 * A condition, and the context it is valid in.
 *
 * `R` is the set of references the condition reads, and it is what makes the
 * context check work. A job-level `if:` takes `JobCondition`; a step-level one
 * takes `StepCondition`. `JobRef` is a subset of `StepRef`, so a job condition is
 * valid in both places and a step condition is valid in one — which is exactly the
 * rule GitHub enforces, and the reason a `steps.` reference in a job-level `if:` is
 * now a compile error rather than a workflow file GitHub refuses to parse.
 *
 * `Condition<never>` reads nothing, so it is valid everywhere: that is what
 * `always()` and `of()` produce.
 */
export class Condition<R extends Ref = never> {
  /**
   * A phantom field, never assigned and erased at compile time.
   *
   * It exists so `R` is part of the class's structure: without it,
   * `Condition<EventRef>` and `Condition<StepRef>` would be structurally
   * identical and freely assignable to each other, which is the one thing this
   * type is here to prevent.
   */
  declare private readonly reads: R;

  protected constructor(private readonly text: string) {}

  toString(): string {
    return this.text;
  }

  /** `<ref> == <value>` — a string is quoted, a boolean is not. */
  static is<R extends Ref>(ref: R, value: string | boolean): Condition<R> {
    return new Condition(`${ref} == ${literal(value)}`);
  }

  /** `<ref> != <value>` — a string is quoted, a boolean is not. */
  static isNot<R extends Ref>(ref: R, value: string | boolean): Condition<R> {
    return new Condition(`${ref} != ${literal(value)}`);
  }

  /** `always()` — true whatever the dependencies did. */
  static always(): Condition<never> {
    return new Condition("always()");
  }

  /**
   * A condition from text this module cannot build.
   *
   * The escape hatch, and it is deliberately narrow: the text must read no
   * `steps.`, because a job-level `if:` cannot and GitHub refuses the file. The
   * check is at run time because the text is a string — which is the whole reason
   * the typed factories above exist.
   */
  static of(text: string): Condition<never> {
    if (/\bsteps\./.test(text)) {
      throw new Error(
        `Condition.of: ${JSON.stringify(text)} reads steps., which a job-level if: cannot. ` +
          "Build it from a JobOutputRef or an EventRef instead.",
      );
    }
    return new Condition(text);
  }

  /** Both, joined with `&&`. */
  and<R2 extends Ref>(other: Condition<R2>): Condition<R | R2> {
    return new Condition(`(${this.text}) && (${other.text})`);
  }

  /** Either, joined with `||`. */
  or<R2 extends Ref>(other: Condition<R2>): Condition<R | R2> {
    return new Condition(`(${this.text}) || (${other.text})`);
  }
}

/**
 * A condition on a job's `if:`. Cannot read `steps.`.
 *
 * A class rather than a type alias, so it is both the type a `DefinedJob` takes
 * and the value a call site builds with — `JobCondition.isNot(...)`. An alias
 * would have made every call site import `Condition` as well, which is the same
 * name written twice for no gain.
 *
 * It does NOT extend `Condition`, and that is deliberate. A subclass's static side
 * has to be assignable to its base's, and narrowing `is` from `Condition<R>` to
 * `JobCondition` is not — the base promises to return whatever `R` the caller
 * named, and this one always returns a job condition. Composition says the same
 * thing without the lie: this holds a `Condition<JobRef>` and narrows what may be
 * built, which is the whole of what it adds.
 */
export class JobCondition {
  private constructor(private readonly condition: Condition<JobRef>) {}

  toString(): string {
    return this.condition.toString();
  }

  /** `<ref> == <value>` — a string is quoted, a boolean is not. */
  static is<R extends JobRef>(ref: R, value: string | boolean): JobCondition {
    return new JobCondition(Condition.is(ref, value));
  }

  /** `<ref> != <value>` — a string is quoted, a boolean is not. */
  static isNot<R extends JobRef>(ref: R, value: string | boolean): JobCondition {
    return new JobCondition(Condition.isNot(ref, value));
  }

  /** `always()` — true whatever the dependencies did. */
  static always(): JobCondition {
    return new JobCondition(Condition.always());
  }

  /** A condition from text this module cannot build. Refuses `steps.`. */
  static of(text: string): JobCondition {
    return new JobCondition(Condition.of(text));
  }

  /**
   * A job condition from one built for a wider context.
   *
   * `Condition<EventRef>` is valid in both contexts — the event payload is readable
   * from a job's `if:` and from a step's — so narrowing it to a job condition is
   * sound. This is the one direction that is: a `Condition<StepRef>` may read
   * `steps.`, and there is deliberately no way to make a job condition from one.
   */
  static from(condition: Condition<EventRef>): JobCondition {
    return new JobCondition(condition);
  }

  /** Both, joined with `&&`. */
  and(other: JobCondition): JobCondition {
    return new JobCondition(this.condition.and(other.condition));
  }

  /** Either, joined with `||`. */
  or(other: JobCondition): JobCondition {
    return new JobCondition(this.condition.or(other.condition));
  }
}

/** A condition on a step's `if:`. May read `steps.` and `needs.`. */
export type StepCondition = Condition<StepRef>;

/**
 * A `NormalJob` whose `outputs:` map doubles as the single source of truth
 * for typo-checked, refactor-safe `needs.<job>.outputs.<name>` references --
 * the job-level counterpart to `TypedOutputsStep`'s
 * `steps.<id>.outputs.<name>`.
 *
 * Previously this required TWO hand-kept-in-sync declarations: the job's own
 * `outputs: {...}` object (defining what GitHub Actions actually exposes) AND
 * a separate `readonly outputNames = [...] as const` array (defining what TS
 * exposes as `.outputs.foo`) -- nothing enforced the two matched, so a
 * renamed/removed job output could silently desync from its typed accessor.
 * `DefinedJob` derives `.outputs`/`.rawOutputs` directly from
 * `Object.keys(jobProps.outputs)`, so there is exactly one place that lists
 * a job's outputs.
 *
 * Also accepts `steps` and `needs` directly in the constructor (in place of
 * trailing `.addSteps([...])`/`.needs([...])` calls) purely for readability
 * -- a job's full shape (props + dependencies + steps) is then visible in
 * one expression instead of split across a constructor call and chained
 * methods. `needs` is applied before `steps` (matching the order every
 * hand-written call site used before this class existed) so generated YAML
 * key order -- and therefore diffs -- stay stable.
 *
 * Same `.outputs` (`${{ }}`-wrapped, for `with:`/`env:`/`run:`) vs
 * `.rawOutputs` (bare, for `if:`) split as `TypedOutputsStep`, for the same
 * reason (GitHub Actions `if:` conditions must stay fully bare or fully
 * `${{ }}`-wrapped, never mixed).
 *
 * `.rawOutputs` is a `JobOutputRef` rather than a string, and that is the one
 * asymmetry with `TypedOutputsStep`. A step reference is only ever used in a
 * step-level `if:`, where `steps.` is correct and there is nothing to compose;
 * a job reference is what a `JobCondition` is built from, and the type is what
 * keeps a step reference out of one.
 */
/**
 * The props a `DefinedJob` accepts.
 *
 * Named rather than written out at each of the three places that take them
 * (`DefinedJob`, `JobChain.start`, `startJob`), because the one thing that differs
 * from the library's own `NormalJob` is `if:` — and a second spelling of that
 * difference is how the three would stop agreeing.
 */
export type DefinedJobProps<TOutputsMap extends Record<string, string>> = Omit<
  GWT.NormalJob,
  "outputs" | "if" | "needs"
> & {
  outputs?: TOutputsMap;
  /**
   * The job's access to the cache, enforced by GitHub on its token. `read` for a job that
   * runs a pull request's code (#2503); the library's type does not know the key yet.
   */
  "cache-mode"?: "read";
  /**
   * The job's condition.
   *
   * A `JobCondition`, and nothing else. It was `string | JobCondition`, and the
   * string half was the hole: a job-level `if:` cannot read `steps.`, and text
   * pasted in from a step is exactly how that happened. `JobCondition.of` is the
   * escape hatch for the conditions this module cannot build, and it refuses the
   * one thing that must not appear.
   */
  if?: JobCondition;
  /**
   * The jobs this one depends on.
   *
   * `DefinedJob`s, not names. A `needs:` entry that names nothing is not an error
   * to GitHub — it is a dependency that does not exist, so the job runs
   * immediately and reads empty outputs from a job that never ran. Taking the job
   * itself is what makes a typo a compile error, and it is the same argument
   * `JobOutputRef` makes about reading an output.
   */
  needs?: DefinedJob[];
  /**
   * Which tree the job's machinery scripts come from; see `MachineryTree`. It decides
   * where the closing `gh`-call record step finds its script, so a job that moved the
   * machinery out of its work tree says `EXPORTED_MACHINERY` here.
   */
  machinery?: MachineryTree;
  /**
   * How the job's closing `gh`-call record is kept; see `ghCallSteps`. `"artifact"`
   * unless said otherwise. `"data-branch"` is for a job that has `contents: write` and runs no
   * project command, and `tests/contract/gh-call-steps.test.ts` names every such job.
   */
  ghCalls?: GhCallKeeping;
  /**
   * Whether the job gets a store of kept REST answers (`ATOMATON_GH_ETAG_DIR`, see
   * `adapters/github/gh-conditional.ts`). True unless said otherwise. False for a job that
   * runs code from the checkout as the runner's user -- a check entry's commands, a
   * deployment -- because whoever can write the store chooses what a 304 hands back;
   * `tests/contract/gh-etag-dir.test.ts` holds the list.
   */
  keptReads?: boolean;
};

/**
 * The first step of every job: it stops a job on a machine that has already run one,
 * because what the earlier job's code left there -- processes, files, a changed tool --
 * cannot be cleared by a later job. It finds a runner that was set up wrong; it does not
 * stop an attacker, who can delete the file.
 *
 * The file is under `$HOME` because it has to outlive the job: a runner empties
 * `RUNNER_TEMP` between jobs, and `/tmp` does not survive a reboot that cleans nothing
 * else. `/var/tmp` is not there on every runner an entry's `runs_on` may name.
 */
export function refuseReusedRunnerStep(): Step {
  return new TypedOutputsStep({
    name: "Refuse a runner that has already run a job",
    shell: "bash",
    run: `marker="$HOME/.atomaton-runner-used"
if [ -e "$marker" ]; then
  echo "::error::This runner has already run an Atomaton job ($marker exists), so what that job left could reach this one."
  echo "::error::Use runners that are discarded after one job (a fresh container or VM for each). See docs/how-to/run-on-a-self-hosted-runner.md."
  exit 1
fi
: > "$marker"
`,
  });
}

/**
 * The second step of every job: it names the one file every process of the job -- the
 * steps, and the MCP tool servers an agent starts, which inherit the env file -- appends
 * its `gh` call counts to. It is a step and not a job-level `env:` because GitHub does
 * not offer the `runner` context there, and a workflow that uses it is refused at load
 * time with zero jobs (v0.45.21).
 *
 * With `keptReads`, it also makes the job's store of kept REST answers, `0700` and this
 * user's, and names it only when it made it: a directory already there was not made by
 * this job, and is not used.
 */
export function ghCallFileStep(keptReads = true): Step {
  const store = keptReads ? `${ghEtagStoreCommand()}\n` : "";
  return new TypedOutputsStep({
    name: "Name the file this job's gh calls are counted in",
    shell: "bash",
    run: `echo "${GH_CALLS_FILE_ENV}=\${RUNNER_TEMP}/gh-calls.jsonl" >> "$GITHUB_ENV"\n${store}`,
  });
}

/**
 * The shell line that makes a job's store of kept REST answers and names it. Under
 * `RUNNER_TEMP` and not a run directory a tool user may write: see `gh-conditional.ts`.
 */
export function ghEtagStoreCommand(): string {
  return `if mkdir -m 700 "\${RUNNER_TEMP}/gh-etag"; then echo "${GH_ETAG_DIR_ENV}=\${RUNNER_TEMP}/gh-etag" >> "$GITHUB_ENV"; fi`;
}

/**
 * The bash line that counts one `gh` call in the job's file, for a step that calls `gh`
 * from bash rather than through `adapters/github/gh.ts`, which counts its own. Put before
 * the call: a call that failed was still a request. `argv` stands for the call -- `:sha`
 * where the step has a variable -- and is keyed the way `gh.ts` keys a call. `|| true`, because
 * a measurement must not fail the step it measures, and a step's bash runs with `-e`.
 */
export function countGhCallLine(argv: readonly string[]): string {
  return `echo '${ghCallLine({ counts: { [endpointKey(argv)]: 1 } })}' >> "\${${GH_CALLS_FILE_ENV}:-/dev/null}" || true`;
}

/**
 * Where a job's `gh`-call record goes: committed to `atomaton-data` by the job itself,
 * or left as an artifact for patrol to collect.
 */
export type GhCallKeeping = "data-branch" | "artifact";

/**
 * The closing pair that keeps one `GhCallRecord` per job: sum the job's file and keep
 * it, then upload whatever the first step left as the artifact `gh-calls-<key>`.
 *
 * `data-branch` makes the first step commit the record to `atomaton-data` instead. It writes
 * the file before the push and removes it once the push lands, so a push the timeout below
 * ends still leaves the file to upload; after a push that landed there is nothing, and the
 * upload's `if-no-files-found: ignore` is what makes the second step a no-op then. Each artifact is one more thing patrol
 * has to list and download, so every job that may push, does.
 *
 * Both steps are `if: always()` -- a failed job spent its calls too -- and both
 * `continue-on-error`, because a measurement must not fail the job it measures.
 * Uploaded with `actions/upload-artifact` directly rather than `UploadArtifactAction`:
 * that class lives in `third-party.ts`, which imports this module.
 *
 * The key is `<run id>-<attempt>-<job>`, and `matrix` adds the entry's index: one job
 * id runs once per entry, and a second upload of the same name is refused. The pushed
 * path and the artifact name carry the same key, so whichever way a record went it is
 * one record. The collection reads artifacts by the `gh-calls-` prefix, so the longer name
 * costs it nothing.
 */
export function ghCallSteps(tree: MachineryTree, options: { matrix?: boolean; keep?: GhCallKeeping } = {}): Step[] {
  const index = options.matrix ? "${{ strategy.job-index }}" : undefined;
  const key = `\${{ github.run_id }}-\${{ github.run_attempt }}-\${{ github.job }}${index === undefined ? "" : `-${index}`}`;
  return [
    new TypedOutputsStep({
      name: "Total this job's gh calls",
      if: "always()",
      "continue-on-error": true,
      // A push that hangs must not eat the job's own timeout; the artifact step still runs.
      "timeout-minutes": 2,
      shell: "bash",
      // Network git takes its token from here, not from what the checkout persisted.
      ...(options.keep === "data-branch" ? { env: { GH_TOKEN: "${{ github.token }}" } } : {}),
      run: `${scriptCommandWithArgs(tree, recordGhCallsRef, {
        "out-dir": "\${RUNNER_TEMP}",
        index,
        push: options.keep === "data-branch" ? "true" : undefined,
      })}\n`,
    }),
    new TypedOutputsStep({
      name: "Keep this job's gh call record",
      if: "always()",
      "continue-on-error": true,
      uses: "actions/upload-artifact@v4",
      with: {
        name: callsArtifactName(key),
        path: "${{ runner.temp }}/gh-calls-${{ github.job }}.json",
        "if-no-files-found": "ignore",
        overwrite: true,
      },
    }),
  ];
}

/**
 * The bound a job that is one script long declares.
 *
 * A job that names no `timeout-minutes` runs under GitHub's default of six hours.
 * A step that then hangs — a network call with no timeout, a script waiting on
 * something that never answers — holds that job, and everything waiting behind it,
 * for six hours, and the only thing that ends it is the default finally firing.
 * For jobs that decide what happens next (the post-merge re-invocation, the
 * aggregation that starts the parent) the cost is the same as the hang: a
 * continuation that never arrives, with nothing saying so.
 *
 * These jobs are `checkout` + bun + one script, and they finish in seconds. This
 * value is not a budget they are expected to approach; it is the answer to "how
 * long before we call it dead", and the answer has to be small or it is not an
 * answer. A job with a real budget — the agent run, a validation that polls CI —
 * names its own, next to the reason.
 *
 * Ten rather than five because getting Bun onto the runner can itself be slow: a
 * cache restore and then a download once used up five and the job was cancelled
 * before its script started (#2123). The price is that a job that really hung is
 * noticed up to five minutes later.
 *
 * `tests/contract/job-timeouts.test.ts` refuses a generated job that declares
 * neither this nor `uses:`.
 */
export const SCRIPT_JOB_TIMEOUT_MINUTES = 10;

export class DefinedJob<TOutputsMap extends Record<string, string> = Record<never, string>> extends NormalJob {
  readonly outputs: Record<keyof TOutputsMap & string, string>;
  readonly rawOutputs: Record<keyof TOutputsMap & string, JobOutputRef>;
  /**
   * This job's `result`, as a reference a `JobCondition` can be built from.
   *
   * `needs.<job>.result` is `success` / `failure` / `cancelled` / `skipped`, and
   * GitHub sets it — but it is referenced by job name exactly like an output, so
   * it is the same hazard: a literal `needs.deploy.result` is a name renaming the
   * job does not update, and an unknown job reference resolves to the empty
   * string, which is not `success`.
   */
  readonly rawResult: JobResultRef;

  constructor(
    name: string,
    jobProps: DefinedJobProps<TOutputsMap>,
    steps: Step[] = [],
  ) {
    // `if:` is normalised here rather than at every call site, so a `JobCondition`
    // can be passed straight in and read as what it is. The library types the field
    // as `string | number | boolean`, which a class is not — and widening the
    // parameter is the one place that difference has to be reconciled.
    //
    // `needs:` is taken out for the same reason in the other direction: the library
    // wants names, and this class takes the jobs themselves. `this.needs()` is what
    // turns them back into names, from the jobs' own `name`.
    const { if: condition, needs: dependencies, machinery = WORKTREE_MACHINERY, ghCalls = "artifact", keptReads = true, ...rest } = jobProps;
    super(name, {
      ...rest,
      ...(condition === undefined ? {} : { if: condition.toString() }),
    } as GWT.NormalJob);
    if (dependencies && dependencies.length > 0) this.needs(dependencies);
    // Every job ends by recording its `gh` calls, so a job added later is counted
    // without anyone remembering to; `gh-call-steps.test.ts` holds the exceptions.
    if (steps.length > 0) this.addSteps([refuseReusedRunnerStep(), ghCallFileStep(keptReads), ...steps, ...ghCallSteps(machinery, { matrix: rest.strategy !== undefined, keep: ghCalls })]);

    this.outputs = {} as Record<keyof TOutputsMap & string, string>;
    this.rawOutputs = {} as Record<keyof TOutputsMap & string, JobOutputRef>;
    for (const key of Object.keys(jobProps.outputs ?? {}) as (keyof TOutputsMap & string)[]) {
      const ref = `needs.${name}.outputs.${key}`;
      this.outputs[key] = `\${{ ${ref} }}`;
      this.rawOutputs[key] = new JobOutputRef(ref);
    }
    this.rawResult = new JobResultRef(`needs.${name}.result`);
  }
}

/**
 * Express a "producer job -> consumer job -> ..." dependency as an actual
 * fluent chain of calls -- each link sits at the same indentation level,
 * reading top to bottom, instead of a named `const producerJob = ...` the
 * caller has to declare purely so it can be passed to the next job AND
 * separately remembered in `addJobs([...])`:
 *
 *   .addJobs(
 *     startJob("parse", { ...outputs: {...} }, [step1, step2])
 *       .then((parseJob) => dispatchToAtomaRunner(parseJob, "inherit"))
 *       .jobs(),
 *   )
 *
 * An EARLIER version of this expressed the same idea as a single function
 * call, `chainJob(name, props, steps, next)`, with `next` as a positional
 * argument -- that reads fine when `next` is a one-liner (as above), but
 * once `next` itself builds a whole multi-line job (see
 * atomaton-sub-issue-closed.wac.ts), it degenerates into a callback buried
 * inside another call's argument list -- nested callback-pyramid style, not
 * an actual chain. `.then(...)` fixes that: it's a real method call that
 * can be stacked one after another, each one visually independent.
 *
 * Each job still exists as a real value (GitHub Actions' own job graph
 * requires a stable reference to appear in both the `jobs:` map and any
 * `needs:`/output read -- no wrapper can remove that indirection, it's
 * inherent to the model, not a styling choice) -- it just lives only inside
 * `.then()`'s callback parameter scope instead of a caller-visible
 * top-level `const`.
 *
 * Only fits a genuinely LINEAR producer -> consumer chain, where each link
 * depends on exactly the one immediately before it. A real multi-hop DAG
 * (e.g. atomaton-pr-closed.wac.ts, where two downstream jobs each need both
 * their immediate predecessor AND its predecessor) still needs actual named
 * handles -- that's an honest reflection of a real graph, not something a
 * linear chain can flatten away.
 */
export class JobChain<TCurrent extends NormalJob | ReusableWorkflowCallJob> {
  private constructor(
    private readonly allJobs: readonly (NormalJob | ReusableWorkflowCallJob)[],
    /** The most recently added job/reusable-workflow-call in this chain. */
    readonly current: TCurrent,
  ) {}

  /** Start a chain with a freshly-defined job. */
  static start<TOutputsMap extends Record<string, string> = Record<never, string>>(
    name: string,
    jobProps: DefinedJobProps<TOutputsMap>,
    steps: Step[] = [],
  ): JobChain<DefinedJob<TOutputsMap>> {
    const job = new DefinedJob(name, jobProps, steps);
    return new JobChain([job], job);
  }

  /** Build the next link from the current one, without ever naming it. */
  then<TNext extends NormalJob | ReusableWorkflowCallJob>(next: (current: TCurrent) => TNext): JobChain<TNext> {
    const nextJob = next(this.current);
    return new JobChain([...this.allJobs, nextJob], nextJob);
  }

  /** Every job/reusable-workflow-call added so far, in order -- pass this straight to `.addJobs(...)`. */
  jobs(): (NormalJob | ReusableWorkflowCallJob)[] {
    return [...this.allJobs];
  }
}

/** Start a `JobChain` -- see `JobChain`'s own doc comment for the full rationale. */
export function startJob<TOutputsMap extends Record<string, string> = Record<never, string>>(
  name: string,
  jobProps: DefinedJobProps<TOutputsMap>,
  steps: Step[] = [],
): JobChain<DefinedJob<TOutputsMap>> {
  return JobChain.start(name, jobProps, steps);
}


/**
 * Typed wrapper for GitHub composite actions that aren't in the public
 * `@github-actions-workflow-ts/actions` registry (e.g. third-party actions
 * like `oven-sh/setup-bun`, see `third-party.ts`).
 *
 * Unlike that package's `BaseAction`, this does NOT attempt marketplace
 * semver-tag validation (that machinery assumes a public `owner/repo@vX`
 * action pinned to a released version; some third-party actions are pinned
 * to a branch like `@main`, not a semver tag). What it DOES give us,
 * matching the same idea as `BaseAction`:
 *   - A typed `with` object -- a typo'd or missing required input is a
 *     compile error.
 *   - A typed `outputs` object (via `TypedOutputsStep`) -- referencing a
 *     step's output elsewhere is typo-checked and refactor-safe.
 */
export abstract class CustomAction<
  TWith extends object,
  TOutputs extends string = never,
> extends TypedOutputsStep<TOutputs> {
  constructor(uses: string, props: StepBaseProps & { with: TWith }, outputNames: readonly TOutputs[] = []) {
    super({ ...props, uses, with: props.with as unknown as GWT.Env }, outputNames);
  }
}

