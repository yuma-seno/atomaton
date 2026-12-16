# Add a tool server

**Declare the server under `tools.servers` in `config.yaml`, install its program with `tools.packages`, and name it in the `mcp_servers` of the agents that should get it:**

```yaml
tools:
  packages:
    npm: [mcp-server-slack]
  secrets:
    - SLACK_TOKEN
  servers:
    slack:
      command: mcp-server-slack
      env:
        SLACK_TOKEN: "${SLACK_TOKEN}"
      request_timeout_secs: 120
```

```yaml
# .github/atomaton/agent-definitions/<agent>.md
mcp_servers:
  - files
  - slack
```

A server no agent names is never started. A new name needs a whole entry starting with `command`. Keys are in [config.md](../reference/config.md#toolsservers).

## Give it a credential: three steps, each a different job

Doing two of them and wondering why nothing arrives is the usual mistake.

1. **Add the secret to the repository** in Settings. Nothing in the config creates one.
2. **Authorise the run to hold it** in `tools.secrets`. At this point no tool can see it.
3. **Route it to the server** in that server's `env`, as above. Now that one server receives it, and every other tool, including the shell, still cannot.

Routing a credential to a server Atomaton ships is the same step with a shorter entry: the name and an `env` only, merged field by field into the shipped entry. `checks` and `deploy` need no third step, because their commands run in a job of their own with no server to route to. Reserved names (`GH_TOKEN`, `OPENAI_API_KEY` and the rest), duplicates and more than ten names are refused ([config.md](../reference/config.md#toolssecrets)).

## Give it time

A tool call is cut off after 60 seconds by default. Raise it on the server's entry, as above (`request_timeout_secs`). For a shipped server, write only that key:

```yaml
tools:
  servers:
    shell:
      request_timeout_secs: 7200
```

**A timeout argument in your tool's own schema does not raise it.** The agent would be told it may run a long call and the call is cut off at the server's limit anyway, with an error that names the server and not the limit. Do not raise the limit just in case: it is the only thing that notices a server that has stopped answering. If a first call is slow because it loads a model or an index, start the load when the server starts and let the first call wait on it before you raise the limit.

If a call times out, the agent sees an error and your server is not told. Echo the request `id` in every response, and make anything with a side effect safe to call again.

## Keep results small

A tool result joins the agent's session and is sent again on every later turn, across runs. A large result is rent for the life of the issue, and a session that outgrows the model's window fails with a provider error that does not name the tool.

- Return the fields an agent acts on, not the API response.
- Cap every output, and put the marker saying the cap fired in the text itself.
- Keep the end that matters: the tail of a log, the head of a listing.
- Cap each item as well as the count, and tell the caller how to read the rest.
- Say in the tool's description what it returns and that it can be truncated.

The shipped servers share an 8,000-character budget per result. That number is compiled into them; copy it for your own server.

Servers run as `atomaton-untrusted` and cannot read the other servers' environments. What that does and does not protect is in [tools.md](../reference/tools.md#credential-handling). Hooks that apply to every server go in `tools.watch`. A sub-run's own servers are separate: see [change-delegates.md](change-delegates.md).
