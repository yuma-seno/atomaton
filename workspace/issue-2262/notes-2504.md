# #2504 notes (next push, after reviewer says "implement")

## Implement
1. npm cache key: step before restoreNpmCache, output cache_key = `mcp-npm-<sha256 of $MACHINERY/{TOOL_PACKAGES_FILE,CONFIG_FILE}>`; runner/caches.ts uses step output for restore+save (keep restore-keys "mcp-npm-"). Test: tests/contract/cache-access.test.ts.
2. docs/concepts/security.md rewrite (see facts below).
3. docs/how-to/set-up-ci-and-deploy.md:50 — tools needing sudo/global go in system_commands, not only setup_commands.
4. src/content/skills/design/explainer-video/scripts/deps.mjs:117 comment, same.
5. src/adapters/github/gh-conditional.ts:33,:46 "job's first step" -> second (first is refuse-reused-runner).
6. atomaton-runner.wac.ts: unused imports MODEL_CACHE_DIR, MACHINERY_DIR; comment near :712-718 says cache is read back/saved after the agent finished (stale: saved before PR code runs).
7. docs/reference/config.md:115 says extras cache saved "after the job"; it is saved right after system setup.
8. Migration notes for release: .github/atomaton/scripts/publish-release.sh uses `gh release create --generate-notes` (+ --notes only for adopt mark). Release notes = the body adopters' notice issue shows (docs/setup/update.md:41). No file in repo feeds text into notes. Option: add a notes file read by publish-release.sh into NOTES (needs test?), or write text in PR + report. Prefer reaching the notes. Content: see issue #2504.
   - note: ADOPT_MARK uses --notes; combine both into one --notes string.
9. update_pr: remove "Tests only" line, describe all; end with /reviewer.

## Facts for security.md (delegate + my reading)
- system_commands + extras: runner user with sudo, default-branch tree. setup_commands: PR tree; in agent runs as atomaton-untrusted (no sudo). config read from default branch.
- shell + user-added servers: atomaton-untrusted. atoma run, shipped servers, hooks: atomaton-tools (holds model keys, GH_TOKEN).
- checkouts in agent run/plain checks persist-credentials:false; network git token via env only; work-tree git as untrusted in agent runs.
- bun --config=/dev/null --no-env-file for shipped starts; NOT user-written tools.yaml / delegate tools.yaml, not project commands.
- cache-mode: read on plain check jobs + atomaton-tools; agent saves caches before PR setup_commands.
- reused runner refusal first step of every job; finds misconfig, attacker can delete marker.
- plain checks: PR code runs as runner WITH sudo, no secrets, contents: read. credentialled checks: default tree, PR is data at $ATOMATON_PR_TREE. deploys: deployed (merged) ref, secrets + write token.
- writers trusted (owner decision 12/27). Not covered: agent being talked into approving/merging by PR text; PR code editing work tree mid-run; Linux user separation broken; non-ephemeral self-hosted.

## atoma#385
Fixed on atoma main by yuma-seno/atoma#388 (merged 2026-12-31) but NOT released: latest release v0.12.17 (2026-12-26); origin/main pin is also v0.12.17. So: do not raise pin; write as remaining hole in security.md: with claude-code (.claude/settings.json hooks, .mcp.json) and antigravity (.agents hooks/MCP), PR tree can run commands as atomaton-tools (model key + GH_TOKEN). codex not affected for MCP/AGENTS.md. Advice: read PR before starting an agent on it. Re-check releases/latest on re-entry.

## Security finding to put in FINAL report for parent (public repo: minimal form only, no payload/repro; don't write in docs as exploit)
- Class: boundary — token-holding side reads a config dir the untrusted user can write.
- Location: src/workflows/atomaton-runner.wac.ts (setfacl of TOOL_CACHE to UNTRUSTED_USER, ~:725) + lib/agent-env.ts:38.
- Evidence: in this run (installed release) I checked `test -w $XDG_CONFIG_HOME/gh` as atomaton-untrusted: writable. Code on branch is same. Did not attempt exploitation.
- Impact: PR code could influence how the token-holding processes behave; could defeat #2262's aim. Severity high, confidence medium.
- Fix idea: give untrusted its own XDG_CONFIG_HOME (SHELL_CACHE) and no ACL on TOOL_CACHE/config. Detail belongs in draft security advisory (person).
- security.md must not claim PR code cannot reach the token.

## For final report: manual checks after release
- PR #2522 "マージ後の手動確認" (7 items), PR #2534 confirmation steps, #2503: agent run "Download the reranker model" succeeds (or skipped), next run "Restore the reranker model" hits.
- Plus npm cache: restore step hits on 2nd run with key mcp-npm-<hash>.
