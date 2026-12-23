# engineer #2141
- Fix committed: thread.ts healedThread (used by readAskState/requestRead), node-lock.ts `answered`, patrol-turns.ts commentEntry + restartFacts raw list.
- NOT done: typecheck, tests run, new tests (node-lock.test.ts: claimed+answered => fresh; released wait: command is standing ask; patrol-turns.test.ts: unclaimed command after grace is restarted), then create_pr(reviewer).
- Shell hung after one command that ran `npx tsc ... ; bun test` (whole suite, 900s). Run tests in narrow sets with `timeout`.
- Check report-pre-claim-failure.ts ~line 175 askStanding on a shaped list lacking the ask.
