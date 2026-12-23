# Pipeline

Your checks and deployments run from the configuration on your **default branch**, never from the branch, tag or pull request being worked on. A pull request can change what your commands do (that is the change under test) but not which checks exist, which secrets a job is handed, or the gate that judges it. A new check therefore takes effect once it is merged, not while the pull request that adds it is under review.

## Which branch's configuration applies

- **Checks.** `atomaton-check.yml` has one trigger, `workflow_dispatch`, and is started from the default branch with the commit under test as an input (`pr_head`). A person's pull request reaches it through `atomaton-pr-entry.yml`, which fires on `pull_request_target` (the base branch's files) and checks out nothing from the pull request.
- **Deployments.** `atomaton-deploy.yml` also has only `workflow_dispatch`, started at the default branch with the ref to deploy (`ref`), the trigger and target, and, for a push, the two commits it delivered (`push_before`, `push_after`). The file a push actually reaches, `atomaton-deploy-entry.yml`, decides whether any `deploy` entry wants the push and hands it over. It holds `contents: read` and `actions: write`, and no secrets.
- **Your commands** still run against the tree being checked or deployed. Only the declaration comes from the default branch.
- **The pull request's own `config.yaml`** is read by nothing that runs. The only reader is the deliverable check, which reads it as data (see [pull requests](pull-requests.md)).
- **An extra planning job** reads `config.yaml` first, because `runs-on` cannot read a file. It always runs on `ubuntu-latest`.

An agent can write configuration but cannot write a workflow. A pipeline that lives in `config.yaml` is one an agent can set up and repair; one in workflow YAML always needs a person. `your_workflow` is the escape hatch.

## Checks that need a credential

- Each job gets only the secrets its own entry names. An entry naming none runs in a job with no secret slots at all.
- An entry that names a secret runs in the default branch's tree, so a relative path like `./scripts/check.sh` is the released file. The pull request is available as data at `$ATOMATON_PR_TREE`: read it, do not execute it. Nothing enforces that; it rests on review.
- An entry naming no secret runs against the pull request in place, with no credential to take.
- One workflow can carry at most ten secrets; an eleventh is a configuration error. Integration tests that need both the change and a real credential belong after the merge.

## Deployments

- **Waves.** Entries in one `wave` run together; the next wave starts when that one finishes. No `wave` means one wave. A failure stops at the wave boundary and does not cancel sibling entries; nothing after it runs.
- **Timeouts.** `timeout_minutes` defaults to 30 for a check and 60 for a deployment.
- **Branch protection.** Before an `on_merge` or `on_tag` deployment starts, its branch must be covered by a ruleset requiring a pull request, or the run is refused. The shipped ruleset covers the default branch only, so `branches: [develop]` needs a ruleset of your own. A refusal also happens when the rules cannot be read, or when rulesets are unavailable. `on_demand` is not checked.
- **Tags.** A tag deploys only if its commit is inside one of the entry's branches; otherwise it deploys nothing and says so in the log.
- **A tag a deployment creates.** The run that made it starts the tag's deployment and does not wait for it. Its green means the deployment was started, not that it succeeded; a failure shows on the `Atomaton Deploy tag …` run.
- **An agent's merge starts nothing downstream.** It merges with `GITHUB_TOKEN`, which raises no events. Use `deploy.your_workflow` or `deploy.on_merge` rather than chaining off a push.
- **Merge method.** Tags made reachable by a merge deploy only with a merge commit, which is what the shipped ruleset allows. Squash and rebase write new commits.

## Limits

Configuration cannot express these; use `your_workflow`:

- job `permissions` beyond the shipped ones (check: `contents: read`; deploy: `contents: write`, `id-token: write`);
- a deployment approval gate (`environment:`);
- GitHub's artifact store and cache;
- triggers other than merge, tag and manual dispatch, such as a schedule.

Service containers and matrices are still possible, as commands.

Nothing in `checks` verifies that your tool servers answer a call. The built-in `atomaton-tools` job only checks that they start. Keys are in [the config reference](../reference/config.md).
