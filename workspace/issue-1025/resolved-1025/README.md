# PR #1025 conflict resolutions — ready to land on the next run

These two files are the resolved `.github/atomaton/agent-definitions/atomaton.md`
and `designer.md` for the v0.36.1 update, with no conflict markers.

They were resolved on top of c4496b5 ("Take Atomaton v0.36.1 onto this tree").
That commit is no longer the branch tip: the update lane created a second commit
b3e695e4 with the SAME tree (`git diff --name-status c4496b5 b3e695e4` is empty)
18 seconds later, and force-pushed it. So `commit_and_push` was refused as
non-fast-forward and `sync_branch` reported diverged (ahead 2, behind 1). This
run's contract says stop on diverged rather than rebase or force-push.

The tree b3e695e4 carries is identical to c4496b5, so these files apply verbatim:

    cp /tmp/atomaton-workspace/resolved-1025/atomaton.md \
       /tmp/atomaton-workspace/resolved-1025/designer.md \
       .github/atomaton/agent-definitions/

then `commit_and_push`, then `update_pr` (the PR body still says the files carry
markers).

## What was decided, per file

- `atomaton.md` (one hunk, the `knows_about: designer` comment): took the
  release side whole. This repo's side said designer "attaches them" via the
  `svg` server; v0.36.1 moves delivery to `publish_draft`, and the local body and
  outcome table already publish.

- `designer.md`, `description`: merged. Kept the local "renders it at the sizes
  it must survive, looks at what it made" (this repo ships a renderer) and took
  the release's "publishes" over "attaches".

- `designer.md`, `mcp_servers`: kept `svg` and `image` (this repo's own servers,
  declared in `config.yaml` under `tools.servers`, which names this definition as
  the only agent that starts them; the release's replacement comment asserts
  "none is shipped, so none is named here", which is false here and would strand
  the `render` step the body relies on). Took the release's delivery comment:
  `publish_draft` is the delivery half, and `attach_file` is named as the path
  that does not work because uploads.github.com refuses the installation token.

## Verification already run on these files (on c4496b5's tree)

- `bun run ./.github/atomaton-runtime/scripts/validate-deliverable.ts --root . --report /tmp/deliverable-problems.txt`
  → "The deliverable in . is internally consistent." (exit 0; this runs
  `atoma validate --agent-def ... --tools-file ...` on every definition, so
  `svg`, `image`, `attachments`, `github` and `atomaton_env` all resolve.)
- `bun run typecheck` → exit 0
- `bun run test` → 3487 pass, 0 fail (246 files)
- `bun run src/entrypoints/machinery/scan-secrets.ts` → could NOT run here
  (gh exited 4 resolving the gitleaks release); it scans a range and nothing in
  these two files is a credential.
