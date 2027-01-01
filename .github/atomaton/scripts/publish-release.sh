#!/usr/bin/env bash
#
# publish-release.sh — build the deliverable for a tag and publish it there.
#
# The second half of this project's own release, declared in `deploy.on_tag`.
# `tag-release.sh` is the first half and creates the tag this one runs off.
#
# ## Why the tag is the trigger
#
# Because `on_tag` is something this project ships, and shipping a thing you never
# use is how its defects stay invisible. Under the single script a tag was only ever
# an output, so the path that carries a tag into a deployment had no traffic on it at
# all — and the bug that made a machine-created tag unreachable sat there unnoticed.
#
# Now every release goes through it: the merge tags, the tag deploys. If that path
# breaks, the next release fails to publish rather than the failure waiting for
# somebody to go looking.
#
# It also makes a human tag mean something. Push `v1.2.3` at a commit on `main` and
# this runs, which is what an adopter reading `deploy.on_tag` would expect of it.
#
# ## Safe to run twice
#
# Deliberately, because the window between the tag and the release is recovered by
# re-running exactly this:
#
#     gh workflow run atomaton-deploy.yml --ref v1.2.3 -f target=publish
#
# It stops before building when the release already exists, so a re-run that was not
# needed costs a few seconds and changes nothing.
#
# ## Which tag, and why it is not `GITHUB_REF_NAME`
#
# The tag is the TREE this deployment checked out, and git is what says which one.
# The run's own ref is not it: `atomaton-deploy.yml` is always started at the default
# branch, with the branch or tag being deployed travelling as an input rather than as
# `--ref` — a dispatch AT a ref would run that ref's copy of the workflow file and of
# every script it calls, so the tree being deployed would decide what deploying means.
# Inside a tag deployment `GITHUB_REF_NAME` is therefore the default branch, and a tag
# name is nowhere in the environment: reading it here failed a release with "'main' is
# not a release tag" (#900). The recovery dispatch above checks the same tag out, so it
# answers the same way.
set -euo pipefail

TAG=$(git describe --tags --exact-match 2>/dev/null || true)
if [ -z "$TAG" ]; then
  echo "::error::the tree this deployment checked out is not at a tag, so there is no release to publish."
  exit 1
fi
if ! [[ "$TAG" =~ ^v[0-9]+\.[0-9]+\.[0-9]+(-[0-9A-Za-z.-]+)?$ ]]; then
  echo "::error::'$TAG' is not a release tag; expected v<semver>."
  exit 1
fi

# The workspace is the TAG's tree, so `package.json` here is what that tag declared.
# A mismatch means the tag was moved or was made by hand from somewhere else, and
# publishing it would put one version's name on another version's artifact.
VERSION=$(jq -r '.version // empty' package.json)
if [ "$TAG" != "v$VERSION" ]; then
  echo "::error::$TAG does not match this tree's package.json version ($VERSION); refusing to publish."
  exit 1
fi

if gh release view "$TAG" >/dev/null 2>&1; then
  echo "$TAG is already released; nothing to do."
  exit 0
fi
echo "$TAG has no release yet; building it."

bun install --frozen-lockfile

# Before the artifact is packaged and published, ask the servers it would ship
# what they advertise, and hold that against the guards and the names its
# configuration declares. A `tool_allowlist` pattern matching none of its server's
# tools, two `unprefixed` servers claiming one name, and a server that will not
# start are all invisible to a file check and all fatal to a run.
#
# Only the deploy job runs this script: on the default branch, against the `dist/`
# built there. It starts processes, and the line that decides whether a check may
# start processes is the source of the command text, not where the processes run.
# Where they run is nothing special: the `checks` job and `atomaton-tools` work in
# the pull request's own tree, and `tests/e2e` has been spawning `dist/`'s servers
# there since it was written. A check's commands do not come from the pull
# request: its config may name any `command` (`tools.servers` lets it), and
# running one of those would execute the change under review. So they are read
# from the default branch's `checks.jobs` list, which only the default branch can
# change, and an entry that names no secret reaches none -- its job has nowhere
# to put one.
#
# Below the early exit above, so it runs when a release is being CUT rather than on
# every tag. A tag that is already released rebuilds nothing and checks nothing,
# which is what makes a re-run cheap.
#
# It builds `dist/` itself, so `bun run synth` is not repeated here.
bash .github/atomaton/scripts/check-live-tools.sh

if [ ! -d dist/.github ]; then
  echo "::error::no dist/.github after the live tool check; nothing to package."
  exit 1
fi

# `zip` from inside dist/ so the archive holds `.github/...` and not
# `dist/.github/...`, and an adopter extracts it at their repository root.
# Naming `.github` explicitly is what includes it; a bare `zip -r .` would skip
# the dotfile entry.
#
# Deliberately a fixed asset name rather than one carrying the version: it is
# what makes `releases/latest/download/atomaton-delivery.zip` a stable URL, and the
# version is already carried by the release itself.
(cd dist && zip -qr ../atomaton-delivery.zip .github)
unzip -l atomaton-delivery.zip | tail -1

# Nothing above checked that the two halves agree, and the ORDER of the steps is not
# that check: the manifest and the archive are both taken from `dist/`, so a file the
# build stopped copying, a step that writes after the manifest, and a zip taken before
# the manifest was rewritten all survive to here with nothing saying so. This asserts
# the agreement instead of trusting it, and names what breaks it: a path the manifest
# lists and the archive lacks, a path the archive carries and the manifest does not, a
# manifest inside the archive that is not the one checked (a stale zip), an entry that
# is not UTF-8 text, an entry carrying a NUL, and an entry whose BYTES are not what
# `dist/` holds. That last one is the only check that looks at content, and it is what
# an asset taken from a different tree gets caught by: every path agrees, and the
# file that came back hard-wrapped, re-encoded or otherwise rewritten does not. Any of
# them fails the publish rather than being unpacked by an adopter.
#
# `git rev-parse --show-toplevel` rather than a count of `..`, for the reason
# check-live-tools.sh records: a path derived from where a file lives is a claim about
# the layout, and the checkout root is the same answer from anywhere inside it.
REPO_ROOT="$(git rev-parse --show-toplevel)"
bun "$REPO_ROOT/src/verify-release-archive.ts" \
  --tag "$TAG" \
  --manifest dist/.github/atomaton-release.json \
  --archive atomaton-delivery.zip \
  --dist dist

# A release asks to be adopted promptly by carrying the mark in its notes
# (`src/domain/machinery/release-mark.ts`). `release.yml`'s `adopt` input puts the
# trailer on the commit that declares the version. The commit that last changed the
# `version` line is that one; the last to touch `package.json` may be a dependency
# change. The deploy checkout is shallow, so the history is fetched first.
if [ "$(git rev-parse --is-shallow-repository)" = "true" ]; then
  git fetch --quiet --unshallow --tags origin
fi
BODY=""
DECLARED=$(git log -1 --format=%H -G'^[[:space:]]*"version"[[:space:]]*:' -- package.json)
if [ "$(git log -1 --format='%(trailers:key=Atomaton-Adopt,valueonly)' "$DECLARED")" = "true" ]; then
  BODY="$(bun -e 'import { ADOPT_MARK } from "./src/domain/machinery/release-mark.ts"; process.stdout.write(ADOPT_MARK)')"
  echo "$TAG is marked for prompt adoption."
fi

# What an adopter has to do by hand, which the generated notes cannot say. Only the
# first release after the file changed carries it.
UPGRADE_NOTES=docs/setup/upgrade-notes.md
PREVIOUS=$(git describe --tags --abbrev=0 --match 'v*' HEAD^ 2>/dev/null || true)
if [ -f "$UPGRADE_NOTES" ] && [ -n "$PREVIOUS" ] && ! git diff --quiet "$PREVIOUS" HEAD -- "$UPGRADE_NOTES"; then
  BODY="${BODY:+$BODY$'\n\n'}$(cat "$UPGRADE_NOTES")"
fi

# Beside `--generate-notes`, `--notes` is prepended to the generated ones.
NOTES=()
if [ -n "$BODY" ]; then
  NOTES=(--notes "$BODY")
fi

# `--verify-tag` rather than `--target`: the tag already exists and is what started
# this run, so creating it here would be a second place deciding which commit the
# release names. If it has gone, that is a fact worth failing on rather than
# quietly re-creating from whatever this workspace happens to be.
#
# Two deployments can publish one tag at once: a merge's deployment that finds the
# tag already on its commits, and the tag's own. Both pass the check above, and the
# later one is refused (422, `Release.tag_name already exists`). That is a success
# when the release is published; `gh` deletes the loser's own draft. A draft alone is
# not one, and fails here.
if ! gh release create "$TAG" atomaton-delivery.zip \
  --title "$TAG" \
  --verify-tag \
  --generate-notes \
  "${NOTES[@]}"; then
  if [ "$(gh release view "$TAG" --json isDraft --jq .isDraft)" != "false" ]; then
    echo "::error::$TAG was not published."
    exit 1
  fi
  echo "$TAG was published by another run while this one was building; nothing left to do."
fi
