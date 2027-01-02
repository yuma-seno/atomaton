# Providers and credentials

Which model service runs your agents, and which repository secret that takes. This is the
one page that lists credentials; other pages link here.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../assets/docs/provider-choice-dark.svg">
  <img alt="API key: OrcaRouter, the default. Claude subscription: claude-code. Google subscription: antigravity. OpenAI API key: codex." src="../../assets/docs/provider-choice-light.svg">
</picture>

Set **one** credential. Add it under **Settings > Secrets and variables > Actions > New
repository secret**, under the exact name below. The shipped `.github/atomaton/models.yaml`
lists providers in priority order: `antigravity` → `claude-code` → `orcarouter` →
`openrouter`. A run uses the first row whose secret is set, so setting any one of those
secrets works as shipped. For an API key without a subscription, OrcaRouter is the
simplest option.

## The four choices

| Provider | Secret | Where it comes from | Subscription login? |
| --- | --- | --- | --- |
| `antigravity` (1st in `models.yaml`) | `ANTIGRAVITY_OAUTH_TOKEN_FILE`, and optionally `ANTIGRAVITY_OAUTH_TOKEN_SESSION_FILE` | The files an `agy login` writes (see below) | **Yes** |
| `claude-code` (2nd) | `CLAUDE_CODE_OAUTH_TOKEN` | `claude setup-token`, run on a machine signed in to your Claude subscription | **Yes** |
| `orcarouter` (3rd; recommended API key) | `ORCAROUTER_API_KEY` | An API key from your [OrcaRouter](https://www.orcarouter.ai/ref/ref_7f3361ad7f7613cd8cf1) account | No — an API key |
| `codex` | `CODEX_API_KEY` or `CODEX_AUTH_JSON` | An OpenAI API key, or the contents of `~/.codex/auth.json` from `codex login` | **Yes** |

`claude-code`, `antigravity` and `codex` run a program instead of calling a host. The
runner installs those programs on every run (`claude` and `claude-agent-acp`, `agy`,
`codex-acp`), so the secret is the only thing to arrange. An agent's shell refuses them
by name: every login below happens on a machine of yours, never inside a run.

### claude-code

On a machine signed in to the subscription:

```bash
claude setup-token
```

The string it prints is `CLAUDE_CODE_OAUTH_TOKEN`. `ANTHROPIC_API_KEY` is not a
substitute: it authenticates the separate `anthropic` provider.

### antigravity

1. Log in with file token storage forced, so a token file is written:

   ```bash
   AGY_CLI_FORCE_FILE_TOKEN_STORAGE=1 agy login
   ```

   The files are under `~/.gemini/antigravity-cli/`.
2. Put the **contents**, not the path, of `antigravity-oauth-token-unified` into
   `ANTIGRAVITY_OAUTH_TOKEN_FILE` (or of `antigravity-oauth-token`, if that is the file
   you have).
3. If `antigravity-oauth-token-unified-session` exists and is not empty, put its contents
   into `ANTIGRAVITY_OAUTH_TOKEN_SESSION_FILE`. An empty one is left unset, because
   GitHub cannot store an empty secret.

The CLI rotates its token. A run that sees this keeps using the new token and logs a
warning that the secret is stale, but it cannot write the secret back, so the next run
may fail to authenticate. Log in again and replace the secret. `GEMINI_API_KEY` and
Application Default Credentials are not used by this provider; the run removes them from
the CLI's environment.

### codex

Authenticate with **either** an OpenAI API key (`CODEX_API_KEY`) **or** a ChatGPT
subscription login (`CODEX_AUTH_JSON`). Set **only one** of them: setting both is rejected
as ambiguous so a subscription run never silently falls back to pay-as-you-go API billing.

**Option A — ChatGPT subscription (`CODEX_AUTH_JSON`)**

1. Sign in with the Codex CLI on a machine of yours:

   ```bash
   codex login
   ```

   This writes `~/.codex/auth.json`.
2. Put the **contents** of `~/.codex/auth.json` (not its path) into the repository secret
   `CODEX_AUTH_JSON`.

The CLI may rotate tokens inside `auth.json` during a run. A run that sees this keeps
using the refreshed tokens and logs a warning that `CODEX_AUTH_JSON` may now be stale,
but it cannot write the secret back, so a later run may fail to authenticate. Run
`codex login` again and replace the secret.

**Option B — OpenAI API key (`CODEX_API_KEY`)**

Register an OpenAI API key as `CODEX_API_KEY`. `OPENAI_API_KEY` is not passed to the
Codex CLI.

Additional notes:

1. The runner installs `codex-acp` from npm on every run.
2. To use a different adapter or binary, set the repository **variables**
   `ATOMA_CODEX_ACP_BIN` (the adapter) or `ATOMA_CODEX_BIN` (the Codex binary; it
   becomes `CODEX_PATH`).
3. Both are variables, and neither may be named in `tools.secrets` in `config.yaml`
   (they are reserved).

## How a provider is chosen

The provider is **not** a `config.yaml` setting, and not a field of the agent definition.
It is chosen in `.github/atomaton/models.yaml`, where each agent and delegate has a list of
rows in priority order. A run takes the first row, top-down, whose provider has its secret
set. Several secrets may be set at once; the list order decides.

If no row of the list has its secret set, the run stops before it starts, and the message
names the agent, the providers in its list and the secrets that are set.

The `ATOMA_PROVIDER` variable is retired: it is no longer passed to runs and nothing reads it.

To change an agent's model or provider, see
`docs/how-to/change-model-or-provider.md`.

## All provider values

A row's `provider` selects the client, not the vendor. Eight values:

| Value | API | Secret | Default endpoint |
| --- | --- | --- | --- |
| `orcarouter` | Chat Completions (Responses with `api: responses`) | `ORCAROUTER_API_KEY` | `https://api.orcarouter.ai/v1` |
| `openrouter` | Chat Completions (Responses with `api: responses`) | `OPENROUTER_API_KEY` | `https://openrouter.ai/api/v1` |
| `openai` | Chat Completions (Responses with `api: responses`) | `OPENAI_API_KEY` | `https://api.openai.com/v1` |
| `anthropic` | Anthropic Messages | `ANTHROPIC_API_KEY` | `https://api.anthropic.com` |
| `github-copilot` | Copilot over Chat Completions | `ATOMA_COPILOT_TOKEN` | `https://api.githubcopilot.com` |
| `claude-code` | Claude Code over ACP | `CLAUDE_CODE_OAUTH_TOKEN` | none (runs a local program) |
| `antigravity` | Antigravity over ACP | `ANTIGRAVITY_OAUTH_TOKEN_FILE` | none |
| `codex` | Codex over ACP | `CODEX_API_KEY` or `CODEX_AUTH_JSON` | none |

A row that selects `claude-code`, `antigravity` or `codex` must set neither
`extra_body` nor `extra_headers`; a subprocess has no request body or headers, and
validation refuses both. The `X-OrcaRouter-Session-Id` header belongs to the OrcaRouter row only.

## Chat Completions or Responses

Each HTTP vendor has two dialects, chosen per row: Chat Completions by default, Responses
with `api: responses`. **Prefer Chat Completions.** vLLM, Ollama, LM Studio, Azure and gateways built to that shape accept
it, so it keeps your choice of host open. The Responses variant earns its place in one
case: a tool that returns an image. Chat Completions cannot carry a picture in a tool
result, so the image is moved into a following message; the Responses API takes it
directly. If your agents never receive pictures, the two behave alike.

## A provider the table does not list

Use a row with `provider: openai` and point the repository variable `OPENAI_BASE_URL` at any host
that serves the endpoint you picked. Not every OpenAI-compatible gateway implements
`/responses`, so add `api: responses` only when yours does.

The cost is that the run's log says `openai`, so where requests went is visible only in
the variable. Name a provider from the table whenever one fits.

Each HTTP provider has its own endpoint variable: `OPENROUTER_BASE_URL`,
`ORCAROUTER_BASE_URL`, `ANTHROPIC_BASE_URL`, `COPILOT_BASE_URL`. Endpoint variables are
**variables, not secrets**, and none may be named in `tools.secrets`: moving a provider's
endpoint would send its credential somewhere else.

## Repository variables that affect providers

| Variable | Effect |
| --- | --- |
| `ATOMA_PROVIDER` | Retired: no longer passed to runs, nothing reads it. Still a reserved name. |
| `*_BASE_URL` | Moves that provider's endpoint. |
| `ATOMA_CLAUDE_ACP_BIN`, `ATOMA_CLAUDE_BIN` | Replace the `claude-agent-acp` / `claude` executables. |
| `ATOMA_ANTIGRAVITY_BIN`, `ATOMA_ANTIGRAVITY_EFFORT` | Replace the `agy` binary; set reasoning effort (`low`, `medium`, `high`, `xhigh`, `max`). |
| `ATOMA_CODEX_ACP_BIN`, `ATOMA_CODEX_BIN` | Replace `codex-acp`; replace the Codex binary (becomes `CODEX_PATH`). |

Next: [First run](first-run.md).
