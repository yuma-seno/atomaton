# How Atomaton works

You type `/agent-name` in an issue or comment. Atomaton checks that you are a repository member, then runs that agent in GitHub Actions. The agent does its work, leaves one comment saying what happened, and can name the next agent to call, which starts the same cycle again. Everything lives in your repository: the conversation, the comments and the branches.

<picture><source media="(prefers-color-scheme: dark)" srcset="../../assets/docs/architecture-dark.svg"><img alt="Type /agent-name in an issue or comment. Atomaton Entry accepts it from a repository member, and atomaton-runner runs that agent. The agent comments with its result and can call the next agent, which starts the cycle again." src="../../assets/docs/architecture-light.svg"></picture>

## What starts a run

Somebody asks. Nothing starts from a GitHub event on its own: opening a pull request, pushing to it or reviewing it starts no agent.

| Who asks | How |
| --- | --- |
| A person | The first visible line of a new issue, or a line in a comment on an issue or pull request, is `/engineer` (or any agent name). |
| An agent | Its comment has a line with only `/next-agent`; the lines after it are the request. |

Put the command on its own line and the instructions below it:

```text
/atomaton
Build a plan to split this task into sub-issues.
```

Start with `/atomaton` if you are unsure: it decides whether the request is a question, one task, or work to split into sub-issues. A security audit is the same: ask `/atomaton`, which splits it into areas and files the findings. Naming `auditor` yourself is fine for re-running one area, but it skips that step, so filing the findings is then yours. Only repository members can start a run; see [security](security.md).

In a comment, `/agent recover` starts the agent from a clean session instead of continuing the old one.

## The stages of a run

1. **Restored conversation.** The runner restores the agent's earlier conversation on this issue, so the run continues rather than starting blank. A pull request run joins its parent issue's conversation.
2. **Work.** The agent works on the issue or pull request, committing to its own branch (see [the issue tree](issue-tree.md)).
3. **One comment.** The run ends with a single comment on the thread, which says what happened and who holds the work next: one agent, one person, or nobody.
4. **Saved session.** The conversation is saved for the next run, even if the run failed.
5. **Dispatch of the next agent.** If the comment named an agent, that agent is started; otherwise the work is back with a person.

## How a run ends

Every run is filed as one of these kinds of ending:

- **Finished**: done, with a report.
- **No report**: ran to an end without saying anything; goes back to a person.
- **Handed off**: named the next agent, which runs on the same issue.
- **Parked**: work is still open under it (a sub-issue or pull request), so it waits for that work.
- **Awaiting checks**: a merge is waiting for CI results.
- **Stopped**: a person asked it to stop with `!stop`.
- **Spent**: it reached its iteration, runtime or context limit.
- **Looped**: it got stuck repeating itself and was cut off.
- **Chain over**: a chain of runs went on too long, so the next agent was not started.
- **Failed**: the run itself did not complete. The comment links the run log and says the session was saved; continue with `/agent` or start clean with `/agent recover`.

## Rules worth knowing

- **One run per issue.** A second run for the same issue or pull request waits until the first finishes.
- **Comments during a run are deleted.** Write them again after the run ends; the notice quotes your text so nothing is lost. `!stop` is exempt.
- **Agents call each other explicitly.** GitHub raises no event for actions done with its own token, so an agent cannot trigger the next one by commenting alone; Atomaton dispatches it.

## The bundled agents

Six agents ship as a template. Add one by adding a definition file under `.github/atomaton/agent-definitions/`; remove one by deleting its file.

| Agent | What it does |
| --- | --- |
| `atomaton` | The one you reach first. Answers questions, splits work into sub-issues, hands implementation to `engineer`, and collects what its children deliver. |
| `engineer` | Implements one ready task, validates it, and opens a pull request. |
| `reviewer` | Reviews one pull request for merge-blocking defects and applies the merge policy. |
| `architect` | Decides how to build something when the answer needs a second opinion; writes the decision down and builds nothing. |
| `auditor` | Audits one area of the repository for security weaknesses on request; reports findings and changes nothing. |
| `designer` | Designs one visual deliverable (a mascot, logo, icon or palette) as SVG and publishes it. |

See [the agent definition reference](../reference/agent-definition.md) for every setting.

## Read next

- [The issue tree](issue-tree.md): how sub-issues and branches nest.
- [Pull requests](pull-requests.md): how a pull request is checked and merged.
- [Memory](memory.md): what survives from one run to the next.
- [Security](security.md): who can start a run and what it can cost.
- [Why environment-driven](why-environment-driven.md): the design idea behind all of this.
