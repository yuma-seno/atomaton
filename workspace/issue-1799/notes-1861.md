# #1861 notes
Shell hung (every bash call timed out, even `true`) after a `bun test` over src/domain/work src/entrypoints/machinery; reloaded env.
Implemented (committed on branch, NOT yet tested): 
- closed-target.ts dispatchUnconfirmedNotice: no notify/mention (dispatch.ts caller updated)
- patrol-turns.ts: exported strandedRetryFacts, restartFactsForAsk (cancelled flag)
- report-pre-claim-failure.ts: silent when restartDecision=restart; --cancelled arg
- manage-turn-labels.ts: --cancelled; reconciling with --ask passes retry facts
- workflows/runner/report.ts: pre-claim label step now act reconciling with ask/cancelled; comment step passes cancelled
- reconcile-run-ending.ts: watchEnding returns "handover"|"none"; failure+restart => no notice; main uses giving-back only for "handover"
TODO: run tsc + bun test (patrol, turn-labels, run-ending, pre-claim, manage-turn-labels, closed-target, dispatch tests, workflow contract/snapshot tests), fix failures, add tests per acceptance criteria, answer "runner: ending comment vs session save order" (report.ts: saveSessionStep is `always()` and listed AFTER post result comment steps; verify order), open PR to base atomaton/issue-1799 and mention #1818 resolved.
