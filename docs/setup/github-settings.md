# GitHub settings

Everything you change on GitHub's side, why each setting is needed, and how to check it.
None of this can be done by a workflow, so none of it is checked for you: a missing
setting shows up as a run that never starts or a pull request that cannot be opened or
merged (see `docs/troubleshooting.md`).

| # | Setting | Needed for | Required? |
| --- | --- | --- | --- |
| 1 | GitHub Actions enabled | anything running at all | yes |
| 2 | Actions policy allowing `pull_request_target` for two workflows | pull request entry and close | yes, in a public repository |
| 3 | Actions may create and approve pull requests | the engineer opening a pull request | yes |
| 4 | Ruleset `main.json` | keeping unreviewed work off the default branch, in a way agents can meet | yes |
| 5 | Merge commits only | the reviewed commit is the one in the base | yes |
| 6 | Automatically delete head branches | one branch per issue does not pile up | recommended |
| 7 | GitHub Pages from `atomaton-dashboard` | the issue-tree page | optional |

## 1. Enable GitHub Actions

**Settings > Actions > General**: allow actions in the repository. Nothing dispatches an
agent until it is on.

## 2. Let `pull_request_target` through the Actions policy

Atomaton starts a pull request's work through exactly two workflows that listen on
`pull_request_target`:

- `.github/workflows/atomaton-pr-entry.yml` — a pull request opens.
- `.github/workflows/atomaton-pr-closed.yml` — a pull request closes.

Create a policy that allows that event for those two files and no others:

1. Open **Settings > Actions policies** and create a new policy.
2. Set **Enforcement** to **Active**.
3. Restrict the allowed events to `pull_request_target`.
4. Limit the target workflows to the two files above.

Name the two files, not the whole `.github/workflows/` directory. `pull_request_target`
runs in the base repository's context, so a policy scoped to the directory would hand the
same grant to every other workflow in the tree. If you add a `pull_request_target`
workflow of your own, it needs its own line in the policy, or it stops the same way.

Check it: open a pull request; **Actions** should list an `Atomaton PR Entry` run for it.

## 3. Allow Actions to create pull requests

**Settings > Actions > General > Workflow permissions**: enable **Allow GitHub Actions to
create and approve pull requests**, and keep **Read and write permissions** selected. The
runner workflow asks for `pull-requests: write`, but a repository-level setting that
withholds it wins over what a workflow declares, so a workflow's own `permissions` block
is no evidence this is done.

Check it: an agent's pull request opens. If it fails with a permission error, this is the
setting.

## 4. Apply the ruleset

The file to import is `.github/atomaton/rulesets/main.json`. It targets the default
branch and:

- forbids deleting it and force pushes;
- requires a pull request, with **0** required approving reviews — the agents share one
  bot identity and GitHub forbids self-approval, so one required review would deadlock
  every agent pull request;
- allows only the `merge` merge method;
- requires the `atomaton-check` status check, strict (the branch must be up to date
  with the default branch before it merges);
- has an empty bypass list.

From the web UI: **Settings > Rules > Rulesets > New ruleset > Import a ruleset**, then
upload the file. From a shell, with an admin-scoped `gh` login:

```bash
gh api --method POST repos/{owner}/{repo}/rulesets \
  --input .github/atomaton/rulesets/main.json
```

If you write your own ruleset, require only checks that Atomaton can start with
`workflow_dispatch` (`atomaton-check` already can). A required check that comes from
somewhere else, such as a coverage service or a workflow that only listens on
`pull_request`, is never filled on an agent's pull request, and that pull request can
never merge.

No workflow can apply or verify a ruleset, so nothing tells you if you skip this step.

## 5. Allow merge commits only

**Settings > General > Pull Requests**: allow merge commits; switch off squash and
rebase. Atomaton merges with `gh pr merge --merge`, and the ruleset allows only that
method, so a squash or rebase setting would never be used and only invites a manual merge
that writes a new commit instead of the reviewed one.

## 6. Delete head branches automatically

Same page: enable **Automatically delete head branches**. Atomaton reads an issue branch
that is still on origin as unmerged, and an issue closed over one is reopened. It deletes
the branch itself after a merge, its own or one a person made, and this setting is the
backstop for when that fails.

For a person's merge it keeps the branch, and says why in the log of the
`Atomaton PR Closed` run, when the branch has moved since the merge or an open pull request
is based on it (deleting it would close that pull request).

## 7. GitHub Pages for the issue-tree page (optional)

Atomaton writes an HTML page showing the issue tree to the `atomaton-dashboard` branch.
No workflow deploys it; you only point Pages at the branch. The branch does not exist
until Atomaton has written it (at the start or end of a run, or as an issue closes), so
do this after [the first run](first-run.md).

**Settings > Pages**: set **Source** to **Deploy from a branch**, then choose
`atomaton-dashboard` and **`/ (root)`**. The page is served at
`https://<owner>.github.io/<repo>/`. Without this step the branch is written and nothing
serves it. You can still see the dashboard, in a private repository too: download `index.html`
from the `atomaton-dashboard` branch on GitHub and open it
([details](../concepts/issue-tree.md#the-dashboard)). Skipping the step costs nothing else.

With Pages on, the machine-readable tree is served at `/data.json` (see [the issue tree](../concepts/issue-tree.md)).
