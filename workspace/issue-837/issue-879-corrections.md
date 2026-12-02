# Issue #879 本文の文字化け訂正（親: #837）

#879 の body に文字化けした文があり、正しい内容は以下のとおり。

## (3) の見出し

> **(3) 複写が消えたときの事象を、テストで整える。**

モード必須化により、起動引数を持たない `files.ts` の起動はすべて失敗になる。`files.ts` を引数なしで起動しているテスト・スクリプトをすべて検索で確認し、まとめて直す。既知: `tests/contract/delegate-live-tools.test.ts` が `bun run <script>` で無引数に起動しているので、モードごとに2つの起動を比較する形に改める。`tests/e2e` は files サーバーを名指ししていない。

## (4) の一文

> adopter 向けの「shipped サーバーを narrow allowlist で絞る」組成は、この PR で扱う機構とは別の機構であり、消しません。

## 拘束の一文（AGENT の扱い）

> subset 検証は `AGENT` 環境変数がキーになるため、`src/entrypoints/tools/lib/turn-identity.ts` の既存の読み方（`runAgent()`）に沿うこと。

## 拘束の一文（テストの様式）

> 新しい純関数のテストは `src/domain/machinery/delegates.test.ts` に、このリポジトリの純関数テストの様式（fail の文言をえる文言を含む）で書く。

## 検証節の冒頭

> - `bun run test` 全緑（`pretest` の `bun run synth` を含む）。`bun run typecheck` も緑。
> - 形の検証としての `atoma validate`：本ツリーでは `atoma validate --agent-def src/content/agent-definitions/reviewer.md --tools-file <書き出した tools.yaml>` が利用できる（atoma は `/usr/local/bin/`）。ただし実-run 時の機構ツリー解決（ATOMATON_MACHINERY_ROOT）の挙動まではここでは検証しない。実行時の最終確認はマージ後の `.github/atomaton/` 側で行われる前提。
> - `atomatron` という綴りはすべて `atomaton` の誤植。パスは `.github/atomaton/`。

## close 条件 3 の全文

> 3. `handleDelegateRun` が subset の検証に外れた委譲を実行前に拒否し、エラーに、サブ実行が持つはずのサーバー集合・呼び出し側のサーバー集合・直し方（roster の鍵、`delegate` か `delegate_readonly` か）を名指すこと。`AGENT` が無い・定義が読めない場合は、その理由を1行で名指す拒否になること。
