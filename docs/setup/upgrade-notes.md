## Before you upgrade: steps for the release that separates pull request code

This release runs a pull request's code apart from the keys and tokens of an agent run. Check these three things. The update pull request for this release is written by your old version's scripts, so it does not list the lines to move. Make the changes as your own commits on that pull request.

1. **Move some lines from `environment.setup_commands` to `environment.system_commands`.** In an agent run, `setup_commands` now run as a user without `sudo`. Move every line that:
   - uses `sudo`,
   - installs globally, or
   - writes to `$HOME`, `$GITHUB_ENV` or `$GITHUB_PATH`.

   Also move lines that call `sudo` internally, such as `npx playwright install --with-deps`. No later update lists those for you. `system_commands` run in the default branch's tree, before `setup_commands`.

2. **Self-hosted runners must be discarded after one job.** A runner that is reused now stops at its second job.

3. **If you wrote a delegate's `tools.yaml` yourself**, add `--config=/dev/null --no-env-file` directly after `bun` in each server it starts with bun. It is not added for you. Without it, a `bunfig.toml` or `.env` in the pull request's tree is loaded.
