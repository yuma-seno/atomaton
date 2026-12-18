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
import { TypedOutputsStep } from "./base.ts";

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
  with: { repository: "yuma-seno/atoma", path: "atoma-src" },
});

/**
 * Install the CLI at `version`, which is shell text: an input expression for a
 * workflow that takes one, or a literal tag for a workflow that pins it.
 *
 * The `source` branch is generated into both workflows even though only the runner
 * can select it. A literal version simply never matches it, and one script that
 * both workflows share cannot drift; two scripts differing by one branch can.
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
export function installAtomaCliStep(version: string): TypedOutputsStep {
  return new TypedOutputsStep({
    name: "Install Atoma CLI",
    shell: "bash",
    run: `VERSION="${version}"
if [ "$VERSION" = "source" ]; then
  echo "Building Atoma from source (atoma-src/) ..."
  cargo install --path atoma-src --force --locked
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
  rm -f "$TMP_ATOMA"
fi
atoma --version
`,
  });
}
