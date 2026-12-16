# Documentation

Pick the question you came with. The [project README](../README.md) already carries the whole path from install to a first issue; these pages hold what it leaves out.

## I want to know what it can do

- [How Atomaton works](concepts/how-it-works.md): an issue, an agent, one comment, the next agent.
- [The issue tree](concepts/issue-tree.md): sub-issues, branches and the dashboard.
- [Shipped agents](reference/agents.md): who does what, and on which model.
- [Security and cost](concepts/security.md): who can start a run, and what bounds it.

## I want it running in five minutes

1. [Install](setup/install.md): unpack the release and commit it.
2. [GitHub settings](setup/github-settings.md): the seven settings, and why each.
3. [Providers and credentials](setup/providers.md): which secret for which model service, including Codex.
4. [First run](setup/first-run.md): open an issue and recognise success.
5. [Update](setup/update.md): take a newer release.

## I want to do something

Change what runs:

- [Change the model or the provider](how-to/change-model-or-provider.md)
- [Add an agent](how-to/add-an-agent.md)
- [Write a skill](how-to/write-a-skill.md)
- [Let agents see images](how-to/let-agents-see-images.md)
- [Add a tool server](how-to/add-a-tool-server.md)
- [Change what a delegate may reach](how-to/change-delegates.md)
- [Install dependencies the runs need](how-to/install-dependencies.md)
- [Run every job on a self-hosted runner](how-to/run-on-a-self-hosted-runner.md)

Run and steer work:

- [Stop, resume and restart a run](how-to/stop-resume-restart.md)
- [Run a security audit](how-to/run-a-security-audit.md)
- [Schedule recurring work](how-to/schedule-recurring-work.md)
- [Control who merges](how-to/control-who-merges.md)

Build and ship:

- [Set up CI and deployment](how-to/set-up-ci-and-deploy.md)
- [Keep your own workflows](how-to/keep-your-own-workflows.md)
- [Migrate an existing CI/CD](how-to/migrate-existing-ci.md)
- [Release on a tag](how-to/release-on-tag.md)
- [Check against a real service](how-to/check-against-a-real-service.md)

## Something is broken

[Troubleshooting](troubleshooting.md) goes from the symptom to the cause and the fix.

## Look something up

- Reference: [Configuration](reference/config.md), [Agent definition](reference/agent-definition.md), [Pipeline entries](reference/pipeline-entries.md), [Tools](reference/tools.md), [Commands and labels](reference/commands-and-labels.md), [Glossary](reference/glossary.md).
- How it is built: [Pull requests](concepts/pull-requests.md), [Pipeline](concepts/pipeline.md), [Tools and credentials](concepts/tools.md), [Memory](concepts/memory.md), [Why environment-driven](concepts/why-environment-driven.md).
- Changing the template itself: [Architecture](contributing/architecture.md).
