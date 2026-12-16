# Check against a real service

**Add a `checks.jobs` entry that names the secret it needs, and put the work in a script that is already merged:**

```yaml
checks:
  jobs:
    - name: integration
      secrets: [STAGING_TOKEN]
      commands:
        - ./scripts/check-against-staging.sh "$ATOMATON_PR_TREE"
```

1. Add the secret to the repository first (Settings > Secrets and variables > Actions). The entry names it; it does not create it.
2. Write `scripts/check-against-staging.sh` and merge it. The script has to be on the default branch before an entry can run it.
3. Add the entry to `config.yaml` in a pull request of its own.

## Why it runs in a different tree

An entry that names a secret runs in the **default branch's tree**, not the pull request's, and receives those secrets and no others. `./scripts/check-against-staging.sh` is the file that is already merged, so the change under test cannot replace it. The pull request arrives as a path at `$ATOMATON_PR_TREE`: read it, do not execute it. Everything about the change is there (the files it touched and its diff), and none of it runs in this job.

An entry that names no secret is the other way round: the pull request is its working tree, so `bun test` reads the change in place and no credential is in reach. A check that executes the change belongs in that kind of entry.

The list itself is read from the default branch too, so a pull request cannot add a check, rename one or widen the secrets one receives.

## The entry judges the next pull request, not this one

Commands and secrets both come from the default branch, so the entry does nothing for the pull request that adds it. The first pull request it can judge is one opened after the merge. Write the entry so it is right on arrival, land it on its own and let the next pull request be the first one it sees.

This also means you cannot try the real credential before merging: no secret is available to the commands a pull request declares. Verify the script's shape against a stub, merge, and run it on the next pull request. Entry keys are in [pipeline-entries.md](../reference/pipeline-entries.md).
