# #2030 notes (engineer)
State: implementation + tests written and committed; NOT yet typechecked/tested (shell server timed out on every call, even `echo ok`).
Files: src/domain/delivery/workflow-load{,.test}.ts, verify-update-overwrite.ts, validate-pull-request.test.ts (test.each after "a red marked pull request").
Remaining:
1. timeout 200 bun run typecheck; bun run synth; bun /tmp/atomaton-workspace/check-dist.ts (criterion 4); bun run test (run long ones in pieces).
2. docs/setup/update.md "What decides whether the update merges": add that stage one also refuses workflows GitHub would not load; check docs/concepts/pull-requests.md:24.
3. create_pr (reviewer). Body (Japanese or English): gate protects takes made FROM a release containing it, not the take that installs it.
   Not caught by the three checks: anything actionlint/GitHub schema covers (unknown keys, bad types, duplicate keys — Bun.YAML 1.4.2 accepts them, measured), unknown properties/functions, contexts in step keys and in bare `if:` without ${{ }}.
   Test fixture is a reduction of v0.45.21 atomaton-patrol.yml (yuma-seno/atomaton-template@d351149).
Do not touch package.json version.
