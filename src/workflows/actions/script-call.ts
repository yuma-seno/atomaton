/**
 * script-call.ts — Type-safe(r) invocation of the one-shot TS scripts in
 * `src/entrypoints/machinery/` (deployed flat into `.github/scripts/*.ts` by
 * `build-dist.ts`) from inside a workflow step's `run:` bash.
 *
 * NOT `.github/atomaton/tools/scripts/`, which this file used to name. That is a
 * real, different tree -- the MCP servers and the `before_tool` hook, which
 * `build-dist.ts` deploys separately and chmods executable for the agent's own
 * process to spawn. These workflow scripts are invoked by workflow steps and
 * never by the agent. Two trees with two trust stories, and this is the comment
 * a reader consults to find the file.
 *
 * Every call site used to hardcode the *deployed* path as a bare string --
 * `bun run .github/scripts/foo.ts` -- with zero connection to
 * the actual script file, PLUS a separately hand-typed import specifier
 * paired next to it purely so a rename/delete would fail `tsc --noEmit`.
 * Two independent strings, nothing stopping them from silently mismatching.
 *
 * Now every call site imports the script's own `ref` (see
 * `../../entrypoints/machinery/lib/script-ref.ts`) -- a real value, derived from the
 * script's `import.meta.url`, so there is only ONE thing identifying the
 * script (the import itself) and the deployed path is never hand-typed at
 * all. `scriptCommand()`/`scriptCommandWithArgs()` just turn that `ref` (and,
 * for the latter, a typed `args` object checked directly against the
 * script's own `Args` interface) into the `bun run ...` command string.
 */
import { basename, dirname } from "node:path";

import { toArgv } from "../../entrypoints/machinery/lib/cli.ts";
import { MACHINERY_ROOT_VAR } from "../../domain/machinery/machinery-layout.ts";
import type { ScriptRef } from "../../entrypoints/machinery/lib/script-ref.ts";

/**
 * Where a workflow's own scripts are read from, as shell that resolves at run
 * time.
 *
 * Unset means the checkout, which is what every workflow but one wants. The
 * runner sets it, because a pull request run checks out the pull request and its
 * scripts would then be the pull request's own -- letting it decide how the agent
 * reviewing it behaves. See `atomaton-runner.wac.ts`.
 *
 * A shell default rather than a generation-time choice, so one generated file
 * serves both: the workflows that never set it are byte-identical to before.
 */
export const MACHINERY_ROOT = `\${${MACHINERY_ROOT_VAR}:-.}`;

/**
 * Build a `bun run <deployed-path> [argv...]` command for a script that
 * takes no CLI flags at all (env-driven, or none) -- or whose CLI shape
 * doesn't fit a flat named-args object (e.g. `get-config-value.ts`'s
 * positional `<path> [default]`, built with its own `buildArgv()`). Pass a
 * pre-built argv array for that second case.
 */
export function scriptCommand(ref: ScriptRef<void>, argv: readonly string[] = []): string {
  const path = `"${MACHINERY_ROOT}/${ref.runtimePath}"`;
  return argv.length > 0 ? `bun run ${path} ${argv.join(" ")}` : `bun run ${path}`;
}

/**
 * Build a `bun run <deployed-path> --flag "value" ...` command for a script
 * whose CLI flags are a flat named-args object. `args` is checked directly
 * against the script's own exported `Args` interface via `ref`'s type
 * parameter -- no separate import of that interface needed at the call site.
 *
 * `TArgs extends object` (not `extends Record<string, ...>`) because plain
 * named-property interfaces (e.g. `export interface FooArgs { repo: string }`)
 * have no index signature and don't structurally satisfy a `Record<...>`
 * constraint -- same reasoning as `CustomAction`'s `TWith` in `base.ts`.
 */
export function scriptCommandWithArgs<TArgs extends object>(ref: ScriptRef<TArgs>, args: TArgs): string {
  return scriptCommand(
    { runtimePath: ref.runtimePath },
    toArgv(args as Record<string, string | number | boolean | undefined>),
  );
}

/**
 * The bash that finds a deployed script inside the machinery root, across the
 * one release a rename can straddle (#736 moved the machinery from underscores
 * to kebab-case).
 *
 * The workflow text carrying the call is the release being applied; the
 * machinery root is a checkout of the default branch, which on that pull
 * request still holds the script under the spelling the previous release gave
 * it. This release's spelling is tried first and exactly; the fallback is the
 * filename as a `[-_]` pattern -- the same axis #782's `validate[-_]deliverable`
 * resolution matches along -- so the next rename wave is covered by derivation,
 * not by editing this line again. After the probe, `$SCRIPT` names a file that
 * exists, or is empty: the caller owns what that means.
 *
 * The glob is `compgen`'s, not the shell's, so a miss is compgen's exit status
 * and not an expanding-glob error; `|| true` keeps it from tripping `-e
 * pipefail`. A silent skip is never okay for a step that must run, so say what
 * was searched in the step, not here.
 */
export function machineryScriptProbe(runtimePath: string): readonly string[] {
  const file = basename(runtimePath);
  const tolerant = file.replace(/-/g, "[-_]");
  return [
    `SCRIPT="${MACHINERY_ROOT}/${runtimePath}"`,
    'if [ ! -f "$SCRIPT" ]; then',
    `  SCRIPT="$(compgen -G "${MACHINERY_ROOT}/${dirname(runtimePath)}/${tolerant}" | head -n1 || true)"`,
    "fi",
  ];
}

