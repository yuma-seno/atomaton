#2163: implementation done in the work tree; push refused by the API rate limit (2026-12-23 08:48Z).
If the tree is lost, redo:
- new src/domain/work/patrol-sweep.ts: rotatedForRun(items, runNumber) (start = floor(frac(run*0.618..)*n), wrap), visitUntil(items, deadline, now, visit) -> unreached count; plus patrol-sweep.test.ts
- patrol-turns.ts main(): deadline = start + ATOMATON_PATROL_BUDGET_MS ?? 15min; order = rotatedForRun(nodes, GITHUB_RUN_NUMBER ?? 0); visitUntil around the node loop; log "out of time: N open node(s) not reached, left for later runs."; closed strip + tally still run
- patrol-turns.test.ts: describe for #2163 at the end (order with/without run number, budget 0)
- atomaton-patrol.wac.ts patrol job "timeout-minutes": 20
Verified: typecheck, synth, patrol-sweep + patrol-turns + job-timeouts tests 137 pass. Full suite not run (shell hung).
