# #829 decomposition note (2026-12-02, first run)

Plan:
- #847 (launched → engineer? NO — see below) — handover concept + wrap-up record fold (inner writer).
- #848 — pending #847: outer watch picks up claim-less deaths for entry runs.

Status at session end: BOTH sub-issues created (#847, #848). Launch pending —
see the parent comment for what happened after this note was written.

Corrigenda for #847 body (no issue-body edit tool was available; a person may
tidy these in the UI):
- 制約 section, 2nd bullet, last sentence: garbled ("未 Done#829 の cone を攻略する際
  is why连衣裙ただちにある。"). Intended: "これらの規則はこの子の対象ではない。
  この子は #829 の範囲だけを扱う。"
- 制約 4th bullet: "unknown/silent で投げ出す" → "unknown/silent で動作に出さない".
- 検証 docs bullet: "新しい記録の��語に" mojibake → "新しい記録の言語に".
- Close condition last sentence: garbled with Cyrillic → "default branch（main）
  に載るのは #829 自体が deliver するときです。"
- やること 3: "兵記録でも" → "新しい記録でも".
- Background: "この子は親の対応する診断（§2.5 と §3.3 後半）の実装で…変です" —
  "変です" → "変更です".

Interface between the two children:
- #847 defines the wrap-up record (new tag, NOT atomaton:ended; compound tag
  style per TOOK/ENDED with ask+run ids).
- #848 consumes it as its contract; launches only after #847 merges into
  atomaton/issue-829.

Adjacent item intentionally OUT of scope, to raise to the person (see the
dispatch decision later): the claimed-but-unreported reconcile notice still
ghost-writes `ended=done` (src/entrypoints/machinery/reconcile-run-ending.ts:163-184).
That is turn-side vocabulary for a taken turn — a separate decision.

Key derived facts the children rely on (so a future run does not re-derive):
- Machinery-dispatched runner runs fire NO workflow_run: outer watch can never
  see them (src/workflows/atomaton-run-watch.wac.ts:107-113; the #462 sweep was
  removed for this reason — do not reintroduce).
- report_pre_claim_failure's gate is failure() && claim!=success
  (src/workflows/runner/report.ts:422): cancelled pre-claim deaths are covered by
  NEITHER writer today; chain runs' in-progress label then lies (the #791 cousin).
- The ghost's accidental coherence: thread.ts:601 runInFlight = holder||whoseTurn;
  whoseTurn reads EVENTS (ended=done → "returned"); shapedThread.holder reads the
  openClaim. A new non-ending record must keep these readers agreeing
  (see whoseTurn src/domain/work/thread.ts:305, requestOutstanding :329,
  AskStanding :469).
- Body-started runs mint their ask only at claim (#636): a pre-claim death there
  has NO ask id; the record must not invent one (answers=0-style honesty).
