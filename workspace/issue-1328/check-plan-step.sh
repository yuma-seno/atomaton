MACHINERY="."
SCRIPT="$MACHINERY/.github/atomaton-runtime/scripts/plan-checks.ts"
DEPLOYED=${SCRIPT#"$MACHINERY"/}
if [ ! -f "$SCRIPT" ]; then
  if [ -z "$PR_HEAD" ]; then
    echo "::error::no plan-checks.ts on the machinery root, and nothing names the pull request to measure this change against, so no check could be planned. Recover by dispatching this workflow with PR_HEAD set to the pull request's head commit."
    exit 1
  fi
  if ! git -C "$MACHINERY" fetch --no-tags origin "$PR_HEAD"; then
    echo "::error::no plan-checks.ts on the machinery root, and $PR_HEAD could not be fetched to measure whether this change carries it, so no check could be planned. Recover by dispatching this workflow again with PR_HEAD set to a commit this repository can fetch."
    exit 1
  fi
  if git -C "$MACHINERY" cat-file -e "FETCH_HEAD:$DEPLOYED" 2>/dev/null; then
    echo "degraded=no plan-checks.ts on the machinery root; this change carries it" >> "$GITHUB_OUTPUT"
    echo "::warning::no plan-checks.ts on the machinery root; this change carries it, so no check could be planned. The verdict counts this run as degraded."
    echo "w1_uncredentialled=[]" >> "$GITHUB_OUTPUT"
    echo "w1_credentialled=[]" >> "$GITHUB_OUTPUT"
    echo "w2_uncredentialled=[]" >> "$GITHUB_OUTPUT"
    echo "w2_credentialled=[]" >> "$GITHUB_OUTPUT"
    echo "w3_uncredentialled=[]" >> "$GITHUB_OUTPUT"
    echo "w3_credentialled=[]" >> "$GITHUB_OUTPUT"
    echo "w4_uncredentialled=[]" >> "$GITHUB_OUTPUT"
    echo "w4_credentialled=[]" >> "$GITHUB_OUTPUT"
    echo "w5_uncredentialled=[]" >> "$GITHUB_OUTPUT"
    echo "w5_credentialled=[]" >> "$GITHUB_OUTPUT"
    exit 0
  fi
  echo "::error::no plan-checks.ts on the machinery root, and $PR_HEAD does not carry $DEPLOYED either, so no check could be planned. Recover by deploying $DEPLOYED to the default branch ahead of this change."
  exit 1
fi
bun run "$SCRIPT"

if [ -z "$LEGACY_PROBE" ]; then
  echo "::warning::The planner on the default branch predates the wave outputs; its list was repacked into wave 1, split by whether an entry names a secret, and the checks run as the previous release ran them. This clears once the upgrade reaches the default branch."
  LEGACY_JOBS="$JOBS"
  if [ -z "$LEGACY_JOBS" ]; then
    LEGACY_JOBS='[]'
  fi
  echo "w1_uncredentialled=$(printf '%s' "$LEGACY_JOBS" | jq -c '[.[] | select((.secrets // []) | length == 0)] | map(. + {timeout_minutes: 30})')" >> "$GITHUB_OUTPUT"
  echo "w1_credentialled=$(printf '%s' "$LEGACY_JOBS" | jq -c '[.[] | select((.secrets // []) | length > 0)] | map(. + {timeout_minutes: 30})')" >> "$GITHUB_OUTPUT"
  echo "w2_uncredentialled=[]" >> "$GITHUB_OUTPUT"
  echo "w2_credentialled=[]" >> "$GITHUB_OUTPUT"
  echo "w3_uncredentialled=[]" >> "$GITHUB_OUTPUT"
  echo "w3_credentialled=[]" >> "$GITHUB_OUTPUT"
  echo "w4_uncredentialled=[]" >> "$GITHUB_OUTPUT"
  echo "w4_credentialled=[]" >> "$GITHUB_OUTPUT"
  echo "w5_uncredentialled=[]" >> "$GITHUB_OUTPUT"
  echo "w5_credentialled=[]" >> "$GITHUB_OUTPUT"
fi
