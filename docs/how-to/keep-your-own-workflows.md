# Keep your own workflows

**Name your workflow files in `config.yaml`, and add `workflow_dispatch` to each:**

```yaml
checks:
  your_workflow: ci.yml
deploy:
  your_workflow: deploy.yml
```

Most projects do not need this: it opts out of the commands pipeline ([set-up-ci-and-deploy.md](set-up-ci-and-deploy.md)). Use it when the pipeline needs something commands cannot express.

1. **Name the file exactly as it is called** in `.github/workflows/`. A name that is not a file there is reported by the check on your pull request (`validate-deliverable.ts`, see [config.md](../reference/config.md#check-your-config-before-pushing-it)).
2. **Delete Atomaton's lists in the section you name a workflow in.** `checks.jobs` and `checks.your_workflow` are alternatives; so are each `deploy` list and `deploy.your_workflow`. Declaring both fails the pull request's check.
3. **Add `workflow_dispatch` to the workflow**, keeping the triggers you have:

   ```yaml
   on:
     pull_request:        # keep it: this serves humans and forks
     workflow_dispatch:   # add it: this is how Atomaton runs the same workflow
   ```

4. **Stop reading the pull request out of the event.** A dispatched run has no `github.event.pull_request`. Resolve it from the branch instead:

   ```bash
   PR=$(gh pr list --head "$GITHUB_REF_NAME" --state open --json number --jq '.[0].number // empty')
   ```

Set `deploy.your_workflow` even if your deployment is already chained off CI or a push to the base branch. An agent merges with `GITHUB_TOKEN`, and GitHub raises no event for its own token, so nothing downstream of that merge would fire by itself.

## Atomaton waits for your check workflow

With `checks.your_workflow`, the validation job stays running until your workflow finishes, and reads its state every 60 seconds. The shipped `atomaton-check.yml` is not waited for: its last job starts the validation again. That job cannot be added to a workflow of your own, so the wait holds a runner and makes repeated API calls here.

## Check which tree a dispatched check runs

Atomaton reads the default branch's copy of your check workflow to see whether it declares a `pr_head` input. With it, the run starts from the default branch and is handed the pull request's head commit as `pr_head`, so the workflow and every script it names are the merged ones. Check out `${{ inputs.pr_head }}` rather than `${{ github.ref }}`. Without it, the run is started at the pull request's branch. If the default branch's copy cannot be read, nothing is dispatched.

Unset, the workflows are `atomaton-check.yml` and `atomaton-deploy.yml`. Which checks your branch ruleset may require is in [github-settings.md](../setup/github-settings.md).
