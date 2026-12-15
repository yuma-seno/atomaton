# #1468 progress
Done+committed: update-atomaton.ts rewritten (no stacked), lib/definition-diff.ts(+test), deletions, pr-agent mode + on_update_conflict removed (config.ts, configs yaml, docs), tests updated, docs updated.
tsc --noEmit was clean before docs edits. Full `bun test` was started once but the shell hung (don't run it in background with `&`; run per-dir with timeout, e.g. `timeout 250 bun test ./tests/contract`).
Log of partial run: test.log (no failures seen up to notifyCiWaiting).
TODO: run tests per-dir; fix failures (esp. tests/contract docs/manual-update-route, config contract); `bun run synth` for sanity; then create_pr (reviewer="reviewer").
Not regenerating .github/atomaton-runtime (applied by release process).
