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
| `.github/atomaton/config.yaml`, `models.yaml`, `agent-definitions/`, `delegates/`, `skills/`, `prompt-template.md`, `rulesets/`, `README.md` (your definitions) | **Left alone.** Nothing here is written. The pull request body shows what the release changed in them, under the heading `## 定義の差分`, as a diff between the two releases (not between the release and your edited copy). A diff too long for the body goes on in comments on the pull request; while the body says it is not all there, read the two releases instead. Taking any of it is your own commit. |
| Anything no release ships: your own workflows, skills you added, scripts you keep in `.github/atomaton/scripts/` | **Never looked at**, so never written or deleted. |

The release's copy of the machinery stands after the update even where you had changed it.
Nothing is lost: the update opens one follow-up issue naming each path of yours it
replaced and where your old copy still is, and the update's pull request does not merge
itself until the commits that restore them are on it. A path under `.github/`
that the new release no longer ships is compared with the release you are updating from.
If that release shipped it and yours is the same, the update deletes it, since nobody had
edited it. If yours differs, a definition is kept (a machinery file is overwritten like
any other, above): the pull request body lists it under `## このリリースから配られなくなったファイル`,
and the follow-up issue lists it under "Delete these (ここを消してください)" for you to delete or keep.
Paths the release you are updating from did not ship are not looked at, so a file left behind
by an older release stays.

Skills you wrote under the old flat layout, `skills/<category>/<name>.md`, are no longer
loaded: the runtime loads a directory holding a `SKILL.md`. They stay in your tree until
you rename them.

A release that needs steps by hand carries them at the top of its release notes on
[GitHub](https://github.com/yuma-seno/atomaton/releases). The latest such steps are in
[upgrade-notes.md](upgrade-notes.md) in this upstream repository (not copied into adopter
trees).

## How an update starts

An hourly workflow, `atomaton-new-release.yml`, compares your recorded version with the
latest release. What it does is set by `update.on_new_release` in `config.yaml`:

| Value | Behaviour |
| --- | --- |
| `issue` | Opens one notice issue (updated in place) with both versions, the release notes in between, and a preview of what the update would change. It closes itself once you are on that version. This is also what an unset or unknown value means. |
| `pr` | Starts the update immediately and opens a pull request. The template ships `pr`. |

`update.detection_scope` decides which releases are noticed: `all` (the template's
setting) notices every release newer than yours; `marked` notices only releases whose notes
carry the mark `<!-- atomaton:adopt -->`. An update never overwrites your `config.yaml`, so
a repository that already has `marked` keeps it until you change it.

To take a release yourself, either comment **`!upgrade`** on the notice (or any thread),
run **Atomaton Update** from the Actions tab, or — with no token — run
[`update.ts`](#without-the-token-updatets) on your own machine. The first two follow the
same `on_new_release` policy when the update has to stop.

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

Without the token you have two routes. **A:** create the token and set it as the
`ATOMATON_UPDATE_TOKEN` secret, then comment `!upgrade`. **B:** run `update.ts` from your
own checkout, below. The notice issue offers both when the token is not set.

### Without the token: `update.ts`

From the repository's folder:

```bash
bun .github/atomaton-runtime/local-scripts/update.ts            # the latest release
bun .github/atomaton-runtime/local-scripts/update.ts --to v0.1.115
```

It does the update's own work with your `gh` login instead of the secret: it cuts a branch
from `origin/<base_branch>`, overwrites the machinery with the release's files, pushes the
branch and opens the pull request, then returns you to the branch you started on. It needs
`gh` logged in with the `workflow` scope; if that is missing, run
`gh auth refresh -h github.com -s workflow`.

It stops before writing anything when:

- the working tree is dirty;
- `gh` is not logged in, or lacks the `workflow` scope;
- you are already on the latest release (or the one named with `--to`);
- an update pull request for that release is already open;
- the remote work branch has diverged from what the script would push.

If you have no bun, use the [by-hand appendix](#appendix-by-hand).

## What decides whether the update merges

Two gates leave the merge to a person: the pull request is authored by the token's owner
(`human-authored`), and it changes `.github/**` (`governance-change`). Beyond that, the
update is judged in two stages. The first proves the machinery files are byte for byte the
release's own, and refuses a release whose workflow files GitHub would not load: invalid
YAML, a context used in a key that does not offer it, or an operator the expression language
does not have. This is not a full workflow linter, and it is your installed release that
does the checking, so a new rule protects the updates after the one that brings it. The second runs the release's own verifier over the definitions on the
branch, with no secret. A red result in either stage blocks the merge. A release that
drops one of your `checks` entries is also left for a person to merge.

A release that changes what your agents are instructed by (`agent-definitions/`, `delegates/`,
`skills/` or `prompt-template.md`) is never merged by the machinery. The `engineer` agent is
started on the update branch, once, to take the change into your definitions: it keeps what you
added and changed, fixes calls to tools the release removed, and reports what it left out. It
may change `config.yaml` or `models.yaml` only where required by definition validation, by the
pull request body's `## config.yaml の警告` or ``## `setup_commands` から移す行`` sections, or
by the setup/migration steps at the top of the release notes after the old version through the
target version (read at `https://github.com/yuma-seno/atomaton/releases`, since adopter trees
do not contain upstream `docs/setup/upgrade-notes.md`), citing the backing instruction for
each changed setting in its report. It hands a change to `reviewer`, and a person merges, also
when nothing needed changing. A change to `config.yaml`, `models.yaml`, `rulesets/` or
`README.md` alone does not count. When the project has an `engineer` definition and the
definitions' diff is complete on the pull request, the pull request body ends with
`_Opened by \`engineer\`_` (without `atomaton:origin-agent`), so `reviewer` returns findings
and the merge queue returns failures to `engineer`. With no `engineer` definition, or when the
request cannot be posted, the pull request says so and a person takes the change in. There is
no setting for this.

While the body says the definitions' diff is not all there (`definition-diff=incomplete`), or the
body cannot be read, `engineer` is not started for either reason here or below, and the machinery
does not merge the pull request.

When the update's CI is red and the thread names nobody, the `engineer` agent is started
once (not while a run is working on the pull request, or after one handed it back to a
person), on the update branch. Where the same verdict also starts it for changed agent
instructions, both are asked in one comment. A comment carrying `atomaton:update-repair`, the end of the
failed job's log and a brief says what to fix: only `.github/atomaton/` and your own code,
the cause first looked for in the body's `## 定義の差分`, and a fault in the release itself
handed back to a person. A second red, or a project with no `engineer` definition, mentions
a person as for any other pull request. There is no setting for this.

## Older update pull requests

Opening (or rewriting) an update pull request closes the open ones for older releases, with a
link to the newer one, and closes their follow-up issues. Their branches are kept. A closed one
counts as declined, for its own release only. One that carries a commit whose author or
committer is not `atomaton[bot]` (a person's, or `engineer`'s), or whose commits cannot be read,
stays open: a comment there names the newer pull request, and you close it.

## Appendix: by hand

For a machine without bun. The workflow overwrites the machinery with the release's own files and leaves your
definitions alone. The commands below do the machinery half the same way, and go further
on the definitions than the workflow does, merging them three ways on one branch. They
differ in what the machinery gives you around them: finding what the overwrite replaced
— and resolving what the merge could not do — is yours.

**Only the machinery is extracted.** Extracting the whole archive with `unzip -o` would
replace your definitions with the release's copies, with nothing compared, so the
extract below names the runtime, the workflows and the release ledger and nothing else.
The definitions are merged three ways with `git merge-file`, against the release your tree came from.
What makes the overwriting safe is the branch and the comparison, not the extract.

```bash
# A branch: the extract below replaces the machinery, and some of it may be yours.
git switch -c take-release

# The release this tree is on, read from the commit: the extract replaces the manifest.
base=$(git show HEAD:.github/atomaton-release.json | jq -r .version)
gh release download v0.1.115 -R yuma-seno/atomaton -p atomaton-delivery.zip
gh release download "$base" -R yuma-seno/atomaton -p atomaton-delivery.zip -O atomaton-base.zip
n=$(mktemp -d) && unzip -q atomaton-delivery.zip -d "$n"
d=$(mktemp -d) && unzip -q atomaton-base.zip -d "$d"

# The machinery is the release's: overwrite it. The definitions are not extracted.
unzip -o atomaton-delivery.zip '.github/atomaton-runtime/*' '.github/workflows/*' .github/atomaton-release.json   # run at the repository root

# Every path of the release, by what it is. A definition is merged three ways against the
# release this tree came from; a definition both sides changed on the same lines is not written, and is named. A machinery
# path this tree had written itself is named: the extract replaced it.
jq -r '.files[]' .github/atomaton-release.json | while IFS= read -r p; do
  case "$p" in
    .github/atomaton/config.yaml|.github/atomaton/prompt-template.md|.github/atomaton/README.md|\
    .github/atomaton/agent-definitions/*|.github/atomaton/delegates/*|.github/atomaton/skills/*|.github/atomaton/rulesets/*)
      if [ ! -f "$d/$p" ]; then
        if git show "HEAD:$p" > /dev/null 2>&1; then echo "added on both sides: $p"; else mkdir -p "$(dirname "$p")" && cp "$n/$p" "$p"; fi
      elif ! git show "HEAD:$p" > /dev/null 2>&1; then
        cmp -s "$d/$p" "$n/$p" || echo "deleted here, changed in the release: $p"
      elif git show "HEAD:$p" | cmp -s - "$d/$p"; then cp "$n/$p" "$p"
      else t=$(mktemp); if git merge-file -p -L ours -L base -L theirs "$p" "$d/$p" "$n/$p" > "$t"; then cp "$t" "$p"; else echo "conflict, left as yours: $p"; fi; rm -f "$t"
      fi ;;
    *)
      if [ ! -f "$d/$p" ]; then
        if git show "HEAD:$p" > /dev/null 2>&1; then echo "yours where the release adds one: $p"; fi
      elif ! git show "HEAD:$p" > /dev/null 2>&1; then echo "deleted here: $p"
      elif ! git show "HEAD:$p" | cmp -s - "$d/$p"; then echo "changed here: $p"
      fi ;;
  esac
done

# Your copy of each is still in the commit: git show HEAD:<path>, or git checkout HEAD -- <path>
rm -rf "$n" "$d" atomaton-base.zip atomaton-delivery.zip
```

Every path the loop prints is one decision, and the line says which kind it is.

- `conflict, left as yours` is a definition both sides edited on the same lines. The merge
  is made into a temporary file and written over yours only when it is clean, so the
  file in your tree is still your copy and holds no conflict markers. Resolving it is
  yours: compare `git show HEAD:<path>` with the release's copy, keep what you meant and
  take the release's change in beside it.
- `added on both sides` and `deleted here, changed in the release` are the same kind of
  conflict: compare `git show HEAD:<path>` with the release's copy and
  write the file you want.
- `changed here` is a machinery path you edited, `deleted here` one you deleted that the
  release still ships, and `yours where the release adds one` a file of yours standing
  where the release now brings its own. `git checkout HEAD -- <path>` puts yours back over
  the release's copy; leaving it alone keeps the release's.

A definition that merged cleanly is already in your tree and is not printed. The
comparison is against the release this tree came from and not against the one being taken,
which is the half that is easy to get wrong: a path the release changed and you never
touched differs from the new release and is not a local difference at all. Nothing on the
list is deleted either way, so the paths upstream stopped shipping are still the separate
list [above](#what-an-update-does-to-each-path).

The archive is downloaded into the repository root and removed at the end, so it is
untracked while the procedure runs and nothing stages it.

Name the version rather than taking `latest`, and read the upstream changes between
yours and the next one (`gh release view`, or compare the two tags) rather than
rediscovering them in a diff. Your own skills live under `skills/project/`, which no
release ships, so neither the extract nor the merge touches them. What by hand does not
give you is the pull requests, the checks run on them, the follow-up issue naming what was
replaced, and the record of what was decided — for those, see [How an update starts](#how-an-update-starts).
