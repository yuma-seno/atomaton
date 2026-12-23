# #2125 engineer notes (run of 2026-12-23 ~00:4xZ)

State: implementation is DONE in the work tree but not pushed: commit_and_push hit
"API rate limit exceeded for installation"; the shell tool also hung (after a full
`bun run test` in the foreground -- do not run the full suite in one shell call).
If the tree is clean, re-apply:

1. src/workflows/runner/loop.ts
   - dispatchNextAgentStep if:
     `!cancelled() && ${loopControlStep.rawOutcome} == 'success' && ${turnEndingStep.rawOutputs.dispatch_to} != ''`
     (+ comment: label move refusal must not stop hand-off; loop control success required or the chain limit is unchecked)
   - armChecksWaitStep, loopLimitCommentStep if: prefix `!cancelled() && `
2. src/workflows/atomaton-runner.wac.ts: move "Write the metrics report" step (with its comment) to just
   before "Log the API quota (end of job)", add comment "after every step that starts somebody (#2125)".
3. src/workflows/atomaton-runner.test.ts: describe("starting the next agent") -- `!cancelled() && ` prefix on the
   three starters, dispatch requires loop-control success, label step has no continue-on-error, metrics step
   ordered after the three starters and "Wake the children held on this branch".

Verified: typecheck, synth, `bun test ./src/workflows ./tests/contract/generated-*.test.ts` = 142 pass 0 fail
(via delegate). Full suite NOT verified (leave to CI).
Deferred path checked by reading: dispatch.ts `defers` -> transient refusal => "deferred", exit 0, request stays for patrol.

PR: reviewer="reviewer", Japanese body; mention #1123 comment 4 / #1125 hard-fail decision is kept.
