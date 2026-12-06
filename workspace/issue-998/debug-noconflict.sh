cd /home/runner/work/atomaton/atomaton
bun test ./src/entrypoints/machinery/reconcile-run-ending.test.ts 2>&1 | grep -B2 -A 12 "no conflict posts"
