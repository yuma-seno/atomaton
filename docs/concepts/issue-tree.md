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
- The parent's branch is created when the first child commits, from where the parent's own first commit would have been cut: its parent's branch if it is itself a sub-issue, the base branch if it is a root. If that place cannot be read at the commit, no parent branch is created and the child is cut from the base branch. Its pull request still aims at the parent's branch: `create_pr` creates the branch if it is missing, and refuses to open the pull request if it cannot. It reaches the base branch as one pull request once every child is done. **The default branch gets nothing until the top delivers.**
- **A launch waits for CI on the parent's pushed head.** When an atomaton calls `launch_sub_agent` and its branch exists on origin with no green CI run on its head, the call records the launch on the parent issue and the run ends there; nothing is started. The last job of `atomaton-check` finds the record from the commit it ran on. Green: every child starts. Red: no child starts, the failed jobs, steps and log tails are commented on the parent, and the parent's atomaton is started again to fix its branch and call `launch_sub_agent` once more. A third red in a row for the same launch goes to a person instead. Work that was not pushed is not tested. A branch that does not exist yet, or a head that already has a green run, launches at once. This adds CI runs, not agent turns, except the one restart after a red. The 30-minute patrol picks up a launch whose CI run was cancelled, never started, or ran on a head that has since moved.
- A merge into a parent's branch does not deploy and is not checked against `merge.policy`, `merge.governed_paths` or `merge.gates`; only the final pull request into the base branch is.
- If a parent's branch moves ahead, the child brings it in with a merge (never a rebase). On a conflict, the agent resolves it.

## Stop and close reach the whole tree

| | Reach | Ending | Undone by |
| --- | --- | --- | --- |
| `!stop` | The node and everything under it | Held; what is under the node is closed with its branches kept | A person's request on each node: `!resume` or `/<agent>` |
| Close | The node and everything under it | Over | Nothing; reopening is not an undo |

They differ in finality, not in reach: stop holds the work, close ends it. A merged pull request has left the tree, so neither touches it. See [commands and labels](../reference/commands-and-labels.md).

## The dashboard

Atomaton writes one static HTML page showing the issue trees of the repository that are open or moved recently: one row per issue, its state, the pull requests delivering it, and how long since anything moved.

| State | Meaning |
| --- | --- |
| `needs you` | Open and carrying `atomaton/waiting-for-person`: the work is waiting on a person. |
| `running` | Open and carrying `atomaton/in-progress`: an agent holds it now. |
| `open` | Open with neither label. |
| `done` | Closed (a merged or closed pull request counts as done). |

A parent shows the strongest state anywhere beneath it (`needs you`, then `running`, `open`, `done`), so a parent answers for a child that needs you. Pull requests appear as their own rows under the issue they deliver; their state comes from labels alone, so red CI does not change it. A pull request that needs you or is running raises its issue's row, and so the parents', the same way a child does.

**Where it lives.** The page is `index.html` on the orphan branch `atomaton-dashboard`. It carries the data it was written with and draws the tree in the browser. Turn on GitHub Pages from that branch and the `/ (root)` folder (optional, see [GitHub settings](../setup/github-settings.md)).

Without Pages, a private repository included, open the `atomaton-dashboard` branch on GitHub, download `index.html` ("Download raw file") and open it. It shows the dashboard as of the time in its header and does not update; download it again for a newer one.

**When it updates.** At the start and the end of every run, and again the moment an issue closes; these writes read only around their issue. A person's comment writes its time alone (below). About once an hour, the patrol (`atomaton-patrol`) reads every issue and pull request again, which brings what no run looked at. A failure to write it never fails a run. A page served over HTTP checks `data.json` for a newer version about every 10 seconds and redraws in place (ages are counted from the time the data was written); it opens on the issues that need you, with state chips and a search over title, number, author and agent; a match is shown with its whole tree, folded to a one-line summary below it, and a row you open or close by hand stays that way.

**What it leaves out.** A tree (a root issue with everything under it) leaves the page and `data.json` once every issue in it is closed, it has no open pull request, and none of its issues or pull requests was updated in the last 14 days, counted from `generatedAt`. A tree goes whole or not at all, so `progress` never changes by it. A pull request that names no issue leaves once it is not open and was not updated in those 14 days. A reopened or commented item comes back with its tree at the next write that reads it. `state.json` keeps everything; older work is in GitHub's own lists.

Each walk is bounded at 200 pages (49 issues or 37 pull requests each); past that the job warns and `data.json` names the walk in `truncated`.

The writes at a run's start and end and at a close build on `state.json`, beside the page on the same branch. They read, in at most 10 API requests: the 35 most recently updated issues and the 35 most recently updated pull requests; the issue itself, its open pull requests, its parent and its open children (or, for a pull request, the issues it names); and the parent of that issue and of any issue the state did not have yet. A CI result does not move `updatedAt`, which is why the issue's own pull requests are read by number. When the parents cannot be read within the 10 requests, the write keeps the parents it had and says so in a warning.

The patrol's job `dashboard`, after each pass, reads everything when the last read of everything is 45 minutes old or more, so about once an hour. It puts right what the writes around one issue cannot see: a person's close or merge elsewhere in the tree, a CI result on another pull request, a re-parenting, a deleted issue. It runs with `patrol.mode: off` as well. A run's or a close's write never reads everything. On a branch with no `state.json` yet (just after this version is installed), such a write starts from nothing, so the page holds only what it read until the patrol's job runs; finding no read of everything yet, that job reads everything at once. `data.json` is built from `state.json` on every write and never read back.

A person's comment (`user.type` `User`, with or without a command) updates that issue's or pull request's `lastHumanComment` from the `issue_comment` event, with no API call. `atomaton-manual-comment` does it, except for a comment it deleted because a run held the node. The write rebuilds all three files from `state.json`. It replaces the time only with a newer one, moves no item's read time or `fullReadAt`, sets `generatedAt` to the time of the write, and names no run (the commit is `dashboard: a comment on #N`). It writes nothing when there is no branch, `state.json` cannot be read or the node is not in it yet; the next write brings the comment. A read begun before the comment was posted keeps it; one begun afterwards that does not find it (it was deleted) removes it.

`state.json` holds every issue and pull request with the time it was read, and an issue's parent with the time that was read. Of two reads of the same item, the later one is kept, whichever lands first. A push that is refused (another write landed first) is tried again on the new branch with what was already read, up to 10 times, with a random wait between tries; nothing is read from GitHub twice. Only a read of everything removes an item, and only one read before it began. `state.json` is internal: its shape may change without notice; read `data.json`.

## `data.json`: the dashboard as data

Beside `index.html`, the same commit carries `data.json`, built from the same issues and the same tree, the data `index.html` carries, for a tool to read. It is at the root of the `atomaton-dashboard` branch (for example `https://raw.githubusercontent.com/OWNER/REPO/atomaton-dashboard/data.json`), and at `/data.json` when [GitHub Pages](../setup/github-settings.md) is on. `write-issue-tree-dashboard.ts --stdout --json` prints it without pushing.

Top level:

| Field | Type | Meaning |
| --- | --- | --- |
| `schemaVersion` | integer | `2` for this schema. |
| `repo` | string | `owner/name`. |
| `generatedAt` | string | ISO 8601 UTC time collecting for this write began. |
| `fullReadAt` | string, optional | ISO 8601 UTC time the last read of everything began; an item may be as old as this. Absent until there has been one. |
| `runNumber` | string, optional | The run that wrote it; absent when no run did. |
| `truncated` | array of string | Walks that hit their bound (`issues`, `pullRequests`); empty when nothing is missing. |
| `issues` | array | The root issues, in the page's order, without the trees left out (see "What it leaves out"). |
| `unlinkedPrs` | array | Pull requests that name no issue the repository's state holds, open or updated in the last 14 days. |

Each issue:

| Field | Type | Meaning |
| --- | --- | --- |
| `number`, `title`, `url` | integer, string, string | The issue. |
| `state` | `needs` \| `running` \| `open` \| `done` | The state of the issue itself. `done` means closed. |
| `subtreeState` | same | The page's state pill: the strongest of the issue, its pull requests that need you or are running, and everything under it. |
| `labels` | array of string | The issue's labels. |
| `author` | person, optional | Who opened it: `{login, avatarUrl?}`. |
| `commenters` | array of person | Up to two recent commenters other than the author. |
| `lastHumanComment` | `{login, at}` \| null | The newest comment a person wrote on the issue (`user.type` `User`, so no bot and no comment Atomaton posts); `at` is when it was posted, ISO 8601. `null` when there is none. A comment writes this as it is posted (see "When it updates"). Where it could not, the time appears at the next write that reads the thread, at most about an hour later. |
| `agent` | string, optional | The agent the last run on it named. It is on it now when `labels` holds `atomaton/in-progress`. |
| `parent` | integer \| null | The parent's number. An issue whose parent is not in the data still carries it, and is listed as a root. |
| `children` | array of issues | Sub-issues, nested, in the page's order. |
| `progress` | `{done, total}` | Direct children only, as the page's meter counts them. |
| `updatedAt` | string | ISO 8601; the source of the age. |
| `prs` | array | Pull requests delivering the issue. |

Each pull request: `number`, `title`, `url`, `state` (`OPEN` \| `MERGED` \| `CLOSED`), `turnState` (`needs` \| `running` \| `open` \| `done`), `draft` (boolean), `checks` (`SUCCESS` \| `FAILURE` \| `PENDING` \| `NONE` when the head reported nothing), `labels`, `updatedAt`, `author`, `commenters`, `lastHumanComment` (as on an issue, over the conversation's comments only: review bodies and line comments are not counted), `agent`, and `issues` (the issue numbers its branch or body names).

**Reading it from a run.** The `get_issue_family` tool returns the parent, siblings and children of the run's own issue, with their pull requests, from this file. It fetches the branch with git and makes no API call. `generatedAt` is the last write, which re-read only part of the tree; an item may be as old as `fullReadAt`, and the tool prints both. `get_issue` and `get_pr` read an item live.

**Compatibility.** Removing or renaming a field, or changing what one means, raises `schemaVersion`. Adding a field does not, so a reader ignores fields it does not know.

## atomaton hub: several repositories at once

[atomaton hub](https://github.com/yuma-seno/atomaton-hub) is a separate dashboard that shows the issues and pull requests of your Atomaton repositories together. It also has a CLI for AI agents:

```sh
npx -y --allow-git=root github:yuma-seno/atomaton-hub <command>
```

It lists open issues and pull requests (`list`), reads one issue tree and its last report (`tree`), and posts an agent command such as `/engineer` on an issue or pull request (`send`). It works through `gh`, so log in with your own account first (`gh auth login`). No tag is given, so you get the newest version; npm 12 stops with `EALLOWGIT` without `--allow-git=root`. Output formats and other ways to install it are in the [hub README](https://github.com/yuma-seno/atomaton-hub#readme) (Japanese).
