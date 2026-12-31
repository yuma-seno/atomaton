import pathlib
def sub(p, old, new, count=1):
    f=pathlib.Path(p); t=f.read_text()
    assert t.count(old)==count, (p, old, t.count(old))
    f.write_text(t.replace(old,new))

p='docs/reference/config.md'
sub(p,"| `environment.setup_commands` | `[]` | list of shell commands |\n","| `environment.system_commands` | `[]` | list of shell commands |\n| `environment.setup_commands` | `[]` | list of shell commands |\n")
sub(p,"Three keys describe the runner every job starts on: the agent's own run, the checks and the deployments.\n","""These keys describe the runner every job starts on: the agent's own run, the checks and the deployments.

Setup has two stages, in this order: `system_commands` and the extras the job named, then `setup_commands`. Both run through `bash -c`, stop on the first failure, and receive no secret.

| | `system_commands`, extras | `setup_commands` |
| --- | --- | --- |
| Tree it runs in | the default branch's (a deployment: the merged ref's) | the job's working tree: a pull request's, in an agent run and a check |
| User in an agent run | the runner's, with `sudo` | one without `sudo` |
| User in checks and deployments | the runner's | the runner's |
| `$GITHUB_ENV`, `$GITHUB_PATH`, `$HOME` in an agent run | writable | not writable |

### `environment.system_commands`

What needs privileges: system packages, global installs, toolchains, anything that writes `$HOME`, `$GITHUB_ENV` or `$GITHUB_PATH`. What it writes to `$GITHUB_ENV` and `$GITHUB_PATH` reaches the later steps, `setup_commands` included. A file these commands use takes effect once it is merged, because they run in the default branch's tree.

```yaml
environment:
  system_commands:
    - sudo apt-get install -y libpq-dev
```
""")
a=pathlib.Path(p).read_text()
start=a.index("### `environment.setup_commands`")
end=a.index("```yaml", start)
a=a[:start]+"""### `environment.setup_commands`

Installs what the tree declares (`bun install --frozen-lockfile`, say). It runs in the job's working tree, so in an agent run what a pull request's packages run at install time (a `postinstall`, say) runs here, as a user without `sudo`. A line that needs `sudo`, a global install, or `$HOME`, `$GITHUB_ENV` or `$GITHUB_PATH` belongs in `system_commands`. The template ships both empty because only the project knows what it needs. A tool server of your own needs `tools.packages` instead.

"""+a[end:]
pathlib.Path(p).write_text(a)
sub(p,"Named additions to the environment, for setup too heavy to run on every job (an Android SDK, say). `setup_commands` runs on every job,","Named additions to the environment, for setup too heavy to run on every job (an Android SDK, say). `system_commands` and `setup_commands` run on every job,")
sub(p,"- A job runs `setup_commands` first, then the commands of each extra it named, in the order named. Setup runs before any secret enters the environment, as `setup_commands` does.","- A job runs `system_commands` first, then the commands of each extra it named, in the order named, then `setup_commands`. Extras run like `system_commands`: with `sudo`, in the default branch's tree. An extra cannot use what `setup_commands` installs.")
sub(p,"from the configuration on the default branch, as it reads `setup_commands`.","from the configuration on the default branch, as it reads `system_commands` and `setup_commands`.")

p='docs/reference/agent-definition.md'
sub(p,"The extras installed before this agent starts, after `setup_commands`.","The extras installed before this agent starts, after `system_commands` and before `setup_commands`.")
p='docs/reference/pipeline-entries.md'
sub(p,"this entry's job installs, after `setup_commands`.","this entry's job installs, after `system_commands` and before `setup_commands`.")

p='docs/how-to/install-dependencies.md'
a=pathlib.Path(p).read_text()
start=a.index("**Put the commands"); end=a.index("## Who installs what")
a=a[:start]+"""**Put the commands that install your tools under `environment`, and merge them:**

```yaml
environment:
  system_commands:          # needs sudo or a global install
    - sudo apt-get install -y libpq-dev
  setup_commands:           # installs what the tree declares
    - bun install --frozen-lockfile
```

`system_commands` run first, with `sudo`, in the default branch's tree. `setup_commands` run after them in the job's working tree; in an agent run that is a pull request's, so they run without `sudo` and cannot write `$HOME`, `$GITHUB_ENV` or `$GITHUB_PATH`. Both run before checks, before deployments and before an agent starts, and receive no secret ([config.md](../reference/config.md#environment)).

## Moving an existing `setup_commands`

If your `setup_commands` use `sudo`, install globally (`npm install -g`, `pip install`), or write `$HOME`, `$GITHUB_ENV` or `$GITHUB_PATH`, move those lines to `system_commands`. A line left behind fails the agent run at setup. A line that needs what `setup_commands` installs cannot move as it is, because `system_commands` run first.

"""+a[end:]
a=a.replace("Adds it to `environment.setup_commands`, reports","Adds it to `environment.system_commands`, reports")
a=a.replace("A reload re-runs `environment.setup_commands` as a privileged step against the current work tree and starts a new run. The commands come from the default branch and the data from the work tree, so a dependency an agent added to a manifest is installed by your trusted command,","A reload runs both stages again and starts a new run. The commands come from the default branch and `setup_commands` reads the work tree, so a dependency an agent added to a manifest is installed by your trusted command,")
a=a.replace("Add the system package or CLI to `environment.setup_commands`, and","Add the system package or CLI to `environment.system_commands`, and")
pathlib.Path(p).write_text(a)

p='docs/setup/install.md'
sub(p,'''environment:
  setup_commands:
    - "bun install --frozen-lockfile"
```
''','''environment:
  setup_commands:
    - "bun install --frozen-lockfile"
```

What needs `sudo` or a global install goes in `environment.system_commands` instead
([install dependencies](../how-to/install-dependencies.md)).
''')

p='docs/concepts/memory.md'
sub(p,"or in `environment.setup_commands`","or in `environment.system_commands` and `setup_commands`")

p='src/content/skills/engineering/environment/SKILL.md'
sub(p,"delivers — and `environment.setup_commands` is read from the default branch.","delivers — and `environment` is read from the default branch.")
sub(p,'''```yaml
environment:
  setup_commands:
    - sudo apt-get install -y libpq-dev
    - bun install --frozen-lockfile
```

`setup_commands` run on every job.''','''```yaml
environment:
  system_commands:
    - sudo apt-get install -y libpq-dev
  setup_commands:
    - bun install --frozen-lockfile
```

The two are separate stages. `system_commands` run first, with `sudo`, in the
default branch's tree. `setup_commands` run after them in the work tree; in an
agent run they have no `sudo` and cannot write `$HOME`, `$GITHUB_ENV` or
`$GITHUB_PATH`. So a system package, a global install, or anything writing those
goes in `system_commands`. A `setup_commands` line that does one of those is
moved, not rewritten to get around it.

Both run on every job.''')
sub(p,'''**`reload_environment`.** It re-runs `environment.setup_commands` as a
privileged step against your current work tree, then starts a new run.''','''**`reload_environment`.** It runs both stages again, `setup_commands` against
your current work tree, then starts a new run.''')
sub(p,'''The check job runs
`environment.setup_commands` and nothing else,''','''The check job runs
the `environment` commands and nothing else,''')

p='src/content/skills/delivery/pipeline-setup/SKILL.md'
sub(p,'''environment:
  setup_commands:
    - bun install --frozen-lockfile
```''','''environment:
  system_commands: []
  setup_commands:
    - bun install --frozen-lockfile
```''')
sub(p,'''**A pull request that adds a dependency needs nothing extra.** The setup step runs''','''`system_commands` run first, with `sudo`, in the default branch's tree: system
packages, global installs, writes to `$HOME`, `$GITHUB_ENV` or `$GITHUB_PATH`.
`setup_commands` installs what a tree declares and, in an agent run, has none of
those.

**A pull request that adds a dependency needs nothing extra.** The setup step runs''')
sub(p,"System packages belong here too, and only here.","System packages belong in `system_commands`, and only there.")
