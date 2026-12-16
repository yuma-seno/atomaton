# Update

Move your repository to a newer Atomaton release, and know beforehand which of your files
the update replaces, which it leaves, and which it never looks at.

## What an update does to each path

An update compares three things: the release your tree came from (recorded in
`.github/atomaton-release.json`), the release you are taking, and your tree as it stands.

| Paths | What the update does |
| --- | --- |
| `.github/atomaton-runtime/` and `.github/workflows/` (the machinery) | **Replaced** with the release's own files, byte for byte. A file you had edited there is replaced too. |
| `.github/atomaton-release.json` (the version ledger) | **Replaced** with the release's, after the update has read it to learn where you came from. |
| `.github/atomaton/config.yaml`, `agent-definitions/`, `delegates/`, `skills/`, `prompt-template.md`, `rulesets/`, `README.md` (your definitions) | **Left alone.** Nothing here is written. The pull request body shows what the release changed in them, under the heading `## 定義の差分`, as a diff between the two releases (not between the release and your edited copy). Taking any of it is your own commit. |
| Anything no release ships: your own workflows, skills you added, scripts you keep in `.github/atomaton/scripts/` | **Never looked at**, so never written or deleted. |

The release's copy of the machinery stands after the update even where you had changed it.
Nothing is lost: the update opens one follow-up issue naming each path of yours it
replaced and where your old copy still is, and the update's pull request does not merge
itself until the commits that restore them are on it. Paths you have under `.github/`
that the new release no longer ships are listed but never deleted.

Skills you wrote under the old flat layout, `skills/<category>/<name>.md`, are no longer
loaded: the runtime loads a directory holding a `SKILL.md`. They stay in your tree until
you rename them.

## How an update starts

An hourly workflow, `atomaton-new-release.yml`, compares your recorded version with the
latest release. What it does is set by `update.on_new_release` in `config.yaml`:

| Value | Behaviour |
| --- | --- |
| `issue` | Opens one notice issue (updated in place) with both versions, the release notes in between, and a preview of what the update would change. It closes itself once you are on that version. This is also what an unset or unknown value means. |
| `pr` | Starts the update immediately and opens a pull request. The template ships `pr`. |

`update.detection_scope` decides which releases are noticed: `marked` (the template's
setting) notices only releases whose notes carry the mark `<!-- atomaton:adopt -->`; `all`
notices every one.

To take a release yourself, either comment **`!upgrade`** on the notice (or any thread),
or run **Atomaton Update** from the Actions tab. Both follow the same `on_new_release`
policy when the update has to stop.

## The `ATOMATON_UPDATE_TOKEN` secret

It is **optional for setup**, and needed only if you want updates applied automatically or
on request:

- **Applying an update** (`!upgrade`, the Atomaton Update button, `on_new_release: pr`)
  requires it. Without it the update stops before changing anything and says
  `ATOMATON_UPDATE_TOKEN is not set`.
- **The notice alone** (`on_new_release: issue`) needs no secret: the notice workflow runs
  with `contents: read` and `issues: write`.
- With `on_new_release: pr` and no token, nothing can be started, so the run writes the
  notice anyway, headed by a warning that says why.

Why a token of your own: a push or pull request made with a workflow's own `GITHUB_TOKEN`
starts no checks, so a merge gated on those checks would gate on nothing. The token must
be a classic personal access token with `repo` and `workflow` scope, or a fine-grained
token with Contents and Pull requests read and write, and Workflows write — the release
ships workflows, and GitHub refuses a push that changes one without it. The update's pull
request is opened and merged as the token's owner.

If you only ever update by hand and don't want a token, copy the release's files yourself
as in [Install](install.md); that route needs no secret.

## What decides whether the update merges

Two gates leave the merge to a person: the pull request is authored by the token's owner
(`human-authored`), and it changes `.github/**` (`governance-change`). Beyond that, the
update is judged in two stages. The first proves the machinery files are byte for byte the
release's own. The second runs the release's own verifier over the definitions on the
branch, with no secret. A red result in either stage blocks the merge. A release that
drops one of your `checks` entries is also left for a person to merge.
