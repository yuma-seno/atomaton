# Write a skill

**Create `.github/atomaton/skills/project/<name>/SKILL.md`** with this shape, and merge it. Agents see the skill's `name` and `description` in their catalog and load the body with `load_skill` when the work calls for it.

```markdown
---
name: release-notes
description: Load before writing release notes for this project — the sections they have, and what never goes in them.
---

# Release notes

...instructions...
```

Rules the loader applies to every `SKILL.md`:

- **`name` equals the directory's own name**, without the category. `skills/project/release-notes/SKILL.md` is `release-notes`, not `project/release-notes`. A name that carries its category is a skill no run can load.
- `name` is 1–64 characters of lowercase letters, digits and single hyphens. No two skills anywhere under `skills/` may share a name, whatever shelf they sit on.
- `description` is non-empty and at most 1024 characters. It is all an agent sees before loading, so write *when* to load the skill, not what it contains.
- The body is non-empty. It reaches the agent only when the agent asks.
- A `.md` file that is not named `SKILL.md` is not a skill: the loader ignores it.

Name tools in the body the way a run calls them, bare (`create_pr`, not `github__create_pr`); a `server__tool` spelling names a tool that does not exist.

## Where it goes

`skills/project/` is yours: the template ships nothing there. The shelves the template fills (`delivery/`, `design/`, `docs/`, `engineering/`, `research/`, `security/`, `writing/`) hold defaults you may tune. An update leaves `skills/` alone and shows what the release changed in the pull request body, so taking a newer shipped skill is your own commit ([update.md](../setup/update.md)). A shelf is only a folder; it is not part of the name.

If a skill needs a script or a template, put it in the same directory (`scripts/`, `assets/`) and reach it by a path from there. The loader stops descending at a directory that holds a `SKILL.md`, so everything beside it belongs to that skill.

There is no `skills` field in an agent definition: every agent can load every skill ([agent-definition.md](../reference/agent-definition.md#skills)).

## A skill or the role prompt?

A skill is a procedure for a situation that arises sometimes: a dependency is missing, the answer is in another repository, a pipeline has to be set up. The role prompt is what is true of every run of that agent. A step that must never be skipped does not belong behind an optional load, so put it in the definition ([add-an-agent.md](add-an-agent.md)).

## Check it

Read the rules above against your `SKILL.md` before you merge: the loader enforces them when a run starts, and a skill that breaks one is not loadable and nothing else reports it.
