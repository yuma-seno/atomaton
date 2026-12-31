# Run every job on a self-hosted runner

By default every job Atomaton generates runs on `ubuntu-latest`. A private repository
can move them all to a runner you operate — for example a pool from
[runpool](https://github.com/yuma-seno/runpool) — with one repository variable. Nothing
in `config.yaml` changes, and removing the variable puts everything back.

Why the runner is a variable and not a `config.yaml` key, and the options that were
rejected, are in the [design note](../design/runner-selection.md).

What this page says about behaviour is read from the generated workflows and the scripts
behind them. It has not been run end to end on a self-hosted pool; what is not measured
is listed at the end.

## Switch

1. Register the runners on the private repository. Give them labels the next step can
   name, such as `self-hosted`, `linux` and `runpool`.
2. Set the repository variable `ATOMATON_RUNS_ON` (Settings → Secrets and variables →
   Actions → Variables) to a JSON array of those labels:

   ```json
   ["self-hosted","linux","runpool"]
   ```

   It must be a JSON array. A bare label such as `self-hosted` is a valid `runs_on` in
   `config.yaml` but not here, and a value that does not parse stops every workflow at
   start-up — see [what warns you](#what-warns-you).
3. Start a run, open it in the Actions tab, and read the runner name the job reports. A
   self-hosted runner shows under the name you registered it with.

The three variables, and what each covers:

| Variable | Jobs it places |
| --- | --- |
| `ATOMATON_RUNS_ON` | every generated job — the default |
| `ATOMATON_RUNS_ON_AGENT` | only the `run` job of `atomaton-runner`, the one that starts the agent. Unset means `ATOMATON_RUNS_ON` |
| `ATOMATON_RUNS_ON_WATCH` | `atomaton-patrol` and `atomaton-run-watch`. Unset means `ATOMATON_RUNS_ON` |

For the jobs that run your own commands — the entries of `checks.jobs` and
`deploy.on_merge` — the order is: the entry's own
[`runs_on`](../reference/pipeline-entries.md#runs_on), then `ATOMATON_RUNS_ON`, then
`ubuntu-latest`. The `_AGENT` and `_WATCH` variables do not reach them.

The two planning jobs, `plan-checks` and `plan-deploy`, read `config.yaml` to find out
where the entries go, and run on `ATOMATON_RUNS_ON` themselves, like every other job.

**To go back**, delete the variable (or variables). The next run is on `ubuntu-latest`.

## What the runner image needs

The agent's `run` job calls these by name and installs none of them:

`sudo`, `useradd`, `visudo`, `setfacl`, `git`, `gh`, `jq`, `curl`, `node`, `npm`, `pip3`

The runner is expected to be a non-root user with passwordless `sudo`: the job creates
users for tool isolation, and installs the `atoma` binary into `/usr/local/bin` with
`sudo`. `bun`, `atoma`, the agent CLI and its adapter, and the npm tool-server packages
are installed by the job itself. `docker` is not used.

Before any of its work, right after the [reused-runner check](#safety), the `run` job's
step *Check the runner image has the tools this run needs* looks each name up with
`command -v` and fails the job once, listing everything missing ("this runner image
lacks: …"). A missing tool is therefore one red step at the top of the run, not a failure
partway through. The job does not install anything for you on a self-hosted image: put
the tools in the image.

An image that was tried: `myoung34/github-runner:ubuntu-noble`, as the `runner` user. It
has `sudo` without a password, `useradd`, `visudo`, `git`, `gh`, `jq`, `curl`, `node`
and `pip3`, and lacks `setfacl` (the `acl` package) and `npm`. That is a report from the
person who tried it, not something this documentation re-measured; the fix belongs in
the runpool image.

## When there are no runners

If the pool has no runner registered, or none free, a job stays `queued`. GitHub has no
queue timeout, and `timeout-minutes` only counts from the moment a job starts, so
nothing ends the wait.

`atomaton-patrol`, which runs every half hour, looks at the newest 100 queued workflow
runs. When any has been queued for more than 15 minutes, it opens one issue titled
*Atomaton: workflow runs are stuck in the queue*, lists the runs longest-waiting first,
and adds a `::warning title=Atomaton queued runs::` line to its own run log. It updates
that issue while runs stay stalled and closes it when none are. The 15 minutes is fixed
in this release and has no setting. A notice can therefore take up to about 45 minutes
to appear.

A queued run that has no job at all is not waiting for a runner: GitHub accepted it and
never created a job, so adding a runner does not help, and GitHub refuses to cancel,
force-cancel or delete it. The patrol checks each stalled run's jobs and puts those runs on
a separate issue titled *Atomaton: workflow runs with no jobs are stuck and cannot be
cleared*. The issue explains that the only remedy is to contact GitHub Support with the run
IDs, so its list is meant to be sent as it stands. A pass adds newly found runs and removes
a listed run once it reads that the run is no longer queued, has a job, or no longer exists.
A listed run whose status or job count cannot be read stays. A pass that changes nothing in
the list does not edit the issue, removing runs mentions nobody, and the issue closes when
the list is empty. A run that is not listed yet and whose job count cannot be read is
treated as waiting for a runner.

The patrol is a job too. With every job on one pool and no runner on it, the patrol
waits in the same queue and says nothing. Give the patrol and `atomaton-run-watch`
somewhere that is not that pool:

```json
["ubuntu-latest"]
```

as `ATOMATON_RUNS_ON_WATCH`. On a private repository that costs hosted minutes for those
two small jobs, and it is the only way the notice can arrive while the pool is empty.

## Safety

- **A public repository never uses the variables.** Each generated `runs-on` takes the
  variable only when the repository is private; otherwise it is `ubuntu-latest`. The
  reason is that `atomaton-check` runs a pull request's declared commands, so a
  self-hosted runner on a public repository would run a stranger's code on your
  machine. If a private repository is later made public, jobs return to
  `ubuntu-latest` on their own.
- **An explicit `runs_on` is not covered.** A `checks.jobs` or `deploy.on_merge` entry
  that names a self-hosted label in a public repository is not blocked, because a label
  alone cannot be told apart from a legitimate hosted one such as `macos-latest`. It
  only draws a warning. Do not use a self-hosted runner for a public repository.
- **Ephemeral runners are cleaner, not isolated.** A runner that is discarded after one
  job leaves no state for the next job, but the host stays what it was: its network
  reachability and anything mounted into it are still within reach of the job. Jobs that
  receive secrets — the agent's `run`, checks that name `secrets`, deployments — run on
  the same host.
- **A runner must be discarded after one job.** On a machine that survives between jobs,
  what a pull request's code left there (processes, files, a changed tool) reaches the
  next job, including one that holds secrets, and no clean-up step can undo that. So the
  first step of every job, *Refuse a runner that has already run a job*, writes
  `$HOME/.atomaton-runner-used` and fails if the file is already there. Give each job a
  fresh container or VM: registering with `--ephemeral` alone, on a machine that is then
  reused, is not enough. An image that already holds the file stops its first job, so
  remove it from the image. The check finds a runner that was set up wrong; it does not
  stop an attacker, who can delete the file.
- **A private repository can still be reached from a fork.** If the organisation allows
  workflows to run for pull requests from forks, those runs arrive through
  `pull_request_target` even on a private repository. Check that the setting that
  disallows running fork pull request workflows is on.
- **The runner must be x86_64.** The `atoma` binary is downloaded as
  `atoma-linux-x86_64`, so the agent job fails on an arm64 runner.
- **Do not hand the runner a Docker socket or host directories.** Whoever controls a
  job can use a Docker socket to control the host. The agent's tool isolation relies on
  root or `sudo`, so how strong the container's root is decides how well the host is
  protected.

## What warns you

| Where | When | What it says |
| --- | --- | --- |
| Pull request check *Warn about runner variables that are invalid or ignored* | a variable is not a JSON array, is an empty list, or has an entry that is not a non-empty string | "repository variable … is invalid", with the reason |
| the same | the repository is public and a variable is set | "… is set but ignored", because the repository is public |
| the same | the repository is public and a `runs_on` in `checks.jobs` or `deploy.on_merge` names a self-hosted label | "… names a self-hosted runner in a public repository" |
| `atomaton-patrol` | a run queued more than 15 minutes | the notice issue described above, which mentions the repository owner once, when it is opened; or, for a run with no jobs, the separate no-jobs issue |

The pull request step never fails the check: a warning that blocked merging would be a
second outage on top of the first. The pull request step reads the variables from the
repository, and the `runs_on` entries from the pull request's own `config.yaml`.

## What is not measured

- Whether `vars` reaches `runs-on` inside the reusable workflow `atomaton-runner.yml`.
  GitHub's rule is that a called workflow sees the caller's variables; nothing here has
  confirmed that for `runs-on`.
- A run on a real self-hosted pool of the whole path above.

These were not measured when this page was written: the run that wrote it can neither
push a throwaway branch nor trigger workflows. Settle them on the first real install
(the runpool runner) with the procedure below, and record the result here.

To settle the first two, push a throwaway branch with a workflow triggered by
`schedule`, `workflow_dispatch` and `workflow_call` whose `runs-on` is
`${{ fromJSON(github.event.repository.private && vars.ATOMATON_RUNS_ON || '["ubuntu-latest"]') }}`
and which prints that value, run it by each trigger, and read the output.
