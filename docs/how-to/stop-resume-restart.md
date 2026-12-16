# Stop, resume and restart a run

| You want to | Write, in a comment, on its own line |
| --- | --- |
| Stop the run on this issue or pull request | `!stop` |
| Continue it, with no new instruction | `!resume` |
| Continue it with an instruction of your own | `/<agent>`, then the instruction on the following lines |
| Start the agent over from a clean conversation | `/<agent> recover` |
| Stop it for good | Close the issue |

A command is read only when it is the whole line and you are an owner, member or collaborator ([commands-and-labels.md](../reference/commands-and-labels.md)). Put each command in its own comment: one that carries two is deleted with a notice.

## Stop

```text
!stop
```

The run does not end at once. The running job looks for the request about every 30 seconds and stops at its next turn, so expect up to a minute or two. It stops between turns and saves its session, which is why a stop is better than cancelling the workflow run: a cancelled job never reaches the step that saves the session.

Your `!stop` comment is deleted so the agent does not read it as an instruction when it resumes. Atomaton replies with a receipt (who asked, and the text it removed), and the run itself posts its own record when it ends. You may see both within seconds of each other.

A stopped run has handed back to a person: `atomaton/in-progress` comes off and nothing is dispatched next. On a parent issue, `!stop` reaches the sub-issues and pull requests underneath too, and the reply lists them.

## Resume

```text
!resume
```

This starts again the agent that ran last on the node, on its saved session, with no instruction. On a parent issue it also restarts the descendants that a stop held. To resume with something to say, use `/<agent>` and write the instruction below it. That is the one to use when you stopped the run because it was going the wrong way.

## Close an issue a run is working on

Closing the issue posts the same stop request as `!stop`, and the request reaches the work underneath, as `!stop` does. The issue stays closed; nothing reopens it. To pick the work back up, reopen the issue and comment `!resume`. A command on something that is closed does not run, except `!stop`.

## Start an agent again from a clean session

When an agent keeps repeating something that is no longer true, such as a plan it dropped three runs ago, what is wrong is the conversation it restores, not the issue:

```text
/engineer recover
Continue from the current issue, repository, pull request and CI state.
```

`recover` archives the saved session and rebuilds a fresh one from the issue's current state. Branches and GitHub state are not reset: only what the agent remembers changes. It works in a comment only; a new issue's first line takes a bare `/<agent>`.

A failed run's notice offers the same two choices: `/<agent>` to continue, or `/<agent> recover` to start clean.
