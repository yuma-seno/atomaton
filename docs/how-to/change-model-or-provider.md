# Change the model or the provider

The provider and model of every agent and delegate are chosen only in `.github/atomaton/models.yaml`. Each agent and delegate has an entry with a list of rows in priority order; a run takes the first row whose provider has its secret set. The definitions under `.github/atomaton/agent-definitions/` and `.github/atomaton/delegates/*/agent.md` carry neither, and a definition that still has `provider`, `model`, `vision`, `context_limit`, `extra_headers`, `extra_body`, `tier` or `api` is refused (the error prints the `models.yaml` text to paste).

```yaml
agents:
  designer:
    vision: true
    models:
      - { provider: antigravity, model: gemini-4-carbon-medium, context_limit: 200000 }
      - { provider: claude-code, model: sonnet, context_limit: 200000 }
      - { provider: orcarouter, model: deepseek/deepseek-v4.1-flash-1214, api: responses, context_limit: 200000, extra_headers: { X-OrcaRouter-Session-Id: atomaton-designer } }
```

**Change the model:** edit `model` in the row, and merge. That is the whole change when you stay with the same provider.

**Change the provider:** reorder the rows, or add a row for the new provider (its `model` is named in the provider's own scheme), and set that provider's secret. Several secrets may be set at once; the list order decides, so putting the new row first is the switch. The values and the secret each reads are in [Providers and credentials](../setup/providers.md#all-provider-values). How to get a token for `claude-code`, `antigravity` or `codex` is in [Providers and credentials](../setup/providers.md).

If no row of an agent's list has its secret set, the run stops before it starts, and the message names the agent, the providers in its list and the secrets that are set. Add the secret (or a row) and ask the agent again.

## Migrating a definition that still has the old fields

If a definition still carries `provider`, `model` or another model field, validation refuses it and the error prints the `models.yaml` text for that agent. Paste that text under `agents:` in `.github/atomaton/models.yaml`, then delete the fields from the definition.

## New shipped models do not reach your `models.yaml`

`models.yaml` is yours: an upgrade never overwrites it. A model added to the shipped file later is therefore not in your copy. Add the row yourself if you want it.

## Moving to `claude-code`, `antigravity` or `codex`

These three run a local program, so a row that selects one must set neither `extra_body` nor `extra_headers`. Leave the `X-OrcaRouter-Session-Id` header on the OrcaRouter row only, or validation refuses the row ([agent-definition.md](../reference/agent-definition.md#provider-and-model)).

## `ATOMA_PROVIDER`

The `ATOMA_PROVIDER` repository variable is retired: it is no longer passed to runs and nothing reads it. Choose with the order of the rows instead.

## Prefer particular upstream providers (OpenRouter)

A row can carry an `extra_body` block (no shipped row sets one). It is merged into the request body as it stands, so its content is the router's own routing contract, not an Atomaton setting. A nested `provider:` inside `extra_body` is unrelated to the row's `provider:` that picks Atomaton's client:

```yaml
- provider: openrouter
  model: deepseek/deepseek-v4.1-flash
  extra_body:
    provider:
      order:
        - Xiaomi
        - Parasail
```

Keep the list advisory. Adding `allow_fallbacks: false` or `require_parameters: true` hard-pins the route, and a request that declares a provider-side tool then fails with `Server tool request failed` (HTTP 404). The endpoint names are per model, so revisit `order` whenever you change `model`.

## Check before you push

```sh
bun run .github/atomaton-runtime/scripts/validate-deliverable.ts --root .
```

This validates every definition and `models.yaml`. It does not look at credentials ([agent-definition.md](../reference/agent-definition.md#validate-a-definition)).

Related: the other fields a definition takes are in [agent-definition.md](../reference/agent-definition.md); to let an agent read pictures, see [let-agents-see-images.md](let-agents-see-images.md).
