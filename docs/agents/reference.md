# Every setting in an agent definition

The frontmatter of `.github/atomaton/agent-definitions/<agent>.md`.
[What that file is](overview.md), and why these are not in `config.yaml`, is a
question of its own.

## `model`

The model that agent runs on. Edit the definition and update the frontmatter
`model` field — [run an agent on a different model](tasks/run-an-agent-on-a-different-model.md).

## `vision`

Whether an agent gets pictures from a tool:

```yaml
vision: true
```

Set it when the model reads images, and leave it off when it does not. Without
it, a tool that returns a picture delivers text in its place saying the image was
withheld and naming this setting — so a model that could have read one tells you,
instead of the picture disappearing. [Why the default is off](overview.md#why-vision-is-off-by-default).

## `provider`

Selects the client, not the vendor:

| Value | API | Credential | Endpoint |
| --- | --- | --- | --- |
| `openai` | Chat Completions (`/chat/completions`) | `OPENAI_API_KEY` | `https://api.openai.com/v1` |
| `openai-responses` | OpenAI's Responses API (`/responses`) | `OPENAI_API_KEY` | `https://api.openai.com/v1` |
| `openrouter` | Chat Completions | `OPENROUTER_API_KEY` | `https://openrouter.ai/api/v1` |
| `openrouter-responses` | Responses | `OPENROUTER_API_KEY` | `https://openrouter.ai/api/v1` |
| `orcarouter` | Chat Completions | `ORCAROUTER_API_KEY` | `https://api.orcarouter.ai/v1` |
| `orcarouter-responses` | Responses | `ORCAROUTER_API_KEY` | `https://api.orcarouter.ai/v1` |
| `anthropic` | Anthropic Messages | `ANTHROPIC_API_KEY` | `https://api.anthropic.com` |
| `github-copilot` | Copilot, over Chat Completions | `ATOMA_COPILOT_TOKEN` | `https://api.githubcopilot.com` |
| `claude-code` | Claude Code over ACP (`claude-agent-acp`) | `CLAUDE_CODE_OAUTH_TOKEN` | — no endpoint; installed by the runner |
| `antigravity` | Google Antigravity (`agy acp --stdio`) over ACP | `ANTIGRAVITY_OAUTH_TOKEN_FILE` | — no endpoint; installed by the runner |
| `codex` | OpenAI Codex over ACP (`codex-acp`) | `CODEX_API_KEY` | — no endpoint; installed by the runner |

`claude-code`, `antigravity`, and `codex` all speak the Agent Client Protocol
(**ACP**) via local subprocesses (`claude-agent-acp`, `agy acp --stdio`, and
`codex-acp`) that the runner installs automatically before any tool server starts.
Because `atoma` v0.11.0 exposes every tool server — including built-in `load_skill`
— through Atoma's own loopback HTTP MCP bridge, all three CLI providers share full
rule parity with the HTTP API providers: `load_skill`, `before_tool` / `after_tool` /
`before_compaction` hooks, `tool_allowlist` / `tool_denylist`, `max_output_chars`,
`vision`, and `_meta.session_ends` all execute identically inside Atoma's runner host,
while built-in CLI shell/file tools stay disabled and fail-closed refused.

Definitions selecting any of these three CLI providers must set neither
`extra_body` nor `extra_headers`: a subprocess has no HTTP request body or
header set, and `atoma validate` refuses both. The shipped definitions name a `tier` and
set neither, so they compose cleanly for these providers; only OrcaRouter's table entry
adds the session header. The default CLI release this template
installs is v0.11.1.

- **`claude-code`** reads `CLAUDE_CODE_OAUTH_TOKEN` (from `claude setup-token`), not
  `ANTHROPIC_API_KEY`.
- **`antigravity`** reads `ANTIGRAVITY_OAUTH_TOKEN_FILE` (plus optional
  `ANTIGRAVITY_OAUTH_TOKEN_SESSION_FILE`) holding the bytes from `~/.gemini/antigravity-cli/`,
  not `GEMINI_API_KEY` or ADC (which are stripped from the CLI's environment).
- **`codex`** reads `CODEX_API_KEY`, not `OPENAI_API_KEY` (which is stripped from the
  CLI's environment).

`claude-code` and `antigravity` take a token a login produces rather than a key
issued to an account, and `codex` takes an OpenAI API key. Which login, what it
leaves on disk, and which secret the result goes into is [get a credential for a
CLI provider](tasks/get-a-credential-for-a-cli-provider.md) — made on a machine of
yours, because an agent's shell refuses `claude`, `claude-agent-acp`, `agy`, `codex`,
and `codex-acp` by name.

The two `orcarouter` rows are the shipped default — [get a key from
OrcaRouter](https://www.orcarouter.ai/ref/ref_7f3361ad7f7613cd8cf1).

**One provider, one credential, and the credential is what selects the provider**
when neither the agent definition nor the `ATOMA_PROVIDER` variable names one.
Add exactly the secret for the provider you intend to use. Adding two is an error
naming both, rather than a precedence that picks for you — before atoma v0.1.13,
`OPENAI_API_KEY` selected a client whose endpoint defaulted to OpenRouter, so the
name of the secret said nothing about where the key was sent.

Each endpoint moves with its own `*_BASE_URL` variable (`OPENROUTER_BASE_URL` and
so on), and [none of them may be declared in `tools.secrets`](boundaries.md).

Which of the two OpenAI entries to prefer, and how to reach a provider with no
row of its own, are in [docs/agents/tasks/](tasks).

## `extra_body`

Atoma merges every `extra_body` key straight into the request body, so what goes
there is the provider's own contract rather than an Atoma feature. The shipped
definitions use it for OpenRouter's provider routing; pinning an endpoint is in
[prefer particular upstream providers](tasks/prefer-particular-upstream-providers.md).

There is no `tools:` block in the shipped definitions, and
[that is deliberate](boundaries.md#why-there-is-no-provider-side-tool-block).

## `extra_headers`

Extra request headers, by name:

```yaml
extra_headers:
  X-OrcaRouter-Session-Id: atomaton-architect
```

Atoma sends them with every request this agent makes, and it refuses a name it sets
itself — `AUTHORIZATION` and `CONTENT_TYPE` among them — because a definition that
overrode one would break the call rather than customise it.

The shipped use is a session id: OrcaRouter keeps consecutive requests on one
deployment while the header is the same, which is what lets the provider's prompt
cache still hold the conversation. Without it a long agent was measured alternating
between a 98% cache hit and a fall back to the shared prefix.

One value per agent rather than per conversation, and that is enough: what matters
is that consecutive requests land together, and a cache is keyed by content, so two
conversations sharing a deployment do not read each other's.

This is one of the four fields a delegate folder's `agent.md` accepts, and it is
there for the same reason — [delegating a piece of
work](../tools/how-it-works/delegating-a-piece-of-work.md#setting-the-model).

## `mcp_servers`

The tool servers this agent gets, and only these:

```yaml
mcp_servers:
  - files
  - github
```

Each name must resolve to a server the run would write — the ones Atomaton ships,
plus whatever `tools.servers` adds. A name that resolves to nothing stops the run
before a single tool starts, and the pull request's own check catches it first.
[What an agent can reach](../tools/overview.md) is the set of servers and what
each is for.

## `knows_about`

The other agents this one may hand work to:

```yaml
knows_about:
  - engineer
  - reviewer
```

Each name must have a definition beside this one. Listing an agent here is what
puts it in the colleague list the prompt renders, which is the list a handoff
line is written from — so an agent absent from here is one this agent cannot
name. It is not a permission: invocation happens in the calling automation, and
nothing enforces this field beyond the definition existing.

## `models`

```yaml
models:
  tiers:
    fast: some/model          # a tier's model, for every agent
  agents:
    engineer: { tier: deep }  # one agent on another tier
    reviewer: { model: x/y }  # or on a model outright
```

Overrides for which model an agent runs, in `config.yaml`. Before atoma starts, the
machinery takes the definition's `tier:` (`deep`, `standard` or `fast`), picks the
provider, and looks the model up in the shipped `providers.yaml`; this section replaces
that lookup for a tier or for one agent. The model for one agent beats the tier override,
which beats the table.

The provider is `ATOMA_PROVIDER` if set, else the definition's `provider:`, else the one
provider whose credential is set. A provider with no entry in the table, or no model for
the tier, stops the run before the environment is built, naming which. A tier override
is not scoped to a provider, so a project holding credentials for several should choose
with `ATOMA_PROVIDER` first.

A definition with no `tier:` and with `provider:`/`model:` of its own is run as written,
so definitions that have not moved to tiers keep working; `models.agents.<name>` still
applies to them.

## Repository variables

Repository **variables** — not secrets — for choosing a provider and for reaching
it somewhere other than its default host, binary, or effort setting:

- `ATOMA_PROVIDER` overrides the `provider` in an agent definition. One of the
  eleven values in the table above, not two.
- `OPENAI_BASE_URL` moves OpenAI's endpoint only. Each provider has its own
  (`OPENROUTER_BASE_URL`, `ANTHROPIC_BASE_URL`, and so on), for the same reason
  each has its own credential. Reaching a provider the table does not list is
  [a task of its own](tasks/reach-a-provider-the-table-does-not-list.md).
- `ATOMA_CLAUDE_ACP_BIN` / `ATOMA_CLAUDE_BIN` override the `claude-agent-acp` /
  `claude` executables for `claude-code`.
- `ATOMA_ANTIGRAVITY_BIN` / `ATOMA_ANTIGRAVITY_EFFORT` override the `agy` binary
  path or reasoning effort (`low`, `medium`, `high`, `xhigh`, `max`) for `antigravity`.
- `ATOMA_CODEX_ACP_BIN` / `ATOMA_CODEX_BIN` override the `codex-acp` / `codex`
  executables for `codex`.

None may be declared in `tools.secrets`; each is reserved for that reason.
