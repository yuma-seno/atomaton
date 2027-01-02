# Pull requests

An agent's pull request is validated by CI, handed to a reviewer if one was named, and merged by an agent only when nothing on a short list of blockers applies. Anything that changes `merge.governed_paths` (default `.github/**`), anything a `merge.gates` entry claims, and any pull request a person opened is left for a person to merge. The gate stops agents, not people, and it does not look inside the code: whether your commands pass is your CI's job.

## What happens after `create_pr`

1. **Validation starts.** `create_pr` ends by dispatching `atomaton-validate-pr.yml`; an agent's own pull request raises no event by itself. The workflow runs your configured CI on the branch, writes the result as a check run, and then acts on it.
2. **The agent that was named runs.** `create_pr` requires a `reviewer` argument: an agent name, or `""` for nobody. With a name it also requires `on_red`. `create_pr` records the request on the pull request's own thread, in the same comment as its validation hold: both agents and the commit the checks are for. When CI finishes on that commit, `reviewer` runs if it passed and `on_red` runs if it failed, after the failure is posted so that run sees it. CI that was cancelled or reached no conclusion starts nobody and is left to a person.
   A change that alters behaviour puts its tests up for review before the implementation exists, as an ordinary pull request whose body says `Tests only — implementation to follow.` Its CI is red, so it cannot merge, and `on_red` names the reviewer. The reviewer reads why it is red and sends it back to be implemented; it merges once the implementation is in and CI is green.
   After a later push there is no `create_pr` to name anybody, so the agent ends its run with `hand_off_after_ci(on_green, on_red, report)`, which waits for the head's checks in the same way. CI that had already finished is used as it stands and is not run again. A newer commit arriving first starts nobody and tells a person. A closing `/<agent>` line is dispatched at once and is not held for CI. The one exception is an agent naming itself while the head's checks are still running (a reviewer asking to be called back): that call is recorded as waiting for those checks, and the validation starts it once they are in. A run that ends on a pull request without naming anybody leaves it to a person once CI finishes.
3. **Nobody named.** The pull request carries a notice saying nothing is scheduled to look at it, and on a green result the turn labels move from `atomaton/in-progress` to `atomaton/waiting-for-person`.
4. **A person closes it unmerged.** A person is told on the linked issue and can carry on with a comment. Nothing is closed for them, and the branch is kept so the agent can resume from it. No notice is sent when the issue is already closed, when the pull request has no `atomaton:origin-agent` tag, or when it comes from a fork.

## The check on the deliverable

Before your CI is asked to run, every agent pull request is checked for one thing: whether the `.github/atomaton/` it would merge can still start a run. This is not your pipeline and is not configurable. It checks that:

- every `mcp_servers` name in every agent definition exists (`atoma validate`, the same resolution a run performs), along with `knows_about` targets and `extra_body` keys;
- `config.yaml` uses only keys Atomaton reads;
- `checks` and `deploy` use their own lists or a `your_workflow`, never both;
- `merge.gates`, every `deploy` list and every `secrets` list parse;
- a named `your_workflow` file exists.

It reads the pull request as data and starts nothing. A separate `atomaton-tools` job does start the servers the definitions name, but from the default branch's copy and with no repository secret and no `GH_TOKEN`. A failure turns the required check red and lists the problems in a comment. It does not stop an agent working: runs read their machinery from the default branch. An update pull request is judged differently: its code under `.github/atomaton-runtime/` and `.github/workflows/` must match the release asset byte for byte, and the release's workflow files must be [ones GitHub would load](../setup/update.md#what-decides-whether-the-update-merges).

## What the merge gate stops

An agent merging into the base branch is blocked, and told why, when any of these hold:

| Blocker | Meaning |
| --- | --- |
| `merge.policy` is not `auto` | `manual` means a person always merges. |
| A person opened the pull request | An agent reviews and reports, and leaves the merge. |
| The turn was handed back to a person | The agent does not merge over that decision. |
| It changes `merge.governed_paths` | Default `.github/**`. Later `!` patterns carve exceptions out. |
| A `merge.gates` entry matches | Your own conditions; the reason you wrote is shown to the person. |
| The changed files, or a gate, cannot be read | Fails closed: the merge falls to a person. |
| Draft, conflicts, behind, or the ruleset's requirements unmet | GitHub's own merge state, computed against the active ruleset. |
| The base has no ruleset requiring a check, and `atomaton-check` has not passed on the head | Absent, still running, stale or red all refuse. Where a ruleset requires a check GitHub holds the merge itself; on a work branch it does not cover, or a repository that cannot have rules, Atomaton does. |

Why the whole of `.github/**`: that is where an agent's limits live. An agent that could merge a change there could widen its own reach, and the next run would already obey it.

## One red that starts an agent unasked

A red verdict starts the agent the thread's call names, and nobody otherwise. The exception is an update pull request (one whose machinery the first stage proved to be the release's own) with no call on its thread: its first red starts `engineer` on the update branch, once per pull request, so a release does not sit red until someone notices. Later reds mention a person. See [update](../setup/update.md).

## What it does not stop

- **People.** A person can merge anything, and the gate is not a required status check on them. What GitHub itself enforces is in `.github/atomaton/rulesets/main.json`: no deletion or force-push of the default branch, merge commits only, and the `atomaton-check` context required.
- **Stacked merges.** A sub-issue's pull request into its parent's branch skips the policy, governed-path and gate checks, but not the check on its head. The parent's pull request into the base branch is where the others apply. See [the issue tree](issue-tree.md).
- **Credentials in the run.** The provider key and `GITHUB_TOKEN` are always in an agent's environment. Other secrets reach it only if declared in `tools.secrets`, a file this gate covers.
- **Behaviour.** Nothing here runs your code to see if it works.
- **Repositories without branch rules.** On a private repository where rulesets are unavailable, GitHub refuses nothing and `merge` is the whole gate.
- **Releases.** Atomaton has no release concept. The promotion pull request is yours to open and review.

Every setting is in [the config reference](../reference/config.md) (`merge`) and [GitHub settings](../setup/github-settings.md).
