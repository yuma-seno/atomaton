# First run

Open your first issue and recognise that Atomaton picked it up. This assumes you have
finished [Install](install.md), [GitHub settings](github-settings.md) (the Pages step can
wait) and [Providers](providers.md).

## 1. Open an issue that names an agent

The first visible line of the issue is a bare agent name; the request goes on the lines
below it. Start with `atomaton`: it decides whether what you described is a question to
answer, one task to do, or work to split into sub-issues.

```text
/atomaton
Add a CONTRIBUTING.md that explains how to run the tests.
```

Only a repository member can start a run this way; an issue from anyone else is ignored.

The six agents that ship are `atomaton`, `engineer`, `reviewer`, `architect`, `auditor`
and `designer`; you rarely name the others yourself, because `atomaton` and the agents
hand work to one another.

## 2. What success looks like

Within moments of the issue being created:

1. The label **`atomaton/in-progress`** appears on the issue. It means an agent is working
   on it. Atomaton creates this label itself when it is first needed, so you do not create
   it by hand.
2. The agent **replies with a comment**. Depending on the request this is an answer, a
   question back to you, or a note that it opened sub-issues or a pull request.
3. When it is your turn, the issue carries **`atomaton/waiting-for-person`** instead.

Those two labels are never both on one issue. If neither appears and nobody replies, see
[Troubleshooting](../troubleshooting.md).

## 3. Turn on the issue-tree page (optional)

By now the `atomaton-dashboard` branch exists, so you can do the Pages step in
[GitHub settings](github-settings.md#7-github-pages-for-the-issue-tree-optional).

## Where to go next

- [Change the model or provider](../how-to/change-model-or-provider.md)
- [Stop, resume and restart a run](../how-to/stop-resume-restart.md)
- [Update](update.md) when a new release comes out
