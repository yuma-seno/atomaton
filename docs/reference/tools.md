# Tools

What an agent can reach. Every run starts with the servers below; an agent gets only the ones its definition names in `mcp_servers` ([agent-definition.md](agent-definition.md)), and a server no agent names is never started. Your own servers and overrides go in `tools.servers` ([config.md](config.md#toolsservers)).

## Servers every run is offered

The set is `tools.servers` in `.github/atomaton-runtime/defaults.yaml`. That file is replaced on upgrade and cannot be edited; override a field from `config.yaml` instead.

| Server | What it is for | Credential in its `env` | `request_timeout_secs` |
| --- | --- | --- | --- |
| `files` | Reads, searches and changes files in the work tree. Tools are named `read`, `grep`, `glob`, `edit`, `write`, `list`, with no server prefix. | none | default |
| `files_readonly` | The same program started `--mode readonly`: `read`, `grep`, `glob`, `list` only, and `edit` and `write` are refused. For agents that must not change anything. | none | default |
| `shell` | Runs one foreground command. Guarded, and holds no credentials of its own. | none | 3660 |
| `github` | Issues, pull requests, comments and every Git mutation. Includes `edit_sub_issue_body` and `close_sub_issue`, which change or close a child of the run's issue that no agent has been started on, and refuse once its thread holds a dispatch record. | `GH_TOKEN` | 600 |
| `github_public` | Another repository's issues and pull requests: `search_public_issues` finds one by keyword, `read_public_thread` reads a thread whole. Read-only by construction. | `GH_TOKEN` | default |
| `web` | Fetches a URL. Searching the web is a skill, not a tool. | none | default |
| `search` | Ranked search over your repository's issues and code (`search_issues`, `search_code`). | `GH_TOKEN` | 300 |
| `atomaton` | Atomaton's own operations: sub-issues, handoffs, stopping a run. | `GH_TOKEN` | 600 |
| `attachments` | `fetch_attachment` saves a file a person attached on GitHub under `/tmp`; `publish_draft` puts drafts on an orphan branch and returns a URL for each. | none | 180 |
| `atomaton_env` | Rebuilding the run's environment, and concluding the run's own issue. | `GH_TOKEN` | default |
| `delegate` | Runs one small piece of work in a sub-run and returns what it found. Offers the writing pair from `delegates.yaml`. | the provider credentials | 660 |
| `delegate_readonly` | The same, for reading and searching only; the sub-run cannot write. Offers the read-only pair. | the provider credentials | 660 |

"Default" means no value is set in `defaults.yaml`. The file-wide hooks every server runs under are `workspace-guard.ts` (after each tool call: notices when the shared workspace has grown past what is carried to the next run) and `archive-before-compaction.ts` (before a session is compacted, archives it to `atomaton-data`). Your own hooks are appended with `tools.watch` ([config.md](config.md#toolswatch)).

`shell` is the one server that runs arbitrary commands, and so the one that runs third-party code such as a dependency's postinstall script. `$HOME` is the runner's: readable, not writable, for every tool.

## Credential handling

**Credentials in the servers this project ships** — `files`, `github`, `github_public`, `web`, `search`, `atomaton`, `attachments`, `delegate`. They run as `atomaton-tools`; the shell and third-party servers run as `atomaton-untrusted` and cannot read their environment blocks or the 0700 credentials directory. Each of these servers makes itself unreadable at startup and removes world-writable directories from its own PATH, so a peer process of the same user can reach neither its environment nor a binary it would run. A server that cannot become unreadable is reported and keeps serving, because what that leaves open is the peers of its own user. The shell is the one program that serves without the hardening: it holds no credential.

A secret reaches a server only through two steps: the repository secret is named in `tools.secrets` (authorises the run to hold it), and the server's own `env` entry maps it in (delivers it). Neither is enough alone ([config.md](config.md#toolssecrets)).

## Web fetching and search

`web` fetches whatever URL it is handed and returns the content; HTML becomes Markdown. Searching is the skill `.github/atomaton/skills/research/web-search/SKILL.md`, which tells agents to fetch a search engine's results page and read the links out of it. The endpoint lives in that file.

- **Use a different search service.** Edit the skill; nothing else changes.
- **Stop agents querying a public search engine.** Delete the search section of the skill. Fetching a page at a known address keeps working.
- **Remove web access.** Drop `web` from `mcp_servers` in the definitions that name it. There is nothing to delete in `config.yaml`: a server no agent names is never started.

A successful call is not an answer: a login wall, a consent page or a bot check arrives as a 200 with an ordinary content type, so check that the result is what the URL promised.

## Searching your repository's issues and code

The `search` server's `search_issues` answers a question from issues and their discussion, and `search_code` answers one from the tracked files. Both rank in two stages: a character-matching first stage, then a cross-encoder reranker. A question in a language the issues are not written in scores near zero in the first stage and never reaches the reranker. Nothing needs configuring: the issue index is built on the first search, stored on the `atomaton-data` branch and brought up to date on each call.

| Setting | Default | Meaning |
| --- | --- | --- |
| `reranker_model`, in the `settings` block of the `search` entry under `tools.servers` | `onnx-community/bge-reranker-v2-m3-ONNX` | The reranking model. `none` turns reranking off: nothing is downloaded and results keep their first-stage order. `settings` is read by Atomaton and is not passed to the core. |
| `reranker_revision`, in the same `settings` block | A pinned commit for the default model; `main` for any other | The commit, tag or branch of the reranking model to download. The runner caches the model under a key that carries this value and never rewrites an entry, so with `main` or another branch the cached files stay as first downloaded, even after the branch moves. Name a commit SHA to pin another model. |

## Delegates

A delegate is a sub-run of a small model that does one piece of work and reports back. Which server offers which folder is `.github/atomaton/delegates/delegates.yaml`; the folder name is the tool name.

| Server | Tool | Model | Reach |
| --- | --- | --- | --- |
| `delegate` | `delegate` | `gemini-helium-medium` | files and shell; no `github`, no `atomaton`, no further delegation |
| `delegate` | `delegate_large` | `gemini-helium-medium` | the same |
| `delegate_readonly` | `delegate_readonly` | `gemini-helium-medium` | `files_readonly` only |
| `delegate_readonly` | `delegate_readonly_large` | `gemini-helium-medium` | `files_readonly` only |

All four list `antigravity` first, then `claude-code`, `orcarouter` and `openrouter`. The shipped rows differ between the plain and `_large` tools only on `claude-code` (`haiku` and `sonnet`); point the plain one at a `/free` model if you want a free tier with a per-request size cap, and keep `_large` for tasks it refuses. A folder whose chosen `models.yaml` model ends in `/free` is described to the caller as free. Change the folder's entry in `.github/atomaton/models.yaml` to change what it runs on. A sub-run's servers must be a subset of its caller's, which is why the read-only pair exists: an agent holding `files_readonly` cannot reach a write by delegating.

## Related config keys

| Key | What it does |
| --- | --- |
| `tools.secrets` | Repository secrets the servers may reach. |
| `tools.servers` | Your own servers; overrides of shipped ones, merged field by field. |
| `tools.watch` | Hooks run on every call to every server, after the shipped ones. |
| `tools.packages.npm`, `tools.packages.bun`, `tools.packages.pip` | What a server of yours needs installed on the runner. |
