#!/usr/bin/env bash
#
# bump-version.sh — bump `version` in package.json by patch, minor or major.
#
# Declared as `release.bump.command`; the release workflow passes the bump as $1
# and checks afterwards that only package.json changed. It prints nothing the
# caller relies on: tag-release.sh reads the merged file.
#
# A prerelease suffix is dropped by minor and major, and kept by patch, which moves
# the last segment (`0.3.0-rc.1` -> `0.3.0-rc.2`).
set -euo pipefail

BUMP="${1:-}"
FILE="package.json"

CURRENT=$(jq -r '.version // empty' "$FILE")
if [ -z "$CURRENT" ]; then
  echo "::error::$FILE declares no version; there is nothing to bump." >&2
  exit 1
fi

case "$BUMP" in
  patch)
    LAST="${CURRENT##*.}"
    [[ "$LAST" =~ ^[0-9]+$ ]] || { echo "::error::cannot bump the last segment of '${CURRENT}': it is not a number." >&2; exit 1; }
    NEW="${CURRENT%.*}.$(( LAST + 1 ))"
    ;;
  minor)
    MIDDLE="${CURRENT#*.}"; MIDDLE="${MIDDLE%%.*}"
    [[ "$MIDDLE" =~ ^[0-9]+$ ]] || { echo "::error::cannot bump the middle segment of '${CURRENT}': it is not a number." >&2; exit 1; }
    NEW="${CURRENT%%.*}.$(( MIDDLE + 1 )).0"
    ;;
  major)
    FIRST="${CURRENT%%.*}"
    [[ "$FIRST" =~ ^[0-9]+$ ]] || { echo "::error::cannot bump the first segment of '${CURRENT}': it is not a number." >&2; exit 1; }
    NEW="$(( FIRST + 1 )).0.0"
    ;;
  *)
    echo "::error::usage: bump-version.sh patch|minor|major (got '${BUMP}')." >&2
    exit 1
    ;;
esac

# Replace the one line rather than re-serialising, so nothing else in the file moves.
sed -i -E "0,/^(\s*\"version\"\s*:\s*)\"[^\"]*\"/s//\1\"${NEW}\"/" "$FILE"
[ "$(jq -r .version "$FILE")" = "$NEW" ] || { echo "::error::could not write version '${NEW}' to $FILE." >&2; exit 1; }
