# Migrate an existing CI/CD

**Ask for the migration in one issue, then follow the order below.** You do not write the commands:

```text
/engineer

Move what `.github/workflows/ci.yml` does into `checks.jobs`, and what
`.github/workflows/release.yml` does into `deploy`. Decide between `on_merge` and
`on_tag`, and say why in the pull request.
```

What `ci.yml` does becomes entries in `checks.jobs`. A `release.yml` that tags a version on merge and builds that tag usually becomes two lists: `deploy.on_merge` for the tag decision and `deploy.on_tag` for the build and publish ([release-on-tag.md](release-on-tag.md)). The entry keys are in [pipeline-entries.md](../reference/pipeline-entries.md).

To keep your workflows instead, use `your_workflow` ([keep-your-own-workflows.md](keep-your-own-workflows.md)). The order below is the same either way.

## What the agent cannot do

It can write `config.yaml`, but it cannot write or delete anything under `.github/workflows/`: GitHub refuses `GITHUB_TOKEN` there. **Deleting the old workflows is your step**, and the migration pull request arrives with them untouched. That is not unfinished work.

## The order

```text
land the migration → one green atomaton-check → apply the ruleset → delete the old workflows
```

1. **Land the migration pull request.** Both pipelines now run on every merge. They ask the same question (does this version already have a tag), so one creates it and the other finds it and does nothing.
2. **Wait for one green `atomaton-check`**, on a change unrelated to the migration if you can get one. A required check that goes red for an unrelated reason freezes every merge, and the shipped ruleset has an empty `bypass_actors`, so the way out is a person editing the ruleset.
3. **Apply the ruleset over the one you have.** `.github/atomaton/rulesets/main.json` requires the `atomaton-check` context. Replace your existing ruleset instead of adding beside it: two active rulesets both apply and their requirements combine, so an old required check such as `Test` would wait forever on a workflow you are about to delete. The file also pins `allowed_merge_methods: ["merge"]`, so expect that to change with it ([github-settings.md](../setup/github-settings.md)). If you keep a copy of your ruleset in the tree, update it in the same change.
4. **Delete the old workflows**, after one release has shipped through the new `deploy`. The merge that carries the migration proves nothing about the deploy; the first tag after it does.

The order is not a free choice. A pull request that deletes `ci.yml` has no `ci.yml` in its merge commit, so nothing can produce the old required check and the pull request cannot merge under its own ruleset. And a workflow with no `workflow_dispatch` cannot be started by hand when GitHub holds its `pull_request` run for approval.
