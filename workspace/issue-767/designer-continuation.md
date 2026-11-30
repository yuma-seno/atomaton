# 第767号 designer 追加 — このrunの引継ぎメモ(次runへ)

## このrunで出来たこと(検証済み)

- `.github/atomaton/scripts/mcp/image.ts` — 依存ゼロの自作MCPサーバ(`generate` ツール)。
  OrcaRouter `/v1/images/generations` (OpenAI形状、`openai/gpt-image-1` 既定、
  Imagen/grok も同じエンドポイント)。応答: `data[].b64_json` も `url` も両対応。
  `bun run typecheck` 通過、`src/entrypoints/tools/mcp/image-tool.test.ts` 4件 pass
  (fake gateway で tools/call まで検証)、`bun run test` は image 追加以外全 pass。
- `.github/atomaton/config.yaml` — `tools.servers` の下に `image` を追加
  (`env: ORCAROUTER_API_KEY: "${ORCAROUTER_API_KEY}"` — 新secret不要)。
  プロジェクト追加サーバは write_tools_file が自動で run_as_untrusted ラップ。
- `.github/atomaton/agent-definitions/designer.md` — orcarouter-responses +
  deepseek/deepseek-v4.1-flash + vision:true + X-OrcaRouter-Session-Id: atomaton-designer。
  mcp_servers: files/shell/web/search/attachments/github/image/atomaton_env。
  knows_about: atomaton。atomaton.md の knows_about にも designer を追加済み。
- `.github/atomaton/skills/design/visual-design/SKILL.md` — ブリーフ→生成→自己評価→
  添付の作法。
- `atoma validate --with-live-tools`(designer.md と atomaton.md両方)で **8サーバ起動
  応答OK**(image含む、machinery root をチェックアウトに向けて実行)。

## 次runがやること(この順で)

1. PR がマージされたか確認(yuma-seno さんが人手でマージする — `.github/**` は governed)。
   未マージなら終了して待つだけのコメント。
2. マージ済みなら:
   - `create_sub_issue` でフィールドトライアルを切る(agent=designer で起動する前提の
     本文。ブリーフは下記)。閉じ条件: マスコットとロゴの画像が thread に**添付**され、
     `attach_file` のmarkdownが子の報告コメントに貼られること。下書きは medium、
     最終紙面だけ high。
   - `launch_sub_agent` tasks=[{issue: <新issue番号>, agent: "designer"}]。
   - 子の報告(close)が返ってきたら画像が正しく貼られているか確認し、#767 を
     `request_close_issue` で締める。
3. 結論を #767 に書く: 機械変更PR番号、フィールドトライアル結果(添付画像への直リンク)、
   そして素材(マスコット/ロゴ/パレット hex)を報告。

## フィールドトライアルのブリーフ(献立アプリのマスコット+ロゴ)

- 題材: 献立アプリ(家庭の夕食メニューを計画・記録するモバイルアプリ。名前は未確定)。
- デリバラブル: (a) マスコットキャラクター1体 (b) シンボルロゴ(正方形、アプリ
  アイコン想定。**文字レタリングを画像に含めない** — 画像モデルの日本語グリフは崩れる)。
- 方向性: 手描き風フラットベクター、温かい食欲をそそる色(オレンジ/クリーム/緑)、
  48pxでも輪郭が読める単純なシルエット。写実は禁止。
- 予算: generate は最大4回(下書き quality medium n:3×2回、最終 quality high n:1)。
- 最終2点を `attach_file` で添付し alt を日本語で。パレットの hex も報告に含める。

## 機械の決定事項(理由付き、次runが間違えないように)

- **agent定義は machinery clone(=default branch)から読まれる**(
  atomaton-runner.yml:176-187 "Checkout the delivery machinery from the default branch" →
  `$RUNNER_TEMP/atomaton-machinery`)。よって `/designer` と image サーバは
  **main マージ後のみライブ**。マージ前の launch_sub_agent(designer)は失敗する。
- machinery clone には node_modules が無い → プロジェクト追加サーバは
  **依存ゼロで書く**のが正しい。image.ts は zod/MCP SDK を使わず stdio MCP を
  手書きした(これがこのrunの最大の発見)。
- 画像生成リクエストは `response_format: "b64_json"` を明示。
  background(透過)はオプションパラメータでパススルー(未指定なら送らない)。


# 第775号 designer フィールドトライアル(2026-11-30)— 結果と次のrunへの申し送り

## 結果:generate は gateway に拒否され、画像 0 枚。原因は未特定(atoma が捨てる)

確認できたこと(すべて実測):
1. `generate` 経路の失敗は **原因を含まない 1 文**だけ: `Failed to call tool 'generate' on MCP server 'image'`。
   2回(別モデルでも)同じ。→ issue #776。
2. 同じサーバを手で叩くと normal に動く(gateway 到達、401 本文まで返る)。
   `ORCAROUTER_API_KEY=dummy-invalid-key bun run .github/atomaton/scripts/mcp/image.ts` で再現。
3. credentials file の値は **atoma run では wrapped サーバの env まで届く**(probe サーバで実証:
   `{"ORCAROUTER_API_KEY":"VALUE(ORCA-SENTINEL)","PROBE_KEY":"VALUE(PROBE-SENTINEL)","uid":1002}`)。
   `atoma validate` では届かない(validate は credentials を expansion に使わない)ので、
   **validate だけでは今回の切り分けはできない**。
4. `ATOMATON_UNTRUSTED_USER` は workflow に一切無く、run 中は空文字 → untrusted 分離は inert
   (シェルの子プロセスは uid=1002 atomaton-tools)。
5. この runner の sudo は `-E` を無視する(警告して捨てる)。分離を有効にすると wrapped サーバの
   `env:` が丸ごと落ちる。→ 4 と 5 で issue #777。

## 次に誰かが再挑戦するときの手順(1コマンド)

本物の鍵で、atoma を通さずに同じサーバを叩く。これで gateway の本文がそのまま読める:

```
printf '%s\n' '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"generate","arguments":{"prompt":"diag","quality":"low","n":1,"name":"diag-1"}}}' \
  | ORCAROUTER_API_KEY=<実鍵> bun run .github/atomaton/scripts/mcp/image.ts
```

これで 400(パラメータ)/401・402(鍵・残高)/404(モデル未提供)のどれかが判る。

## 未検証として残っていること

- gateway が返した実際の status と本文(上記コマンドで人が読むしかない)
- `attach_file` で画像がスレッドに描画されるか(画像が 1 枚も無いので未検証)
- 48px でのシルエット(生成物が無いので当然未検証)

## probe(使い捨て、リポジトリではない)

`/tmp/atomaton-workspace/probe/` に、env を書き出す最小 MCP サーバ + tools.yaml + agent.md がある。
`atoma run --agent-def probe/agent.md --tools-file probe/tools.yaml --credentials-file <creds> ...`
で再現できる。credentials file は読まれると消えるので、都度作ること。
