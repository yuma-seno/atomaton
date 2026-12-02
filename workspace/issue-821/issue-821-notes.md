# Issue #821 — run notes (atomaton, 2026-12-02)

## What this issue is
create_pr のレビュアー未指定を「正式な選択肢」にする + その場合 PR に
`atomaton/waiting-for-person` を付ける。#820（存在しないエージェント名の拒否）が
通った後の受け皿。yuma-seno 起票。

## Design decided this run (do not re-litigate)
1. **Omission refused, `""` formal none.** `createPr` refuses
   `a.reviewer === undefined` with an error naming both spellings
   (agent name | `""`). Present-but-empty after trim = deliberate none,
   behaviour identical to today's empty path (no `/<agent>` line, unattended
   notice when nobody mentioned). This is what makes the label trustworthy.
2. **Label at the green verdict, not at creation.** In
   `src/entrypoints/machinery/validate-pull-request.ts` derive a new output
   `hand_to_person` = verdict==="passed" && outcome.next undefined &&
   thread hold was `free|parked`. In
   `src/workflows/atomaton-validate-pr.wac.ts` add the complement of the
   existing "Dispatch the agent the result calls for" step: `next_agent == ''
   && hand_to_person == 'true'` → `manage-turn-labels --phase with-person`.
3. **Loop safety (hard constraint).** The with-person path runs
   ensureMergeableAtHandoff; on red/missing mirror it DISPATCHES a validation.
   Never apply with-person from a red / no-conclusion / deliverable-invalid
   verdict — else: red verdict → label step → handoff dispatch → red verdict →
   loop. Green is safe because this run just wrote passing mirrors, which
   short-circuits the handoff check. The hold gate (free/parked only) is the
   second protection — a handoff-repair validation runs with a with-person
   hold, so its verdict never re-fires the label step.
4. Red / no-conclusion / deliverable-invalid / in-flight / chain / unreadable /
   with-person holds stay today's behavior (failure comment, failing check,
   silence). Out of scope by design.

## Files to touch
- `src/entrypoints/tools/mcp/lib/github/plumbing.ts` (CREATE_PR_SCHEMA reviewer
  describe, lines ~260-273)
- `src/entrypoints/tools/mcp/lib/github/pr-write.ts` (createPr ~line 259 guard;
  waiting-comment wording optional at 337-338)
- `src/entrypoints/tools/mcp/github.ts` line 82 = the tool description (schema
  text is the contract; description already current)
- `src/entrypoints/machinery/validate-pull-request.ts` (`next_agent` is produced
  around line 943; decide() caller there resolves the hold)
- `src/workflows/atomaton-validate-pr.wac.ts` (dispatch step at ~216 is the
  model for the mirror step)
- Tests: `src/entrypoints/tools/mcp/mcp.test.ts` (existing createPr tests omit
  reviewer — they must pass an explicit one now), `src/domain/work/pr-validation.test.ts`
  or a new validate-pull-request.test for hand_to_person,
  `tests/contract/generated-workflows.test.ts` if it pins the step shape.
- Docs: grep `docs/` + CONTRIBUTING for create_pr reviewer contract.
- `dist/` is gitignored; do not commit generated output. Never touch
  `package.json` version.

## State of the run
- Read the issue, #820, the machinery around turns/labels/validation, conventions skill.
- Dispatched /engineer with the leaf above.
- Interface note for #820 (sibling, open, same code area): create_pr reviewer
  accepts an existing agent name (existence checked in #820) or `""` (formal
  none, this change). `""` must never be existence-checked.
