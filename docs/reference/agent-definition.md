# Agent definition

One file per agent: `.github/atomaton/agent-definitions/<name>.md`. The file is YAML frontmatter followed by the role prompt (the body). An agent exists exactly when its definition does. The shipped set is in [agents.md](agents.md).

The frontmatter is read by the `atoma` binary (the core), which owns the field set, the provider table and the parse. Atomaton's own code reads only a few of the fields; see [Who reads what](#who-reads-what).

## Example

```yaml
---
name: triager
description: Sorts incoming issues into the ones that are ready and the ones that need a decision.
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

The definition names no provider and no model. Those are chosen in `.github/atomaton/models.yaml`, which needs an entry for `triager` ([Provider and model](#provider-and-model)).

## Fields

Every key the shipped definitions use. There are no others in them. The fields `provider`, `model`, `vision`, `context_limit`, `extra_headers`, `extra_body`, `tier` and `api` are no longer frontmatter: a definition that still has one is refused, and the error prints the `models.yaml` text to paste.

| Field | Type | Required | Absent | Meaning |
| --- | --- | --- | --- | --- |
| `name` | string | set in every shipped definition | — | The agent's name. Matches the file name; `/<name>` dispatches it ([commands-and-labels.md](commands-and-labels.md)). |
| `description` | string | set in every shipped definition | — | One-paragraph statement of what the agent is for. For a delegate it is part of what a model reads when choosing between delegates ([tools.md](tools.md)). |
| `knows_about` | list of agent names | no | Empty colleague list | Agents this one can name in a handoff; rendered as the colleague list in the prompt. Each must have a definition beside this one. Not a permission. |
| `extras` | list of `environment.extras` names | no | None | The extras installed before this agent starts, after `system_commands` and before `setup_commands`. An undeclared name fails the run's setup. Read by Atomaton's own code, not by the `atoma` core. See [config.md](config.md#environmentextras). |
| `mcp_servers` | list of server names | no | No tool servers | The tool servers this agent gets, and only these. Each must resolve to a server in the tools file ([tools.md](tools.md)). |

### `skills`

There is no `skills` frontmatter field, and no shipped definition sets one. Skills are directories holding `SKILL.md` under `.github/atomaton/skills/`; the run passes that directory to the core, which exposes them to every agent through its built-in `load_skill` tool. The skill's own `name` must equal its directory name. Which skills an agent loaded, and which declared skills nothing loaded, appear in the metrics report.

### Provider and model

The provider and model of every agent and delegate are chosen only in `.github/atomaton/models.yaml`. Each entry is named after a definition (every agent and delegate needs one; an entry naming no definition is refused) and holds `vision` (boolean, default false, the same whichever row runs) and `models`, a non-empty list of rows in priority order with a provider at most once per list:

```yaml
agents:
  designer:
    vision: true
    models:
      - { provider: orcarouter, model: deepseek/deepseek-v4.1-flash, api: responses, context_limit: 200000, extra_headers: { X-OrcaRouter-Session-Id: atomaton-designer } }
      - { provider: claude-code, model: sonnet }
```

| Row field | Required | Meaning |
| --- | --- | --- |
| `provider` | yes | Which client: see the table below. |
| `model` | yes | Model identifier in the provider's own naming, e.g. `deepseek/deepseek-v4.1-flash`. Not empty. |
| `context_limit` | no | The model's context window in tokens. A run whose prompt crosses it compacts in place instead of failing on the provider's 400. A session that cannot be compacted ends as `context_limit`. |
| `api` | no | `responses` selects the provider's Responses dialect. Left out, Chat Completions. |
| `extra_headers` | no | Headers sent with every request. A header the core sets itself (e.g. `Authorization`, `Content-Type`) is refused. Not allowed with the ACP providers. |
| `extra_body` | no | Keys merged straight into the request body; the provider's own contract. Not allowed with the ACP providers. Not used by any shipped row. |

`vision` says whether a tool that returns a picture delivers it. When false, the tool returns text saying the image was withheld and naming this setting. Nothing checks that it is true of the model.

| `provider` | API | Credential (repository secret) |
| --- | --- | --- |
| `openai` | Chat Completions, or Responses with `api: responses` | `OPENAI_API_KEY` |
| `openrouter` | Chat Completions, or Responses with `api: responses` | `OPENROUTER_API_KEY` |
| `orcarouter` | Chat Completions, or Responses with `api: responses` | `ORCAROUTER_API_KEY` |
| `anthropic` | Anthropic Messages | `ANTHROPIC_API_KEY` |
| `github-copilot` | Copilot, over Chat Completions | `ATOMA_COPILOT_TOKEN` |
| `claude-code` | Claude Code over ACP | `CLAUDE_CODE_OAUTH_TOKEN` |
| `antigravity` | Antigravity over ACP | `ANTIGRAVITY_OAUTH_TOKEN_FILE` (optionally `ANTIGRAVITY_OAUTH_TOKEN_SESSION_FILE`) |
| `codex` | Codex over ACP | `CODEX_API_KEY` |

- **Resolution order.** Top-down: the first row whose provider has its secret set. Several secrets may be set; the list order decides. The same rule is in [providers.md](../setup/providers.md#how-a-provider-is-chosen).
- **`ATOMA_PROVIDER` is retired.** It is no longer passed to runs and nothing reads it. It remains a reserved name.
- **Missing credential.** When no row of an agent's list has its secret set, the run stops before it starts; the message names the agent, the providers in its list and the secrets that are set.
- **Base URLs.** Each provider has its own `*_BASE_URL` variable (for example `OPENAI_BASE_URL`). The runner forwards only `OPENAI_BASE_URL` from the repository variables to the run; the others are reserved names.
- **ACP providers** (`claude-code`, `antigravity`, `codex`) run a local CLI. Their rows must set neither `extra_body` nor `extra_headers`; the shipped `claude-code` rows set neither. The binaries can be moved with `ATOMA_CLAUDE_BIN`, `ATOMA_CLAUDE_ACP_BIN`, `ATOMA_ANTIGRAVITY_BIN`, `ATOMA_ANTIGRAVITY_EFFORT`, `ATOMA_CODEX_BIN` and `ATOMA_CODEX_ACP_BIN`.
- **Reserved names.** The credential secrets, `ATOMA_PROVIDER` and the variables above are reserved: a project cannot declare them as its own secrets ([config.md](config.md)).

The shipped entries list four rows in order: `antigravity`, `claude-code`, `orcarouter`, `openrouter`. On the two HTTP routers (`orcarouter` and `openrouter`), `architect`, `atomaton`, `reviewer` and the delegates use Chat Completions; `auditor`, `designer` and `engineer` use Responses (`api: responses`).

## Validate a definition

```sh
bun run .github/atomaton-runtime/scripts/validate-deliverable.ts --root .
```

Usage line: `validate-deliverable.ts [--root .] [--atoma atoma] [--report FILE] [--cannot-check FILE]`. It runs `atoma validate` once per definition: the parse, `mcp_servers` against the tools file, `knows_about` targets, the `extra_body` reserved keys and the hook paths the tools file names. It rejects a definition that still carries a provider or model field and prints the `models.yaml` text to paste. It needs the `atoma` binary on the path (or `--atoma`). A pull request that changes the definitions gets the same check. It does not look at credentials.

## Who reads what

| Reader | Fields it reads |
| --- | --- |
| `atoma` core | all of them |
| Delegate tool server | the chosen `models.yaml` row's `model` (a model ending `/free` is described as free tier), the calling agent's `mcp_servers`; reads the frontmatter as flat `key: value` lines, not full YAML |
| Runner setup | `extras` |
| Deliverable check | `mcp_servers`, `knows_about` (via `atoma validate`) |

See also [config.md](config.md), [tools.md](tools.md), [pipeline-entries.md](pipeline-entries.md), [glossary.md](glossary.md).
