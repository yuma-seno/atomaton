/**
 * wave-fallback.ts — what a plan step does when the planner on the default branch
 * predates the wave outputs.
 *
 * ## The gap this closes
 *
 * The wave jobs read `plan-deploy.outputs.w1` … `w5`, and the check side's
 * `w1_uncredentialled` … `w5_credentialled`. Those outputs are written by the planner,
 * and the plan job checks the planner out from the DEFAULT BRANCH while the workflow
 * file is the one the run is on. During an upgrade those are two different releases: a
 * pull request applying the release runs the new workflow against a default branch whose
 * planner still publishes the pre-wave list `jobs`. Nothing writes `w1`, the job output
 * is the empty string, and `fromJSON('')` fails the deploy job before it starts — so the
 * update pull request could never be green, here or in any adopter.
 *
 * `script-arrival.ts` covers the other half of the same upgrade: a planner that is not
 * there at all. A planner that IS there and is older is what this covers, and the step
 * cannot know which it has — so it asks the output file afterwards. A wave-capable
 * planner wrote a wave slot; one that did not wrote `jobs` instead.
 *
 * ## Repack, not degrade
 *
 * The pre-wave list becomes wave 1 and the slots after it are empty — what a wave-capable
 * planner computes for a list that never named a wave, since `wave` defaults to 1 — so
 * every entry the old planner selected still gets its job. The alternative — publishing
 * every slot empty and counting the run degraded — was rejected: it turns the update pull
 * request green by running NOTHING, and a repository applying the release would then have
 * its deployments and checks silently skipped until the next run, which is worse than the
 * failure it is meant to repair. The warning below is the one line that says why the plan
 * looks flat.
 *
 * One wave is not the arrangement the previous release's deploy job ran, though, and the
 * two lists were never shaped alike. The wave-free check job was `fail-fast: false` with no
 * `max-parallel`, so its entries already ran together; the wave-free deploy job was
 * `fail-fast: true` with `max-parallel: 1` — one deployment at a time, in declared
 * order, stopping at the first failure. A wave job is concurrent and `fail-fast: false`,
 * deliberately (`atomaton-deploy.wac.ts`'s header calls it the opposite of what the
 * single deployment job did), so a repacked deploy list runs its entries at the same
 * time in an order GitHub picks, and one failing does not cancel the others. That is the
 * wave design applied to a configuration that never named a wave rather than a defect in
 * it — but a project that depended on serial order has to declare waves to get it back,
 * and nothing here can restore a queue the old list never described. The deploy warning
 * says so, because the person reading it is diagnosing exactly that run.
 *
 * ## Why the probe reads `$GITHUB_OUTPUT` instead of `steps.<id>.outputs`
 *
 * A step cannot read its own outputs back: `${{ steps.plan.outputs.w1 }}` is resolved
 * before the step runs, so inside it the expression is empty and a fallback keyed on it
 * would fire on every run — including the new planner's, whose waves it would then
 * overwrite with the empty list. A SECOND step could read it, and v0.41's check workflow
 * had one for exactly this kind of split, but then every job output would have to be
 * `steps.repack.outputs.x || steps.plan.outputs.x`, five (and ten) copies of "whichever
 * step wrote it". The file the planner appends to holds the same values and is already
 * in the step's environment, so the fallback asks the file and no output wiring moves.
 *
 * ## What the pre-wave matrix does not carry
 *
 * `timeout_minutes`, because it did not have to: the job had one constant for every
 * entry, and the wave job now reads `fromJSON(matrix.timeout_minutes)`, which fails on a
 * missing key. Each repacked entry is given that old constant, and `wave` is left out
 * because no job reads it. `wait_minutes` is written too: it is new in the same release,
 * and `dispatch-new-tags`'s `timeout-minutes` reads it even when that job is skipped, so
 * an unwritten one fails the run at the expression rather than at a deployment.
 */

/** The output both pre-wave planners published: their one list. */
const LEGACY_OUTPUT = "jobs";

/** A `jq` program over the pre-wave list, for one output the wave jobs read. */
export interface WaveSlot {
  /** The step output, by the name the workflow's job reads it as. */
  readonly output: string;
  /**
   * What this slot holds when the list is repacked, as `jq` over it. Absent for a slot
   * the pre-wave planner never filled — there were no waves, so every slot after the
   * first is empty and the job reading it skips.
   */
  readonly repack?: string;
}

export interface WaveFallbackPolicy {
  /** The output a wave-capable planner writes; finding it means there is nothing to do. */
  readonly probe: string;
  /** Every output this publishes, in the order it writes them. */
  readonly slots: readonly WaveSlot[];
  /**
   * Outputs that are a constant either way — the wait budget, which has no legacy value
   * to derive it from and is read even by a job that will not run.
   */
  readonly fixed?: Readonly<Record<string, string>>;
  /** The output that records a fallback which could not repack, and what it holds. */
  readonly degraded?: { readonly output: string; readonly value: string };
  /** Said when the list was repacked, so a flat plan is not silent. */
  readonly repacked: string;
  /** Said when there was no list to repack at all, so nothing was planned. */
  readonly unrepackable: string;
}

/**
 * The `run:` lines a plan step appends to what its planner published.
 *
 * `jq` is the only thing here that reads JSON, and it is already a dependency of the
 * shipped workflows (the pre-wave check job split its list with it). A value that is not
 * an array — absent, the empty string, or anything else — is not repacked: it is
 * published as empty slots with a warning, which is the one case where nothing can run
 * and the step must still leave every output written.
 */
export function waveFallbackRun(policy: WaveFallbackPolicy): string {
  const append = (name: string, value: string): string => `echo "${name}=${value}" >> "$PLAN_OUTPUT"`;
  const repacked = policy.slots.map((slot) =>
    slot.repack === undefined
      ? append(slot.output, "[]")
      : append(slot.output, `$(printf '%s' "$LEGACY" | jq -c '${slot.repack}')`),
  );
  const fixed = Object.entries(policy.fixed ?? {}).map(([name, value]) => append(name, value));
  const degraded = policy.degraded === undefined ? [] : [append(policy.degraded.output, policy.degraded.value)];
  return [
    // The step's own output file. Outside a workflow it is unset, and the redirect to
    // `/dev/null` keeps a person running the step by hand from failing on it.
    'PLAN_OUTPUT="${GITHUB_OUTPUT:-/dev/null}"',
    `if ! grep -q "^${policy.probe}=" "$PLAN_OUTPUT"; then`,
    // The whole value: one `name=value` line per output, which is what
    // `lib/step-output.ts` writes, and `jobs` is one line of JSON. Any line of the same
    // name after it is ignored — a planner writes this output once.
    `  LEGACY="$(sed -n 's/^${LEGACY_OUTPUT}=//p' "$PLAN_OUTPUT" | head -n 1)"`,
    `  if printf '%s' "$LEGACY" | jq -e 'type == "array"' > /dev/null 2>&1; then`,
    indent(warning(policy.repacked)),
    ...[...repacked, ...fixed].map((line) => `    ${line}`),
    "  else",
    indent(warning(policy.unrepackable)),
    ...[...policy.slots.map((slot) => append(slot.output, "[]")), ...fixed, ...degraded].map(
      (line) => `    ${line}`,
    ),
    "  fi",
    "fi",
    "",
  ].join("\n");
}

/** The most of one message one chunk of a generated `echo` carries. */
const MESSAGE_COLUMNS = 180;

/**
 * One `echo "::warning::…"`, folded so that the YAML line it reaches stays short.
 *
 * The messages these carry are paragraphs — the deploy one explains what a repacked flat
 * plan changes about ordering — and one of them reached 355 characters, past the bound a
 * tool that round-trips a workflow folds at (#1328).
 *
 * The fold is `echo "…" "…"`: adjacent quoted strings are one ARGUMENT each, and `echo`
 * puts exactly one space between arguments — which is the space the word boundary had.
 * No chunk carries a trailing space of its own, because that is a second separator on top
 * of the one echo writes, and the message then prints with two spaces at every fold.
 */
function warning(text: string): string {
  const parts: string[] = [];
  let part = "";
  for (const word of text.split(" ")) {
    if (part !== "" && part.length + 1 + word.length > MESSAGE_COLUMNS) {
      parts.push(part);
      part = word;
    } else {
      part = part === "" ? word : `${part} ${word}`;
    }
  }
  parts.push(part);
  return parts
    .map((chunk, index) => `${index === 0 ? "echo " : "  "}"${index === 0 ? "::warning::" : ""}${chunk}"`)
    .join(" \\\n");
}

/** Four spaces, so a statement sits one level in from the `if` that holds it. */
function indent(statement: string): string {
  return statement
    .split("\n")
    .map((line) => `    ${line}`)
    .join("\n");
}
