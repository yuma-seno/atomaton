# Memory: what persists across runs

Two things outlive a run, and both are stored on the `atomaton-data` branch rather than in your working branches: the agent's **session** (its conversation, restored at the start of the next run) and the **workspace** at `/tmp/atomaton-workspace` (scratch files). Nothing else carries over. If an agent needs a fact next time, it must be in the session, the workspace, a comment or a commit.

## The session

- Each agent has one saved conversation per issue or pull request, stored as `sessions/<type>-<number>/<agent>.json`.
- It is restored before the agent's first turn, so a run continues the earlier discussion instead of starting blank.
- It is saved whatever ended the run, a failure included. Only a run that never started the agent skips the save.
- If the save fails, a comment on the issue or pull request says so. The next run then continues from an older conversation.
- A clean restart is your choice: `/<agent> recover` archives the old session as `sessions/<type>-<number>/archive/<agent>-N.json` and builds a new one. See [commands and labels](../reference/commands-and-labels.md).
- Two runs finishing at once do not overwrite each other: the save retries its push.
- Sessions are kept permanently; they are not pruned.

## The workspace

Agents write notes, check scripts and intermediate dumps to `/tmp/atomaton-workspace`. It is restored at the start of every run on an issue and saved at the end, so the next run and the other agents on that issue see the files.

- A sub-issue and its pull request share the root issue's workspace (stored as `workspace/issue-<root>`), because they are one piece of work.
- If another agent saved in the meantime, the save merges its files in. Without a concurrent save the workspace is replaced whole, so a file an agent deleted stays deleted.
- When the issue is closed, its workspace is pruned from the branch.
- It is outside the repository, so `git add -A` never picks it up. Nothing to configure, nothing for `.gitignore`.
- The `files` tool refuses paths outside the repository and the workspace, so a write elsewhere fails with an error rather than silently vanishing.

## What is not kept

- **Repository state.** A session records what the agent said and did, not what the code looked like then. Agents re-read the code each run.
- **Durable storage.** The workspace is not a place for anything you would mind losing. Anything the project needs belongs in the repository, or in `environment.system_commands` and `setup_commands` ([config reference](../reference/config.md)).
- **Full tool output.** Each tool result is capped as it arrives in the session. The calls stay, so an agent can see what it already looked at and re-fetch what it needs.

Saving and restoring change nothing in your repository.

See [how a run works](how-it-works.md) for where restore and save sit in a run, and [security](security.md) for who can start one.
