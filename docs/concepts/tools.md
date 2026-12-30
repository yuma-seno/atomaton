# Tools

An agent can only use the tool servers its own `mcp_servers` list names, and a server receives a credential only if its own `env:` block names it. Atomaton ships a set of servers, `tools` in `config.yaml` adds to it, and an agent never holds a secret just because your repository has one. Reaching something outside GitHub takes three separate decisions: the secret exists, the run may hold it, and one named server receives it.

## What an agent can reach

- **The shipped set** lives in `.github/atomaton-runtime/defaults.yaml`: `files`, `files_readonly`, `shell`, `github`, `github_public`, `web`, `search`, `atomaton`, `attachments`, `atomaton_env`, `delegate` and `delegate_readonly`. Read the file to see a server's `command`, `args` and `env`; do not edit it, because an update replaces it. The full list is in [the tools reference](../reference/tools.md).
- **`tools.servers`** in `config.yaml` adds your own servers. A name Atomaton already ships is overridden field by field, so raising one timeout does not mean copying the whole entry. There is no way to remove a shipped server, and no need: a server nobody names is never started.
- **A name that does not exist** in an agent's `mcp_servers` stops the run before any tool starts. Every agent pull request is checked for this (see [pull requests](pull-requests.md)).
- **Read-only twins.** `files_readonly` is `files` without `edit` and `write`, and `atomaton_env` is `atomaton` without `launch_sub_agent`. A narrower `hooks` block on a shipped name in `tools.servers` replaces that server's.

## How a credential reaches a tool

A server gets only what its own `env:` names. Anything recognised as a credential is stripped from a server's environment first, so `env: {}`, the default, means no credentials.

`shell` ships with `env: {}`. It can run anything, so a credential it can read is one the agent can send anywhere. The GitHub token is therefore declared on the servers that call GitHub's API (`github`, `github_public`, `search`, `atomaton`, `atomaton_env`) and not inherited.

| Layer | Decides |
| --- | --- |
| Repository secrets | the value |
| `tools.secrets` | whether the run may hold it |
| `tools.servers.<name>.env: ${NAME}` | which server receives it |

Authorising a credential does not deliver it. To give a server a secret: add the repository secret, list its name in `tools.secrets`, and write `NAME: "${NAME}"` in that server's `env`. For a shipped server, an entry with only `env` overrides just that field. Never write the value, only the `${NAME}` reference.

`tools.secrets` rejects a malformed name, a reserved name, a duplicate and an eleventh entry, and the run fails rather than silently skipping them. The secrets a check or deployment names on its own entry are separate: they never enter an agent's environment, and need no routing step. A tool that needs a credential you would rather not give an agent can be a step in `checks.jobs` instead.

## Delegates

`delegate` runs one small piece of work (reading files, searching a tree, running one command) in a separate `atoma` sub-run and returns one report. Its transcript is thrown away, so the reading does not stay in your session.

| Server | Sub-run gets | Tools offered |
| --- | --- | --- |
| `delegate` | `files`, `shell` | `delegate`, `delegate_large` |
| `delegate_readonly` | `files_readonly` | `delegate_readonly`, `delegate_readonly_large` |

- **Not a second agent.** It runs once, cannot reach GitHub, cannot dispatch anything, and cannot delegate again.
- **Subset rule.** A sub-run's servers must be a subset of its caller's, checked at call time. A read-only agent such as the reviewer therefore uses `delegate_readonly`. If the caller's servers cannot be read, the call is refused.
- **Your files.** Each delegate is a folder under `.github/atomaton/delegates/` with `agent.md` (model and role prompt) and `tools.yaml` (servers handed to it), listed in `delegates.yaml`. The folder name is the tool name. The two files' server names must match, or the server refuses to start.
- **The model** is the delegate's entry in `.github/atomaton/models.yaml`. The shipped delegates list `antigravity` first, then `claude-code`, `orcarouter` and `openrouter`. Which provider works depends on the credential you hold (see [providers](../setup/providers.md)).
- **Credentials.** The sub-run is given provider keys through a file that is deleted at start, not through its environment, and it receives no GitHub token.
- **Time limit.** A sub-run stops after ten minutes and reports why.

## Limits

- Routing keeps a secret out of servers that were not given it. It does not protect against the server you gave it to.
- Nothing calls your own servers to see that they answer correctly; the pull request check only confirms they start (see [pipeline](pipeline.md)).
- Changing `tools.secrets` or `tools.servers` is a change to `.github/atomaton/config.yaml`, which agents cannot merge on their own (see [pull requests](pull-requests.md)).
