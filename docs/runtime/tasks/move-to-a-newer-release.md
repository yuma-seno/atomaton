# Move to a newer release

An adopted tree is a copy, and the machinery is what keeps it current. Taking a
release does two different things to the two halves of it: the **machinery** (the
runtime and the workflows) is overwritten with the release's own files, and your
**definitions** (the config, the agent definitions, the delegates, the skills, the
prompt template) are merged three ways, so your words stay and the release's change
comes in beside them. Which path is which is
[the boundary the update reads](../update-boundary.md). This page covers both, the
migration caveat for the first intake after this method was introduced, and the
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
  it opens is the thread. A second pull request stacked on it carries your definitions
  merged with the release's; the machinery merges it when the merge is clean, and where
  it conflicted the markers wait for somebody to resolve them.
- `pr-agent` — the same as `pr`, with
  [`agents.on_update_conflict`](../../work/reference.md#agentson_update_conflict)
  naming the agent started on the stacked pull request to resolve the conflicts.

The template itself ships `pr-agent`, the agent name included. A repository that
would rather read the notice first deletes the line, or sets `issue` — which is
also what an absent key means.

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

`pr` and `pr-agent` need `ATOMATON_UPDATE_TOKEN`, which the update needs anyway.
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

The run reads your tree and the releases and opens up to two pull requests:

1. **The update's pull request** — the *parent*. It overwrites the machinery with the
   release's own files on a branch, and touches no definition. The check that holds
   the machinery to the release byte for byte is made over the machinery only.
2. **The definitions' pull request** — the *child*, stacked on the parent's branch: its
   base is the update branch, not your default branch. It carries your definitions
   merged three ways against the release your tree came from. When that merge changes
   nothing — your definitions are already what the release would leave — there is no
   child at all: GitHub cannot open a pull request with no difference, and nobody
   would have anything to read in it.

What happens next is decided by what the merge found, not by a flag.

## The three-way merge

For each definition the release ships, three copies meet: the release your tree came
from (the common ancestor), your tree's copy, and the release being taken. The machinery
makes the merge itself and makes it the same way every time:

- **Only one side changed it.** That side's copy is taken: your edit stays, or the
  release's change comes in.
- **Both changed it, in different places.** Both changes are kept.
- **Both changed the same lines.** The file is committed with conflict markers around
  the disagreement — your lines between `<<<<<<< ours` and `=======`, the release's
  between `=======` and `>>>>>>> theirs` — and its path goes on a list.
- **Deleted on one side, changed on the other.** A conflict in the same way. A deletion
  nobody contradicts is kept, and a file both sides added with different words is a
  conflict too.
- **The executable bit** follows the release; the rule is in the boundary page.

The list of conflicted paths is written once, in the trailers of the child branch's first
commit. If it is missing or unreadable the child's check fails rather than treating the
branch as conflict-free.

**No conflicts.** The machinery merges the child into the parent once the child's own
check has passed on its head. The parent then re-runs its verification, which is now of
"the release's machinery, your definitions", and merges into your default branch the way
any update does.

**Conflicts.** With `pr-agent`, the agent named in `agents.on_update_conflict` is
started on the child with a request like the one below; without it, the markers are a
person's to resolve on the child's branch. The child's check reads the listed paths and
stays red while one still holds a marker, and it also runs the release's definition
verifier over the merged definitions, so a resolution that breaks the schema fails there
rather than on your default branch. When the child merges into the parent, the parent
follows as above.

The request the machinery writes for the resolving engineer is this, with the release,
the common ancestor and the list filled in:

> Atomaton: this branch carries `<release>`'s definition files, merged three ways against
> `<base>` — the release this tree was on — and N of them conflicted. The markers are
> committed as they stand: everything between `<<<<<<< ours` and `=======` is this tree's
> own words, and everything between `=======` and `>>>>>>> theirs` is the release's.
>
> The conflicted files: (one per line)
>
> Resolve each of them on THIS branch, and commit here — not on a branch of your own and
> not on the update branch below this one. A resolution keeps both intents: this tree's
> wording stays where it was deliberate, and the release's change is taken in beside it.
> Deleting the markers without deciding which of the two survives is not a resolution, and
> neither is keeping one side and dropping the other.
>
> Nothing outside `.github/atomaton/` is yours to touch. `.github/atomaton-runtime/` and
> `.github/workflows/` on this branch are the release's own files, checked byte for byte,
> and `.github/atomaton-release.json` is the version ledger: a commit that moves any of
> them turns the check on this pull request red.
>
> When the markers are gone and the push is on this branch, end your run with a line
> naming `reviewer`.

The wording is `conflictDirective` in
`src/entrypoints/machinery/lib/stacked-update.ts`; if this page and the code differ, the
code is what is sent.

**While the child is open, the parent is red or waiting on purpose.** The parent holds
the new machinery and your old definitions, a pairing nobody validated, so its check may
be red until the child lands. The parent does not merge itself while a child stands, and
the patrol and the expiry notices do not read that red as a failure to send an engineer
to. If the update is run again, an existing child on the same parent head is left alone
and a child somebody may be resolving is not rewritten; a parent that moved is rebuilt
only when nothing stands on it.

A machinery path your tree had edited is still replaced, and still named: one follow-up
issue lists each with where your copy is, and the parent's pull request waits for the
commits that write them back.

A restoring or resolving commit is an agent's, on a pull request the machinery opened,
and neither of those facts moves the other. The machinery dispatches no further update
onto a branch whose tree is no longer the one it applied — it stands down, and says so on
the thread.

Two gates leave the merge of the parent to a person, and both are about this pull request
rather than about who wrote the last commit — it is authored by a person (the token's
owner), which is `human-authored`, and it changes `.github/**`, which is
`governance-change`.

## First intake after this method: what is different once

The change that introduced the stacked method is itself delivered by the machinery you
already have. So in an adopting repository **the first intake that brings it still runs the
old method**: the full overwrite of the delivery tree, definitions included, and the
follow-up issue and restoring commits for whatever your tree had written. The stacked
pull request and the three-way merge apply from the release **after** that one. Taking
it needs no special step; expect the follow-up issue once more and resolve it as before.

atomaton itself differs only in where its update pull request lands (directly on its
main), so it switches to the new method at its next self-intake.

The notice for a release that is taken by the old machinery therefore says what you will
see in one sentence: *this intake still overwrites everything and hands back what your
tree wrote; the next one merges your definitions on a stacked pull request.* A config
schema change that renames or removes keys of the old follow-up route is deliberately not
shipped in the same release, because the old machinery's validation would stop on it.

## Not yet confirmed: two checks across releases

Two things this method promises cannot be shown by merging the code, because each needs
real releases to pass through it. They are the closing conditions of
[#1431](https://github.com/yuma-seno/atomaton/issues/1431); that issue stays open until
both are observed, and merging the documentation and test change does not close it.

1. **One migration cycle from the old machinery.** The first intake of the release that
   carries this method runs the old full overwrite plus follow-up restore, and the
   release after it is taken as a stacked pull request.
2. **The second release on the new method.** A stacked pull request is created, the
   definitions are three-way merged, and where they conflict an engineer resolves them so
   that the child merges into the parent and the parent into your default branch.

The other cases — nothing differs, only your tree differs, only upstream differs, both
differ without conflict, a conflict, and a schema break that fails the definition
verification and is then fixed by an engineer — are covered by tests in the repository.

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
your definitions are merged with the release's three ways.

## Appendix: by hand

The workflow overwrites the machinery with the release's own files and merges your
definitions three ways, in two pull requests. The commands below are the same two halves
run yourself on one branch, and they differ in what the machinery gives you around them:
no stacked pull request, and finding what the overwrite replaced — and resolving what the
merge left conflicted — is yours.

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
  and resolving it is the same job the engineer does on the child pull request: keep what
  you meant and take the release's change in beside it. Search for `<<<<<<<` and commit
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
