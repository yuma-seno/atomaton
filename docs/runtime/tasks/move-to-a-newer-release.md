# Move to a newer release

An adopted tree is a copy, and the machinery is what keeps it current. Taking a
release replaces the delivery tree with that release's own files; what your tree
had written itself is not lost, it is handed back. This page covers both, and the
by-hand procedure is in the appendix at the end.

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
  it opens is the thread. It merges itself once your checks pass where nothing in
  your tree differed from its release. Where your tree differed, the release's copy
  replaces the difference and a follow-up issue names what stood there; the pull
  request waits for the commits that restore them.
- `pr-agent` — the same as `pr`, with
  [`agents.on_update_conflict`](../../work/reference.md#agentson_update_conflict)
  naming the agent started on that pull request to write the replaced paths back.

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

The run reads your tree and the releases, overwrites the delivery tree with the
release's own files on a branch, pushes it, and opens a pull request. What happens
next is decided by what your tree measured against the release it came from, not by
a flag:

- **Your tree differs nowhere.** The pull request requests the auto-merge; your
  repository's own checks run first, and when they pass it merges itself. The
  notice closes.
- **Your tree differs somewhere.** An edit, a deletion, or a file of yours standing
  where the release ships one: the release's copy replaces it, and what was there is
  named rather than lost. The first-stage check on that pull request reads the paths
  back out of the branch's own history and opens one follow-up issue listing each of
  them with its old content and where it still is, and the pull request does not merge
  itself while that work is outstanding. With `pr-agent` the agent named in
  `agents.on_update_conflict` is started on the pull request to write the paths back;
  otherwise the issue is yours to work through, and the restoring commits go on the
  same branch.

A restoring commit is an agent's, on a pull request the machinery opened, and neither of
those facts moves the other. The machinery dispatches no further update onto a branch
whose tree is no longer the one it applied — it stands down, and says so on the thread —
so the final form goes through the ordinary lane: your CI and the reviewer, on the head
those commits make. A person merges it.

Not because the exemption has shrunk: it is bounded by the pull request the machinery
opened and never by what that pull request's commits are. Two gates leave the merge to a
person, and both are about this pull request rather than about who wrote the last commit
— it is authored by a person (the token's owner), which is `human-authored`, and it
changes `.github/**`, which is `governance-change`.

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
replaces](../boundaries.md): in one sentence, the delivery tree becomes the release's
files, path for path, and what your tree had at each of them is reported and handed
back rather than merged.

## Appendix: by hand

The workflow takes a release by overwriting the delivery tree with the release's own
files. The commands below are that same route run yourself, and they differ from it in
one thing only: there is no follow-up issue, so finding the paths the overwrite replaced
— and deciding, per path, what goes back — is yours.

**An overwrite is what an update is now, so `unzip -o` is the right tool.** It was not
before: while the update merged three ways, an overwrite discarded your edits with
nothing compared and no report. What makes it safe is the branch and the comparison
after the extract, not the extract itself.

```bash
# A branch: the extract below replaces every path the release ships, and some are yours.
git switch -c take-release

# The release this tree is on, read from the commit: the extract replaces the manifest.
base=$(git show HEAD:.github/atomaton-release.json | jq -r .version)
gh release download v0.1.115 -R yuma-seno/atomaton -p atomaton-delivery.zip
unzip -o atomaton-delivery.zip   # the archive holds .github/, so run this at the repository root
gh release download "$base" -R yuma-seno/atomaton -p atomaton-delivery.zip -O atomaton-base.zip
d=$(mktemp -d) && unzip -q atomaton-base.zip -d "$d"

# Every path this tree had written itself: it differs from the release it came from.
# The base release first: whether it shipped the path says what the path was, and
# only then does HEAD say what this tree did with it.
jq -r '.files[]' .github/atomaton-release.json | while IFS= read -r p; do
  if [ ! -f "$d/$p" ]; then
    if git show "HEAD:$p" > /dev/null 2>&1; then echo "yours where the release adds one: $p"; fi
  elif ! git show "HEAD:$p" > /dev/null 2>&1; then echo "deleted here: $p"
  elif ! git show "HEAD:$p" | cmp -s - "$d/$p"; then echo "changed here: $p"
  fi
done

# Your copy of each is still in the commit: git show HEAD:<path>, or git checkout HEAD -- <path>
rm -rf "$d" atomaton-base.zip atomaton-delivery.zip
```

Every path that list prints is one decision, and the line says which kind it is:
`changed here` is a path you edited, `deleted here` one you deleted that the release still
ships, and `yours where the release adds one` a file of yours standing where the release
now brings its own. `git checkout HEAD -- <path>` puts yours back over the release's copy;
leaving it alone keeps the release's. The comparison is against the release this tree came
from and not against the one being taken, which is the half that is easy to get wrong: a
path the release changed and you never touched differs from the new release and is not a
local difference at all. Nothing on the list is deleted either way, so the paths upstream
stopped shipping are still the separate list [above](#what-it-does-not-touch).

The archive is downloaded into the repository root and removed at the end, so it is
untracked while the procedure runs and nothing stages it.

Name the version rather than taking `latest`, and read the upstream changes between
yours and the next one (`gh release view`, or compare the two tags) rather than
rediscovering them in a diff. Your own skills live under `skills/project/`, which no
release ships, so the extract never touches them; `config.yaml` is a file like any other
here and has no exception of its own, so an edit of yours to it is a path this list
names. What by hand does not give you is the pull request, the two checks run on it, the
follow-up issue naming what was replaced, and the record of what was decided — for
those, see [Taking it](#taking-it).
