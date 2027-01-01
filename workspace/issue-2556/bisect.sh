cd /home/runner/work/atomaton/atomaton
T=./src/entrypoints/machinery/resume-waiting-issue.test.ts
mapfile -t files < <(grep -E '^src/.*\.test\.ts:$' /tmp/atomaton-workspace/test-machinery.log | sed 's/:$//' | awk '/resume-waiting-issue.test.ts/{exit}{print "./"$0}')
fails() { ATOMATON_GH_CALLS_FILE= timeout 400 bun test "$@" $T 2>&1 | grep -q '^(fail) resume-waiting'; }
echo "before: ${#files[@]}"
fails "${files[@]}" || { echo "not reproduced with predecessors"; exit; }
while [ ${#files[@]} -gt 1 ]; do
  h=$(( ${#files[@]} / 2 )); a=("${files[@]:0:h}"); b=("${files[@]:h}")
  if fails "${a[@]}"; then files=("${a[@]}"); elif fails "${b[@]}"; then files=("${b[@]}"); else echo "needs both halves"; break; fi
  echo "-> ${#files[@]}"
done
printf '%s\n' "${files[@]}" | head
