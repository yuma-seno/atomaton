# Which paths an update replaces, and which it leaves

An update of the delivery tree asks every path a release ships one question — does the
release's copy replace this tree's, or is it left alone? — and the class the path
is in answers it. The classes are constants in
`domain/machinery/machinery-code.ts`, beside the constant that says what a run
executes, and they are code rather than prose for the same reason that one is: a
release adds and removes paths, so a list written down on a page is right for one
release and quietly short for the next. A shipped path in no class is one no update
ever writes, and nothing refuses it.

| Class | Declared as | Paths | What an update does |
| --- | --- | --- | --- |
| the machinery's | `MACHINERY_CODE_ROOTS` (`isMachineryCodePath`) | `.github/atomaton-runtime/`, `.github/workflows/` | replaces the file with the release's copy |
| the release ledger | `MACHINERY_OVERWRITE_EXCEPTIONS` | `.github/atomaton-release.json` | reads it, then replaces it |
| yours | `DEFINITION_PATHS` (`isDefinitionPath`) | `config.yaml`, `agent-definitions/`, `delegates/`, `skills/`, `prompt-template.md`, `rulesets/`, `README.md` — all under `.github/atomaton/` | leaves it alone; the pull request body shows what the release changed in it |

The question an update asks is `isOverwrittenByUpdate` — the first row plus the
second. `isDefinitionPath` names the third, whose change is only shown. A path no
release ships is never named by a plan, because a plan enumerates the release: your
own workflows, a skill you added, and the scripts some trees keep in
`.github/atomaton/scripts/` are never written, deleted or shown.

## What the definitions' diff is computed from

The update pull request carries, under the heading `## 定義の差分`, the diff of the
definition paths between the release this tree came from and the release it takes.
Both sides are read from the two release archives, never from this tree: the tree's
definitions are the project's own, and diffing them would show the project against a
release instead of what the release changed. Taking any of it is the project's own
change. A release that changes no definition says so under the same heading.

## Why the release ledger is a class of its own

`.github/atomaton-release.json` is machine-side and is not machinery code, and the two
halves of that are why it is neither of the other classes.

Machine-side, because it is what an update reads to know which release it is upgrading
from — written from the release, never by a project. Not machinery code, because
nothing executes it: `isMachineryCodePath` answers which files a run runs, and the
check that holds an update's machinery to a release byte for byte stays inside that
question.

Nor is it a definition: a merge of it would write a version no release ever shipped,
while the version is what the rest of the update is compared through. So an update
reads the ledger before it overwrites, which is how it knows the release the tree came
from, and replaces it with the release's own.

## `defaults.yaml` is the machinery's

`.github/atomaton-runtime/defaults.yaml` (`DEFAULTS_FILE`) is under the runtime root,
so it is machine-side by the same rule as everything else there, and an update
replaces it. What decides a path's class is the ROOT it is under, not whether the file
is a program: the defaults file is read at the start of every run rather than executed,
and that changes nothing about who owns it.

A project overrides an entry of it in `config.yaml`, which is a definition path and
is never replaced. The defaults file is what those overrides sit on, so a local edit to it would
be a second default that nothing shows.

The update itself, and what it does to a tree that has edited these files, is
[what an upgrade replaces, and what is yours](boundaries.md) and
[move to a newer release](tasks/move-to-a-newer-release.md).
