/**
 * work-tree-git.ts — how a `git` that works on the run's work tree is started.
 *
 * The tree's `.git` is written by untrusted code, so a hook or `core.fsmonitor` in it may
 * run under any command. Such a command therefore runs as the untrusted user, where there
 * is one, and is handed only the variables listed here: none of them is a credential.
 *
 * git that needs the remote does not come through here — see `git-network.ts`.
 */
const PASSED = new Set([
  "PATH", "HOME", "LANG", "LC_ALL", "LC_CTYPE", "TZ", "TMPDIR",
  "XDG_CACHE_HOME", "XDG_CONFIG_HOME", "XDG_DATA_HOME",
  "BUN_INSTALL_CACHE_DIR", "npm_config_cache", "PIP_CACHE_DIR", "CARGO_HOME",
]);

/** `GIT_CONFIG_KEY_n` / `VALUE_n` and `PARAMETERS` can carry an authorization header. */
function passes(name: string): boolean {
  if (PASSED.has(name)) return true;
  if (name === "GIT_CONFIG_GLOBAL" || name === "GIT_CONFIG_NOSYSTEM") return true;
  return name.startsWith("GIT_") && !name.startsWith("GIT_CONFIG");
}

/** The argv and environment that run `git <args>` on the work tree. */
export function workTreeGit(
  args: readonly string[],
  added: Record<string, string> = {},
): { cmd: string[]; env: Record<string, string> } {
  const env: Record<string, string> = {};
  for (const [name, value] of Object.entries(process.env)) {
    if (value !== undefined && passes(name)) env[name] = value;
  }
  const user = process.env.ATOMATON_UNTRUSTED_USER ?? "";
  // Unset where there is no second user (check jobs, a person's machine), and inside
  // what `run_as_untrusted.sh` started, which is already that user and has no sudo rule.
  if (user === "") return { cmd: ["git", ...args], env: { ...env, ...added } };

  if (process.env.ATOMATON_UNTRUSTED_BUN_CACHE) env.BUN_INSTALL_CACHE_DIR = process.env.ATOMATON_UNTRUSTED_BUN_CACHE;
  const carried = Object.entries({ ...env, ...added, USER: user, LOGNAME: user }).map(([name, value]) => `${name}=${value}`);
  return { cmd: ["sudo", "-n", "-u", user, "--", "env", "-i", ...carried, "git", ...args], env: { ...env, ...added } };
}
