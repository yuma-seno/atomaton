# #1483 notes

Parent branch atomaton/issue-1401 does not contain main's docs rewrite (#1523): it still has docs/agents/reference.md,
docs/agents/tasks/move-to-a-different-provider.md, docs/setup.md. Main has docs/reference/agent-definition.md,
docs/setup/providers.md, docs/how-to/change-model-or-provider.md, etc.
merge_base_into_branch (parent into main-based branch) conflicted in: docs/agents/reference.md (deleted on main),
docs/config/reference.md (take main's stub), src/content/delegates/delegates.yaml (take tier text, point at
docs/reference/agent-definition.md), tests/contract/adoption-preflight.test.ts (keep main's file + parent's compose-based
providerOf + const SHIPPED_PROVIDER = "orcarouter").

Precedence in code: src/domain/machinery/compose-agent-def.ts chooseProvider: ATOMA_PROVIDER > definition provider: > single credential.
So ATOMA_PROVIDER overrides. Untiered legacy definitions pass through; core order unconfirmed.

Docs to edit once on a tree that has both: docs/how-to/change-model-or-provider.md (rewrite: secret / ATOMA_PROVIDER / models: override /
compose-agent-def log line), docs/setup/providers.md (How a provider is chosen, ACP note, base-url section, variables table),
docs/reference/agent-definition.md (example, tier/api rows, Tier and composition section, Provider bullets), docs/reference/config.md (models section + keys),
docs/reference/agents.md (table: tier/api instead of provider/model), docs/reference/tools.md:63, docs/how-to/change-delegates.md, docs/how-to/add-an-agent.md,
docs/concepts/tools.md:40, docs/troubleshooting.md:20-21, README.md "Choosing a provider..." line, src/content/README.md:156 (tier: free),
comment in src/workflows/actions/provider-credential-check.ts:7-9, doc pointers docs/agents/reference.md -> docs/reference/agent-definition.md
in provider-models.ts, providers.yaml, delegates.yaml.
Avoid the phrase "this repository" in docs/ (a contract test forbids it).
