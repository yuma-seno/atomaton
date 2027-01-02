/**
 * atoma-cli.ts — the steps that put the `atoma` binary on a runner, and the
 * version they install by default.
 *
 * Two workflows need it now. `atomaton-runner` runs agents with it; `atomaton-validate-pr`
 * calls `atoma validate` on the agent definitions and tools file a pull request
 * would merge, so that a name resolving to nothing is a red check rather than a
 * failure on whoever triggers the next run. Both install it the same way, from one
 * place, because a second copy of a download-and-chmod is a second thing to fix
 * when a release asset is renamed.
 */
import { ActionsCheckoutV4 } from "@github-actions-workflow-ts/actions";
import type { Step } from "@github-actions-workflow-ts/lib";
import { Condition, TypedOutputsStep } from "./base.ts";
import { BOUNDED_CACHE_STEP, CACHE_LAYOUT_SCRIPT, CacheRestoreAction, CacheSaveAction } from "./cache.ts";

export { ATOMA_DEFAULT_VERSION } from "../../domain/machinery/atoma-pin.ts";

export const ATOMA_VERSION_DESC =
  "Atoma CLI version tag to install (e.g. v0.4.5). Use `source` to build from a checkout of yuma-seno/atoma@main.";

/**
 * Checkout for `atoma_version: source`, which builds the CLI from `main` instead
 * of downloading a release.
 *
 * Only the runner offers that: a workflow installing a fixed version never
 * reaches the `source` branch below, so it needs no checkout.
 */
export const checkoutAtomaSourceStep = new ActionsCheckoutV4({
  name: "Checkout Atoma source (for atoma_version: source)",
  if: "inputs.atoma_version == 'source'",
  with: { repository: "yuma-seno/atoma", path: "atoma-src", "persist-credentials": false },
});

const KEY_STEP_ID = "atoma-cache-key";
const RESTORE_STEP_ID = "atoma-cache-restore";

/** Where the restore puts a pinned release, and where a download leaves it for the save. */
const CACHED_PATH = "~/.atomaton/atoma-cli/atoma";

/**
 * Install the CLI at `version`, which is shell text: an input expression for a
 * workflow that takes one, or a literal tag for a workflow that pins it.
 *
 * The `source` branch is generated into both workflows even though only the runner
 * can select it. A literal version simply never matches it, and one script that
 * both workflows share cannot drift; two scripts differing by one branch can.
 *
 * ## A pinned release is downloaded once
 *
 * A runner on a slow link can fail to finish the download inside its limit, so a tag
 * is cached by `actions/cache`, the way `setup-bun.ts` caches Bun: bounded, a partly
 * restored file removed, saved straight after the install. `latest` and `source` get
 * an empty key and no cache, because what they name moves.
 *
 * `restoreOnly` is for a job that runs a pull request's code, whose files must not
 * reach a later run.
 *
 * Fresh instances per call, and the step ids are fixed, so a job includes these once.
 *
 * ## The download is asked for again, and `curl --retry` is not what does it
 *
 * GitHub's edge answers an asset download with a non-standard **618**, and it clears
 * by itself a few minutes later -- three runs failed on it before this was written
 * (#806). `--retry` alone does not help: it retries the status codes it knows
 * (408, 429, 500, 502, 503, 504) and 618 is not one of them. `--retry-all-errors`
 * does, but it retries everything, including a 404 from a tag or an asset that does
 * not exist -- which is the same answer every time, paid for in minutes of sleeping.
 *
 * So the loop below reads the status instead. A 4xx other than 408 and 429 is the
 * one answer no retry can change and it stops there; every other failure, 618 and a
 * connection that never completed (curl's `000`) included, is asked again.
 *
 * A status of 200 is not on its own an attempt that worked, which is why curl's exit
 * status is read too: a transfer that breaks after its response line leaves a
 * truncated file behind and exits 18. Taking the code alone would chmod that file,
 * and the step would die at `atoma --version` with an exec error naming nothing near
 * the download -- the same lost run #806 is about, reported worse than the single
 * `curl -fsSL` this replaced. An attempt is good only when curl exits 0 *and*
 * answered 200.
 *
 * What the retries can cost is bounded twice over, because attempts alone are not a
 * budget: each attempt may spend 20 seconds connecting and 120 in total, and there
 * are four of them, with 15s, 60s and 180s between them -- about twelve minutes at the
 * worst, and seconds in the ordinary case. The tightest job that installs this is
 * `atomaton-tools` at thirty minutes (`atomaton-check.wac.ts`), so exhausting the
 * retries still ends the step with its own message rather than a timed-out job.
 */
export function installAtomaCliSteps(
  version: string,
  { restoreOnly = false }: { readonly restoreOnly?: boolean } = {},
): Step[] {
  const key = new TypedOutputsStep<"key">(
    {
      name: "Key the Atoma CLI cache",
      id: KEY_STEP_ID,
      shell: "bash",
      run: [
        `VERSION="${version}"`,
        `key=""`,
        `if [ "$VERSION" != "latest" ] && [ "$VERSION" != "source" ]; then`,
        ...CACHE_LAYOUT_SCRIPT.map((line) => `  ${line}`),
        `  key="atoma-cli-$VERSION-$RUNNER_OS-$RUNNER_ARCH-$layout"`,
        `fi`,
        `echo "key=$key" >> "$GITHUB_OUTPUT"`,
        "",
      ].join("\n"),
    },
    ["key"],
  );
  const cached = { path: CACHED_PATH, key: key.outputs.key };
  const restore = new CacheRestoreAction({
    name: "Restore Atoma CLI",
    id: RESTORE_STEP_ID,
    if: `${key.rawOutputs.key} != ''`,
    ...BOUNDED_CACHE_STEP,
    with: cached,
  });
  const discard = new TypedOutputsStep({
    name: "Discard a partly restored Atoma CLI",
    if: Condition.isNot(restore.rawOutcome, "success"),
    shell: "bash",
    run: `rm -f ${CACHED_PATH}\n`,
  });
  // The file at the path is used only when the restore answered for it: a self-hosted
  // runner, or a pull request's code, may have left one there.
  const install = new TypedOutputsStep({
    name: "Install Atoma CLI",
    shell: "bash",
    env: { ATOMA_CACHE_HIT: restore.outputs["cache-hit"] },
    run: `VERSION="${version}"
CACHED=${CACHED_PATH}
if [ "$VERSION" = "source" ]; then
  echo "Building Atoma from source (atoma-src/) ..."
  cargo install --path atoma-src --force --locked
elif [ "$ATOMA_CACHE_HIT" = "true" ] && [ -s "$CACHED" ]; then
  echo "Installing Atoma \${VERSION} from the cache ..."
  sudo install -m 0755 "$CACHED" /usr/local/bin/atoma
else
  if [ "$VERSION" = "latest" ]; then
    URL="https://github.com/yuma-seno/atoma/releases/latest/download/atoma-linux-x86_64"
  else
    URL="https://github.com/yuma-seno/atoma/releases/download/\${VERSION}/atoma-linux-x86_64"
  fi
  echo "Downloading Atoma \${VERSION} ..."
  # Downloaded to a file this user owns and moved with sudo: a self-hosted runner is a
  # non-root user and /usr/local/bin is root's. Hosted runners have passwordless sudo too.
  TMP_ATOMA="$(mktemp)"
  waits=(15 60 180)
  attempt=1
  while :; do
    rc=0
    status=$(curl -sSL --connect-timeout 20 --max-time 120 -o "$TMP_ATOMA" -w '%{http_code}' "$URL") || rc=$?
    if [ "$rc" -eq 0 ] && [ "$status" = "200" ]; then
      break
    fi
    if [ "$rc" -eq 0 ]; then
      reason="$URL answered $status"
    else
      reason="curl exited $rc after answering $status"
    fi
    case "$status" in
      408|429) ;;
      4??)
        echo "::error::$reason, and no retry changes a $status."
        exit 1
        ;;
    esac
    if [ "$attempt" -gt \${#waits[@]} ]; then
      echo "::error::$reason on all $(( \${#waits[@]} + 1 )) attempts."
      exit 1
    fi
    wait=\${waits[$((attempt - 1))]}
    echo "::warning::$reason; retrying in \${wait}s."
    sleep "$wait"
    attempt=$((attempt + 1))
  done
  # install with mode 0755 rather than mv: mv keeps this user as owner and the 0600 mktemp
  # mode, and the tool servers run as other users that must be able to execute it.
  sudo install -m 0755 "$TMP_ATOMA" /usr/local/bin/atoma
  if [ "$VERSION" = "latest" ]; then
    rm -f "$TMP_ATOMA"
  else
    mkdir -p "$(dirname "$CACHED")"
    mv -f "$TMP_ATOMA" "$CACHED"
  fi
fi
atoma --version
`,
  });
  if (restoreOnly) return [key, restore, discard, install];
  // After `atoma --version` has passed, so a binary that does not run is never kept.
  const save = new CacheSaveAction({
    name: "Save Atoma CLI",
    if: Condition.is(restore.rawOutcome, "success").and(Condition.isNot(restore.rawOutputs["cache-hit"], "true")),
    ...BOUNDED_CACHE_STEP,
    with: cached,
  });
  return [key, restore, discard, install, save];
}
