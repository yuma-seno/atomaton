# Security: who can start a run, and what it can cost

Only a person with write access to the repository can start an agent, so outside contributors can neither inject instructions nor spend your model budget. Secrets are confined: a tool only receives what its own configuration names, and the shell tool runs as a separate OS user that cannot read the run's keys. Cost is bounded by who may start a run, by a stop on runs that change nothing, and by a four-hour job limit; there is no token or spend ceiling, so set a limit with your model provider. A few protections exist only as GitHub settings, listed at the end.

## Who can start an agent

Anyone can open issues, comment and raise pull requests, but none of that dispatches an agent unless the actor has write (or admin) permission on the repository, which the issue and comment entry points ask GitHub's collaborator permission API before starting anything. The event's `author_association` is not used: a private organisation member can arrive as `NONE`. Agents themselves reach the runner through `workflow_dispatch`, which an outside contributor cannot invoke.

Two workflows listen on `pull_request_target`, which runs in your base repository's context: `atomaton-pr-entry.yml` and `atomaton-pr-closed.yml`. `atomaton-pr-closed.yml` acts on a merge and on a close without merge. For a close it requires the pull request's branch to be in your own repository, so a fork cannot start an agent that way. These are the two files to allow in your Actions policy ([GitHub settings](../setup/github-settings.md)). Review that trust model before adding any `pull_request_target` workflow of your own.

## Reserved variables

Some names are reserved: you cannot put them in `tools.secrets`. A reserved name is rejected when the configuration is read, rather than silently skipped. They fall into these groups:

- The run's own credentials, such as `ORCAROUTER_API_KEY` and `CODEX_API_KEY`.
- Variables the runner sets for the agent, such as `GH_TOKEN`, `GITHUB_RUN_ID`, `ATOMATON_RUN_DIR`, `ATOMATON_RUN_URL`, `ATOMATON_DISPATCHED_BY`, `ATOMATON_ASK_ID`, and the `XDG_*` and package-cache directory variables.
- Anything that moves a credential: each provider's `*_BASE_URL` (`OPENROUTER`, `ORCAROUTER`, `ANTHROPIC`, `COPILOT`, `OPENAI`), `ATOMA_PROVIDER` (retired: nothing reads it, but the name stays reserved), the `ATOMA_*_BIN` variables and `ATOMA_ANTIGRAVITY_EFFORT`. The endpoint is where a key is sent and the binary is which program receives it, so letting a definition set either would let it redirect a key.

Checks and deployments have their own separate reserved lists.

## Which credentials a tool holds

Credentials are never inherited. A tool server receives only the secrets named in its own `env:` block, and `shell` receives none. A delegated sub-run gets provider keys from a file that is deleted before any tool starts, not through its environment. See [tools](tools.md).

## Separate OS users

The `shell` server, and any server you add yourself, run as the `atomaton-untrusted` user. The runner may start commands as that user and as nobody else. The shipped servers that hold credentials run as a different user, and the credentials directory is mode `0700`. A command in `shell` therefore cannot read the keys the run holds.

This protects a key from a tool that was not given it. It does not protect a key you route to a third-party server: assume that server and the other untrusted servers can read it.

## Cost limits

- **Who may start a run.** The member check above is the first bound: untrusted input spends nothing.
- **Repeating runs.** A chain of handoffs stops when an agent has named itself twice in a row, or when two agents have named each other four times in a row (two round trips), with no commit pushed by any of those runs. The run still finishes and reports; only the handoff is withheld, and a comment says which agent would have run next. `/<agent>` resumes it. A person's comment, a pushed commit, a run that names nobody or a third agent resets the count. A loop through three or more agents is not stopped. Neither number is configurable.
- **One run's time.** The runner job times out at 240 minutes. The agent must finish five minutes earlier, to leave time to save the session and report. This is not configurable. A run stopped on that budget saves its session and `/<agent>` continues it; a run killed by the job timeout is lost.
- **No token or spend ceiling.** Chain length is not capped, and nothing limits tokens. Use your provider's spend limit for a hard cap.

## What agents will not merge

With `merge.policy: auto`, agents still leave these to a person ([pull requests](pull-requests.md)):

- A pull request that changes a path in `merge.governed_paths`, which ships as `.github/**`.
- A pull request that a `merge.gates` entry claims.
- A pull request a person opened.

## What GitHub settings must protect

These live in repository settings. Merging a file does not apply them, and a workflow cannot apply them for you.

- **Workflow permissions.** A workflow's `permissions` block can narrow its token but never widen it. In Settings > Actions > General, allow read and write permissions and turn on "Allow GitHub Actions to create and approve pull requests".
- **Actions policy.** Allow `pull_request_target` for the two workflows named above, and no others.
- **The branch ruleset.** `.github/atomaton/rulesets/main.json` targets your default branch: no deletion, no force-push, a pull request required with merge commits as the only method, and the `atomaton-check` status required. A person with admin must import it; a workflow cannot, and if it is missing nothing reports that.
- **Merge method.** Allow merge commits only, and delete head branches automatically. Squash and rebase rewrite commits, so a tag on a branch's own commits could not deploy.
- **Held checks.** GitHub holds `pull_request` runs on an agent's pull request for approval, so a check can sit at `action_required`. That is expected; do not delete the held run.

No agent definition declares a provider-side web tool, so web access goes through the `web` server, which is logged and size-capped.

Setup steps are in [GitHub settings](../setup/github-settings.md).
