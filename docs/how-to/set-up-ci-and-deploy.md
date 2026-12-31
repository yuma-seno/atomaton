# Set up CI and deployment

**Describe the pipeline as commands in `.github/atomaton/config.yaml`.** You write no workflow:

```yaml
checks:
  jobs:
    - name: verify
      commands:
        - bun install --frozen-lockfile
        - bun run typecheck
        - bun test

deploy:
  on_merge:
    - name: staging
      branches: [develop]
      commands: ["./scripts/deploy.sh staging"]
  on_tag:
    - name: production
      tags: ["v*"]
      branches: [main]
      secrets: [PROD_TOKEN]
      commands: ["./scripts/deploy.sh prod"]
  on_demand:
    - name: rollback
      commands: ["./scripts/rollback.sh"]
```

`atomaton-check.yml` and `atomaton-deploy.yml` are what a section runs when it names no workflow of its own. Fill in commands and they run. There is no `on:` key to get wrong: the three deploy lists are the trigger.

## Why commands, not workflow YAML

An agent can write configuration but not a workflow: GitHub refuses `GITHUB_TOKEN` a write under `.github/workflows/`. A pipeline in `config.yaml` is one an agent can set up, extend and repair; a person still reviews the change, because `.github/**` is governed by default ([control-who-merges.md](control-who-merges.md)). Ask an agent to do it:

```text
/engineer
Describe how the project is tested and released as `checks.jobs` and `deploy`.
```

## What each part does

- **`checks.jobs`**: each entry is its own job and they run in parallel unless `wave` says otherwise. The commands are read from the default branch, so a pull request cannot add or loosen a check. One entry ships: a secret scan, which fails closed.
- **`deploy.on_merge`**: ships when a change lands on `branches` (default: the default branch).
- **`deploy.on_tag`**: ships when a tag matching `tags` (required) is pushed. See [release-on-tag.md](release-on-tag.md).
- **`deploy.on_demand`**: never by itself. Run an entry by name from the Actions tab, or `gh workflow run atomaton-deploy.yml -f target=rollback`.

An entry takes `name`, `commands`, `runs_on`, `secrets`, `wave`, `timeout_minutes`, and `tags`/`branches` where they apply ([pipeline-entries.md](../reference/pipeline-entries.md)). Inside a deployment `$ATOMATON_DEPLOY_TARGET` holds the entry's name.

Within a section, `checks.jobs` (or a deploy list) and `your_workflow` are alternatives, and declaring both is a configuration error. If commands cannot express what you need, see [keep-your-own-workflows.md](keep-your-own-workflows.md). If you already have a pipeline, see [migrate-existing-ci.md](migrate-existing-ci.md). The tools a check needs on the runner go in `environment.system_commands` when installing them takes `sudo`, a global install or a write outside the work tree, and what the tree declares goes in `environment.setup_commands` ([install-dependencies.md](install-dependencies.md)). Something that should happen on a timer is [schedule-recurring-work.md](schedule-recurring-work.md). A check that needs a credential is [check-against-a-real-service.md](check-against-a-real-service.md).

## Check before pushing

```sh
bun run .github/atomaton-runtime/scripts/validate-deliverable.ts --root .
```

It reports a bad key, a bad `wave`, an `on_tag` entry with no `tags`, or a check plan too long to wait for.
