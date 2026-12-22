# #2042 engineer notes
Implementation written and committed (unverified). Shell hung while running
`bun run typecheck; bun test ./src/shared ./src/entrypoints ./src/workflows/atomaton-check-signal.test.ts`.
After reload: run tests NARROW, in background with output to a file and `timeout`, never ./src/entrypoints whole.
Then: review diff, create_pr (reviewer="reviewer"), body mentions your_workflow keeps 60s polling.
