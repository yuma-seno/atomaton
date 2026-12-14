# Get a credential for a CLI provider

`claude-code`, `antigravity` and `codex` each run a program in place of an HTTP call.
Two of the three take a token a login produces, and the third takes an API key while the
login its own CLI would keep does not reach the run. This page is the setup half: what to
run, what it leaves on disk, and which repository secret the result goes into. What each
provider then does with it — what it strips from the environment, what it writes under its
home — is [the provider table](../reference.md#provider), and atoma's own account of it is
in [its configuration
reference](https://github.com/yuma-seno/atoma/blob/main/docs/configuration.md#provider-selection).

Every login here happens on a machine of yours, never inside a run: an agent's shell
refuses `claude`, `claude-agent-acp`, `agy`, `codex` and `codex-acp` by name,
because each belongs to the provider that runs it and a shell is not a route to
it. The secret is how the result travels.

## `claude-code`

Mint the token the CLI reads, on a machine already signed in to the subscription:

```bash
claude setup-token
```

That string is `CLAUDE_CODE_OAUTH_TOKEN`, and it is the whole of the setup — the runner
installs `@anthropic-ai/claude-code` and `@agentclientprotocol/claude-agent-acp` on
every run, so nothing else has to be arranged.

`ANTHROPIC_API_KEY` is not it. That key authenticates the `anthropic` provider and stands
in for nothing here, and a run holding both credentials is the ambiguity auto-detection
refuses: register the one this provider reads, and remove the other.

A token that expires or is revoked fails the next run's first request. Mint another and
replace the secret; nothing in the tree changes.

## `antigravity`

1. **Log in with file storage forced.** On a machine that has a platform keyring, `agy`
   may keep the token there, and a keyring is outside the home directory a run is given —
   so it is not a place the credential can be read from:

   ```bash
   AGY_CLI_FORCE_FILE_TOKEN_STORAGE=1 agy login
   ```

   If an earlier login left no token file under `~/.gemini/antigravity-cli/`, that is the
   case you are in: log in again with the variable set.

2. **Take the contents, not the path.** The login writes one of two shapes —
   `antigravity-oauth-token`, or the pair `antigravity-oauth-token-unified` and
   `antigravity-oauth-token-unified-session`. Whichever you have, `ANTIGRAVITY_OAUTH_TOKEN_FILE`
   holds what is inside the file: the contents of `antigravity-oauth-token-unified`, or of
   `antigravity-oauth-token` if that is the one there. The run writes what the secret holds
   under every one of those names, so the version of the CLI it starts finds the credential
   under whichever name its own login used.

3. **Register the second half when there is one.** When the pair exists, the contents of
   `antigravity-oauth-token-unified-session` go into `ANTIGRAVITY_OAUTH_TOKEN_SESSION_FILE`.
   It may be empty, and an empty one is left unregistered: GitHub cannot store an empty
   secret, and the run treats its absence as the answer rather than as a gap.

The runner installs `agy` at `/usr/local/bin/agy` on every run, so the token is the only
thing to arrange.

**The token rotates, and the secret goes stale.** The CLI refreshes its OAuth token and
rewrites the token file when it does. A run notices — every file the run wrote is compared
with what it holds — keeps using the rotated token, and logs one warning that the secret is
now stale. It cannot write the secret back: a run has no route to a repository secret, so
the next run starts from the stale copy and may fail to authenticate. The fix is a login
again and the new contents in the secret.

`GEMINI_API_KEY` and Application Default Credentials are not it either: one bills a Gemini
Developer API account and the other a Google Cloud project, and this provider spends the
subscription, so the run removes both from the CLI's environment.

## `codex`

`codex` is the one that takes a key: register an OpenAI API key as `CODEX_API_KEY`.
`OPENAI_API_KEY` is not it, and the run removes that name from the CLI's environment so a
key exported in the shell cannot become the account that pays. A run holding both
credentials is the ambiguity auto-detection refuses.

The subscription login does not travel. `codex login` leaves a session under `~/.codex`,
and the CLI is given a `CODEX_HOME` of its own, so nothing under that directory — the
session included — reaches the run: the API key is the credential this provider has a name
for, and a login-shaped one would need a name it does not have.

**The runner installs `@agentclientprotocol/codex-acp`** alongside the adapters
above on every run, so the API key is the only required setup. To point at a
different adapter or binary, set the
[`ATOMA_CODEX_ACP_BIN` / `ATOMA_CODEX_BIN` repository variables](../reference.md#repository-variables).
