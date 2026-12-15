# What an upgrade replaces, and what is yours

What you receive has **two roots**, and which one a file is under is the whole
rule. `.github/atomaton/` is yours: the config, the agent definitions, the prompt
template, the skills, the rulesets. `.github/atomaton-runtime/` is Atomaton's: the
tool servers, their hooks, the defaults they start from, the packages they need,
and the scripts the workflows run. Nothing in it is a setting. `.github/workflows/`
is generated as well; GitHub decides where that lives. `.github/atomaton/README.md`
walks both directories from inside them, and says why the line falls where it does.

Which of those paths an update replaces and which it merges is
[the boundary the update reads](update-boundary.md) — three classes, one exception,
and the rule for the executable bit.

## How an upgrade decides, file by file

There used to be a table here saying which paths were yours outright, which were
replaced wholesale, and which were both. The table was a hand-written answer to a
question the machinery can measure, and a layout change upstream would have needed
it rewritten. It is gone, and what replaces it is a comparison between two
releases and your tree:

- **A file you never touched takes the new version, silently.** Whatever upstream
  did — added, changed, deleted — happens to your tree as if you had done it.
- **A file you changed is written over, and handed back.** An edit, a deletion, and
  a file of yours standing where the new release ships one are all the same fact:
  your tree differs from the release it came from. The release's copy stands there
  afterwards, and one follow-up issue names every such path with where your copy
  still is, so nothing is lost — it is restored by a commit on the update's pull
  request.
- **A file you deleted stays deleted, and so does a file of your own.** Nothing the
  release does not ship is looked at, so a path upstream stopped shipping is the
  only kind of removal an upgrade makes.

No path is special-cased. Whether your tree differs is measured from what it
actually holds, at update time — so a file you customised in a directory the
template mostly owns behaves exactly like one in a directory you own outright, and
a directory upstream adds needs no new rule to be handled correctly. Writing those
paths back is [yours to make](tasks/move-to-a-newer-release.md) — by hand, or by
asking an agent.

**Paths are not settings.** No key says where any of this lives, and that is a
decision rather than an omission: `.github/atomaton/README.md` gives the three
mechanisms that depend on these two directories being roots.
