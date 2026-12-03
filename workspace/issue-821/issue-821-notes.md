# Issue #821 — run notes (atomaton, second engagement, 2026-12-02)

## Person's decision this run (yuma-seno, on the merged PR #824)
「PR #824 で入った reviewer 省略の拒否だけを戻す。この Issue の範囲は
レビュアー未指定 PR への人待ちラベルだけ。省略は従来どおり受理され、
"誰も指定されていない" として扱う（reviewer: "" の受理はそのまま）。
ラベルの仕組みは残す。」

## Revert spec (dispatched to /engineer)
- `src/entrypoints/tools/mcp/lib/github/pr-write.ts:234-251`: delete the
  omission guard (comment block + `if (a.reviewer === undefined) mcpFail(...)`).
  `undefined` then flows to `agentResolver()(a.reviewer ?? "")` → nobody →
  no `/<agent>` line → unattended notice when nobody mentioned. Exactly the
  pre-#824 behaviour.
- `src/entrypoints/tools/mcp/lib/github/plumbing.ts:263-278` reviewer describe:
  drop REQUIRED + "Leaving the argument out is refused"; keep the two real
  answers (agent name | `""`), the label sentence, and #820's roster refusal.
  Omission = the deliberate none, same as `""`. Schema stays `.optional()`.
- `src/entrypoints/tools/mcp/mcp.test.ts:980-1005`: delete the refusal test.
  Keep the `""` test (1014-1061). Add one pin: omitted reviewer behaves as the
  deliberate none (no reviewer line, unattended notice, validation dispatched).
- `docs/pull-requests/how-it-works.md:28-33`: replace the "required / omitted
  refused" paragraph. Keep the notice + label explanation at 35-54, keep the
  lead-in at 21-24.
- `src/content/agent-definitions/engineer.md:67-70`: restore "Name the
  reviewer" instruction; drop "Leaving it out is refused." Say name or ""/omit
  hands the turn to a person (waiting-for-person once CI green).
- `src/content/agent-definitions/atomaton.md` step 5 of Re-entry (~:240):
  restore `create_pr(title=..., body=...)`; a clause may note no reviewer = a
  person, labelled once CI is green.
- MUST SURVIVE: handsToPerson + hand_to_person output + the with-person label
  step (validate-pull-request.ts:1154, pr-validation.ts:317,
  atomaton-validate-pr.wac.ts gate) and all their tests; #820's unknown-name
  refusal at pr-write.ts:285-288; `""` acceptance.
- Note: remedy at pr-write.ts:288 may add "or leave it out" — optional polish.
- dist/ gitignored; never touch package.json version; conventions skill.

## Earlier run (first engagement)
Design + implementation of #821 via PR #824, merged 2026-12-02 after three
merge-base resolutions. Details in PR #824 body. The omission refusal (#824
part 1) is now reverted per the decision above; label half stays.
