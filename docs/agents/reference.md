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
| `claude-code` | The Claude Code CLI, run in place of an HTTP call | `CLAUDE_CODE_OAUTH_TOKEN` | — no endpoint; the CLI is installed by the runner |
| `antigravity` | Google Antigravity's CLI (`agy`), run in place of an HTTP call | `ANTIGRAVITY_OAUTH_TOKEN_FILE` | — no endpoint; the CLI is installed by the runner |
| `codex` | The OpenAI Codex CLI, run in place of an HTTP call | `CODEX_API_KEY` | — no endpoint; atoma runs `/usr/local/bin/codex`, which the runner does not install |

`claude-code` runs the Claude Code CLI in place of an HTTP call, so it has no
endpoint of its own: the runner installs the CLI on every run, and each
completion is one process carrying the run's tool servers and hooks. Its
credential is `CLAUDE_CODE_OAUTH_TOKEN`, the OAuth token from a Claude Code
subscription, and `ANTHROPIC_API_KEY` is **not** it: that key authenticates the
`anthropic` provider and stands in for nothing here. The provider arrived in
atoma v0.9.0, and this template installs a later release by default, so a
definition that names it needs nothing else set. A repository that pinned an
older `atoma_version` is the exception: that binary has no such provider. To use
it, register the secret and name the provider in the definitions — [moving to a
different provider](tasks/move-to-a-different-provider.md) is those two edits,
including removing the credential the definitions were using before. A
definition that names it may set neither `extra_body` nor `extra_headers`: a
subprocess has no request body to merge into and no header set to add to.

What follows from a program rather than an endpoint doing the work — the
in-process tools that do not arrive, and the `mcp__<server>__` prefix an MCP
tool keeps — is [atoma's own account of the
provider](https://github.com/yuma-seno/atoma/blob/main/docs/configuration.md#provider-selection).

`antigravity` runs Google Antigravity's CLI, `agy`, the same way: one `agy -p`
process per completion, and the runner installs the CLI like the one above. Its
credential is `ANTIGRAVITY_OAUTH_TOKEN_FILE`, and it is the **contents** of the
OAuth token file an interactive `agy login` writes under
`~/.gemini/antigravity-cli/`, not the path to it — a repository secret holds a
value, and that is what a person copies out of the file. `GEMINI_API_KEY` is
**not** it, and neither is Application Default Credentials: one bills a Gemini
Developer API account and the other a Google Cloud project, and this provider
spends the subscription instead, so it removes both from the CLI's environment.
A login writes either one token file or a token-and-session pair, and the CLI
finds the credential under the names both shapes use whichever it was. The pair's
second half is `ANTIGRAVITY_OAUTH_TOKEN_SESSION_FILE`: optional, and absent is a
real answer, which is why only a unified login registers it — GitHub cannot store
an empty secret. A definition that names this provider may set neither
`extra_body` nor `extra_headers`, for the reason given above. The provider
arrived in atoma v0.10.0; the release this template installs by default is v0.10.1.

`codex` runs OpenAI's Codex CLI the same way — one `codex exec` process per
completion, carrying the run's tool servers — so it has no endpoint of its own
either. Its credential is `CODEX_API_KEY`, the name the CLI's own non-interactive
documentation gives, and `OPENAI_API_KEY` is **not** it: that key authenticates
the `openai` provider, and atoma removes it from the CLI's environment so a key
exported in the run's shell cannot become the account that pays. A run holding
both credentials is the ambiguity auto-detection refuses, so name the provider
rather than leaving it to be detected. A definition that selects it may set
neither `extra_body` nor `extra_headers`, for the reason given above. The
provider arrived in atoma v0.10.0; a repository that pinned an older
`atoma_version` has a binary with no such provider, and a definition naming it
there is refused by the core before the run starts. Unlike the two above, the binary is **not** installed for you — atoma
starts `/usr/local/bin/codex`, so put it there, or set the `ATOMA_CODEX_BIN`
repository variable to where it is.

Three things follow from who does the work, as they do for `claude-code`:

1. Atoma's in-process tools do not arrive. `load_skill` has no server behind it,
   so the run names the tools it could not carry in one warning and continues.
2. Atoma's hook engine is not on this path. `codex` has its own hook mechanism
   and this provider writes none, so the tools file's lists and scripts do not
   apply to a run of this provider.
3. The CLI's own tools cannot be removed by a flag, so every turn runs under
   `--sandbox read-only`: they may read, and what writes during a run is atoma's
   tools over MCP.

`claude-code` and `antigravity` take a token a login produces rather than a key
issued to an account, and `codex` takes a key while the login its own CLI would
keep does not reach the run. Which login, what it leaves on disk, and which
secret the result goes into is [get a credential for a CLI
provider](tasks/get-a-credential-for-a-cli-provider.md) — made on a machine of
yours, because an agent's shell refuses `claude`, `agy` and `codex` by name.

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

## Repository variables

Three repository **variables** — not secrets — for choosing a provider and for
reaching it somewhere other than its default host or binary:

- `ATOMA_PROVIDER` overrides the `provider` in an agent definition. One of the
  eleven values in the table above, not two.
- `OPENAI_BASE_URL` moves OpenAI's endpoint only. Each provider has its own
  (`OPENROUTER_BASE_URL`, `ANTHROPIC_BASE_URL`, and so on), for the same reason
  each has its own credential. Reaching a provider the table does not list is
  [a task of its own](tasks/reach-a-provider-the-table-does-not-list.md).
- `ATOMA_CODEX_BIN` is where `codex` finds its binary when it is not at
  `/usr/local/bin/codex`. Nothing installs that CLI for a run, so an adopter that
  puts it somewhere else — through `environment.setup_commands`, say — names the
  path here.

None may be declared in `tools.secrets`; each is reserved for that reason.
