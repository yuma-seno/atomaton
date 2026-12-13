# Notes for #1342 (clone awesome-atomaton at run start) and #1341

## State found on entry (run 1, 2026-12-13)
- Local checkout is on `main`; `git fetch/checkout/switch/worktree` are all refused
  by shell-guard. `get_branch` says `atomaton/issue-1325` does NOT exist on the
  remote yet; no open PRs anywhere.
- Sibling #1341 (move defaults.yaml up one level) has NOT landed: its own thread has
  only the dispatch comment, no PR, and `src/entrypoints/tools/defaults.yaml` is
  still at the old path with `TOOL_DEFAULTS_FILE = ${TOOLS_DIR}/defaults.yaml`.
- So the file shape my reader must parse is NOT yet the restructured one; #1342 was
  written assuming #1341 lands first ("building on the restructured defaults file
  from #1341").

## Key facts
- awesome-atomaton repo verified public: owner `yuma-seno`, repo `awesome-atomaton`,
  https://github.com/yuma-seno/awesome-atomaton. Public clone needs no credentials.
- Generator: `src/workflows/atomaton-runner.wac.ts` (1102 lines). Steps are
  `TypedOutputsStep`s; machinery scripts live in `src/entrypoints/machinery/` with
  `defineScript(import.meta.url)` refs, invoked via `scriptCommandWithArgs(EXPORTED_MACHINERY, ref, args)`.
- `run-environment-setup.ts` is the pattern to mirror (reads config via loadConfig,
  spawnSync bash -c). Test pattern: `run-environment-setup.test.ts` +
  `testing/harness.ts` (`hermeticEnv`, `makeConfigDir`, `scriptPath`).
- Step order near "Run agent": ... checkoutAtomaSourceStep, installAtomaCli,
  providerCredentialCheckStep, environmentSetupStep(EXPORTED_MACHINERY), git identity,
  notify, fetchEvents, ... Insert the clone step right after environmentSetupStep.
- paths.ts: `TOOL_CACHE = ${RUNNER_TEMP}/atomaton-tool-cache` precedent for a fixed
  path outside the work tree. Clone target idea: `${RUNNER_TEMP}/atomaton-clones`.
- No credentials may enter the step; public clone with `git clone --depth 1`.
- Generated workflows: edit .wac.ts source only, never .github/workflows/.
- Tests to mirror: contract test for the declaration parsing
  (like shipped-servers.test.ts) and a test asserting the step text warns and
  continues (atomaton-runner.test.ts pattern: `runOf("step name")`).
- `git clone` is refused by shell-guard in THIS run's environment, but the shipped
  step runs plain `bash` in the runner, which is fine.

## Plan
- Wait for #1341's defaults-file shape OR build against current shape? Decision:
  build against the CURRENT single-purpose file is wrong; the issue says the new
  section goes into the (now top-level) defaults file. Coordinate: implement the
  reader against a `repositories:` section, and land AFTER #1341 merges into
  atomaton/issue-1325 (same parent branch). Check whether #1341's PR exists before
  starting work each re-entry.
