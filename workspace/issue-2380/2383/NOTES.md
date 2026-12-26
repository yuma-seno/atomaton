# #2383 notes
- PR 1st commit = tests + empty pause.ts. After review says "implement":
  cp /tmp/atomaton-workspace/2383/pause.ts src/adapters/runner/pause.ts
  git apply /tmp/atomaton-workspace/2383/impl.patch   (from repo root)
  then typecheck/synth/test, update_pr (drop the "Tests only" line, add times.md), commit_and_push, end /reviewer
- Full `bun run test` with impl: 6248 pass 0 fail. Measured table in times.md.
- Cap lives in testing/fake-gh-env.ts (not only runWithFakeGh): MCP-server / own-spawn tests waited 45s otherwise.
- Excluded: random push back-off (atomaton-data, dashboard), ordinary CI poll, env-configured check-write backoff, pr-read search (no test waits on it).
- A tree copied under /tmp fails one fetch_attachment test ("directory outside /tmp"): artifact, not a bug.
