# Schedule recurring work

**Copy [`examples/workflows/scheduled-issue.yml`](../../examples/workflows/scheduled-issue.yml) into your own `.github/workflows/` and edit five things in it:**

1. the `cron` (UTC, always; the example is Monday 09:00 JST, `0 0 * * 1`);
2. the issue title;
3. the issue body (`ISSUE_BODY`): write it as you would for a person, with what to look at and what a finished answer contains;
4. the agent in the last step (`-f agent=engineer`);
5. the label (`scheduled/dependency-review`), which the workflow uses to skip creating a second issue while the first is still open. Change it if you run more than one schedule.

Run it once without waiting a week from the Actions tab: the example also accepts `workflow_dispatch`.

## What it does

On the schedule the workflow creates an issue, then starts the agent on it with `gh workflow run atomaton-runner.yml -f agent=… -f type=issue -f number=…`. The dispatch is required. An issue created with `GITHUB_TOKEN` raises no `issues: opened` event, so without it nothing would pick the issue up.

Everything after that is the ordinary machinery: the in-progress label, the saved session, review and merge gates. Atomaton has no schedule setting of its own, because `on:` takes no expression a configuration file could fill in.

Choose the agent deliberately. `engineer` investigates and opens pull requests; `atomaton` splits the work into sub-issues first, which is worth it only when the task is several tasks.

## You have to copy it yourself

No agent can add a workflow for you: GitHub refuses `GITHUB_TOKEN` writes under `.github/workflows/`. And `.github/**` is a governed path by default, so a person merges the pull request that adds it ([control-who-merges.md](control-who-merges.md)).

A run that a schedule started is stopped like any other: [stop-resume-restart.md](stop-resume-restart.md).

The example does not appear in your repository unless you put it there, and an update never touches it.
