# Change the model or the provider

**Change the model:** edit `model` in the agent's definition, `.github/atomaton/agent-definitions/<agent>.md`, and merge. That is the whole change when you stay with the same provider.

**Change the provider:** do both of these in the same change, or nothing starts.

1. In every definition under `.github/atomaton/agent-definitions/` and `.github/atomaton/delegates/*/agent.md`, set `provider` (and `model`, which is named in the provider's own scheme). The values and the secret each reads are in [Providers and credentials](../setup/providers.md#all-provider-values).
2. Add the new provider's secret and delete the one you are leaving. Two credentials set at once is an error that names both, not a precedence rule. How to get a token for `claude-code`, `antigravity` or `codex` is in [Providers and credentials](../setup/providers.md).

A run whose provider has no credential is refused before it builds its environment, and the message names the missing secret. Add the secret and ask the agent again.

## Moving to `claude-code`, `antigravity` or `codex`

These three run a local program, so a definition that selects one must set neither `extra_body` nor `extra_headers`. Remove the shipped `X-OrcaRouter-Session-Id` header from every definition you switch, or validation refuses it ([agent-definition.md](../reference/agent-definition.md#provider)).

## Switching all agents with a variable

The `ATOMA_PROVIDER` repository variable (a variable, not a secret) names a provider for every run. Where a definition also sets `provider:`, remove that line so the variable is the only thing choosing. An empty variable counts as unset.

## Prefer particular upstream providers (OpenRouter)

A definition can carry an `extra_body` block (no shipped definition sets one). It is merged into the request body as it stands, so its content is the router's own routing contract, not an Atomaton setting. A nested `provider:` inside `extra_body` is unrelated to the top-level `provider:` that picks Atomaton's client:

```yaml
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

This validates every definition. It does not look at credentials ([agent-definition.md](../reference/agent-definition.md#validate-a-definition)).

Related: the other fields a definition takes are in [agent-definition.md](../reference/agent-definition.md); to let an agent read pictures, see [let-agents-see-images.md](let-agents-see-images.md).
