echo "reading the list of checks:      $PLAN_RESULT"
echo "Atomaton's own tool check:        $TOOLS_RESULT"
plans_degraded=0
if [ -n "$PLAN_DEGRADED" ]; then plans_degraded=1; fi
tools_degraded=0
if [ -n "$TOOLS_DEGRADED" ]; then tools_degraded=1; fi
echo "degraded plans:       $plans_degraded${PLAN_DEGRADED:+ ($PLAN_DEGRADED)}"
echo "degraded tool checks: $tools_degraded${TOOLS_DEGRADED:+ ($TOOLS_DEGRADED)}"
fail=0
for result in "$PLAN_RESULT" "$TOOLS_RESULT"; do
  case "$result" in
    success|skipped) ;;
    *) echo "::error::a check job reported '$result'"; fail=1 ;;
  esac
done
for slot in 1 2 3 4 5; do
  for kind in PLAIN SECRET; do
    name="W${slot}_${kind}_PLANNED"; planned="${!name}"
    name="W${slot}_${kind}_RESULT"; result="${!name}"
    echo "wave $slot ($kind): planned: $planned, reported: $result"
    if [ "$planned" != "true" ]; then
      case "$result" in
        skipped|success) ;;
        *) echo "::error::wave $slot ($kind) had nothing to run and reported '$result'"; fail=1 ;;
      esac
      continue
    fi
    if [ "$result" != "success" ]; then
      echo "::error::wave $slot ($kind) had checks to run and reported '$result'"
      fail=1
    fi
  done
done
exit "$fail"
