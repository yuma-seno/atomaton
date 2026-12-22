# The issue tree

Work in Atomaton is a tree of issues. The `atomaton` agent files sub-issues under the issue it was given, and an `engineer` opens a pull request under the issue it delivers. Each issue or pull request is a node with at most one parent, and a pull request is always a leaf.

<picture><source media="(prefers-color-scheme: dark)" srcset="../../assets/docs/issue-tree-dark.svg"><img alt="The issue tree dashboard: a parent issue with child issues and pull requests beneath it, each marked needs you, running, open or done." src="../../assets/docs/issue-tree-light.svg"></picture>

## Branches follow the tree

- A run creates its branch at its first commit, not at the start. A run that only reports or closes leaves no branch.
- An issue's branch is named `atomaton/issue-N`. After a merge deletes it, the next work on that issue takes the name again, cut fresh from the base branch. If a merged branch is still there, the next one is `atomaton/issue-N-2`, then `-3`.
- An unmerged branch is resumed by the issue's next run.
- A branch that is still on origin counts as unmerged work. An issue whose own branch (`atomaton/issue-N`, `-2`, `-3` …) remains cannot be closed by an agent, and if a person closes it, it is reopened and the person to notify is mentioned. A child's branch goes when it merges into its parent's branch; the parent's branch stays until it merges into the base branch. To throw the work away on purpose, use `!close_with_remove_branch` ([stop, resume and restart](../how-to/stop-resume-restart.md#discard-the-work-for-good)).
- A restoring run is the exception: an update's follow-up issue (its body opens with `<!-- atomaton:follow-up:<branch>@<tag> -->`) hands back paths the update overwrote, and those commits belong on the update pull request's branch. While the issue is open and the marker names an `atomaton/update-…` branch that is on origin, the run starts checked out on it and `commit_and_push` pushes there (fast-forward only) instead of cutting `atomaton/issue-N`. `create_pr` refuses on that branch, since its pull request already exists. Any other branch name, or a branch origin lacks, is ignored and the run starts on the base.
- A sub-issue's branch is cut from its parent's branch and merges back into it, so siblings see each other's work as it lands.
- The parent's branch is created when the first child commits, from where the parent's own first commit would have been cut: its parent's branch if it is itself a sub-issue, the base branch if it is a root. If that place cannot be read, no parent branch is created and the child is cut from the base branch. It reaches the base branch as one pull request once every child is done. **The default branch gets nothing until the top delivers.**
- **A launch waits for CI on the parent's pushed head.** When an atomaton calls `launch_sub_agent` and its branch exists on origin with no green CI run on its head, the call records the launch on the parent issue and the run ends there; nothing is started. The last job of `atomaton-check` finds the record from the commit it ran on. Green: every child starts. Red: no child starts, the failed jobs, steps and log tails are commented on the parent, and the parent's atomaton is started again to fix its branch and call `launch_sub_agent` once more. A third red in a row for the same launch goes to a person instead. Work that was not pushed is not tested. A branch that does not exist yet, or a head that already has a green run, launches at once. This adds CI runs, not agent turns, except the one restart after a red. The 30-minute patrol picks up a launch whose CI run was cancelled, never started, or ran on a head that has since moved.
- A merge into a parent's branch does not deploy and is not checked against `merge.policy`, `merge.governed_paths` or `merge.gates`; only the final pull request into the base branch is.
- If a parent's branch moves ahead, the child brings it in with a merge (never a rebase). On a conflict, the agent resolves it.

## Stop and close reach the whole tree

| | Reach | Ending | Undone by |
| --- | --- | --- | --- |
| `!stop` | The node and everything under it | Held | `!resume` over the same subtree |
| Close | The node and everything under it | Over | Nothing; reopening is not an undo |

They differ in finality, not in reach: stop holds the work, close ends it. A merged pull request has left the tree, so neither touches it. See [commands and labels](../reference/commands-and-labels.md).

## The dashboard

Atomaton writes one static HTML page showing every issue tree in the repository: one row per issue, its state, the pull requests delivering it, and how long since anything moved.

| State | Meaning |
| --- | --- |
| `needs you` | Open and carrying `atomaton/waiting-for-person`: the work is waiting on a person. |
| `running` | Open and carrying `atomaton/in-progress`: an agent holds it now. |
| `open` | Open with neither label. |
| `done` | Closed (a merged or closed pull request counts as done). |

A parent shows the strongest state anywhere beneath it (`needs you`, then `running`, `open`, `done`), so a parent answers for a child that needs you. Pull requests appear as their own rows under the issue they deliver; their state comes from labels alone, so red CI does not change it.

**Where it lives.** The page is `index.html` on the orphan branch `atomaton-dashboard`. You can read it as source on GitHub straight away. To serve it as a page, turn on GitHub Pages from that branch and the `/ (root)` folder; this is optional, see [GitHub settings](../setup/github-settings.md).

**When it updates.** At the start and the end of every run, and again the moment an issue closes. A failure to write it never fails a run. The page checks for a newer version about every 10 seconds and refreshes in place; it opens on the issues that need you, with state chips and a search over title, number, author and agent; a match is shown with its whole tree, folded to a one-line summary below it, and a row you open or close by hand stays that way.

It reads at most 400 closed issues and 60 pages of 80 items, so a very large repository shows its most recently updated work.

## `data.json`: the dashboard as data

Beside `index.html`, the same commit carries `data.json`, built from the same issues and the same tree, so a tool can read the tree without parsing the page. It is at the root of the `atomaton-dashboard` branch (for example `https://raw.githubusercontent.com/OWNER/REPO/atomaton-dashboard/data.json`), and at `/data.json` when [GitHub Pages](../setup/github-settings.md) is on. `write-issue-tree-dashboard.ts --stdout --json` prints it without pushing.

Top level:

| Field | Type | Meaning |
| --- | --- | --- |
| `schemaVersion` | integer | `1` for this schema. |
| `repo` | string | `owner/name`. |
| `generatedAt` | string | ISO 8601 UTC time of generation. |
| `runNumber` | string, optional | The run that wrote it; absent when no run did. |
| `issues` | array | The root issues, in the page's order. |

Each issue:

| Field | Type | Meaning |
| --- | --- | --- |
| `number`, `title`, `url` | integer, string, string | The issue. |
| `state` | `needs` \| `running` \| `open` \| `done` | The same word as the page's state pill, for the issue itself (not its subtree). |
| `parent` | integer \| null | The parent's number. An issue whose parent was not fetched still carries it, and is listed as a root. |
| `children` | array of issues | Sub-issues, nested, in the page's order. |
| `progress` | `{done, total}` | Direct children only, as the page's meter counts them. |
| `updatedAt` | string | ISO 8601; the source of the age. |
| `prs` | array | Pull requests delivering the issue. |

Each pull request: `number`, `title`, `url`, `state` (`OPEN` \| `MERGED` \| `CLOSED`), `draft` (boolean), `checks` (`SUCCESS` \| `FAILURE` \| `PENDING` \| `NONE`), `turn` (`needs` \| `running` \| `open` \| `done`, the same words as an issue's `state`), `updatedAt`.

**Reading it from a run.** The `get_issue_family` tool returns the parent, siblings and children of the run's own issue, with their pull requests, from this file. It fetches the branch with git and makes no API call. It is as old as `generatedAt`; `get_issue` and `get_pr` read an item live.

**Compatibility.** Removing or renaming a field, or changing what one means, raises `schemaVersion`. Adding a field does not, so a reader ignores fields it does not know.
