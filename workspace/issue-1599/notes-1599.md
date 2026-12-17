#1599: implementation committed+pushed (all 4 fixes). Patrol tests passed (39/39) before shell hung.
Not yet run: bun run typecheck (passed once after patrol edits, before test edits), full `bun test` for src/domain, src/adapters, src/entrypoints/machinery, tests/contract (dispatch-scan.ts got new name dispatchWorkflowRetrying).
Run those (split by directory; bun run test hangs >5min in one call), then create_pr (reviewer="reviewer").
Shell hung after I ran `pkill -f "bun run"` — don't do that.
