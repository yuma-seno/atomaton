# Which paths an update replaces, and which it merges

An update of the delivery tree asks every path a release ships one question — does the
release's copy replace this tree's, or is it merged into it? — and the class the path
is in answers it. The classes are constants in
`domain/machinery/machinery-code.ts`, beside the constant that says what a run
executes, and they are code rather than prose for the same reason that one is: a
release adds and removes paths, so a list written down on a page is right for one
release and quietly short for the next. A shipped path in no class is one no update
ever writes or merges, and nothing refuses it.

| Class | Declared as | Paths | What an update does |
| --- | --- | --- | --- |
| the machinery's | `MACHINERY_CODE_ROOTS` (`isMachineryCodePath`) | `.github/atomaton-runtime/`, `.github/workflows/` | replaces the file with the release's copy |
| the release ledger | `MACHINERY_OVERWRITE_EXCEPTIONS` | `.github/atomaton-release.json` | reads it, then replaces it |
| yours | `DEFINITION_PATHS` (`isDefinitionPath`) | `config.yaml`, `agent-definitions/`, `delegates/`, `skills/`, `prompt-template.md`, `rulesets/`, `README.md` — all under `.github/atomaton/` | merges it three ways against the release this tree came from |

The two questions an update asks are `isOverwrittenByUpdate` — the first row plus the
second — and `isDefinitionPath`, the third. A path no release ships is never named by
a plan, because a plan enumerates the release: your own workflows, a skill you added,
and the scripts some trees keep in `.github/atomaton/scripts/` are never written,
deleted or merged.

## Why the release ledger is a class of its own

`.github/atomaton-release.json` is machine-side and is not machinery code, and the two
halves of that are why it is neither of the other classes.

Machine-side, because it is what an update reads to know which release it is upgrading
from — written from the release, never by a project. Not machinery code, because
nothing executes it: `isMachineryCodePath` answers which files a run runs, and the
check that holds an update's machinery to a release byte for byte stays inside that
question.

Nor can it be merged. Both sides of a three-way merge of it name a version, so the
conflict is by construction, and every way out of it writes a version no release ever
shipped — while the version is what the rest of the update is compared through. So an
update reads the ledger before it overwrites, replaces it with the release's own, and
records the version it read in the `Atomaton-Merge-Base` trailer of the branch the
definitions are merged on. That trailer is the merge's common ancestor, which is why
reading the old ledger first is not tidiness.

## `defaults.yaml` is the machinery's

`.github/atomaton-runtime/defaults.yaml` (`DEFAULTS_FILE`) is under the runtime root,
so it is machine-side by the same rule as everything else there, and an update
replaces it. What decides a path's class is the ROOT it is under, not whether the file
is a program: the defaults file is read at the start of every run rather than executed,
and that changes nothing about who owns it.

A project overrides an entry of it in `config.yaml`, which is a definition path and
merges. The defaults file is what those overrides sit on, so a local edit to it would
be a second default that nothing shows.

## The executable bit

A merge reads content, and a file's mode is not content, so the one case that needs a
rule of its own is a mode that differs between the two sides:

**A definition-side path that arrives with the executable bit set takes upstream's
mode.** The content is merged as usual; the mode is the one the release ships, never
this tree's, and never whichever side the content came out of. Keeping the local mode
instead would make a mode a local difference that nothing reports: a list of files
does not carry modes, so no conflict list could name it.

No definition path has the bit today. Every file the current release ships outside
`.github/atomaton-runtime/` is mode `100644`, and every executable file in it is under
that root — `scripts/`, `tools/hooks/` and `tools/mcp/`. A binary cannot arrive on the
definition side either: the release refuses any shipped file that is not UTF-8 text or
that holds a NUL byte, so what is left there to merge is text.

Your own executable scripts, such as the ones under `.github/atomaton/scripts/`, are in
no class: a plan enumerates the release, so an update never looks at them and no mode
is decided for them.

The update itself, and what it does to a tree that has edited these files, is
[what an upgrade replaces, and what is yours](boundaries.md) and
[move to a newer release](tasks/move-to-a-newer-release.md).
