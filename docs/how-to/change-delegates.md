# Change what a delegate may reach or run on

**Edit the folder of the delegate you want to change under `.github/atomaton/delegates/<name>/`.** Each folder holds two files, and both are required:

- `agent.md`: the sub-run's definition (`provider`, `model`, `vision`, `mcp_servers` and the role prompt).
- `tools.yaml`: the servers the sub-run is actually handed (`servers:`).

The shipped delegates are four folders: `delegate`, `delegate_large`, `delegate_readonly` and `delegate_readonly_large`. The folder name is the tool name, and `delegates.yaml` says which server offers which folders ([tools.md](../reference/tools.md#delegates)). These files are yours: an update does not replace them.

## Change the model

Edit `model` (and `provider`) in the folder's `agent.md`. The credential for the provider is the same one as for agents ([change-model-or-provider.md](change-model-or-provider.md)). A model that ends in `/free` is described to the caller as free tier.

## Change what it may reach

Edit the `servers:` block in `tools.yaml` **and** the `mcp_servers` list in `agent.md`, in the same change. A name in one and not the other is a server that does not start, and `delegate.ts` refuses to run when they disagree, naming both files.

```yaml
# .github/atomaton/delegates/delegate_readonly/tools.yaml
watch: {}
servers:
  files_readonly:
    unprefixed: true
    command: bun
    args:
      - run
      - "${ATOMATON_MACHINERY_ROOT:-.}/.github/atomaton-runtime/tools/mcp/files.ts"
      - --mode
      - readonly
    env: {}
    hooks: {}
```

Rules to keep:

- **`--mode` is required on the `files` program.** `readwrite` offers `edit` and `write`; `readonly` does not. Without either it refuses to start. Taking writing away from a delegate changes what its description promises its caller.
- **A sub-run's servers must be a subset of its caller's.** This is why the read-only pair exists: an agent holding `files_readonly` cannot reach a write by delegating. A folder that holds a server its caller does not hold is refused when it is called.
- **Never add `github`, `atomaton` or `delegate`.** A delegate that can open an issue is a second agent; one that can dispatch starts work nobody asked for; one that can delegate recurses with no bound but the time limit.
- **Never put `GH_TOKEN` in `env`**: the sub-run has no server to use it, so it could only leak.
- **Do not put `ATOMA_PROVIDER` in `env`.** It is not a credential, so it is inherited; writing it there would overwrite the inherited value with an empty string.

## Change how long it may take

The `delegate` and `delegate_readonly` servers have `request_timeout_secs: 660` in `defaults.yaml`. To raise it, override the key under the server's name in `tools.servers` ([add-a-tool-server.md](add-a-tool-server.md)), and keep it above the sub-run's own limit so the sub-run stops itself and reports why instead of being killed mid-inference.

## Add a delegate

Create a folder with both files and list it under the right server key in `delegates.yaml`. A folder that is not listed is ignored, silently.
