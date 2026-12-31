# Install dependencies the runs need

**Put the commands that install your tools under `environment`, and merge them:**

```yaml
environment:
  system_commands:          # needs sudo or a global install
    - sudo apt-get install -y libpq-dev
  setup_commands:           # installs what the tree declares
    - bun install --frozen-lockfile
```

`system_commands` run first, with `sudo`, in the default branch's tree. `setup_commands` run after them in the job's working tree; in an agent run that is a pull request's, so they run without `sudo` and cannot write `$HOME`, `$GITHUB_ENV` or `$GITHUB_PATH`. Both run before checks, before deployments and before an agent starts, and receive no secret ([config.md](../reference/config.md#environment)).

## Moving an existing `setup_commands`

If your `setup_commands` use `sudo`, install globally (`npm install -g`, `pip install`), or write `$HOME`, `$GITHUB_ENV` or `$GITHUB_PATH`, move those lines to `system_commands`. A line left behind fails the agent run at setup. A line that needs what `setup_commands` installs cannot move as it is, because `system_commands` run first.

## Who installs what

An agent has no `sudo` and cannot write outside the repository, so a missing tool has two routes:

| What is missing | What the agent does |
| --- | --- |
| A library your project declares | Edits the manifest and installs it. Ordinary work, committed with the change. |
| A system package or a global CLI | Adds it to `environment.system_commands`, reports and **stops**: the config needs your merge. |
| The environment is broken, or needs what it just declared | Calls the `atomaton_env` tool's reload. |

A reload runs both stages again and starts a new run. The commands come from the default branch and `setup_commands` reads the work tree, so a dependency an agent added to a manifest is installed by your trusted command, and the agent cannot edit that command. It also cannot conjure a system package your setup does not already ask for, because a line it just added to its branch is not on the default branch yet.

## The reload cap

Each reload starts a new run with a fresh time budget, so `environment.max_reloads` (default `3`; `0` means the default) caps them for one piece of work. At the cap the tool refuses and tells the agent to report instead. The refusal is a tool error, not the end of the run.

If an agent reported a missing dependency rather than installing it, it has already rebuilt as many times as it may. Add the system package or CLI to `environment.system_commands`, and raise the cap only if the rebuilds were making progress. To stop an agent reloading at all, remove `atomaton_env` from its `mcp_servers` ([agent-definition.md](../reference/agent-definition.md)).

## A tool server of your own needs something different

A program a tool server starts is installed with `tools.packages`, not setup commands ([add-a-tool-server.md](add-a-tool-server.md)).
