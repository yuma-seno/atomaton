#!/usr/bin/env bash
# Lints the generated workflows (dist/.github/workflows) of the working directory with
# actionlint, then proves the linter still rejects a known-broken workflow. Run after
# `bun run synth`.
#
# In CI this file and its fixture are the default branch's and the working directory is
# the pull request's: only `dist/` is read from there.
set -euo pipefail

ACTIONLINT_VERSION=1.7.12
here=$(cd "$(dirname "$0")" && pwd)

# Built from the pinned tag with the Go toolchain the runner image ships; no secret or
# release-asset download is needed. A fresh directory, and never an actionlint from PATH:
# what ran earlier in the job could have left either one there.
tools=$(mktemp -d)
GOPATH=$tools/path GOCACHE=$tools/cache GOBIN=$tools/bin GOFLAGS=-modcacherw \
  go install "github.com/rhysd/actionlint/cmd/actionlint@v${ACTIONLINT_VERSION}"

# `-config-file`, or actionlint reads the linted project's `.github/actionlint.yaml`,
# which can ignore any finding. shellcheck and pyflakes are off: they judge the style of
# the embedded scripts, not whether GitHub accepts the workflow.
#
# `-ignore`: GitHub accepts a job's `cache-mode`, but this actionlint does not know the key,
# and so does not check its value either. Remove it once the pinned version knows the key.
actionlint=("$tools/bin/actionlint" -config-file /dev/null -shellcheck= -pyflakes=
  -ignore '^unexpected key "cache-mode" for "job" section')

"${actionlint[@]}" "$PWD"/dist/.github/workflows/*.yml

if found=$("${actionlint[@]}" "$here/broken-cancelled-in-step-env.yml" 2>&1) ||
  [[ $found != *'calling function "cancelled" is not allowed here'* ]]; then
  printf '%s\n' "$found" >&2
  echo "actionlint did not reject the known-broken fixture for its cancelled(); the check no longer protects releases" >&2
  exit 1
fi
rm -rf "$tools"
echo "workflow lint: generated workflows pass; broken fixture is rejected"
