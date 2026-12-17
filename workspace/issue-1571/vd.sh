cd /home/runner/work/atomaton/atomaton
timeout 120 bun run src/entrypoints/machinery/validate-deliverable.ts --root . 2>&1 < /dev/null | tail -20
