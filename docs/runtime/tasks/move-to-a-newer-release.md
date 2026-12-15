# Move to a newer release

An adopted tree is a copy, and the machinery is what keeps it current. Taking a
release does two different things to the two halves of it: the **machinery** (the
runtime and the workflows) is overwritten with the release's own files, and your
**definitions** (the config, the agent definitions, the delegates, the skills, the
prompt template) are not touched — the pull request shows what the release changed in
them, and taking any of it is your own change. Which path is which is
[the boundary the update reads](../update-boundary.md). This page covers both and the
by-hand procedure in the appendix at the end.

**You do not have to watch for it.** `atomaton-new-release.yml`, which ships with
the release, runs once an hour and compares `.github/atomaton-release.json` against
the latest release. When they differ it does what `update.on_new_release` says —
and that setting decides whether you are reading an issue at all.

In `issue` mode it opens one issue — updated in place rather than opened again
— carrying both versions, the release notes in between, a preview of what taking
the release would do to your tree (files written, files removed, and — most useful
— the paths that differ from the release your tree is on), and the paths upstream
no longer ships. Once a notice's version is the one you are on, it closes itself,
so an open one always means an upgrade is still waiting. It needs no secret of its
own: `contents: read` to read the releases and `issues: write` to write the
notice. Run it by hand from the Actions tab if you would rather ask now than wait
for the next run.

**It can also take the release for you.** `update.on_new_release` decides what
happens when the comparison finds a newer release, and what an unset key means
is the notice alone:

- `issue` — what this page has described so far, and what an unset key means.
  Nothing is taken until somebody says so.
- `pr` — no notice is written: the update is started instead, and the pull request
  it opens is the thread. Its body carries the diff of what the release changed in
  your definitions.

The template itself ships `pr`. A repository that would rather read the notice first
deletes the line, or sets `issue` — which is also what an absent key means. A value
this release does not know, such as the retired `pr-agent`, reads as `issue` too.

**Which releases are noticed at all** is
[`update.detection_scope`](../../work/reference.md#updatedetection_scope). An absent
key means every one — what repositories noticed before the key existed — and the
shipped template states `marked` outright. At `marked`, only the releases whose notes
carry the mark `<!-- atomaton:adopt -->` are noticed — an HTML comment, so it is
invisible in the notes as rendered, and only the whole comment counts: a body that
merely mentions the token `atomaton:adopt` carries no mark. A newer release with no
mark in its notes writes no notice and starts nothing, and the hourly run stays green.
The template marks a release when a stale tree should stop waiting for it, which is a
judgement about the release rather than about how far its version number moved.

`pr` needs `ATOMATON_UPDATE_TOKEN`, which the update needs anyway.
Without it nothing can be started, so the run settles for the notice it would have
written in `issue` mode — headed by a warning that says so — rather than leaving a
green run with nothing to show for it. The same happens, with a different sentence,
if GitHub refuses the dispatch.

The mode is a policy for what an update does when it stops, not for the command that
started it: `!upgrade` and the Actions button follow the same one.

## Taking it

Two ways, same machinery:

- Comment **`!upgrade`** on the notice (or any thread), or
- run **Atomaton Update** from the Actions tab.

The run reads your tree and the releases and opens one pull request. It overwrites the machinery with the release's own files on a branch, and touches no definition. The check that holds the machinery to the release byte for byte is made over the machinery only.

## The definitions' diff

Under the heading `## 定義の差分` the pull request body carries the diff of the definition paths between the release your tree came from and the release being taken, as a `diff` block. Both sides are read from the two release archives, never from your tree, so the diff shows what the release changed and not how your tree differs from it. When the release changes no definition, the same heading says so.

Nothing in `.github/atomaton/` is written. Taking any of the release's change is your own commit, made on your own terms.

A machinery path your tree had edited is still replaced, and still named: one follow-up issue lists each with where your copy is, and the pull request waits for the commits that write them back. The machinery dispatches no further update onto a branch whose tree is no longer the one it applied — it stands down, and says so on the thread.

Two gates leave the merge of the pull request to a person, and both are about this pull request rather than about who wrote the last commit — it is authored by a person (the token's owner), which is `human-authored`, and it changes `.github/**`, which is `governance-change`.

## What the verdict rests on

Your checks are not planned from the pull request's own tree. The job that reads
`checks` checks out the **default branch** first, so that a pull request cannot add a
check, rename one, or widen the secrets one receives — and the consequence is that an
update pull request is measured against the list the tree is *leaving*, not the one the
release brings.

One case follows, and it is the one that matters:

- **A release that drops a `checks` entry** is not merged on the green of the update
  head. Nothing on that head has run the shorter list the tree would have — and in the
  extreme, with no entries left, no check job runs at all and the verdict reads the
  skipped jobs as a pass. So the machinery leaves that pull request standing and a
  person merges it. An entry the release *adds* does not stop the merge: it starts
  running once this lands.

The update is also the one pull request that changes the machinery whose definitions
nothing else validates, so it is judged in two stages, and the second one is part of
the same verdict:

- **The first stage** proves the machinery code the overwrite wrote is byte-for-byte
  the release's own, read by the machinery already on your default branch. On that
  proof the pull request is exempt from definition validation — a release that changes
  the validator could not otherwise be taken at all.
- **The second stage** runs, from the release's own manifest rather than a fixed path,
  the verifier that release ships, over the definitions the branch carries. It runs
  with no secret and `contents: read` only.

Red in either stage is red: no merge, exemption or not.

## What it does not touch

The plan classifies every path the two releases ship; paths in neither release —
your own workflows, your project skills — are invisible to it and are never
written or deleted. One list is reported but never acted on: paths you have under
`.github/` that the target release no longer ships.

**Your own skills may need a rename before they load again.** A skill is a directory
holding a `SKILL.md`, and that is what the runtime loads. If you wrote skills under
the older flat layout — `skills/<category>/<name>.md` — then from the first run on a
release carrying that loader they are files it ignores: they stay in your tree,
nothing reports them, and the catalog simply stops listing them. The update cannot
move them for you, because your own skills are paths the release does not ship and
its plan never names them.

Moving one is a rename plus the name in its own frontmatter:

```bash
mkdir -p .github/atomaton/skills/<your-name>
git mv .github/atomaton/skills/<where-it-was>.md \
       .github/atomaton/skills/<your-name>/SKILL.md
# then set `name: <your-name>` in the frontmatter — the directory's own name, with
# no category in front of it
```

[Write a skill](../../agents/tasks/write-a-skill.md) is the layout, and the rules the
name is checked against.

**What did upstream delete?** The overwrite removes a path only when the release the
tree came from shipped it and the target does not. Everything else you have under
`.github/` — your own workflows, your project skills — is a file no release ever
shipped, so it stays. The list the update reports is still worth reading:

```bash
# Paths you have under .github/ that this release no longer ships.
# Your own files appear here too, which is why it is a list to read, not to pipe
# into rm.
comm -23 \
  <(git ls-files '.github/*' | sort) \
  <(jq -r '.files[]' .github/atomaton-release.json | sort)
```

## Which release do I have?

`.github/atomaton-release.json` says. It ships with the release and records the
version and every path the release contains:

```bash
jq -r .version .github/atomaton-release.json
```

How the machinery decides what replaces what is [what an upgrade
replaces](../boundaries.md): in one sentence, the machinery becomes the release's files,
path for path, and what your tree had at each of them is reported and handed back, while
your definitions are left as they are and the release's change in them is shown as a diff.

## Appendix: by hand

The workflow overwrites the machinery with the release's own files and leaves your
definitions alone. The commands below do the machinery half the same way, and go further
on the definitions than the workflow does, merging them three ways on one branch. They
differ in what the machinery gives you around them: finding what the overwrite replaced
— and resolving what the merge left conflicted — is yours.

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
# release this tree came from; markers are left where the two sides disagree. A machinery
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
      else git merge-file -L ours -L base -L theirs "$p" "$d/$p" "$n/$p" || echo "conflict, markers in the file: $p"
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

- `conflict, markers in the file` is a definition both sides edited on the same lines.
  The file holds conflict markers — yours after `ours`, the release's after `theirs` —
  and resolving it is yours: keep what you meant and take the release's change in
  beside it. Search for `<<<<<<<` and commit
  only once none are left.
- `added on both sides` and `deleted here, changed in the release` are the same kind of
  conflict without markers: compare `git show HEAD:<path>` with the release's copy and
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
list [above](#what-it-does-not-touch).

The archive is downloaded into the repository root and removed at the end, so it is
untracked while the procedure runs and nothing stages it.

Name the version rather than taking `latest`, and read the upstream changes between
yours and the next one (`gh release view`, or compare the two tags) rather than
rediscovering them in a diff. Your own skills live under `skills/project/`, which no
release ships, so neither the extract nor the merge touches them. What by hand does not
give you is the pull requests, the checks run on them, the follow-up issue naming what was
replaced, and the record of what was decided — for those, see [Taking it](#taking-it).
