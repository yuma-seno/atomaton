# Shipped agents

Six agents ship as definitions in the distribution. Values below are from the shipped templates, not from any project's edited copy. Field meanings are in [agent-definition.md](agent-definition.md). The provider, model, `vision` and `context_limit` columns come from `.github/atomaton/models.yaml`, not from the definitions; the values shown are the first (default) row of each entry.

A person calls an agent by writing `/<name>` on a line of its own in an issue or pull request comment, with instructions on the following lines; see [commands-and-labels.md](commands-and-labels.md).

## Summary

| Agent | Role | `provider` | `model` | `vision` | `context_limit` | `skills` |
| --- | --- | --- | --- | --- | --- | --- |
| `atomaton` | The agent a person reaches first: answers questions, decomposes work into sub-issues, hands implementation to `engineer`, aggregates what its children deliver. | `antigravity` | `gemini-helium-high` | true | 200000 | none |
| `engineer` | Implements one engineer-ready leaf task, validates it, and opens a pull request. | `antigravity` | `gemini-helium-high` | true | 200000 | none |
| `reviewer` | Reviews one pull request for concrete merge-blocking defects and applies the configured merge policy. | `antigravity` | `gemini-4-carbon-high` | true | 200000 | none |
| `architect` | Decides how to build something when the answer needs a second opinion; writes the decision down and builds nothing. | `antigravity` | `gemini-4-neon-high` | true | 200000 | none |
| `auditor` | Audits one area of a repository for security weaknesses on request and reports evidence-backed findings, changing nothing and opening no pull request. | `antigravity` | `gemini-helium-high` | true | 200000 | none |
| `designer` | Designs one visual deliverable (mascot, logo, icon, palette) as SVG, checks it at the sizes it must survive, and publishes it. | `antigravity` | `gemini-4-carbon-medium` | true | 200000 | none |

No shipped definition has a `skills` field; skills are not set per agent (see [agent-definition.md](agent-definition.md)). Every entry lists four rows in this order: `antigravity` (Gemini), `claude-code`, `orcarouter`, `openrouter`. The `orcarouter` row sets an `X-OrcaRouter-Session-Id` header in `extra_headers` (`atomaton-<name>`). `architect` and `reviewer` use `anthropic/claude-sonnet-5.6` on the two routers; the other agents use `deepseek/deepseek-v4.1-flash-1214`. A run takes the first row whose provider has its secret set, so a repository without the `antigravity` secret runs on `claude-code`.

## `mcp_servers`

| Agent | Servers |
| --- | --- |
| `atomaton` | `files`, `shell`, `github`, `web`, `github_public`, `search`, `atomaton`, `attachments`, `delegate` |
| `engineer` | `files`, `shell`, `github`, `github_public`, `web`, `search`, `attachments`, `atomaton_env`, `delegate` |
| `reviewer` | `files_readonly`, `github`, `web`, `github_public`, `search`, `delegate_readonly` |
| `architect` | `github_public`, `search`, `files_readonly`, `delegate_readonly` |
| `auditor` | `files_readonly`, `shell`, `github`, `web`, `github_public`, `search`, `delegate_readonly`, `atomaton_env` |
| `designer` | `files`, `shell`, `web`, `github_public`, `search`, `attachments`, `github`, `atomaton_env` |

What each server does is in [tools.md](tools.md).

## `knows_about`

| Agent | Colleagues named |
| --- | --- |
| `atomaton` | `engineer`, `reviewer`, `atomaton`, `architect`, `auditor`, `designer` |
| `engineer` | `reviewer`, `atomaton` |
| `reviewer` | `engineer`, `atomaton` |
| `architect` | `atomaton`, `engineer`, `reviewer` |
| `auditor` | `atomaton`, `engineer` |
| `designer` | `atomaton` |

See also [pipeline-entries.md](pipeline-entries.md) and [glossary.md](glossary.md).
