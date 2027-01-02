# Atomaton

<img alt="atomaton logo" src="assets/logo.svg" width="72" align="right">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/feature-dark-1280.png">
  <img alt="atomaton — an issue tree on one page" src="assets/feature-light-1280.png">
</picture>

**Name an agent in a GitHub issue and it does the work in your repository: it answers, plans, opens the pull request, reviews it and merges it.** Atomaton is a copyable GitHub Actions delivery system powered by [Atoma](https://github.com/yuma-seno/atoma). You copy it into your repository, set one credential, and open an issue.

## What it does

- **You write `/atomaton` in an issue.** An agent runs in GitHub Actions, and leaves one comment saying what happened.
- **Agents hand work to each other.** `atomaton` splits a request into sub-issues, `engineer` implements and opens a pull request, `reviewer` checks it and applies your merge policy.
- **Everything stays in your repository.** The conversation, the comments, the branches and the agents' saved sessions are all yours; no service sits in between.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/docs/architecture-dark.svg">
  <img alt="Type /agent-name in an issue or comment. Atomaton Entry accepts it from a repository member, and atomaton-runner runs that agent. The agent comments with its result and can call the next agent, which starts the cycle again." src="assets/docs/architecture-light.svg">
</picture>

More: [How Atomaton works](docs/concepts/how-it-works.md).

## Safety and cost

An agent starts only because a repository member asked for it by name, in an issue or a comment. A pull request from outside cannot spend your model budget.

Two workflows listen on `pull_request_target`, and only these two: `atomaton-pr-entry.yml` (a pull request opens) and `atomaton-pr-closed.yml` (it closes). Setup lets exactly those two files through GitHub's Actions policy, never the whole `.github/workflows/` directory.

More: [Security and cost limits](docs/concepts/security.md).

## Set it up in five minutes

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/docs/setup-flow-dark.svg">
  <img alt="Setup in four steps: unpack and commit, change five GitHub settings, set one credential, open the first issue" src="assets/docs/setup-flow-light.svg">
</picture>

### 1. Unpack the release and commit it

The deliverable is the release asset `atomaton-delivery.zip`. It holds `.github/`, so unpack it at your repository root, then commit the new files to your default branch:

```bash
cd /path/to/your-repo
curl -fsSL -o atomaton-delivery.zip \
  https://github.com/yuma-seno/atomaton/releases/latest/download/atomaton-delivery.zip
unzip -n atomaton-delivery.zip
rm atomaton-delivery.zip
```

Why and what you now have: [Install](docs/setup/install.md#1-unpack-the-release-at-the-repository-root).

### 2. Change the GitHub settings

None of these can be done by a workflow, so nothing checks them for you. Details and checks: [GitHub settings](docs/setup/github-settings.md).

1. **Enable GitHub Actions.** [Details](docs/setup/github-settings.md#1-enable-github-actions)
2. **Allow `pull_request_target` for the two workflows above** in **Settings > Actions policies**: Enforcement **Active**, event `pull_request_target`, target workflows `atomaton-pr-entry.yml` and `atomaton-pr-closed.yml`. [Details](docs/setup/github-settings.md#2-let-pull_request_target-through-the-actions-policy)
3. **Allow Actions to create and approve pull requests**, with **Read and write permissions**, in **Settings > Actions > General**. [Details](docs/setup/github-settings.md#3-allow-actions-to-create-pull-requests)
4. **Import the ruleset** `.github/atomaton/rulesets/main.json` in **Settings > Rules > Rulesets**. [Details](docs/setup/github-settings.md#4-apply-the-ruleset)
5. **Allow merge commits only** in **Settings > General > Pull Requests**. [Details](docs/setup/github-settings.md#5-allow-merge-commits-only)
6. **Enable Automatically delete head branches** on the same page. [Details](docs/setup/github-settings.md#6-delete-head-branches-automatically)
7. *Optional:* serve the issue-tree page with GitHub Pages from `atomaton-dashboard` and `/ (root)`, after your first run. [Details](docs/setup/github-settings.md#7-github-pages-for-the-issue-tree-page-optional)

### 3. Set one credential

Add one repository secret under **Settings > Secrets and variables > Actions > New repository secret**. The shipped `.github/atomaton/models.yaml` lists providers in this order: `antigravity` → `claude-code` → `orcarouter` → `openrouter`. A run uses the first row whose secret is set, so any one of those works as shipped (OrcaRouter is the simplest API-key option).

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/docs/provider-choice-dark.svg">
  <img alt="API key: OrcaRouter, the default. Claude subscription: claude-code. Google subscription: antigravity. OpenAI API key: codex." src="assets/docs/provider-choice-light.svg">
</picture>

| Provider | Secret | You pay with | How to get it |
| --- | --- | --- | --- |
| `antigravity` (1st in `models.yaml`) | `ANTIGRAVITY_OAUTH_TOKEN_FILE` | A Google subscription | [`agy login`](docs/setup/providers.md#antigravity) |
| `claude-code` (2nd) | `CLAUDE_CODE_OAUTH_TOKEN` | A Claude subscription | [`claude setup-token`](docs/setup/providers.md#claude-code) |
| `orcarouter` (3rd; recommended API key) | `ORCAROUTER_API_KEY` | An API key | [Get a key from OrcaRouter](https://www.orcarouter.ai/ref/ref_7f3361ad7f7613cd8cf1) |
| `codex` | `CODEX_API_KEY` or `CODEX_AUTH_JSON` | An OpenAI API key, or a ChatGPT subscription (`~/.codex/auth.json` from `codex login`) | [Codex](docs/setup/providers.md#codex) |

For `codex`, or to change the order or models, edit `.github/atomaton/models.yaml`: [Providers and credentials](docs/setup/providers.md), [Change the model or provider](docs/how-to/change-model-or-provider.md).

### 4. Open your first issue

Open an issue whose first line is a bare agent name. The request goes on the lines below it:

```text
/atomaton
Add a CONTRIBUTING.md that explains how to run the tests.
```

**You have succeeded** when the label `atomaton/in-progress` appears on the issue and the agent replies with a comment. When the turn comes back to you, the issue carries `atomaton/waiting-for-person` instead. Details: [First run](docs/setup/first-run.md#2-what-success-looks-like). If nothing happens, see [Troubleshooting](docs/troubleshooting.md).

## Use it

Commands go on a line of their own in an issue, a pull request or a comment; only repository members can run them.

| Write | Effect |
| --- | --- |
| `/<agent>` | Start that agent; the lines below are its instruction. |
| `/<agent> recover` | Start it from a clean session instead of continuing the old one. |
| `!stop` | Ask the run to stop and save its session. |
| `!resume` | Start the last agent again on its saved session. |
| `!upgrade` | Update to the newest release. |

All commands, who may use them, and the state labels: [Commands and labels](docs/reference/commands-and-labels.md).

Six agents ship. Start with `atomaton`; it decides whether your request is a question, one task or work to split.

| Agent | What it does |
| --- | --- |
| `atomaton` | The one you reach first. Answers questions, splits work into sub-issues, hands implementation to `engineer`, and collects what its children deliver. |
| `engineer` | Implements one ready task, validates it, and opens a pull request. |
| `reviewer` | Reviews one pull request for merge-blocking defects and applies the merge policy. |
| `architect` | Decides how to build something when the answer needs a second opinion; builds nothing. |
| `auditor` | Audits one area of the repository for security weaknesses; changes nothing. |
| `designer` | Designs one visual deliverable (a mascot, logo, icon or palette) as SVG and publishes it. |

Models, tools and definitions: [Shipped agents](docs/reference/agents.md).

Work is a tree of issues. Each sub-issue has its own branch and merges back into its parent, and the dashboard page shows where each open or recently closed issue stands:

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/docs/issue-tree-dark.svg">
  <img alt="The issue tree dashboard: a parent issue with child issues and pull requests beneath it, each marked needs you, running, open or done." src="assets/docs/issue-tree-light.svg">
</picture>

More: [The issue tree](docs/concepts/issue-tree.md).

## Where to read next

| You want to | Go to |
| --- | --- |
| know what it can do | [How Atomaton works](docs/concepts/how-it-works.md) |
| get it running | [Setup](docs/setup/install.md) |
| do one specific thing | [How-to guides](docs/README.md#i-want-to-do-something) |
| fix something that broke | [Troubleshooting](docs/troubleshooting.md) |

The whole map is [docs/README.md](docs/README.md).

## Built with Atomaton, and contributing

[Awesome Atomaton](https://github.com/yuma-seno/awesome-atomaton) lists real projects developed with Atomaton, including their issue and pull request discussions. To change the template itself, start with [CONTRIBUTING.md](CONTRIBUTING.md), then [Architecture](docs/contributing/architecture.md).
