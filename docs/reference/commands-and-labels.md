# Commands and labels

What a person writes to start, stop and resume work, and what the four state labels on an issue or pull request mean. For the agents a command names, see [agents.md](agents.md) and [agent-definition.md](agent-definition.md); for what a new issue or pull request triggers, see [pipeline-entries.md](pipeline-entries.md).

## Who may issue a command

| Source | Reads commands when |
| --- | --- |
| A comment by a person | The commenter has write (or admin) permission on the repository. Anyone else starts nothing. |
| A comment by a bot | The comment contains `atomaton:dispatch` (the marker the machinery writes for agent hand-offs). Any other bot comment is ignored. |
| A new issue | The opener has write (or admin) permission on the repository. |

Commands are read from comments on issues and on pull requests alike (one `issue_comment` workflow handles both). Fenced code blocks are skipped: a command inside one is a quotation, not a request.

## Syntax

A command is a line whose whole content (after trimming) is the command. A command named inside a sentence is not read. Instructions go on the lines after it. The first command in a comment is the one acted on.

| Command | Exact form | Valid in |
| --- | --- | --- |
| Agent handoff | `/<agent>` | comment on an issue or pull request; new issue body |
| Clean restart | `/<agent> recover` | comments only |
| Stop | `!stop` | comments |
| Resume | `!resume` | comments |
| Upgrade | `!upgrade` | comments |
| Freeze | `!freeze` | comments |
| Unfreeze | `!unfreeze` | comments |
| Discard | `!close_with_remove_branch` | comments on issues |

`<agent>` matches `[a-z][a-z0-9-]*`. Anything after `/<agent>` on the same line other than `recover` is rejected: the machinery comments `Atomaton command error: Unknown command syntax: ...` and starts nothing. A `!` command takes nothing after it on the line (`!resume now` is rejected with an error saying to use `/<agent>` with instructions on the following lines). The six control names are `stop`, `resume`, `upgrade`, `close_with_remove_branch`, `freeze` and `unfreeze`; any other `!word` is not a command.

### `/<agent>`

Starts the named agent on this issue or pull request, continuing that agent's saved session with the lines below the command as the instruction. On a pull request the request goes to validation, which waits for CI, before the agent starts.

On an issue, no agent is started while anything under it (a sub-issue, its pull request, or their descendants) has a run running or asked for, including a stopped run that has not finished its current step. The command is taken down and a notice names the busy numbers; comment `!stop` to stop them, or send the command again once they finish. A descendant that is stopped and finished does not count, nor does a child that reported completion, or a merged pull request itself; the child issue behind a merged pull request still counts while a run is running or asked for on it. If this cannot be read, nothing is started. The same rule holds for starts the machinery makes, checked at dispatch and again when the run claims its turn. When the start after a merge is refused this way, the issue is left open, its parent is not aggregated, and the request comment on the issue is rewritten to say why.

### `/<agent> recover`

Starts the agent with `session_mode=recover`: the saved session is archived and rebuilt from the issue instead of continued. A failed run's notice offers both choices: comment `/<agent>` to continue, or `/<agent> recover` to start clean.

### `!stop`

Asks the run currently executing on the node to stop and save its session. It is not a cancel. The running job polls the thread for the request (default interval 30 seconds), so it is not instant; the agent stops at its next turn. An agent that has not ended 180 seconds after the job saw the request (a long tool call or model reply) is ended by the job, and its session may not be saved. A run still going 15 minutes after the request is cancelled by the scheduled patrol, which says so on the thread; a cancelled run saves no session. The patrol runs every 30 minutes, and not at all when `patrol.mode` is `off` or it is skipped for a low API quota. The comment stays. A receipt on the issue lists what was closed and what could not be. If the same comment held further commands, the receipt names them and says they were not acted on. Where the node's work is parked waiting on open sub-issues or pull requests, or held for the checks a validation is waiting on, `!stop` also ends the wait and takes `atomaton/in-progress` off. The notice that replaces a comment removed during a turn names `!stop` as the way to take the turn back. Works on a closed node too: a run can continue after an agent closes its own issue, and refusing `!stop` there would remove the only way to stop it.

On an issue it also closes the work under it, deepest first: pull requests are closed unmerged, then sub-issues are closed as not planned. Every branch is kept, the issue you typed it on stays open, and no parent is aggregated. A sub-issue closed this way is unfinished: its parent cannot be concluded (not with `force` either) until it is reopened or given up. To go on with one, reopen it and comment a `/<agent>` on it, or tell the parent's agent to launch it again with `reopen_note`. A grandchild under a closed sub-issue cannot start until that sub-issue is open again. While a `!stop` or a freeze holds a node, nothing the machinery starts runs there, and the tools of a run that is still going write nothing to GitHub. Sub-issues stopped by an earlier release stayed open, and each needs its own `!resume`.

Closing an issue or a pull request by hand also asks the run on it to stop, by posting the same request; an agent closing its own issue does not.

### `!resume`

Starts again the agent that last ran on the node (read from the most recent result comment's agent tag), on its saved session, with no instruction. It lifts the stops typed on the node or above it, and wakes that node only: nothing under it is reopened or started, and a `!stop` typed on a node further down still holds that one. A node that still waits for work under it (an open pull request, or a sub-issue the aggregation counts) gets no agent: it is put back to waiting, and the aggregation starts its agent when the last of that work closes. To resume with an instruction use `/<agent>`.

### `!close_with_remove_branch`

Throws the work on an issue away. It needs `!stop` first: while the node carries `atomaton/in-progress` the command is refused with a reply naming `!stop`, since a branch deleted under a running agent is recreated at its next push. It is refused in a pull request thread. It deletes the branches of the issue and of its descendants, posts a receipt naming the branches it deleted, closes the issue as not planned, and runs the close handling. It is the only way out when an issue is closed with its branch still on origin, which otherwise reopens it. See [stop, resume and restart](../how-to/stop-resume-restart.md#discard-the-work-for-good).

### `!freeze` and `!unfreeze`

`!freeze` holds the node and everything under it: each run there is asked to stop (the scheduled patrol asks any it missed), nothing is started there, and typed commands are not acted on. `!unfreeze`, on the same node, replies under each `/<agent>` comment written meanwhile that it was not accepted, lifts the freeze, starts what a merge, close, hand-off or finished check would have started during it, and starts again only the runs the freeze stopped, with the same agent. Typing it again finishes a lift that failed partway. A `!stop` above the frozen node ends the freeze. See [stop, resume and restart](../how-to/stop-resume-restart.md#freeze-and-unfreeze).

### `!upgrade`

Dispatches the update workflow, which takes a newer template release onto the repository. It is a command rather than a button only in that the comment starts the workflow; the new-release notice and `update.on_new_release` ([config.md](config.md)) are the other routes to the same update.

### In a new issue

A bare `/<agent>` on a line of its own, anywhere in the body outside fenced code, starts that agent when the issue is opened. If the first non-blank line starts with `/`, it is tried first; a first line that is not a valid name logs a warning and the scan continues. Blank lines and HTML comments are skipped. `recover` and `!` commands are not read in an issue body.

## What happens to a command that cannot run

| Situation | Result |
| --- | --- |
| Another run holds the turn (`atomaton/in-progress`) and a person comments | The comment is deleted and the author is mentioned in a notice that names who holds the turn; the removed text is kept inside the notice. Exempt: a comment whose first command is `!stop`. |
| One comment carries two commands | Refused the same way: it is deleted, and the notice says each command belongs in its own comment. |
| A command (other than `!stop` and `!unfreeze`) on a closed issue or pull request | Nothing is started; a notice says so and the comment is left in place. |
| A command in a frozen tree (other than `!unfreeze` on the frozen node) | Nothing is done when it is typed. `!unfreeze` replies under a `/<agent>` comment that it was not accepted; `!` commands get no reply. |

## State labels

| Label (default) | Config key | Applied | Removed | Read from it |
| --- | --- | --- | --- | --- |
| `atomaton/in-progress` | `chain.labels.in_progress` | At the start of a run, once it has claimed the node's turn (the runner's `taking` step). | When the turn goes back to a person, when the node closes, or when a `!stop` ends a park. The watch over a finished run (one that did not end green, or a re-run) and the patrol pass also take it off when the thread says no run holds the node. A green first attempt is not watched: its own steps move the label, and with `patrol.mode: off` a move they could not make stays until the next run on the node. | An agent holds the turn; a comment now is removed. It is also what keeps two runs off one node. A parent with a sub-issue or pull request still open under it keeps it, and is not given `atomaton/waiting-for-person`, until they are all closed. |
| `atomaton/waiting-for-person` | `chain.labels.waiting_for_person` | When the turn returns to a person: the run released it, a hand-off was refused, a validation finished with nothing to dispatch. | When the next run takes the turn, or the node closes. | Only a person's reply moves this node on. Never put on a parent while a sub-issue or pull request is open under it, whether or not anything was started there. |
| `atomaton/waiting-for-retry` | `chain.labels.waiting_for_retry` | When the turn is stopped and the patrol will restart it by itself. | When the next run takes the turn, the patrol hands the node to a person, or the node closes. | Nothing to do; a person who comments restarts it the usual way. |
| `atomaton/sub-issue` | `chain.labels.sub_issue` | When the `create_sub_issue` tool files a child under the run's issue. | Not removed by any code found. | The issue is a child delivery task; the parent's aggregation counts open children by this label. |
| `atomaton/launched` | `chain.labels.launched` | After the `launch_sub_agent` tool has dispatched an agent on a sub-issue. A failure to add it is only a warning. | Not removed by any code found. | A parent started this child itself. Nothing found reads it for a decision. |

- The first two are complements: `manage-turn-labels.ts` writes exactly one on an open node and neither on a closed one. It decides from the thread (`taking`, `giving-back`, `reconciling`, `closing`), not from what a step reports, and it checks by reading back that the move landed.
- The labels are written by the machinery. `create_root_issue` and `create_sub_issue` refuse a `labels` argument that carries either turn label, and `create_root_issue` refuses the sub-issue label.
- Label names are configurable with `chain.labels.in_progress`, `chain.labels.waiting_for_person`, `chain.labels.waiting_for_retry`, `chain.labels.sub_issue` and `chain.labels.launched` ([config.md](config.md)); the defaults apply for any key not set.
- Creation: each writer creates its label if it is missing (`gh label create --force`), with a colour and description: in-progress `0366d6`, waiting-for-person `fbca04`, waiting-for-retry `d4c5f9`, sub-issue `8250df`, launched `1f883d`. No repository setup is needed. Nothing was found that creates a label other than at the moment it is first applied.

See [glossary.md](glossary.md) for the terms used here.
