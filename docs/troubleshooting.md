# Troubleshooting

Find the symptom, read the cause, follow the link for the fix. Each row ends in one page
that explains it in full.

- [An agent does not start](#an-agent-does-not-start)
- [A run is waiting on a check](#a-run-is-waiting-on-a-check)
- [A pull request does not merge](#a-pull-request-does-not-merge)
- [A config error](#a-config-error)
- [A tool fails](#a-tool-fails)

## An agent does not start

| Symptom | Likely cause | What to do |
| --- | --- | --- |
| Nothing happened when an issue or comment asked for an agent | The person who commented cannot write to the repository. Only someone with write (or admin) permission starts a run. This is by design | A member comments `/<agent>` on the issue. See [commands and labels](reference/commands-and-labels.md) |
| The workflow ran but no agent started | No agent was named: the slash command has to be the first visible line of the comment | Put `/<agent>` on a line of its own. See [commands and labels](reference/commands-and-labels.md) |
| The manual command reports invalid syntax | Instructions were written on the `/agent` line, or a modifier that does not exist was used | Use a standalone `/<agent>` line (or `/<agent> recover`) and put the instructions on the lines below it. See [commands and labels](reference/commands-and-labels.md) |
| The run is refused before it builds its environment, naming a missing secret | The provider the run chose has no credential, or the secret is named differently from the one the provider reads | Add the secret named in the message. See [providers and credentials](setup/providers.md) |
| The run stops before it starts, naming the agent, the providers in its list and the secrets that are set | None of the providers in the agent's `models.yaml` list has its secret set | Set the secret of one of the listed providers, or add a row for a provider whose secret you have. See [how a provider is chosen](setup/providers.md#how-a-provider-is-chosen) |
| The run uses a different provider than expected | Several secrets are set and the first row of the agent's list whose secret is set wins; `ATOMA_PROVIDER` is retired and read by nothing | Reorder the rows in `.github/atomaton/models.yaml`. See [how a provider is chosen](setup/providers.md#how-a-provider-is-chosen) |
| A Codex run cannot authenticate although `codex login` works on your machine | The Codex subscription login is not carried into a run; the provider needs an OpenAI API key | Register the key as `CODEX_API_KEY`. See [codex](setup/providers.md#codex) |
| A run says the `antigravity` token is stale, and a later run fails to authenticate | The CLI refreshed its token during the run; a run cannot write a secret back | Log in again and replace the secret. See [antigravity](setup/providers.md#antigravity) |
| A comment disappeared during a run | The in-progress guard removes a comment that would otherwise reach the running agent mid-turn | Post it again once the run ends. See [the issue tree and turns](concepts/issue-tree.md) |
| Comments keep disappearing and no run arrives, or the `atomaton/in-progress` label stays | A run ended without writing its turn-ending comment, so the thread still reads as if an agent holds it | Comment the agent's name again. See [stop, resume, restart](how-to/stop-resume-restart.md) |
| The chain stopped because an agent kept calling itself, or two kept calling each other | A [hand-off limit](concepts/security.md#cost-limits) fired | Read `stop_reason`, then comment the next agent's name. See [stop, resume, restart](how-to/stop-resume-restart.md) |
| An agent keeps reproducing stale or invalid tool behaviour | The session it restores is no longer worth restoring | Start it again from a clean session. See [stop, resume, restart](how-to/stop-resume-restart.md) |
| A handoff names the next agent but no run starts | The target issue or pull request is closed (a merged pull request counts as closed) | Reopen it and comment the agent's name, or open an issue when the target is a merged pull request. See [stop, resume, restart](how-to/stop-resume-restart.md) |
| The parent is not re-invoked after the last sub-issue finishes | A sibling is still open, or another path already aggregated | Check each sibling's labels and thread. See [the issue tree](concepts/issue-tree.md) |

## A run is waiting on a check

| Symptom | Likely cause | What to do |
| --- | --- | --- |
| A check on an agent's pull request is stuck at `action_required` | GitHub holds `pull_request` runs, such as your own `on: pull_request` CI, for pull requests opened with `GITHUB_TOKEN`. This is a known limit: agents push with `GITHUB_TOKEN` and no other identity is used. The merge does not depend on it | A person approves the run when it happens. Never delete it: that breaks the commit's check rollup. See [GitHub settings](setup/github-settings.md) |
| An agent could not change a file under `.github/workflows/` | GitHub refuses `GITHUB_TOKEN` a write there. This is a known limit | Make that change in a pull request of your own. See [migrate existing CI](how-to/migrate-existing-ci.md) |
| A required check never reports on an agent's pull request | The workflow behind that check has no `workflow_dispatch` trigger, so nothing can start it | Add `workflow_dispatch` to the workflow, or stop requiring that check. See [GitHub settings](setup/github-settings.md) and [keep your own workflows](how-to/keep-your-own-workflows.md) |
| A required check is red and your CI never ran | The `.github/atomaton/` that the pull request would merge cannot start a run, so validation reported the deliverable as invalid and did not dispatch CI | Read the problems listed in the comment on the pull request and fix them. See [pull requests](concepts/pull-requests.md) |
| No check runs at all on a pull request | `checks` is empty in `config.yaml` | Describe the pipeline as commands. See [set up CI and deploy](how-to/set-up-ci-and-deploy.md) |

## A pull request does not merge

| Symptom | Likely cause | What to do |
| --- | --- | --- |
| A draft pull request will not merge | The reviewer reports a `draft` blocker by design | A person presses "Ready for review"; agents have no tool that does it. See [pull requests](concepts/pull-requests.md) |
| The reviewer reviewed it but a person has to merge | `merge.policy` is `manual`, the change touches a path in `merge.governed_paths`, or a `merge.gates` entry fired | Merge it yourself, or change the setting. See [control who merges](how-to/control-who-merges.md) |
| A required check is missing or red | Branch protection requires a check the run did not produce | See [GitHub settings](setup/github-settings.md) and [pull requests](concepts/pull-requests.md) |
| A sub-issue's pull request merged but nothing reached the default branch | A sub-issue merges into its parent's branch; the work reaches the default branch when the parent delivers | See [the issue tree](concepts/issue-tree.md) |

## A config error

| Symptom | Likely cause | What to do |
| --- | --- | --- |
| A pull request fails on `config.yaml` naming an unknown key | A key that is not a setting is read by nothing, so the check reports it rather than letting a typo do nothing | Fix the spelling. The keys are in [config reference](reference/config.md) |
| A label or chain name you wrote has no effect | `chain.labels` accepts names of your own, so a misspelling there is not caught | Compare with [config reference](reference/config.md) |
| A `checks` or `deploy` section is rejected | `checks.jobs` (or a deploy list) and `your_workflow` are alternatives, and both are declared; or an `on_tag` entry has no `tags` | Keep one. See [pipeline entries](reference/pipeline-entries.md) and [set up CI and deploy](how-to/set-up-ci-and-deploy.md) |
| An agent definition is rejected | A field is wrong or missing, a `mcp_servers` or `knows_about` name does not resolve, a definition still carries `provider`, `model` or another model field (the error prints the `models.yaml` text to paste), or a `models.yaml` row for an ACP provider sets `extra_headers` or `extra_body` | Run the validator below. See [agent definition](reference/agent-definition.md) |
| You want to check before pushing | | `bun run .github/atomaton-runtime/scripts/validate-deliverable.ts --root .`. See [config reference](reference/config.md) |

## A tool fails

| Symptom | Likely cause | What to do |
| --- | --- | --- |
| `Tool 'X' not found in tools file` aborts the run | An agent's `mcp_servers` names a server that is neither shipped nor declared under `tools.servers` | Add the server or fix the name. See [add a tool server](how-to/add-a-tool-server.md) and [tools reference](reference/tools.md) |
| A tool result ends with `--- N problem reported by the '<server>' server ---` | The server answered worse than it should (for example, a reranker failed and results are unranked) | Read the line beneath it. See [tools](concepts/tools.md) |
| A run takes longer or costs more than expected | Many shell round trips, or a few very large tool results | Every shell call writes an `[atomaton-shell]` line into the workflow log with its command, exit code, duration and bytes. See [tools](concepts/tools.md) |
| A tool that needs a credential cannot be checked in a pull request | Commands a pull request runs have no repository secrets | See [check against a real service](how-to/check-against-a-real-service.md) |
| An agent's shell refuses `claude`, `agy` or `codex` | Those CLIs are refused by name inside a run; logins happen on your machine | See [providers and credentials](setup/providers.md) |
