# Pipeline entries

What an entry in `checks.jobs` or in a `deploy` list may contain. How the two sections are chosen between, and their defaults, are in [config.md](config.md#checks).

An entry is the same thing in both sections: a name, the commands that are it, the machine it runs on and the credentials those commands may reach. Each entry becomes one GitHub job, so it picks its own runner and a failure names itself.

```yaml
- name: cloud-names          # its job name; lowercase letters, digits and hyphens
  runs_on: ubuntu-latest     # a label, or a list of labels one runner must have
  secrets: [AWS_ROLE_ARN]    # repository secrets this entry, and only it, receives
  wave: 1                    # which batch it runs with; default 1
  timeout_minutes: 30        # its job's ceiling; default 30 for a check, 60 for a deployment
  commands:                  # in order, stopping at the first failure
    - ./scripts/check-env-names.sh
```

## Entry keys

The accepted keys are those in `entryKeys` of `.github/atomaton-runtime/config-declaration.json`. An unknown key is a configuration error.

| Key | `checks.jobs` | `deploy.on_merge` | `deploy.on_tag` | `deploy.on_demand` | Default | Meaning |
| --- | --- | --- | --- | --- | --- | --- |
| `name` | yes | yes | yes | yes | none | Job name. Lowercase letters, digits and single hyphens (`cloud-names`). In `deploy.on_demand` it is also the target you run by name. |
| `commands` | yes | yes | yes | yes | none | Shell commands, run in order; the first failure stops the entry. See [`commands`](#commands). |
| `runs_on` | yes | yes | yes | yes | `ubuntu-latest` | A runner label, or a list of labels one runner must have. One runner per entry; for several, write several entries. |
| `secrets` | yes | yes | yes | yes | none | Repository secret names this entry receives. The secret must already exist in the repository. |
| `wave` | yes | yes | yes | yes | `1` | Which batch the entry runs in. Whole number from 1 to 5, numbered without gaps. |
| `timeout_minutes` | yes | yes | yes | yes | `30` for a check, `60` for a deployment | The entry's job ceiling, in whole minutes from 1 to 360. |
| `extras` | yes | no | no | no | none | Names from `environment.extras` this entry's job installs, after `system_commands` and before `setup_commands`. See [config.md](config.md#environmentextras). |
| `tags` | no | no | yes, required | no | none | Tags that release the entry: a literal tag, or a prefix and a `*` (`v*`). |
| `branches` | no | yes | yes | no | the default branch | Branch patterns, literal or a prefix and a `*`. See below. |

## `commands`

In `checks.jobs` and in a `deploy` list, each element runs whole in its own `bash -e`. An element may span several lines (a YAML `|` block): variables, `set`, `if` and heredocs carry from line to line, and a failing line stops the entry. Nothing carries between elements: a variable or a `set` in one is not there in the next. A command reads an empty standard input. The log groups each element under its first line.

## `runs_on`

A string is one runner label. A list is the set of labels one runner must have, which is how a self-hosted runner is addressed. It is not several runners. This applies to the jobs that run your commands; the agent's own run stays on Linux.

```yaml
deploy:
  on_tag:
    - name: firmware
      runs_on: ["self-hosted", "linux", "gpu"]
      tags: ["fw-*"]
      commands: ["./build-and-flash.sh"]
```

## `secrets` and which tree runs

In `checks.jobs`, `secrets` decides which tree the commands run in:

- An entry that names no secret runs in the pull request's tree, with no secret slot in the job. A command such as `bun test` reads the change in place.
- An entry that names a secret runs in the default branch's tree and receives those secrets and no others. The pull request arrives as a path to read at `$ATOMATON_PR_TREE`: data, never something to execute.

### How much history a check without secrets has

Its working tree is a checkout of one commit (`fetch-depth: 1`), with no tags and no other branches. What a command can read beyond that depends on the repository:

| | Public repository | Private repository |
|---|---|---|
| Before your command | one commit | one commit |
| Fetching more | `git fetch --tags --unshallow origin` in the command | not possible: the job holds no token |

On a private repository the job fetches the history for the secret scan before any of the pull request's code runs, with a token that only that step holds, into a temporary git directory outside the work tree; the checkout itself stays one commit. A command that reads history there (`git log`, `git merge-base`, `git describe`, `git blame`) belongs in [`your_workflow`](#your_workflow), where your own checkout decides the depth.

The check commands themselves are read from the default branch, so a pull request cannot add a check, rename one or widen what one reaches. A deployment's `secrets` work the same way: the entry receives its own and no others. Inside a deployment, `$ATOMATON_DEPLOY_TARGET` holds the entry's name, so one script can serve several entries. For a check that needs a real credential, see [config.md](config.md#checks).

## `wave` and `timeout_minutes`

`wave` says what runs at the same time. Entries in the same wave run together; a wave starts when the one before it has finished, and nothing after a failed wave runs. A failure inside a wave does not cancel the entries beside it in a deployment, because they are separate deployments and a half-shipped wave is the state the rule avoids.

Number waves from 1 with no gaps and no higher than 5; the shipped workflow has one job per wave. Both mistakes are reported where they are written. A run packs the waves it selected again, so a run that selects only wave 2 starts it first.

```yaml
deploy:
  on_tag:
    - name: release-prepare
      tags: ["v*"]
      commands: ["./scripts/release.sh prepare"]
    - name: release-linux
      wave: 2
      tags: ["v*"]
      commands: ["./scripts/release.sh linux"]
    - name: release-publish
      wave: 3
      tags: ["v*"]
      commands: ["./scripts/release.sh publish"]
```

`timeout_minutes` is that entry's job ceiling. For `checks.jobs`, what a plan can use is lower than 360 per entry, because something waits for the whole plan: a wait lasts at most 330 minutes, spent as each wave's slowest entry plus 15 minutes of queue per wave. One wave can hold an entry of up to 315 minutes; two waves of 30 minutes leave 240 minutes of entry time between them. A plan that does not fit is refused where it is written. Nothing waits for a deployment plan, so only the per-entry limit applies to `deploy`.

A list that never mentions `wave` is one wave, so everything in it runs at once. Deployments used to run in declared order; a list whose order matters has to say so with `wave`.

## `branches` and `tags`

- `deploy.on_merge`: `branches` names the branches whose merged content ships. Omitted means the default branch, whatever it is called. `release/*` covers a family.
- `deploy.on_tag`: `tags` is required, because an entry claiming every tag is never what anyone meant. `branches` is the guard: a tag names a commit, not a branch, so `branches` says which branch that commit has to be inside. Omitted means the default branch.

In both lists `branches` means which branch's reviewed content the deployment ships. The list says which event releases it; `branches` says whose content it is.

## `deploy.on_demand`

Never ships by itself. Run one entry by name from the Actions tab, or:

```sh
gh workflow run atomaton-deploy.yml -f target=rollback
```

That works for an entry in any of the three lists. `on_demand` exists so a rollback has a place that answers to no event.

## `your_workflow`

`checks.your_workflow` and `deploy.your_workflow` name a workflow file of your own instead of the lists. The workflow must accept `workflow_dispatch`, and it receives nothing from the pull request's event payload on a dispatched run. Defaults when unset: `atomaton-check.yml` and `atomaton-deploy.yml`. Naming one and also writing a list in the same section is a configuration error. See [config.md](config.md#checks).

## Check the entries before pushing

```sh
bun run .github/atomaton-runtime/scripts/validate-deliverable.ts --root .
```

Unknown keys, a `wave` above 5 or with a gap, a `timeout_minutes` out of range, an `on_tag` entry without `tags` and a `checks.jobs` plan that outlasts the wait are reported by this command, as they are by the required check on a pull request.
