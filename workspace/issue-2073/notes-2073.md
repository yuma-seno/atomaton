# #2073 notes (engineer)
- WIP committed; NOTHING has been run yet (no typecheck, no tests). The shell tool hung (even `echo`) after a `tsc && bun test` call timed out.
- Next: typecheck + tests (run tests per file / in small groups, with `timeout`), fix, then create_pr(reviewer="reviewer"), body in Japanese.
- New test file src/adapters/actions/dispatch-working-children.test.ts was written by a delegate that timed out: review it.
- Say in PR: held (base-sync-hold) children don't count as working; person-started children don't count (#1283);
  /resume exempted via resumedByPerson; own-issue hand-off/reload exempt; .github/atomaton/prompt-template.md edited (may make Atomaton Update stop on that file).
- reviewer.md / engineer.md: do not touch.
