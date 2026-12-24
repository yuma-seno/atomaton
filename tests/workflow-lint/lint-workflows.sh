#!/usr/bin/env bash
# Lints the generated workflows (dist/.github/workflows) with actionlint, then proves
# the linter still rejects a known-broken workflow. Run after `bun run synth`.
set -euo pipefail

ACTIONLINT_VERSION=1.7.12
here=$(cd "$(dirname "$0")" && pwd)
root=$(cd "$here/../.." && pwd)

if ! command -v actionlint >/dev/null 2>&1; then
  # Built from the pinned tag with the Go toolchain the runner image ships; no secret
  # or release-asset download is needed. Paths are under /tmp because $HOME is read-only.
  export GOPATH=${TMPDIR:-/tmp}/actionlint-gopath GOCACHE=${TMPDIR:-/tmp}/actionlint-gocache
  export GOBIN=${TMPDIR:-/tmp}/actionlint-bin
  go install "github.com/rhysd/actionlint/cmd/actionlint@v${ACTIONLINT_VERSION}"
  export PATH="$GOBIN:$PATH"
fi

# shellcheck and pyflakes are off: they judge the style of the embedded scripts, not
# whether GitHub accepts the workflow, which is what the release must guarantee.
flags=(-shellcheck= -pyflakes=)

actionlint "${flags[@]}" "$root"/dist/.github/workflows/*.yml

if actionlint "${flags[@]}" "$here/broken-cancelled-in-step-env.yml" >/dev/null; then
  echo "actionlint accepted the known-broken fixture; the check no longer protects releases" >&2
  exit 1
fi
echo "workflow lint: generated workflows pass; broken fixture is rejected"
