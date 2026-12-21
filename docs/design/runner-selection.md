# ランナーの選択（`runs-on`）をリポジトリ変数で切り替える

## 結論

ランナーは `config.yaml` ではなく、リポジトリ変数 `ATOMATON_RUNS_ON` で指定する。生成ワークフローの `runs-on` は、この変数を実行時に `fromJSON` で読む式に統一する。式には「private リポのときだけ設定値を使う」条件も入れる。

依頼の前提を 2 つ変えている。

- **`config.yaml` は使えない。** `runs-on` の式はファイルを読めない。`config.yaml` を読むには先に別ジョブが要り、そのジョブは自分の載るランナーを決める前に動くので `ubuntu-latest` に固定するしかない。これでは「全ジョブを self-hosted で」を満たせない。
- **未設定時の「バイト同一」は守れない。** 生成ワークフローは全利用者に同一ファイルで配られ、更新処理はリリースの manifest どおりに上書きする。リポごとに描画すると、更新時に「手で書き換えたファイル」として止まる。守れるのは「未設定なら `ubuntu-latest` で動く」という動作の同一性。ファイルは一度だけ、全利用者で同じ形に変わる。

リポジトリ変数は `runs-on` の中で `vars` として読めるので前段ジョブが要らない。PR からも `GITHUB_TOKEN` からも書き換えられないため「PR で実行先を変えられない」という既存の約束も保てる。リリースで上書きされることもない。

## 1. 設定の形

値は常に JSON 配列（例 `["self-hosted","linux","runpool"]`）。

| 変数 | 対象 |
| --- | --- |
| `ATOMATON_RUNS_ON` | 生成ワークフローの全ジョブ（既定） |
| `ATOMATON_RUNS_ON_AGENT` | `atomaton-runner` の `run` ジョブだけを上書き |
| `ATOMATON_RUNS_ON_WATCH` | `atomaton-patrol` と `atomaton-run-watch` を上書き（0 台問題用）。未設定なら全体の値にそろえる（利用者承認済み） |

全ジョブの `runs-on` は `runsOn(kind)`（kind は `agent` / `watch` / `default`）が返す式にする。たとえば agent は次の式になる。

```
${{ fromJSON(github.event.repository.private && (vars.ATOMATON_RUNS_ON_AGENT || vars.ATOMATON_RUNS_ON) || '["ubuntu-latest"]') }}
```

- 変数が未設定、または public リポなら `["ubuntu-latest"]`。
- `checks.jobs[]` と `deploy.on_merge[]` などの各リストで `runs_on` を明示したジョブは、従来どおりその値が勝つ。未指定の既定は `DEFAULT_RUNNER` から `ATOMATON_RUNS_ON` に変えた。計画ジョブ（`plan-checks` / `plan-deploy`）の `env` で渡し、計画スクリプトが `runnerFromVariable` で読んで規則へ渡す（domain は環境を読まない）。優先順位は「ジョブの明示 → リポ変数 → `ubuntu-latest`」の一本のみ。
- `plan-checks` / `plan-deploy` も `runsOn("default")` で置く。当初は「config を読むジョブなので自分を config で置けない」として `ubuntu-latest` に固定していたが、それは `config.yaml` 案の理由で、変数はジョブより前に読めるので当たらない。固定のままだと self-hosted のリポでも毎回の実行が hosted と self-hosted の 2 つの配置にまたがり、両者が共有する Actions キャッシュが行き来する。実際に、hosted の `plan-checks` が保存した bun のキャッシュ（`oven-sh/setup-bun` のもの。中身のパスが作業ディレクトリからの相対で、鍵に配置が入らない）を self-hosted のジョブが復元して `bun` が見つからずに落ちた（setup-bun#198）。例外はなくし、契約テストで固定する。
- reusable workflow `atomaton-runner.yml` に入力は足さない。呼ばれた側でも `vars` は呼び出し元リポの値で、`github.event` は呼び出し元のイベントである（仕様の理解。実測は下記）。
- `runner-label.ts` の「エージェントは Linux」の決定は維持。
- 値の検証（JSON 文字列を `resolveRunsOn` で読む）と警告は実装済み（validate-pr のみ。patrol は出さない）。式の側で JSON が壊れていればワークフローは起動時にエラーになり、気づかないうちに別のランナーへ流れることはない。

## 2. self-hosted イメージに必要な道具

エージェント実行ジョブは次を「すでに入っている」前提で使う（`ubuntu-latest` にはある）。

- `sudo`（パスワード無し）、`visudo`、`useradd`、`setfacl`（acl）。ツール分離に使う。
- `git`、`gh`、`jq`、`curl`。
- `node` と `npm`（claude-code と ACP アダプタを `npm install -g`）。
- `python` と `pip3`。事前点検（`REQUIRED_TOOLS`）は `.pip` が空かどうかに関係なく `pip3` を必須にしている。
- `/usr/local/bin` への書き込みは sudo 経由（`actions/atoma-cli.ts` は一時ファイルに落として `sudo install -m 0755` で置く）。書き込める `/usr/local/bin` は要らない。

ジョブ自身が入れるもの: `bun`（`oven-sh/setup-bun`）、`atoma`、claude-code と ACP、npm の MCP パッケージ。`docker` は使わない。`cargo` は `atoma_version: source` のときだけ。`environment.setup_commands` の中身は各プロジェクトの責任。

役割分担:

- runpool 側: 上の道具をイメージで用意する（ジョブのたびに apt で入れると毎回時間がかかり、root も要る）。
- Atomaton 側: エージェント実行ジョブの先頭に事前点検ステップを足し、`command -v` で不足を一度に挙げて止める（実装済み）。`actions/setup-node` を足す案は、hosted でも毎回時間が増え、`gh` / `jq` / `setfacl` は結局イメージ頼みなので採らない。

利用者の実測（`myoung34/github-runner:ubuntu-noble`、runner ユーザー）: 在るのは `sudo`（パスワード無し）、`useradd`、`visudo`、`git`、`gh`、`jq`、`curl`、`node`、`pip3`、`python3`。無いのは `setfacl`（acl）と `npm`。`/usr/local/bin` は root 所有で runner から書けないため、`atoma-cli.ts` の sudo 無し `curl -o` は self-hosted で失敗した（`sudo install` に直して解消済み）。runner は root 実行を拒否する（`RUNNER_ALLOW_RUNASROOT=1` で回避可）ので、非 root + sudo 前提の確認を優先する。イメージ側は runpool で別途起票する。

## 3. 安全面

- **public リポの実行は式の中で止める。** private でなければ変数は読まれず `ubuntu-latest` に落ちる。`atomaton-check` は `pull_request_target` 経由で PR の宣言コマンドを走らせるので、public リポで self-hosted を使うと fork PR のコードがホストで動く。警告だけではジョブがホストに載った時点で手遅れなので、実行先を決める式に条件を入れた。後で public に変えた場合も自動で hosted に戻る。
- **宣言ジョブの明示 `runs_on` は対象外。** public リポが `checks.jobs[].runs_on` に self-hosted ラベルを明示すれば同じ穴がある。macOS など hosted ラベルの正当な使い方があり、ラベルだけでは判別できないため、止めずに警告にとどめる（validate-pr の警告。patrol はこの警告を出さない）。
- **Secrets を受け取るジョブ**（runner、credentialled checks、deploy）も同じホストで動く。ホストのネットワーク到達性とマウントは残るため、runpool 側の運用（public に登録しない、ホストのディレクトリや Docker ソケットを渡さない、可能なら rootless Podman かネットワーク分離）で閉じる。
- **エージェントのツール分離**は root か sudo を前提にする。コンテナ内 root の分離強度がそのままホストの守りになる。

## 4. 移行と検証

- 後方互換は動作の同一性で保証し、契約テストで固定する: 全ジョブの `runs-on` が `runsOn()` 由来でリテラルが残らないこと、private/public × 変数有無での式の評価結果、未設定時の評価が `["ubuntu-latest"]` であること。
- 切り替え手順は [run every job on a self-hosted runner](../how-to/run-on-a-self-hosted-runner.md) にある。要点: runpool のランナーを private リポに登録し、`ATOMATON_RUNS_ON` を設定し、Actions の実行記録で runner 名を確かめる。
- **ランナーが 0 台だと待ち続ける。** GitHub には待ち行列のタイムアウトがなく、`timeout-minutes` は開始後からしか数えない。patrol が「queued のまま N 分を超えた run」を通知する（実装済み。既定 15 分、設定キーはない）。patrol も self-hosted だと 0 台のとき自分が動かないため `ATOMATON_RUNS_ON_WATCH` を設けた。

## 棄てた選択肢

- **生成時に確定させる**: リリースは全利用者に同一ファイルを配り、更新は上書きなので、リポごとの描画は差分検出を止める。
- **`config.yaml` と前段ジョブ**: 前段が `ubuntu-latest` 固定になり全ジョブを載せられない。全ワークフローの待ち時間が 1 ジョブ分増える。
- **`config.yaml` を正としてリポ変数へ同期**: `GITHUB_TOKEN` は変数を書けず、結局同じ値を人が 2 か所で保つ。
- **matrix で `runs-on` を渡す**: check run の名前が変わり、ruleset が求める context が消える（`runner-label.ts` の冒頭コメント）。

## 実測の結果

次の 2 点は実装時には **実測できていなかった**。実装した run には、使い捨てブランチへワークフローを push して `schedule` / `workflow_dispatch` / reusable workflow を実行する手段（Actions の dispatch と run ログの取得）がなかった。

1. `schedule` / `workflow_dispatch` で `github.event.repository.private` が入るか: **入る**（2026-12-19、利用者の private リポで実測。`schedule` の `atomaton-patrol` と `workflow_dispatch` の `atomaton-check` のジョブが、`ATOMATON_RUNS_ON` の self-hosted ランナーで動いた）。
2. reusable workflow 内で `vars` が `runs-on` に効くか: **未測定**。GitHub の仕様上は呼び出し元リポの `vars` が見える、という理解のみ。

人がやる場合の手順: 使い捨てブランチに `on: [schedule, workflow_dispatch, workflow_call]` で `runs-on: ${{ fromJSON(github.event.repository.private && vars.ATOMATON_RUNS_ON || '["ubuntu-latest"]') }}` と、その式の値を出力するステップを持つワークフローを置き、各イベントで実行して出力を読む。
