import pathlib,re
def sub(p, old, new, count=1):
    f=pathlib.Path(p); t=f.read_text()
    assert t.count(old)==count, (p, old, t.count(old))
    f.write_text(t.replace(old,new))

# --- cache env, shared with the PR-tree setup ---
p='src/entrypoints/machinery/lib/agent-env.ts'
t=pathlib.Path(p).read_text()
a=t.index('    // Caches, because $HOME is read-only to this user.')
b=t.index('    ["CARGO_HOME", `${paths.toolCache}/cargo`],\n')+len('    ["CARGO_HOME", `${paths.toolCache}/cargo`],\n')
t=t[:a]+'    ...cacheEnvEntries(paths.toolCache),\n'+t[b:]
i=t.index('export function buildAgentEnv')
i=t.rfind('\n/**',0,i)+1
t=t[:i]+'''/**
 * Where a user that cannot write $HOME keeps its caches, shared with the setup of the
 * pull request's tree so that what it downloads there is what the agent's shell finds.
 *
 * CARGO_HOME is not a cache directory — redirecting it also hides ~/.cargo/config.toml —
 * but cargo has no separate cache variable, and a project needing that config can commit
 * .cargo/config.toml, which cargo reads from the work tree.
 */
export function cacheEnvEntries(toolCache: string): [string, string][] {
  return [
    ["XDG_CACHE_HOME", toolCache],
    ["XDG_CONFIG_HOME", `${toolCache}/config`],
    ["XDG_DATA_HOME", `${toolCache}/data`],
    ["BUN_INSTALL_CACHE_DIR", `${toolCache}/bun`],
    ["npm_config_cache", `${toolCache}/npm`],
    ["PIP_CACHE_DIR", `${toolCache}/pip`],
    ["CARGO_HOME", `${toolCache}/cargo`],
  ];
}

'''+t[i:]
pathlib.Path(p).write_text(t)

# --- traversal effects, shared ---
pathlib.Path('src/entrypoints/machinery/lib/traversal-effects.ts').write_text('''/** `grantTraversal`'s effects, asked and granted with `sudo`. */
import { traversalAclArgs, type TraversalEffects } from "../../../domain/machinery/tool-traversal.ts";

export function sudo(...argv: string[]): boolean {
  return Bun.spawnSync(["sudo", "-n", ...argv], { stdout: "ignore", stderr: "ignore" }).exitCode === 0;
}

export const sudoTraversalEffects: TraversalEffects = {
  canTraverse: (user, dir) => sudo("-u", user, "test", "-x", dir),
  grant: (user, dir) => {
    if (!sudo(...traversalAclArgs(user, dir))) {
      console.error(`::error::could not grant ${user} traversal of ${dir}`);
      process.exit(1);
    }
  },
};
''')
p='src/entrypoints/machinery/grant-tool-traversal.ts'
sub(p,'''  const granted = grantTraversal(origins, [toolUser, untrustedUser], {
    canTraverse: (user, dir) => sudo("-u", user, "test", "-x", dir),
    grant: (user, dir) => {
      if (!sudo(...traversalAclArgs(user, dir))) {
        console.error(`::error::could not grant ${user} traversal of ${dir}`);
        process.exit(1);
      }
    },
  });
''','''  const granted = grantTraversal(origins, [toolUser, untrustedUser], sudoTraversalEffects);
''')
sub(p,'''function sudo(...argv: string[]): boolean {
  return Bun.spawnSync(["sudo", "-n", ...argv], { stdout: "ignore", stderr: "ignore" }).exitCode === 0;
}

''','')
sub(p,'''import {
  grantTraversal,
  serverCommands,
  traversalAclArgs,
  type TraversalOrigin,
} from "../../domain/machinery/tool-traversal.ts";
''','''import { grantTraversal, serverCommands, type TraversalOrigin } from "../../domain/machinery/tool-traversal.ts";
import { sudo, sudoTraversalEffects } from "./lib/traversal-effects.ts";
''')

# --- the script ---
pathlib.Path('src/entrypoints/machinery/run-environment-setup.ts').write_text('''#!/usr/bin/env bun
/**
 * run-environment-setup.ts — Run one stage of config.yaml's declared environment, each
 * command via `bash -c`, before the agent starts, so it never has to spend iterations/tool
 * calls doing one-off environment prep itself on a cold runner. No-ops quietly if the
 * stage has nothing configured.
 *
 *   --stage system   `environment.system_commands`, then the commands of each extra named
 *                    in `ATOMATON_EXTRAS` (a JSON array of `environment.extras` names; see
 *                    `plan-environment-extras.ts`). Run as this step's user, which has
 *                    sudo, in the tree the configuration came from: the default branch's.
 *   --stage project  `environment.setup_commands`, in the job's working tree, which in an
 *                    agent's run is the pull request's. Where `ATOMATON_UNTRUSTED_USER`
 *                    names a user, as that user: no sudo, and no way to write
 *                    `$GITHUB_ENV`, `$GITHUB_PATH` or `$HOME`. `ATOMATON_TOOL_CACHE`
 *                    then says where its caches go. Elsewhere the user is unchanged.
 *
 * The two are separate steps, so what the system stage writes to `$GITHUB_ENV` or
 * `$GITHUB_PATH` reaches the project stage.
 *
 * Mirrors GitHub Actions' own default `bash -e {0}` semantics: the first
 * failing command aborts immediately with its exit code.
 */
import { existsSync, statSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { getExtras, loadConfig } from "../../adapters/runner/config.ts";
import { machineryRoot } from "../../adapters/runner/machinery.ts";
import { selectExtras } from "../../domain/delivery/environment-extras.ts";
import { grantTraversal, type TraversalOrigin } from "../../domain/machinery/tool-traversal.ts";
import { cacheEnvEntries } from "./lib/agent-env.ts";
import { defineScript } from "./lib/script-ref.ts";
import { sudoTraversalEffects } from "./lib/traversal-effects.ts";

export interface RunEnvironmentSetupArgs {
  stage: "system" | "project";
}

export const ref = defineScript<RunEnvironmentSetupArgs>(import.meta.url);

/** The files and tokens through which a step speaks to the runner; none is another user's. */
const RUNNER_ONLY = /^(GITHUB_(ENV|PATH|OUTPUT|STATE|STEP_SUMMARY)$|ACTIONS_)/;

interface Invocation {
  commands: string[];
  cwd?: string;
  argv: (command: string) => string[];
  env: Record<string, string | undefined>;
}

function systemStage(): Invocation {
  const names: string[] = JSON.parse(process.env.ATOMATON_EXTRAS || "[]");
  let extras;
  try {
    extras = selectExtras(getExtras().extras, names);
  } catch (error) {
    console.error(`::error::${(error as Error).message}`);
    process.exit(1);
  }
  return {
    commands: [...(loadConfig().environment?.system_commands ?? []), ...extras.flatMap((extra) => extra.commands)],
    cwd: machineryRoot(),
    argv: (command) => ["bash", "-c", command],
    env: process.env,
  };
}

function projectStage(): Invocation {
  const commands = loadConfig().environment?.setup_commands ?? [];
  const user = process.env.ATOMATON_UNTRUSTED_USER ?? "";
  if (user === "" || commands.length === 0) return { commands, argv: (command) => ["bash", "-c", command], env: process.env };

  // The user needs its way to whatever this step's PATH names; a runner's $HOME may be 750.
  const dirs = [process.cwd(), process.env.RUNNER_TEMP ?? "", ...(process.env.PATH ?? "").split(":")];
  const origins = dirs
    .filter((dir) => dir.startsWith("/") && existsSync(dir) && statSync(dir).isDirectory())
    .map((path): TraversalOrigin => ({ path, kind: "dir" }));
  grantTraversal(origins, [user], sudoTraversalEffects);

  const env = Object.fromEntries(Object.entries(process.env).filter(([name]) => !RUNNER_ONLY.test(name)));
  const toolCache = process.env.ATOMATON_TOOL_CACHE;
  if (toolCache) Object.assign(env, Object.fromEntries(cacheEnvEntries(toolCache)));
  const wrapper = fileURLToPath(new URL("../tools/run_as_untrusted.sh", import.meta.url));
  console.log(`setup_commands run as ${user}, without sudo`);
  return { commands, argv: (command) => ["bash", wrapper, "bash", "-c", command], env };
}

function main(): void {
  const { values } = parseArgs({ args: Bun.argv.slice(2), options: { stage: { type: "string" } } });
  if (values.stage !== "system" && values.stage !== "project") {
    console.error("usage: run-environment-setup.ts --stage system|project");
    process.exit(2);
  }
  const project = values.stage === "project";
  const { commands, cwd, argv, env } = project ? projectStage() : systemStage();
  if (commands.length === 0) {
    console.log(`No ${project ? "environment.setup_commands" : "environment.system_commands or extras"} configured; skipping.`);
    return;
  }
  for (const cmd of commands) {
    console.log(`Running environment setup command: ${cmd}`);
    const result = Bun.spawnSync({ cmd: argv(cmd), cwd, env, stdout: "inherit", stderr: "inherit" });
    if (result.exitCode !== 0) {
      console.error(`environment setup command failed (exit ${result.exitCode}): ${cmd}`);
      if (project && process.env.ATOMATON_UNTRUSTED_USER) {
        console.error(
          "::error::`environment.setup_commands` run without sudo and cannot write $HOME, $GITHUB_ENV or $GITHUB_PATH. " +
            "Move a line that needs one of those to `environment.system_commands`, which is read from the default branch.",
        );
      }
      process.exit(result.exitCode ?? 1);
    }
  }
}

if (import.meta.main) main();
''')

# --- steps ---
p='src/workflows/actions/environment-setup.ts'
sub(p,''' * environment-setup.ts — the one step that makes a project's declared
 * environment exist, for every job that then depends on it.''',''' * environment-setup.ts — the steps that make a project's declared
 * environment exist, for every job that then depends on it.''')
sub(p,''' * So the step is a function rather than three copies of four lines. A job that
 * runs a project's commands includes it; that is the whole rule.
''',''' * So the steps are functions rather than three copies of the same lines. A job that
 * runs a project's commands includes them; that is the whole rule.
 *
 * ## Two stages
 *
 * `system_commands` and the selected extras need privileges, so they run first, as the
 * job's own user, in the tree the configuration came from. `setup_commands` installs what
 * a tree declares, so it runs in the job's working tree. The agent's run puts its user
 * separation between the two and runs the second as the user without sudo; checks and
 * deployments run both as the same user, one after the other.
''')
sub(p,''' * ## No credentials
 *
 * Setup runs before any secret enters the environment, in every one of them. That''',''' * ## No credentials
 *
 * Both stages run before any secret enters the environment, in every one of them. That''')
t=pathlib.Path(p).read_text()
a=t.index('/**\n * The steps that make the declared environment exist: plan')
t=t[:a]+'''/**
 * The first stage: plan the selected extras, restore their cache, run
 * `environment.system_commands` then the extras' commands.
 *
 * `tree` is the machinery this job reads — decided at the call site, where the
 * checkout is visible, rather than here. A job that selects no extras (deployment, a
 * check entry without `extras`) runs `system_commands` alone.
 *
 * Fresh instances per call: a step object belongs to the job it is added to, and the plan
 * step's id is fixed, so a job includes this once.
 *
 * `restoreOnly` is for a job that runs a pull request's code: `actions/cache` saves when
 * the job ends, so what that code left at the path would be stored under the key later
 * runs -- ones holding secrets -- restore from.
 */
export function systemSetupSteps(
  tree: MachineryTree,
  selection: ExtrasSelection = {},
  { restoreOnly = false }: { readonly restoreOnly?: boolean } = {},
): Step[] {
'''+t[t.index('  const plan = new TypedOutputsStep<', a):]
t=t.replace('''  const setup = new TypedOutputsStep<"names">({
    name: "Run configured environment setup",
    shell: "bash",
    env: { ATOMATON_EXTRAS: plan.outputs.names },
    run: `${scriptCommand(tree, runEnvironmentSetupRef)}\\n`,
  });
  return [plan, cache, setup];
}
''','''  const setup = new TypedOutputsStep<"names">({
    name: "Run configured system setup",
    shell: "bash",
    env: { ATOMATON_EXTRAS: plan.outputs.names },
    run: `${scriptCommandWithArgs(tree, runEnvironmentSetupRef, { stage: "system" })}\\n`,
  });
  return [plan, cache, setup];
}

/**
 * The second stage: `environment.setup_commands`, in the job's working tree. `env` is how
 * the agent's run names the user to drop to.
 */
export function projectSetupStep(tree: MachineryTree, env?: Record<string, string>): Step {
  return new TypedOutputsStep({
    name: "Run configured environment setup",
    shell: "bash",
    ...(env ? { env } : {}),
    run: `${scriptCommandWithArgs(tree, runEnvironmentSetupRef, { stage: "project" })}\\n`,
  });
}

/** Both stages back to back, for a job that runs them as one user. */
export function environmentSetupSteps(
  tree: MachineryTree,
  selection: ExtrasSelection = {},
  options: { readonly restoreOnly?: boolean } = {},
): Step[] {
  return [...systemSetupSteps(tree, selection, options), projectSetupStep(tree)];
}
''')
t=t.replace('import { scriptCommand, type MachineryTree }','import { scriptCommand, scriptCommandWithArgs, type MachineryTree }')
pathlib.Path(p).write_text(t)

# --- runner ---
p='src/workflows/atomaton-runner.wac.ts'
sub(p,'...environmentSetupSteps(EXPORTED_MACHINERY, { agent: "${{ inputs.agent }}" }),','''// The first of the two setup stages, the one with sudo. The other follows the user
  // separation below.
  ...systemSetupSteps(EXPORTED_MACHINERY, { agent: "${{ inputs.agent }}" }),''')
sub(p,'import { environmentSetupSteps }','import { projectSetupStep, systemSetupSteps }')
sub(p,'''  //   Reaching the work tree. It may sit under a runner HOME that is 750, so the
  //   user cannot get to it by mode alone. The Run agent step grants `x` -- traverse
  //   without listing -- on each directory down to it. Here, `rwX` inside''','''  //   Reaching the work tree. It may sit under a runner HOME that is 750, so the
  //   user cannot get to it by mode alone. This step grants `x` -- traverse
  //   without listing -- on each directory down to it (`open_way`), and `rwX` inside''')
sub(p,'''# Traversal to the temp directory and the programs the tool users run is granted in
# the Run agent step (grant-tool-traversal.ts), from the paths actually used rather
# than from a guess about where the runner lives. The way to the workspace cannot
# wait for that step and is opened at the end of this one.''','''# Traversal to the temp directory and the programs the tool users run is granted by
# the steps that need it (run-environment-setup.ts, grant-tool-traversal.ts), from the
# paths actually used rather than from a guess about where the runner lives. The way
# to the workspace cannot wait for them and is opened at the end of this one.''')
sub(p,'''echo "tool servers run as ${TOOL_USER} (credentials) and ${UNTRUSTED_USER} (shell and third-party), caches in ${TOOL_CACHE}"
`,
  }),''','''echo "tool servers run as ${TOOL_USER} (credentials) and ${UNTRUSTED_USER} (shell and third-party), caches in ${TOOL_CACHE}"
`,
  }),
  // The project's own setup, in the pull request's tree: after the separation, so what
  // the tree's packages run at install time has no sudo, and before any step holds a
  // key. The user is named here rather than left to \\$GITHUB_ENV, so a missing user
  // fails the step instead of running it with sudo.
  projectSetupStep(EXPORTED_MACHINERY, {
    ATOMATON_UNTRUSTED_USER: UNTRUSTED_USER,
    ATOMATON_UNTRUSTED_BUN_CACHE: SHELL_BUN_CACHE_INPUT,
    ATOMATON_TOOL_CACHE: TOOL_CACHE_INPUT,
  }),''')

# --- schema ---
p='src/domain/delivery/deliverable-integrity.ts'
sub(p,'children: { setup_commands: null,','children: { system_commands: null, setup_commands: null,')
p='src/domain/delivery/declared-config.ts'
sub(p,'''  environment?: {
    setup_commands?: string[];''','''  environment?: {
    /** Run first, with sudo, in the default branch's tree. */
    system_commands?: string[];
    /** Run in the job's working tree; in an agent's run, without sudo. */
    setup_commands?: string[];''')
sub(p,'Named additions to the environment: `commands` run after `setup_commands` on a\n     * job','Named additions to the environment: `commands` run after `system_commands` on a\n     * job')
p='src/domain/delivery/environment-extras.ts'
t=pathlib.Path(p).read_text()
t=t.replace('/** Run in order, after `setup_commands`, stopping at the first failure. */','/** Run in order, after `system_commands` and before `setup_commands`, stopping at the first failure. */')
pathlib.Path(p).write_text(t)
