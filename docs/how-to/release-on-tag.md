# Release on a tag

**Use two lists in `deploy`: `on_merge` decides the version and makes the tag, `on_tag` builds and publishes what the tag names.**

```yaml
deploy:
  on_merge:
    - name: version-and-tag
      branches: [main]
      commands:
        - ./scripts/tag-next-version.sh
  on_tag:
    - name: publish-linux
      tags: ["v*"]
      branches: [main]
      runs_on: ubuntu-latest
      commands:
        - ./scripts/build.sh
        - ./scripts/publish.sh
```

A release answers two questions, in two runs: what this release is (the version and its tag), and what that tag points at (build and publish). One arm that does both cannot rebuild a release whose publish failed without picking a new version first. The merge arm ends when the tag exists; it does not build.

The tag a deployment makes does not start `on_tag` by itself, because GitHub raises no event for its own token. The run that created the tag starts the tag deployment, once per new tag. A run that was itself started by a tag does not, so a deployment that tags while publishing cannot start itself forever. A tag you push by hand fires `on_tag` as usual.

## `tags` and `branches`

- `tags` is required on `on_tag` and exists nowhere else. It takes a literal tag or a prefix and a `*` (`v*`).
- `branches` on `on_tag` is a guard, not a filter over the tag. A tag names a commit, so `branches` says which branch that commit has to be inside. Omitted, it means the default branch.

## Which tag your commands run for

The deployment checks out the tag, so ask the tree:

```bash
TAG=$(git describe --tags --exact-match)
```

Do not read the version from `GITHUB_REF_NAME` in a script: with Atomaton's own `atomaton-deploy.yml` the run starts at your default branch and the ref being deployed travels as an input. To redeploy a tag by hand:

```sh
gh workflow run atomaton-deploy.yml --ref v1.2.3 -f target=publish
```

## One entry per platform

An entry is one job on one runner. For three platforms, write three entries, each with its own `runs_on`, `tags` and `branches`:

```yaml
deploy:
  on_tag:
    - name: publish-linux
      tags: ["v*"]
      branches: [main]
      runs_on: ubuntu-latest
      commands: ["./scripts/build-and-publish.sh"]
    - name: publish-macos
      tags: ["v*"]
      branches: [main]
      runs_on: macos-latest
      commands: ["./scripts/build-and-publish.sh"]
```

Entries in the same wave run together, and a red run names the platform that broke. Put publishing in a later `wave` so a failed build stops it; one platform failing does not cancel the others. `runs_on` takes one label or the set of labels one runner needs, such as `["self-hosted", "linux", "gpu"]` ([pipeline-entries.md](../reference/pipeline-entries.md)).

Starting from a pipeline you already have: [migrate-existing-ci.md](migrate-existing-ci.md).
