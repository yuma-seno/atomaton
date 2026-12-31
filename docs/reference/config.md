# Configuration reference

`.github/atomaton/config.yaml` is where a project declares everything about itself. This page lists every key it accepts, with its default. The set of keys is the `schema` in `config-declaration.json`, which the release build writes into `.github/atomaton-runtime/`; the defaults are those of the shipped `config.yaml` and `.github/atomaton-runtime/defaults.yaml`. A key that is not listed here is one nothing reads.

An absent key takes the default in the third column. A value outside its allowed set is reported by the check on your pull request and the machinery behaves as though the key were unset, except where the entry says otherwise.

## Check your config before pushing it

```sh
bun run .github/atomaton-runtime/scripts/validate-deliverable.ts --root .
```

This is the same check that runs as the required check on an agent's pull request, run against a checkout or worktree. It reports unknown or misspelled keys, values outside the allowed set, an agent that has no definition, `checks` and `deploy` entries with a bad key or a bad wave, and a `your_workflow` that is not a file in `.github/workflows/`. It does not look at credentials or run your checks.

## All keys

| Key | Default | Allowed values |
| --- | --- | --- |
| `base_branch` | `""` (the default branch) | a branch name |
| `environment.system_commands` | `[]` | list of shell commands |
| `environment.setup_commands` | `[]` | list of shell commands |
| `environment.extras` | `{}` | map of name to `{commands, cache}` |
| `environment.max_reloads` | `3` | whole number; `0` means the default |
| `checks.jobs` | one entry, `secrets` (a secret scan) | list of entries ([pipeline-entries.md](pipeline-entries.md)) |
| `checks.your_workflow` | unset (`atomaton-check.yml`) | workflow file name |
| `deploy.on_merge` | `[]` | list of entries |
| `deploy.on_tag` | `[]` | list of entries |
| `deploy.on_demand` | `[]` | list of entries |
| `deploy.your_workflow` | unset (`atomaton-deploy.yml`) | workflow file name |
| `merge.policy` | `auto` | `auto`, `manual` |
| `merge.governed_paths` | `[".github/**"]` | list of path patterns |
| `merge.gates` | `[]` | list of `reason` + `when` |
| `update.on_new_release` | `pr` | `issue`, `pr` |
| `update.detection_scope` | `all` | `all`, `marked` |
| `chain.labels.in_progress` | `atomaton/in-progress` | a label name |
| `chain.labels.waiting_for_person` | `atomaton/waiting-for-person` | a label name |
| `chain.labels.waiting_for_retry` | `atomaton/waiting-for-retry` | a label name |
| `chain.labels.sub_issue` | `atomaton/sub-issue` | a label name |
| `chain.labels.launched` | `atomaton/launched` | a label name |
| `patrol.mode` | `on` | `on`, `off` |
| `api_quota.defer_below` | `200` | a number ≥ 0; `0` never defers |
| `agents.on_config_finding` | `engineer` | an agent name; required |
| `agents.on_agent_issue` | `atomaton` | an agent name, or `off`; required |
| `tools.secrets` | `[]` | list of secret names |
| `tools.servers` | `{}` | map of server name to entry |
| `tools.watch` | `{}` | map of hook level to path or list of paths |
| `tools.packages.npm` | unset | list of package names |
| `tools.packages.bun` | unset | list of package names |
| `tools.packages.pip` | unset | list of package names |

Notes on the table:

- `update.detection_scope` is written outright in the shipped `config.yaml` as `all`, and an absent key means `all` too. An update does not overwrite your `config.yaml`, so a repository that already has `marked` keeps it until you change it.
- `agents.on_config_finding` and `agents.on_agent_issue` must be set: a workflow starts them when no issue or pull request can name an agent, so there is nothing to fall back to. A missing key fails the pull request's own check.
- The `tools.packages` lists are not in the shipped `config.yaml`.
- `repositories` is not a `config.yaml` key; see [Repositories fetched before a run](#repositories-fetched-before-a-run).

## `base_branch`

Where agent branches start from and where their pull requests target. Empty means the repository's default branch. Set it if you develop on an integration branch and release by merging it elsewhere (`develop` into `main`, say); without it every agent pull request aims at the default branch.

## `environment`

These keys describe the runner every job starts on: the agent's own run, the checks and the deployments.

Setup has two stages, in this order: `system_commands` and the extras the job named, then `setup_commands`. Both run through `bash -c`, stop on the first failure, and receive no secret.

| | `system_commands`, extras | `setup_commands` |
| --- | --- | --- |
| Tree it runs in | the default branch's (a deployment: the merged ref's) | the job's working tree: a pull request's, in an agent run and a check |
| User in an agent run | the runner's, with `sudo` | one without `sudo` |
| User in checks and deployments | the runner's | the runner's |
| `$GITHUB_ENV`, `$GITHUB_PATH`, `$HOME` in an agent run | writable | not writable |

### `environment.system_commands`

What needs privileges: system packages, global installs, toolchains, anything that writes `$HOME`, `$GITHUB_ENV` or `$GITHUB_PATH`. What it writes to `$GITHUB_ENV` and `$GITHUB_PATH` reaches the later steps, `setup_commands` included. A file these commands use takes effect once it is merged, because they run in the default branch's tree.

```yaml
environment:
  system_commands:
    - sudo apt-get install -y libpq-dev
```

### `environment.setup_commands`

Installs what the tree declares (`bun install --frozen-lockfile`, say). It runs in the job's working tree, so in an agent run what a pull request's packages run at install time (a `postinstall`, say) runs here, as a user without `sudo`. A line that needs `sudo`, a global install, or `$HOME`, `$GITHUB_ENV` or `$GITHUB_PATH` belongs in `system_commands`. The template ships both empty because only the project knows what it needs. A tool server of your own needs `tools.packages` instead.

```yaml
environment:
  setup_commands:
    - bun install --frozen-lockfile
```

### `environment.extras`

Named additions to the environment, for setup too heavy to run on every job (an Android SDK, say). `system_commands` and `setup_commands` run on every job, so a heavy install there makes every check, deployment and agent run pay for it; an extra is installed only by the jobs and agents that name it.

```yaml
environment:
  setup_commands: [bun install --frozen-lockfile]   # every job: keep it light
  extras:
    android:
      commands: [./scripts/install-android-sdk.sh]
      cache: [~/android-sdk]
checks:
  jobs:
    - name: android-e2e
      extras: [android]
      commands: [./scripts/e2e.sh]
```

- A check chooses extras with `extras` on its entry ([pipeline-entries.md](pipeline-entries.md)). An agent chooses them with `extras` in its definition's frontmatter ([agent-definition.md](agent-definition.md)). Deployments choose none. Nothing is chosen by run state: a check or agent that declares no extras runs no extra's commands.
- A job runs `system_commands` first, then the commands of each extra it named, in the order named, then `setup_commands`. Extras run like `system_commands`: with `sudo`, in the default branch's tree. An extra cannot use what `setup_commands` installs.
- `cache` lists paths restored before the setup runs. Agent runs save them right after `system_commands` and extras, before `setup_commands` runs; checks that name a secret save them after the job. A check that names no secret only restores, because it runs the pull request's code and what that code leaves there must not reach later runs; if no agent or secret-naming check selects the same extras, such a check installs them every time. The cache key is `extras-` plus a hash of the selected extras' `commands`, so editing the commands invalidates it and nothing else does. The commands still run on a cache hit; write them so they find the cached files and do nothing.
- A name that is not declared here fails the job before anything is installed. A check entry naming one is also reported on the pull request that wrote it.

A check reads `environment.extras` and its own `extras` from the configuration on the default branch, as it reads `system_commands` and `setup_commands`. The pull request that adds an extra therefore does not run it: its checks still see the configuration without it, and the extra takes effect once the change has merged. Changes under `.github/**` are merged by a person.

### `environment.max_reloads`

How many times one piece of work may rebuild its environment (the `atomaton_env` tool's reload). The refusal at the cap goes to the agent, which carries on. `0` means the default of `3`, not "never": to stop reloading, remove `atomaton_env` from the agent's `mcp_servers` ([agent-definition.md](agent-definition.md)).

## `checks`

How a change is verified. Either let Atomaton run your checks (`checks.jobs`) or name `checks.your_workflow`. Declaring both is a configuration error.

### `checks.jobs`

A list of entries, each its own job; they run in parallel unless waves say otherwise. The keys of an entry are in [pipeline-entries.md](pipeline-entries.md). The commands are read from the default branch, so a pull request cannot add a check, rename one or widen what one reaches. The shipped list has one entry: a secret scan of what the branch adds, which fails closed (a scan that could not look fails rather than passing).

```yaml
checks:
  jobs:
    - name: test
      commands: ["bun test"]
    - name: cloud-names
      secrets: [AWS_ROLE_ARN]
      commands: ["./scripts/check-env-names.sh \"$ATOMATON_PR_TREE\""]
```

A check that needs a real credential runs in the default branch's tree with that secret, and receives the pull request only as a path to read.

### `checks.your_workflow`

The workflow Atomaton dispatches against an agent's pull request instead of its own lists. It must accept `workflow_dispatch` and be a file in `.github/workflows/`. Unset means `atomaton-check.yml`. Delete `checks.jobs` when you set it.

## `deploy`

How a merged change ships: one list per event, or `deploy.your_workflow`. Both is a configuration error. Entries take the keys in [pipeline-entries.md](pipeline-entries.md); the default timeout is 60 minutes.

| Key | Ships when |
| --- | --- |
| `deploy.on_merge` | A change lands on a branch; `branches` says which, default the default branch. |
| `deploy.on_tag` | A matching tag is pushed; `tags` is required, and `branches` is the branch the tag has to point into. |
| `deploy.on_demand` | Never by itself: run an entry by name from the Actions tab or with `gh workflow run atomaton-deploy.yml -f target=<name>`. |
| `deploy.your_workflow` | Names a workflow dispatched after a successful merge. Unset means `atomaton-deploy.yml`, which does nothing when nothing deploys on that merge. |

## `merge`

When a person, not an agent, performs the merge. Any one of the three firing is enough. They describe the merge that carries work to the base branch; a sub-issue's pull request merges into its parent's branch and none of them applies there.

### `merge.policy`

`auto`: an agent may merge when nothing else objects. `manual`: an agent never merges into the base branch. An unrecognised value is read as `manual` until fixed.

### `merge.governed_paths`

Changes here are a person's to merge: the agent reviews and reports, and stops. A pattern is a literal path, or a directory followed by `/**`, optionally prefixed with `!` to exclude. The list is read in order and the last match wins. A list written in the config replaces the default instead of extending it; `[]` turns the gate off. A list of only exclusions is refused.

```yaml
merge:
  governed_paths:
    - ".github/**"
    - "infra/**"
    - "!.github/atomaton/skills/**"
```

### `merge.gates`

Conditional escalations for things a path cannot say, such as "only when a migration is added". Each gate has a `reason`, relayed to a person verbatim, and a `when` whose conditions must all hold. Several gates are several situations.

```yaml
merge:
  gates:
    - reason: "This adds a database migration. Please check it before merging."
      when:
        files_added: ["db/migrations/**"]
```

| Condition | Matches when |
| --- | --- |
| `files_added` | a file the pattern claims was added (a rename into it counts) |
| `files_removed` | a file the pattern claims was deleted (a rename out of it counts) |
| `files_modified` | an existing file the pattern claims changed |
| `files_changed` | any of the three |
| `labels` | the pull request carries any one of these labels (applied by a person) |
| `title_matches` | the title matches this regular expression, case-insensitively |

Patterns take the same forms as `merge.governed_paths`. A misspelled condition, a pattern the matcher cannot honour or a gate with no conditions stops the merge with a message; a gate that cannot be read blocks instead of disappearing.

## `update`

What the machinery does when it notices a newer release of the template.

### `update.on_new_release`

| Value | Effect |
| --- | --- |
| `issue` | A notice only. Taking the release is your decision (`!upgrade` or the Actions button, see [commands-and-labels.md](commands-and-labels.md)). |
| `pr` | The update starts as soon as the release is noticed: it overwrites the delivery tree with the release's files and opens a pull request. A path you wrote yourself is overwritten too, and is not lost: the check on that pull request opens a follow-up issue naming each such path with its old content. The pull request does not merge itself while that work is outstanding. |

`pr` needs the `ATOMATON_UPDATE_TOKEN` secret, the same one the update needs to push and merge at all. Without it nothing starts and the notice is written after all, headed by a warning that says why. The shipped value is `pr`; an absent key means `issue`.

### `update.detection_scope`

Which newer releases are noticed. `marked` notices only releases whose notes carry the comment `<!-- atomaton:adopt -->` (only the whole comment counts; naming the token in prose does not). `all` notices every release newer than yours. A release nobody marked is silent and the run stays green. `marked` reads the release list first, so a list that cannot be read is an error rather than "nothing is marked".

## `chain`

What one run leaves for the next. When a chain of runs stops and asks a person is not configurable ([cost limits](../concepts/security.md#cost-limits)). An `after_runs_without_change` line left from an earlier release is ignored with a warning, and can be deleted.

### `chain.labels`

The five state labels the machinery writes ([commands-and-labels.md](commands-and-labels.md#state-labels)): `chain.labels.in_progress`, `chain.labels.waiting_for_person`, `chain.labels.waiting_for_retry`, `chain.labels.sub_issue` and `chain.labels.launched`, with the defaults in the table above. Change them only on a name collision. This level accepts names of your own, so a misspelling here is not caught by the config check; the check does require every value to be a non-empty label name. They are not the labels in `merge.gates`, which a person applies.

## `patrol`

### `patrol.mode`

Whether the half-hourly pass may re-dispatch a turn nobody is taking up: an agent was asked for and started nothing, or a run ended and the next never began. `on` (default; also what an absent key means) lets it look; it dispatches again a few times, then tells a person. `off` reads the threads and starts nothing. It never touches a node a person is holding, a request from outside the repository, or a node whose run is queued or running.

`off` does not stop the patrol's `dashboard` job, which reads every issue again about once an hour to keep the [issue tree dashboard](../concepts/issue-tree.md#the-dashboard) right. It writes only the `atomaton-dashboard` branch.

## `api_quota`

### `api_quota.defer_below`

When the token's remaining API quota (`rate_limit`, which costs none) is below this number, the patrol pass and the search index's daily sweep and full rebuild are skipped, and the log says why. Default `200`. A skipped sweep is retried by the next search; a skipped full build answers that search with an empty index and saves nothing. Not applied to `commit_and_push`, the reviewer's CI reads or stop monitoring. If `rate_limit` cannot be read, the work runs.

## `agents`

The agents a workflow starts when no issue or pull request can name one. Each is a name that must have a definition in `.github/atomaton/agent-definitions/`.

- `agents.on_config_finding`: started on the issue opened for an `ATOMA_CONFIG_FINDING` line, which is the core's report that the tools file it was handed has a defect it carried on past. Required. Default `engineer`.
- `agents.on_agent_issue`: started on a root issue an agent files while it works (`create_root_issue`). Required. Default `atomaton`. `off` files the issue and starts nobody; it is the one key here with an off switch.

## `tools`

What an agent can reach, and under what watch. Everything here is added to what every run already has ([tools.md](tools.md)); most projects never edit past it.

### `tools.secrets`

Repository secrets the servers may reach, by name. Default `[]`. Separate from the secrets a check or deployment names on its own entry: only these enter an agent's environment. Naming a secret authorises the run to hold it; the server's own `env` is what delivers it. The run fails on a name that is not shaped like an environment variable, a name the run already uses for itself (`GH_TOKEN`, `OPENAI_API_KEY`, ...), a duplicate, or more than ten names.

```yaml
tools:
  secrets:
    - SLACK_TOKEN
```

### `tools.servers`

Servers of your own, and overrides of the ones shipped. A name not shipped is added and needs a whole entry starting with `command`. A name that is shipped is merged field by field, one level deep (a `hooks` block you write replaces the server's), so you write only what you change:

```yaml
tools:
  servers:
    shell:
      request_timeout_secs: 7200
```

An entry takes `command`, `args`, `env`, `hooks`, `request_timeout_secs`, and the project-only `settings`; any other key is passed to the core untouched. A server cannot be named `hooks`. Nothing removes a shipped server; drop it from the agents that name it instead.

### `tools.watch`

Hooks that apply to every server, appended after the ones the machinery ships. A level (`before_tool`, `after_tool`, `before_compaction`) takes one path or a list.

```yaml
tools:
  watch:
    before_tool: ../../atoma/hooks/my_check.ts
```

### `tools.packages`

What a server of yours needs installed on the runner. `tools.packages.npm` names executables (installed globally, so a `command:` naming a program works); `tools.packages.bun` names libraries a server imports; `tools.packages.pip` names Python packages. The shipped servers' own packages are in the deliverable, not here. What your project's code needs goes in `environment.setup_commands`.

## Repositories fetched before a run

`.github/atomaton-runtime/defaults.yaml` carries a `repositories` section that is not a `config.yaml` key. Each entry is `repo` (`owner/name`) and `path` (one directory segment). The repositories are cloned `--depth 1` over https with no credential into a directory outside the work tree before the agent starts; a failure is a warning and the run continues. The shipped list has one entry:

```yaml
repositories:
  - repo: yuma-seno/awesome-atomaton
    path: awesome-atomaton
```

The file is replaced on upgrade and is not meant to be edited.
