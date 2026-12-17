# Agent definition

One file per agent: `.github/atomaton/agent-definitions/<name>.md`. The file is YAML frontmatter followed by the role prompt (the body). An agent exists exactly when its definition does. The shipped set is in [agents.md](agents.md).

The frontmatter is read by the `atoma` binary (the core), which owns the field set, the provider table and the parse. Atomaton's own code reads only a few of the fields; see [Who reads what](#who-reads-what).

## Example

```yaml
---
name: triager
description: Sorts incoming issues into the ones that are ready and the ones that need a decision.
provider: orcarouter-responses
model: deepseek/deepseek-v4.1-flash
context_limit: 200000
vision: true
extra_headers:
  X-OrcaRouter-Session-Id: atomaton-triager
knows_about:
  - atomaton
  - engineer
mcp_servers:
  - files_readonly
  - github
  - search
---

You sort incoming issues. ...
```

## Fields

Every key the shipped definitions use. There are no others in them.

| Field | Type | Required | Absent | Meaning |
| --- | --- | --- | --- | --- |
| `name` | string | set in every shipped definition | — | The agent's name. Matches the file name; `/<name>` dispatches it ([commands-and-labels.md](commands-and-labels.md)). |
| `description` | string | set in every shipped definition | — | One-paragraph statement of what the agent is for. For a delegate it is part of what a model reads when choosing between delegates ([tools.md](tools.md)). |
| `provider` | string | no | Resolved from `ATOMA_PROVIDER`, then from the single credential set | Which client the agent uses. When set, it takes precedence over `ATOMA_PROVIDER`. See [Provider](#provider). |
| `model` | string | set in every shipped definition | — | Model identifier in the provider's own naming, e.g. `deepseek/deepseek-v4.1-flash`. Changing it is a one-line edit. |
| `context_limit` | integer (tokens) | no | Not established here (the core owns the default) | The model's context window. A run whose prompt crosses it compacts in place instead of failing on the provider's 400. A session that cannot be compacted ends as `context_limit`. |
| `vision` | boolean | no | Off | Whether a tool that returns a picture delivers it. When off, the tool returns text saying the image was withheld and naming this setting. |
| `extra_headers` | map of string to string | no | None | Headers sent with every request this agent makes. A header the core sets itself (e.g. `Authorization`, `Content-Type`) is refused. Not allowed with the ACP providers. |
| `extra_body` | map | no | None | Keys merged straight into the request body; the provider's own contract. Not allowed with the ACP providers. Not used by any shipped definition. |
| `knows_about` | list of agent names | no | Empty colleague list | Agents this one can name in a handoff; rendered as the colleague list in the prompt. Each must have a definition beside this one. Not a permission. |
| `extras` | list of `environment.extras` names | no | None | The extras installed before this agent starts, after `setup_commands`. An undeclared name fails the run's setup. Read by Atomaton's own code, not by the `atoma` core. See [config.md](config.md#environmentextras). |
| `mcp_servers` | list of server names | no | No tool servers | The tool servers this agent gets, and only these. Each must resolve to a server in the tools file ([tools.md](tools.md)). |

### `skills`

There is no `skills` frontmatter field, and no shipped definition sets one. Skills are directories holding `SKILL.md` under `.github/atomaton/skills/`; the run passes that directory to the core, which exposes them to every agent through its built-in `load_skill` tool. The skill's own `name` must equal its directory name. Which skills an agent loaded, and which declared skills nothing loaded, appear in the metrics report.

### Provider

`provider` selects the client, not the vendor. The `-responses` suffix selects the Responses API; without it the client speaks Chat Completions.

| Value | API | Credential (repository secret) |
| --- | --- | --- |
| `openai` | Chat Completions | `OPENAI_API_KEY` |
| `openai-responses` | Responses | `OPENAI_API_KEY` |
| `openrouter` | Chat Completions | `OPENROUTER_API_KEY` |
| `openrouter-responses` | Responses | `OPENROUTER_API_KEY` |
| `orcarouter` | Chat Completions | `ORCAROUTER_API_KEY` |
| `orcarouter-responses` | Responses | `ORCAROUTER_API_KEY` |
| `anthropic` | Anthropic Messages | `ANTHROPIC_API_KEY` |
| `github-copilot` | Copilot, over Chat Completions | `ATOMA_COPILOT_TOKEN` |
| `claude-code` | Claude Code over ACP | `CLAUDE_CODE_OAUTH_TOKEN` |
| `antigravity` | Antigravity over ACP | `ANTIGRAVITY_OAUTH_TOKEN_FILE` (optionally `ANTIGRAVITY_OAUTH_TOKEN_SESSION_FILE`) |
| `codex` | Codex over ACP | `CODEX_API_KEY` |

- **Resolution order.** `provider` in the definition; else the `ATOMA_PROVIDER` repository variable; else the one credential that is set. Two credentials set is an error naming both. The same order is in [providers.md](../setup/providers.md#how-a-provider-is-chosen).
- **`ATOMA_PROVIDER` is a default, not an override.** It names the provider for a definition that sets no `provider:`; a definition that sets one keeps it. It is a repository variable (not a secret) and is passed to the run only when non-empty.
- **Missing credential.** A run whose resolved provider has no credential is refused before the environment is built; the check asks the core, which owns the provider-to-credential table.
- **Base URLs.** Each provider has its own `*_BASE_URL` variable (for example `OPENAI_BASE_URL`). The runner forwards only `OPENAI_BASE_URL` from the repository variables to the run; the others are reserved names.
- **ACP providers** (`claude-code`, `antigravity`, `codex`) run a local CLI. Their definitions must set neither `extra_body` nor `extra_headers`, so the shipped `X-OrcaRouter-Session-Id` header has to be removed when switching to one. The binaries can be moved with `ATOMA_CLAUDE_BIN`, `ATOMA_CLAUDE_ACP_BIN`, `ATOMA_ANTIGRAVITY_BIN`, `ATOMA_ANTIGRAVITY_EFFORT`, `ATOMA_CODEX_BIN` and `ATOMA_CODEX_ACP_BIN`.
- **Reserved names.** The credential secrets, `ATOMA_PROVIDER` and the variables above are reserved: a project cannot declare them as its own secrets ([config.md](config.md)).

The two `orcarouter` values are what the shipped definitions use. `atomaton` and `architect` use Chat Completions; `engineer`, `reviewer`, `auditor` and `designer` use Responses.

## Validate a definition

```sh
bun run .github/atomaton-runtime/scripts/validate-deliverable.ts --root .
```

Usage line: `validate-deliverable.ts [--root .] [--atoma atoma] [--report FILE] [--cannot-check FILE]`. It runs `atoma validate` once per definition: the parse, `mcp_servers` against the tools file, `knows_about` targets, the `extra_body` reserved keys and the hook paths the tools file names. It needs the `atoma` binary on the path (or `--atoma`). A pull request that changes the definitions gets the same check. It does not look at credentials.

## Who reads what

| Reader | Fields it reads |
| --- | --- |
| `atoma` core | all of them |
| Delegate tool server | `model` (a model ending `/free` is described as free tier), the calling agent's `mcp_servers`; reads the frontmatter as flat `key: value` lines, not full YAML |
| Runner setup | `extras` |
| Deliverable check | `mcp_servers`, `knows_about` (via `atoma validate`) |

See also [config.md](config.md), [tools.md](tools.md), [pipeline-entries.md](pipeline-entries.md), [glossary.md](glossary.md).
