# The issue tree on one page

Every run writes one static HTML page to the repository it works on, at the root of
the orphan branch `atomaton-dashboard` — `index.html`, so GitHub Pages can serve the
branch as it stands. It shows every issue tree in the repository at once: one row
per issue, its state, the pull requests that deliver it, and how long since anything
moved.

There is no server behind it and no JavaScript in it. A runner step generates the
file, commits it and pushes it, and a reader opens it as a page.

## When it is written

Two steps in a run write it. The first comes after the turn is claimed, so the page
shows the tree before the agent has touched it. The second comes after the labels
settle, so a run that hands an issue to a person leaves the page reading `needs you`
rather than a stale `running` until the next run.

A run that claimed nothing writes nothing at its start — there is no start to show —
and its end-of-run write covers the only state that moved.

Neither write can fail a run. A refused API call, a missing branch or a failed push
leaves a `::warning::` on the job and the run's own work untouched.

## What a row says

| the state | the issue |
| --- | --- |
| `needs you` | open, carrying `atomaton/waiting-for-person` |
| `running` | open, carrying `atomaton/in-progress` |
| `open` | open, with neither label |
| `done` | closed |

Beside it, four facts about the row:

- the bar counts that issue's own sub-issues;
- a row with sub-issues under it wears the strongest state anywhere beneath it —
  `needs you` over `running` over `open` over `done` — so a parent answers for a
  child that needs you;
- the pull request chips are the pull requests that name the issue in their branch
  (`...-issue-N`) or close it in their body, each carrying its state and its head
  commit's CI verdict;
- the age is how long since the issue last changed, as `12m`, `1h` or `2d`.

Every row renders open, and the fold state is not saved: the page has no JavaScript
and nothing to write it down to, so a reload shows the same page. Closed trees fold
away under one line saying how many there are and which one moved most recently.

The header carries the repository, the clock and the run that last wrote the page,
and the counts of trees, issues and pull requests. The chips under it count the
trees by their strongest state, and `All` counts every issue behind them.

## What it reads

One GraphQL walk over the repository's issues and pull requests, newest first,
bounded: at most 400 closed issues, and at most 60 pages of 80. A repository past
that shows its most recently updated work and stops rather than walking forever.

## Serving it

Nothing in the deliverable turns GitHub Pages on, because that is a repository
setting rather than a file, and the branch does not exist until a run has written
it. [The setup step](../../setup.md) is where the two settings are named: the
`atomaton-dashboard` branch, and the `/ (root)` folder, which is what puts
`index.html` at `https://<owner>.github.io/<repo>/`.

Until it is on, the branch is written on every run and nothing serves it. The file
can still be read from the branch on GitHub, where it shows as source rather than as
a page.
