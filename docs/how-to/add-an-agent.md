# Add an agent

**Add one file:** `.github/atomaton/agent-definitions/<name>.md`. An agent exists exactly when its definition does; nothing else registers it. `/<name>` in an issue or pull request comment then starts it. Control commands are written with a bang (`!stop`), so no slash name is reserved.

```markdown
---
name: triager
description: Sorts incoming issues into the ones that are ready and the ones that need a decision.
knows_about:
  - atomaton
  - engineer
mcp_servers:
  - files_readonly
  - github
  - search
---

You sort incoming issues. ...
```

The frontmatter is every field in [agent-definition.md](../reference/agent-definition.md); the body is the role prompt. The definition names no provider and no model: add an entry named `triager` to `.github/atomaton/models.yaml` (`vision`, and `models` with at least one row), or the agent does not start ([change-model-or-provider.md](change-model-or-provider.md)).

## Decide three things

1. **Which servers it gets.** `mcp_servers` is its whole reach: it receives the servers it names and no others. An agent that must not change the tree names `files_readonly` instead of `files`. One that must not dispatch other agents leaves out `atomaton`. The set to choose from is in [tools.md](../reference/tools.md).
2. **Whom it may hand work to.** `knows_about` is the colleague list rendered into its prompt. It names agents the definition can hand off to; it is not a permission. Each name must have a definition beside this one.
3. **Whether a procedure belongs in a skill.** What only some runs need goes in a skill, loaded on demand ([write-a-skill.md](write-a-skill.md)); what is true of every run goes in the role prompt.

## What it inherits

The shared prompt template (how a run works, how to report, how a run ends) is added around your role prompt, so the body only says what is particular to this agent: what it is for, what it must not do, and which outcome ends a run in each situation it meets.

## Check it

```sh
bun run .github/atomaton-runtime/scripts/validate-deliverable.ts --root .
```

This checks the parse, `mcp_servers` against the tools file and `knows_about` targets. A pull request that changes a definition runs the same check ([agent-definition.md](../reference/agent-definition.md#validate-a-definition)). Setting the provider and model is [change-model-or-provider.md](change-model-or-provider.md).

The shipped agents are listed in [agents.md](../reference/agents.md). An agent used on request, rather than in the delivery chain, is the pattern behind [run-a-security-audit.md](run-a-security-audit.md).
