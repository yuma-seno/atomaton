# Stop, resume and restart a run

| You want to | Write, in a comment, on its own line |
| --- | --- |
| Stop the run on this issue or pull request | `!stop` |
| Continue it, with no new instruction | `!resume` |
| Continue it with an instruction of your own | `/<agent>`, then the instruction on the following lines |
| Start the agent over from a clean conversation | `/<agent> recover` |
| Discard the work for good | `!stop`, then `!close_with_remove_branch` |
| Hold an issue and everything under it for a while | `!freeze`, later `!unfreeze` |

A command is read only when it is the whole line and you are an owner, member or collaborator ([commands-and-labels.md](../reference/commands-and-labels.md)). Put each command in its own comment: one that carries two is deleted with a notice.

## Stop

```text
!stop
```

The run does not end at once. The running job looks for the request about every 30 seconds, and the agent then stops at its next turn and saves its session. Expect up to a minute or two. This is why a stop is better than cancelling the workflow run: a cancelled job never reaches the step that saves the session.

An agent that is inside a long tool call or model reply does not reach its next turn. If it has not ended 180 seconds after the job saw the request, the job ends it, so expect about four minutes in that case. The call is cut off partway, and the session may not be saved: `!resume` can then be missing some or all of that run's conversation.

If neither of these worked and the run is still going 15 minutes after the request, the scheduled patrol cancels it and says so on the thread. A cancelled run does not save its session. The patrol runs every 30 minutes, and not at all when `patrol.mode` is `off` or it is skipped for a low API quota.

Your `!stop` comment is deleted so the agent does not read it as an instruction when it resumes. Atomaton replies with a receipt (who asked, and the text it removed), and the run itself posts its own record when it ends. You may see both within seconds of each other.

A stopped run has handed back to a person: `atomaton/in-progress` comes off and nothing is dispatched next. On a parent issue, `!stop` reaches the sub-issues and pull requests underneath too, and the reply lists them.

The stop stays after the run has ended. A merged pull request, a closed sub-issue or a finished check starts nothing on a stopped node or under it. Only a person's request lifts the stop, and only for the node you write it on and what is under it: `!resume`, or a `/<agent>` comment. A `/<agent>` on one child of a stopped parent runs that child; the parent and the other children stay stopped.

## Resume

```text
!resume
```

This starts again the agent that ran last on the node, on its saved session, with no instruction. On a parent issue it keeps the shape of the tree: among the descendants a stop held (including one that was asked to start and was stopped before its run began), only those with no unfinished work under them get an agent. A node that still waits for a sub-issue it launched or for an open pull request, including the issue you typed on, gets no agent. It goes back to waiting (`atomaton/in-progress`, and comments on it are removed as before the stop), and its agent is started when the last of that work closes. A sub-issue that was never asked to start is not started. If a child it waits for does not start, comment `/<agent>` on that child. To resume with something to say, use `/<agent>` and write the instruction below it. That is the one to use when you stopped the run because it was going the wrong way.

## Freeze and unfreeze

```text
!freeze
```

Holds the issue you write it on, and everything under it. Running agents are asked to stop (they stop the way `!stop` stops them, and keep their uncommitted work), nothing is started there, and commands typed there are not acted on. Merging or closing by hand still works; what it would have started waits.

```text
!unfreeze
```

Write it on the same issue. It does these in order:

1. replies under each `/<agent>` comment written during the freeze that it was not accepted (write it again to run it);
2. lifts the freeze;
3. starts what a merge, a close, a hand-off or a finished check would have started during the freeze;
4. starts again, with the same agent, the runs the freeze stopped, and no others. A sub-issue that was waiting, finished or stopped before the freeze stays as it was.

If it fails partway, for instance because a stopped run has not ended yet, write `!unfreeze` again: what is already done is not repeated.

- While a tree is frozen, `!stop`, `!resume` and `!close_with_remove_branch` inside it do nothing, on the frozen issue too.
- `!stop` on an issue above the frozen one is accepted, and ends the freeze.
- A freeze inside a frozen tree stays until both are lifted, the outer one first. Lifting the outer one restarts only the runs the outer freeze stopped.

## Close an issue a run is working on

Closing the issue posts the same stop request as `!stop`, and the request reaches the work underneath, as `!stop` does. If the issue still has a branch on origin, that branch counts as unmerged work and closing the issue reopens it. Closing is not how you discard work; see below. Once no branch remains, the issue stays closed. To pick the work back up, reopen the issue and comment `!resume`. A command on something that is closed does not run, except `!stop` and `!unfreeze`.

## Discard the work for good

```text
!close_with_remove_branch
```

This is the way to throw work away. Write it on the issue after `!stop` has stopped the run: while a run holds the turn (`atomaton/in-progress`) the command is refused and the reply tells you to `!stop` first, because a branch deleted under a running agent is created again at its next push. It is not accepted in a pull request thread. It deletes the branches of the issue and of everything under it, leaves a receipt naming each branch it deleted, closes the issue as not planned, and runs the close handling (sub-issues stopped and closed, labels removed, dashboard updated). It is as final as a close: nothing undoes it.

## Start an agent again from a clean session

When an agent keeps repeating something that is no longer true, such as a plan it dropped three runs ago, what is wrong is the conversation it restores, not the issue:

```text
/engineer recover
Continue from the current issue, repository, pull request and CI state.
```

`recover` archives the saved session and rebuilds a fresh one from the issue's current state. Branches and GitHub state are not reset: only what the agent remembers changes. It works in a comment only; a new issue's first line takes a bare `/<agent>`.

A failed run's notice offers the same two choices: `/<agent>` to continue, or `/<agent> recover` to start clean.
