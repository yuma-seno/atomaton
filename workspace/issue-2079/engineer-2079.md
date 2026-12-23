# #2079 engineer notes (before reload)

- Implementation + docs + tests committed and pushed (commit_and_push done). `bunx tsc --noEmit` was clean BEFORE the new tests were added.
- Not yet run: the new/changed tests and `bun run test`. After that: review `git diff origin/main`, create_pr(reviewer="reviewer").
- The shell server hung after `bun run test` in the foreground and then every command (even `echo ok`) timed out. Run long commands in the background with output to a file and poll. File a create_root_issue (no waiting_issue) about the hung shell.
- PR body should say: waiting_issue accepts only the run's own issue (PR run: delivered issue) -- else one call could stop a turn the run does not hold; not_planned AND duplicate hand to a person; unpushed work is covered by the tool description only, not enforced; resume skips a waiter with a working child or another open awaited issue; PR-run case ends the PR node `done`.
