# Control who merges

**Decide what an agent may merge on its own, in `merge:` in `.github/atomaton/config.yaml`.** Three keys, and any one of them firing hands the merge to a person:

```yaml
merge:
  policy: auto                 # or manual
  governed_paths:
    - ".github/**"
    - "db/migrations/**"
  gates:
    - reason: "This adds a database migration. Please check it before merging."
      when:
        files_added: ["db/migrations/**"]
```

Defaults and allowed values are in [config.md](../reference/config.md#merge). How a pull request is reviewed and merged is in [pull-requests.md](../concepts/pull-requests.md).

## Let agents merge (the default)

`merge.policy: auto` lets an agent merge a pull request when nothing else objects. `merge.governed_paths`, `merge.gates` and whatever your GitHub ruleset requires still apply.

## Never let an agent merge into the base branch

`merge.policy: manual`. An unrecognised value is read as `manual` until you fix it.

## Keep some paths for a person

Add them to `merge.governed_paths`. An agent reviews and reports on a pull request that touches one, and stops; the merge is yours. The default is `[".github/**"]`, because that is where an agent's limits live (which credentials reach a run, the scripts the runner executes, what a ruleset requires). A list you write **replaces** the default, so keep `".github/**"` in it unless you mean to drop it. `[]` turns the gate off.

A pattern is a literal path, or a directory followed by `/**`. A leading `!` takes a path back out, and the last pattern that matches a file decides, as in `.gitignore`:

```yaml
merge:
  governed_paths:
    - ".github/**"
    - "!.github/atomaton/skills/**"
```

That governs `.github/` except the skills. A list made only of exclusions is refused.

## Escalate on something a path cannot say

Use `merge.gates` for a label, a title or the kind of change. Each gate has a `reason` (relayed to a person verbatim) and a `when` whose conditions must all hold: `files_added`, `files_removed`, `files_modified`, `files_changed`, `labels` (applied by a person) and `title_matches`. A misspelled condition or a gate with no conditions stops the merge with a message instead of being ignored. The conditions are listed in [config.md](../reference/config.md#mergegates).

## What none of this covers

These three apply to the merge that carries work into the base branch. A sub-issue's pull request merges into its parent's branch and is not stopped by them; the change meets the gate on the pull request that carries the parent's branch to the base.

Branch protection on GitHub is separate and still applies: required checks and the allowed merge method are in [github-settings.md](../setup/github-settings.md).

Check the config before you push it:

```sh
bun run .github/atomaton-runtime/scripts/validate-deliverable.ts --root .
```
