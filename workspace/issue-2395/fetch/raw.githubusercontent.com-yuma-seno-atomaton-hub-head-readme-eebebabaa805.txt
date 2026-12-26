# atomaton hub

atomaton を使うリポジトリの Issue / PR を横断して見る統合ダッシュボード。Vite + TypeScript + Preact のフロントと、Cloudflare Workers（静的アセット + `/api/*`）で動く。

このリポジトリの名前は atomaton-hub です。

## 構成

- `src/<module>/` — モジュールの境界（auth / data / model / pwa / ui）。各フォルダに README がある
- テストは対象と同じ場所に `*.test.ts(x)` で置く。テスト用データは各モジュールの `fixtures/`
- `worker/` — Worker の入口。`/api/config` `/api/token` `/api/refresh` `/api/snapshots` `/api/signals`（開いている画面への合図）と、30 分ごとの同期と Push 通知（Cron）、GitHub からの知らせを受ける `/api/webhook` を扱う
- `migrations/` — D1 のテーブル定義
- `public/` — 中身は `dist/` にそのままコピーされる。CSP とキャッシュ指定の `_headers`、PWA の `manifest.webmanifest` と `sw.js`
- `scripts/` — CI/CD から呼ぶスクリプト。`deploy.sh` は `.github/atomaton/config.yaml` の `deploy.on_merge` から呼ばれる
- ルートの設定ファイル、`index.html`、`.github/**` はビルド・デプロイ・atomaton の仕組みが決まった場所から読むので動かさない

## GitHub App の登録手順

GitHub の Settings → Developer settings → GitHub Apps → New GitHub App。

1. **Callback URL**: `https://<host>/auth/callback`
2. **Expire user authorization tokens**（ユーザートークンの期限あり / expiring user tokens）を有効にする
3. **Repository permissions**: **Contents: read のみ**。他の権限は付けない
4. **Webhook** を有効（Active）にする
   - **Webhook URL**: `https://<host>/api/webhook`
   - **Webhook secret**: 十分に長いランダムな文字列を新しく作る。同じ値を配置用の secret に登録する（値はリポジトリ、Issue、コメントに書かない）
   - **Subscribe to events**: `Installation`、`Installation repositories`、`Push`（追加の権限は要らない。`Installation` 系は一覧に出ず自動で届く場合がある）
5. **Where can this GitHub App be installed?**: **Any account**（公開 App。他のユーザーが自分のリポジトリにインストールできる）。インストール時に「Only select repositories」でリポジトリ単位の指定ができる
6. 作成後、Client ID と App の slug（URL の `github.com/apps/<slug>`）を控え、Client secret を生成する

## 設定

| 名前 | 種類 | 置き場所 |
| --- | --- | --- |
| `GITHUB_CLIENT_ID` | var | `wrangler.jsonc` の `vars` |
| `GITHUB_APP_SLUG` | var | `wrangler.jsonc` の `vars` |
| `GITHUB_CLIENT_SECRET` | secret | `npx wrangler secret put GITHUB_CLIENT_SECRET`（値をコードやファイルに置かない） |
| `HUB_GITHUB_APP_PRIVATE_KEY` | secret | GitHub App の Private key（PKCS#8 の PEM）。未設定なら同期は何もしない |
| `VAPID_PUBLIC_KEY` / `VAPID_PRIVATE_KEY` | secret | Web Push の鍵。配置のとき `deploy.sh` が置く |
| `GITHUB_WEBHOOK_SECRET` | secret | GitHub App の Webhook secret。配置のとき `deploy.sh` が `HUB_GITHUB_WEBHOOK_SECRET` から置く。未設定なら知らせをすべて 401 で拒む |
| `VAPID_SUBJECT` | var | `wrangler.jsonc` の `vars`。Web Push の連絡先で、本番サイトの URL |
| `VITE_API_BASE` | ブラウザ側（ビルド時） | 既定 `/api` |

ローカルで secret が要るときは `.dev.vars`（git 管理外）に書く。

## 同期と保存する内容

Worker が GitHub App として GitHub を読み、D1 に保存する。利用者のサインインは要らない。

- `POST /api/webhook` が GitHub の知らせを受け、`atomaton-dashboard` ブランチへの push、インストール、対象リポジトリの追加があれば、そのリポジトリだけをすぐ取得する。署名（`X-Hub-Signature-256`）が合わなければ 401。
- Cron は 30 分ごとに、知らせの取りこぼしを拾う。アンインストールやリポジトリの除外も、ここで反映する。

- 保存するのは、App がインストールされた全リポジトリ（private を含む）の `atomaton-dashboard` ブランチにある `data.json`（gzip で圧縮する。圧縮後が 1,900,000 バイトを超える場合は前の内容を残し、同期エラーにする）と、その根の Issue の番号と作成者。Issue / PR のタイトルなど、`data.json` に書かれた内容がそのまま残る。
- あわせて、installation とリポジトリの ID、リポジトリ名、ETag、内容のハッシュ、更新と確認の時刻、直近の同期エラーを保存する。トークンと秘密鍵は保存しない。閲覧の認可結果として、利用者トークンの SHA-256 と見えるリポジトリの ID を 10 分間の期限付きで保存する（期限切れの行は、次に誰かの認可を確認したときに削除する）。
- 根の Issue を作った人（bot を除く）は、そのツリーを自動でフォローする。外したツリーは、「Follow」を押すまで自動では戻らず、そのツリーの「手が必要」もコメントも通知しない。フォローと解除の記録は、アンインストールしても残る。
- 行のキーはアカウント（installation）ごとに分ける。
- アンインストールすると、次に installation の一覧を全部読めた回で、そのアカウントの行をすべて削除する。インストール先から外したリポジトリの行は、次にリポジトリ一覧を全部読めた回で削除する。
- `data.json` が無くなったリポジトリは除外の印（`excluded`）を付けるだけで、前に保存した内容は残る。
- 無料プランの上限に合わせ、1 回の実行の外部要求は、D1 の文を 1 つずつ数えて 49 まで。超える発見・取得・通知は次の回に続ける。続きの位置は D1 にある（発見は `sync_state`、取得は `repos.checked_at`、通知は `notify_queue`）。通知が有効な配置では、1 回の Cron で取り直すのは 2〜10 リポジトリほど。
- リポジトリが 1,000 を超える installation は一覧を読み切れないため、新しいリポジトリは追加されず、削除も反映されない。

## 開いている画面への合図

同期で `data.json` の内容が変わると、そのリポジトリが見える利用者の画面に合図を送る。画面は合図を受けて `/api/snapshots` を取り直すので、合図にはリポジトリ名も本文も載せない。

- `GET /api/signals` は WebSocket。同一オリジンだけを受け付ける。利用者トークンは URL に載せず、サブプロトコル（`Sec-WebSocket-Protocol: hub.v1, <token>`）で送る。
- 接続は Durable Object（`Signals`、SQLite のクラス、WebSocket Hibernation API）が持つ。接続に残すのはトークンの SHA-256 だけ。
- 閲覧の確認は下の API と同じ 10 分の期限を使う。期限が切れた接続は次の合図のときに閉じ、画面がつなぎ直して確認し直される。権限を外した利用者に合図が届くのは、最長で約 10 分。
- 合図の送信は、1 回の実行の外部要求に 1 件として数える。失敗しても同期と通知は進み、画面は定期の取得で追いつく。

## 保存した内容の閲覧

`Authorization: Bearer <利用者トークン>` が必要。返すのは、そのトークンで GitHub の `/user/installations` 配下に見えるリポジトリだけ。

- `GET /api/snapshots` — `{ "snapshots": [{ repo, content_hash, changed_at, checked_at, last_error }], "stale_after_ms": N }`。時刻は epoch ミリ秒。`stale_after_ms` は画面が「not synced」を出すしきい値で、保存している全リポジトリを 1 回 2 件ずつ一巡する時間に 1 回分を足したもの（最短 90 分）
- `GET /api/snapshots/{owner}/{repo}` — 保存した `data.json` の原文。権限が無い場合も存在しない場合も同じ 404

確認結果は 10 分使い回すので、権限を外してもその間は読める。GitHub がトークンを拒めば 401、ほかの理由で確認できなければ 502。1 回の確認で GitHub に送る要求は 45 件までで、超える利用者は 502 になる。

## CLI（AI エージェント向け）

atomaton を入れたリポジトリの状況を読み、コマンドを送る。npm には公開していないので、GitHub から入れる。GitHub の操作には `gh` を使うため、人のアカウントで `gh auth login` を済ませておく。

```sh
npm install -g --allow-git=root github:yuma-seno/atomaton-hub
atomaton-hub <コマンド>
```

入れた版は自動では更新されない。更新するときは、同じ `npm install -g` をもう一度実行する。使い方は `atomaton-hub --help` で出る。

入れずに `npx -y --allow-git=root github:yuma-seno/atomaton-hub <コマンド>` でも呼べるが、呼ぶたびに GitHub へ取りに行く。1 回に 2〜3 分かかったという報告がある。原因は分かっておらず、入れてから使う形で直るかも、その環境では確かめていない。

`--allow-git=root` は、git からの取得を既定で禁じる npm 12 に必要（無いと `EALLOWGIT` で止まる）。npm 10.9 と 11.21 は、付けても動く。

| コマンド | 返すもの |
| --- | --- |
| `list [--repo owner/name]` | `{ repos: [{repo, generatedAt, truncated}], items: [...], errors: [{repo, code, message}] }` |
| `tree <owner/name#番号>` | `{ repo, generatedAt, root, report }`。`root` は最上位からの木、`report` は指定した番号の最後の報告（`{agent, url, createdAt, body}` か `null`） |
| `send <owner/name#番号> <agent> (--body 文 \| --body-file パスか -) [--wait 分]` | `{ outcome, commentUrl, runUrl, notice }` |

標準出力は JSON 1 つ、途中経過は標準エラー。目的を果たせば終了コード 0、それ以外は 1。引数の誤りや `gh` の失敗は `{ "error": { "code", "message" } }` になる。`list` は、読めないリポジトリがあっても、1 つでも読めれば 0。

`items` は開いている Issue と PR で、`tree` のノード（閉じたものも含み、`children` を持つ）と同じ項目を持つ。

| 項目 | 値 |
| --- | --- |
| `repo` `number` `kind` `title` `url` `parent` `agent` `updatedAt` | `kind` は `issue` か `pr`。`agent` は最後に報告した agent |
| `turn` | `person`（人の番）、`agent`（run が走っている）、`none`、`done` |
| `stall` | `turn` が `none` で配下にも番が無いときだけ、`not-started`（報告がまだ無い Issue）か `stopped`。ほかは `null` |

値は各リポジトリの `atomaton-dashboard` ブランチの `data.json` から読むので、最新とは限らない。`generatedAt` で確かめる。

`send` は、対象の番号の run が終わるのを待ってから（既定は 30 分）、1 行目に `/<agent>`、2 行目以降に指示を置いて投稿し、最長 3 分で結果を確かめる。

| `outcome` | 意味 |
| --- | --- |
| `started` | atomaton が受け取った。`runUrl` が run |
| `removed` | ガードがコメントを消した。`notice` が通知文 |
| `busy` | 待っても run が終わらなかったので、送っていない |
| `unconfirmed` | 投稿したが、開始も削除も確かめられなかった。二重に送らないよう、送り直す前にスレッドを見る |
| `invalid` | 対象が閉じている、agent が無い、本文に別のコマンドの行がある（いずれも送っていない）。または `gh` が bot のトークン |

CLI を変えたら `npm run build:cli` で `bin/atomaton-hub.js` を作り直してコミットする。atomaton の決まりに依存する値は `cli/protocol.ts` にあり、`npm test` が `.github/` の実物と比べる。

## ローカル開発

```sh
npm ci
npm run dev      # Vite の開発サーバー
npm test         # vitest
npm run build:web # 型チェック + dist/ を生成
npm run build:cli # CLI を bin/atomaton-hub.js にまとめる
npx wrangler dev # ビルド後、Worker + assets をローカルで確認
npx wrangler d1 migrations apply atomaton-hub --local # ローカルの D1 にテーブルを作る
```

## デプロイ（CD）

配置は人が手でやらない。main へのマージで atomaton の `deploy.on_merge`（`.github/atomaton/config.yaml`）が `scripts/deploy.sh` を実行し、次の順に行う。

1. `VAPID_PUBLIC_KEY`、`VAPID_PRIVATE_KEY`、`HUB_GITHUB_WEBHOOK_SECRET` があることを確かめ、`HUB_GITHUB_APP_PRIVATE_KEY` を PKCS#8 に変換する。どれかが未登録か変換できなければ、何も配置せずに失敗する
2. D1 データベース `atomaton-hub` を探し、無ければ作る。その ID を配置先の `wrangler.jsonc` に書く
3. `npm run build:web`
4. `wrangler d1 migrations apply DB --remote`
5. `wrangler deploy`
6. `wrangler secret put` で Worker に `HUB_GITHUB_APP_PRIVATE_KEY`（変換後の値）、`VAPID_PUBLIC_KEY`、`VAPID_PRIVATE_KEY`、`GITHUB_WEBHOOK_SECRET`、`GITHUB_CLIENT_SECRET` を設定する

secret の値は標準入力で渡し、ログには出さない。`HUB_GITHUB_APP_CLIENT_SECRET` が未登録なら `GITHUB_CLIENT_SECRET` の設定だけを飛ばし、警告を出して配置は成功する。

### 人が用意するもの

1. **Cloudflare API トークン**（Cloudflare → My Profile → API Tokens）。権限は Account › **Workers Scripts: Edit** と Account › **D1: Edit**。アカウントに workers.dev のサブドメインが登録済みであること。
2. **GitHub の Secrets**（Settings → Secrets and variables → Actions → Repository secrets）

   | 名前 | 内容 | 状態 |
   | --- | --- | --- |
   | `CLOUDFLARE_API_TOKEN` | 上のトークン | 登録済み |
   | `CLOUDFLARE_ACCOUNT_ID` | Cloudflare のアカウント ID | 登録済み |
   | `HUB_GITHUB_APP_CLIENT_SECRET` | GitHub App の Client secret | 未登録（下の手順 3 の後） |
   | `HUB_GITHUB_APP_PRIVATE_KEY` | GitHub App の秘密鍵（`.pem` の中身全体） | 登録済み。ないと配置が失敗する |
   | `VAPID_PUBLIC_KEY` | Web Push の公開鍵 | 登録済み。ないと配置が失敗する |
   | `VAPID_PRIVATE_KEY` | Web Push の秘密鍵 | 登録済み。ないと配置が失敗する |
   | `HUB_GITHUB_WEBHOOK_SECRET` | GitHub App の Webhook secret | 未登録。ないと配置が失敗する |

   GitHub の Secrets は名前が `GITHUB_` で始まれず登録できないため、`GITHUB_APP_CLIENT_SECRET` ではなく `HUB_GITHUB_APP_CLIENT_SECRET` とした。Worker 側の secret 名は `GITHUB_CLIENT_SECRET` のまま。
3. **GitHub App の登録**（上の「GitHub App の登録手順」）。決めるのは次の値。
   - Callback URL: `https://<公開 URL のホスト>/auth/callback`。公開 URL は初回配置後の下記 URL。
   - 登録後に控える Client ID と slug を `wrangler.jsonc` の `vars`（`GITHUB_CLIENT_ID` / `GITHUB_APP_SLUG`）に書いてマージする。
   - Client secret を生成して `HUB_GITHUB_APP_CLIENT_SECRET` に登録し、次の配置（何かをマージするか、Actions から再実行）で Worker に渡る。
   - App の設定画面の Private keys で鍵を生成し、ダウンロードした `.pem` の中身を `HUB_GITHUB_APP_PRIVATE_KEY` に登録する。PKCS#8 への変換は `deploy.sh` が行う。

### 公開 URL

https://atomaton-hub.yuma-seno.workers.dev

## トークンの扱い

アクセストークン・リフレッシュトークン・認可コードは、ログ・URL・コンソールに出さない。

---

# atomaton の導入メモ

atomaton（GitHub Actions で動くエージェント配布物）を導入済みのテンプレートリポジトリです。「Use this template」からリポジトリを作ると、atomaton が入った状態で始められます。

- 導入バージョンは `.github/atomaton-release.json` を見る

## 作った後にやること

1. **シークレットを設定する**（Settings → Secrets and variables → Actions）
   - `ORCAROUTER_API_KEY` — エージェントの実行に必須
   - `ATOMATON_UPDATE_TOKEN` — 新リリースを自動で取り込む場合に必要（Contents / Pull requests の読み書き＋Workflows の書き込み権限を持つ PAT）
2. **リポジトリ設定を合わせる**（テンプレートからは引き継がれません）
   - Pull Requests: マージ方法は Merge commit のみ、Automatically delete head branches を有効化
   - Actions → Workflow permissions: Read and write permissions ＋ Allow GitHub Actions to create and approve pull requests を有効化
   - Actions → Actions policies: Enforcement を Active にして新しいポリシーを作る
     - GitHub は 2026-12-02 から、public リポジトリで `pull_request_target` を既定でブロックします。設定しないと PR の入口ワークフローが起動しません
     - 許可するイベント: `pull_request_target` のみ
     - 対象ワークフロー: `.github/workflows/atomaton-pr-entry.yml` と `.github/workflows/atomaton-pr-closed.yml` の 2 ファイル。**全ワークフローへの許可にはしない**
   - Rules → Rulesets → New ruleset → Import a ruleset で、同梱の `.github/atomaton/rulesets/main.json` を取り込む
3. **エージェントに初期設定を頼む**
   - 新しい Issue を作り、本文の先頭行に単独で `/atomaton` と書き、続けて「このプロジェクトに合わせて `environment.setup_commands` を設定して」など、やってほしいことを書く。エージェントが config を整えます

## LLM プロバイダーについて

プロバイダーは OrcaRouter に限定されません。エージェント定義（`.github/atomaton/agent-definitions/`）の `provider` を変更し、そのプロバイダー用の名前でシークレットを設定すれば、対応している他のプロバイダーも利用できます。

## 使い方

- エージェントへの依頼は Issue / コメントの先頭行に単独で `/atomaton` と書くのが合図です
- atomaton の新リリースは毎日自動で検知され、通知 Issue が立ちます（シークレット未設定でも検知は動きます）
