# Run a security audit

**Open an issue (or comment on one) that starts with `/atomaton` and names the area:**

```text
/atomaton
Audit the API layer: src/api/, and the boundary between it and the database.
```

`atomaton` cuts the request into areas, has `auditor` examine each, files the findings and writes one reconciled report. The audit reads your repository and checks what it finds. It changes nothing and opens no pull request.

**Ask with `/atomaton`, even for one area.** Each area becomes its own sub-issue, and that is how findings come back: the run that audited an area closes its sub-issue, and the close starts `atomaton` again to file the findings and write the report. Naming `/auditor` yourself skips that. You get one report as that issue's closing comment, and filing and reconciling are yours. Use `/auditor` to re-run one area you already know how to handle, not to run a round you want recorded.

The area is yours to name: paths, a boundary or a concern ("the authentication path", "how we deploy", "everything under `services/billing/`"). With no area named, the agent decides the scope from what your repository answers and says what it took to be in scope, so you can correct it next round.

## What comes back

Each finding has its class, its location as `path:line`, the evidence, the impact, a severity, a separate confidence, a proposed correction and its source. The report also says what was in scope, what came back clean and what could not be settled. It is a decision for you, not a change: a fix goes to `/engineer` with the finding's location.

On a public repository, findings are written without a payload, a triggering request or reproduction steps. A live credential is named by file and line and never quoted. Put the full detail in a draft security advisory that your maintainers open privately; nothing here creates one.

## A second round

Findings are filed as issues titled `security-finding: …`. A later audit lists the open and closed ones and says, for each, whether it is still present, fixed or no longer applies. A finding you accepted as a risk stays open with the reason on it.

## What this is not

It is not a gate on a pull request and it does not run on a schedule. An audit is asked for. Checks that must run on every change (a secret scan, a dependency audit) belong in `checks.jobs` ([set-up-ci-and-deploy.md](set-up-ci-and-deploy.md)).

The procedure the agents follow is the skill `.github/atomaton/skills/security/on-demand-audit/SKILL.md`, with `gh-actions-surface` and `agent-prompt-surface` loaded when the area reaches workflows or agents. To change what one says, see [write-a-skill.md](write-a-skill.md). `auditor` is read-only: its servers are `files_readonly`, `shell`, `github` and a read-only delegate ([agents.md](../reference/agents.md)).
