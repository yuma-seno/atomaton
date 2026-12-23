# #2123 notes (engineer)
Edits done in work tree, NOT yet committed (commit_and_push hit GitHub rate limit 2026-12-23 00:44Z; shell MCP stopped answering after running the full test suite).
Files: src/workflows/actions/{setup-bun,base}.ts, src/workflows/atomaton-{check,deploy,update,validate-pr}.wac.ts, tests/contract/setup-bun.test.ts
If the tree was lost, redo:
- setup-bun.ts: BOUNDED={"timeout-minutes":1,"continue-on-error":true} on Restore Bun and Save Bun; Save if = Condition.is(restore.rawOutcome,"success").and(Condition.isNot(cache-hit,"true"));
  new step "Discard a partly restored Bun" before Setup Bun, if outcome != 'success', run `rm -f ~/.bun/bin/bun`.
- base.ts SCRIPT_JOB_TIMEOUT_MINUTES=10 + reason; replace literal 5 in check (x2) and deploy (x1); fix "five" comments in update/validate-pr.
- test: slice(at-3, at+2), assert discard step, bounds on restore/save, new save if.
setup-bun finding (v2 src/action.ts + measured with node on bun 1.4.2): truncated by 64KB..most -> SIGSEGV -> re-downloads (renameSync overwrites); truncated by <=4096 bytes still answers --revision -> reused as existing; non-executable file -> spawn EACCES. So it does not always replace; hence the delete step.
test.log: partial run (killed), no "(fail)" lines up to where it stopped; setup-bun contract test had not run yet.
