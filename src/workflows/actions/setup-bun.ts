/**
 * setup-bun.ts — the steps that put Bun on a job's runner.
 *
 * ## Pinned
 *
 * Pinned, and not "latest", on purpose. `latest` makes every run resolve and
 * download the current release from the GitHub CDN before anything can start,
 * and when the CDN blips (HTTP 504, seen twice on 2026-11-08) every machinery
 * workflow fails with it -- entry, runs, deploy, PR close, the run watch. A
 * pin is cacheable, so one successful download serves the rest, and the version
 * moves only when somebody moves it here.
 *
 * ## Cached here, not by setup-bun
 *
 * `oven-sh/setup-bun` caches the binary itself, and that cache is unsafe across
 * runners whose directories are laid out differently. Its key is a hash of the
 * download URL (version, OS, CPU) and nothing else, and `@actions/cache` stores
 * `$HOME/.bun/bin/bun` as a path RELATIVE TO THE WORKSPACE. An entry saved on a
 * hosted runner (`/home/runner/work/<repo>/<repo>`) holds `../../../.bun/bin/bun`;
 * restored on a self-hosted runner whose workspace is `/actions-runner/_work/...`
 * it lands in `/actions-runner/.bun/bin/bun`, and setup-bun fails the step with
 * "Unable to locate executable file" instead of downloading. Every restore counts
 * as a use, so the entry never expires; it broke every self-hosted job until it was
 * deleted by hand. Reported upstream as oven-sh/setup-bun#198.
 *
 * So setup-bun's cache is off, and the binary is cached by `actions/cache` under a
 * key that carries what the entry depends on: the version, the OS and CPU (the
 * build), and a hash of `$HOME` and `$GITHUB_WORKSPACE` (where the relative path
 * puts the file). Two runners share an entry only when it restores to the same
 * place. setup-bun then finds the restored binary at the version asked for and
 * uses it without a download.
 *
 * ## Saved straight after the install
 *
 * On a miss the binary is saved by the step right after setup-bun, not by a post
 * step at the end of the job. A post-job save stores whatever is at the path when the
 * job ends, and many of these jobs go on to run code that is not the machinery's: a
 * pull request's declared checks, a project's deployment, an agent. Saving before any
 * of it runs means the entry is the file setup-bun installed and nothing else, and
 * an entry is never rewritten afterwards -- a key, once saved, is not saved again.
 * (setup-bun's own cache saved at the end of the job.)
 *
 * ## The cache is given a minute
 *
 * A slow cache service once held a restore for minutes and the job's own timeout
 * then cancelled it (#2123), so both cache steps are bounded and may fail: the
 * download is always there to fall back on. A restore that did not succeed is not
 * followed by a save, which would wait on the same service again.
 *
 * It may also leave a partial binary, which is deleted: setup-bun keeps whatever
 * answers `--revision` with the version asked for, as a binary cut short by a few
 * KB still does, and fails the step on one it cannot execute.
 */
import type { Step } from "@github-actions-workflow-ts/lib";
import { Condition, CustomAction, TypedOutputsStep } from "./base.ts";
import { CacheRestoreAction, CacheSaveAction } from "./cache.ts";

export const BUN_VERSION = "1.4.2";

/** Where setup-bun puts the binary: `join(homedir(), ".bun", "bin", "bun")` in its source. */
export const BUN_PATH = "~/.bun/bin/bun";

/**
 * The cache key for this runner. Bash, and portable to the runners a project's own
 * checks may name: macOS has `shasum` rather than `sha256sum`, and no `/proc/cpuinfo`.
 * The CPU part follows setup-bun's own choice between the AVX2 and baseline builds
 * on x64 Linux; elsewhere it is constant, which is right, because so is the build.
 */
export const BUN_CACHE_KEY_SCRIPT = [
  `if command -v sha256sum >/dev/null; then sum="sha256sum"; else sum="shasum -a 256"; fi`,
  `layout=$(printf '%s\\n%s\\n' "$HOME" "$GITHUB_WORKSPACE" | $sum | cut -c1-16)`,
  `if grep -qsw avx2 /proc/cpuinfo; then cpu=avx2; else cpu=baseline; fi`,
  `echo "key=bun-${BUN_VERSION}-$RUNNER_OS-$RUNNER_ARCH-$cpu-$layout" >> "$GITHUB_OUTPUT"`,
  "",
].join("\n");

const KEY_STEP_ID = "bun-cache-key";
const RESTORE_STEP_ID = "bun-cache-restore";

interface SetupBunInputs {
  "bun-version": string;
  "no-cache": boolean;
}

class SetupBunAction extends CustomAction<SetupBunInputs> {
  constructor() {
    super("oven-sh/setup-bun@v2", { name: "Setup Bun", with: { "bun-version": BUN_VERSION, "no-cache": true } });
  }
}

/** A step that hits this is a failed step, and the job goes on. */
const BOUNDED = { "timeout-minutes": 1, "continue-on-error": true };

/**
 * Key, restore, install, save on a miss. Fresh instances per call: a step belongs to
 * the job it is added to, and the step ids are fixed, so a job includes these once.
 */
export function setupBunSteps(): Step[] {
  const key = new TypedOutputsStep<"key">(
    { name: "Key the Bun cache to this runner", id: KEY_STEP_ID, shell: "bash", run: BUN_CACHE_KEY_SCRIPT },
    ["key"],
  );
  const cached = { path: BUN_PATH, key: key.outputs.key };
  const restore = new CacheRestoreAction({ name: "Restore Bun", id: RESTORE_STEP_ID, ...BOUNDED, with: cached });
  const discard = new TypedOutputsStep({
    name: "Discard a partly restored Bun",
    if: Condition.isNot(restore.rawOutcome, "success"),
    shell: "bash",
    run: `rm -f ${BUN_PATH}\n`,
  });
  const save = new CacheSaveAction({
    name: "Save Bun",
    if: Condition.is(restore.rawOutcome, "success").and(Condition.isNot(restore.rawOutputs["cache-hit"], "true")),
    ...BOUNDED,
    with: cached,
  });
  return [key, restore, discard, new SetupBunAction(), save];
}
