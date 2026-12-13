PLANNER="./.github/atomaton-runtime/scripts/plan-deploy.ts"
if [ ! -f "$PLANNER" ]; then
  echo "::warning::$PLANNER is not on the default branch yet, so nothing could be planned and nothing was deployed. This is expected once, on the upgrade that adds it."
  echo "w1=[]" >> "$GITHUB_OUTPUT"
  echo "w2=[]" >> "$GITHUB_OUTPUT"
  echo "w3=[]" >> "$GITHUB_OUTPUT"
  echo "w4=[]" >> "$GITHUB_OUTPUT"
  echo "w5=[]" >> "$GITHUB_OUTPUT"
  echo "wait_minutes=75" >> "$GITHUB_OUTPUT"
  exit 0
fi
bun run "./.github/atomaton-runtime/scripts/plan-deploy.ts" --ref "${ATOMATON_DEPLOY_REF}" --default-branch "${ATOMATON_DEFAULT_BRANCH}" --trigger "${ATOMATON_DEPLOY_TRIGGER}" --target "${ATOMATON_DEPLOY_TARGET_INPUT}" --repo "${ATOMATON_REPO}" --before "${ATOMATON_PUSH_BEFORE}" --after "${ATOMATON_PUSH_AFTER}"
if [ -z "$LEGACY_PROBE" ]; then
  echo "::warning::The planner on the default branch predates the wave outputs; its list was repacked as one wave, and the deployments run as the previous release ran them. This clears once the upgrade reaches the default branch."
  LEGACY_JOBS="$JOBS"
  if [ -z "$LEGACY_JOBS" ]; then
    LEGACY_JOBS='[]'
  fi
  echo "w1=$(printf '%s' "$LEGACY_JOBS" | jq -c 'map(. + {timeout_minutes: 60})')" >> "$GITHUB_OUTPUT"
  echo "w2=[]" >> "$GITHUB_OUTPUT"
  echo "w3=[]" >> "$GITHUB_OUTPUT"
  echo "w4=[]" >> "$GITHUB_OUTPUT"
  echo "w5=[]" >> "$GITHUB_OUTPUT"
  echo "wait_minutes=75" >> "$GITHUB_OUTPUT"
fi

