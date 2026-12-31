/**
 * What every bun the machinery starts is given, right after the program name.
 *
 * Bun reads `bunfig.toml` (whose `preload` runs code) and `.env` from its working
 * directory, which in a run is the pull request's tree. A child bun does not inherit
 * these, so each start carries its own.
 */
export const BUN_ISOLATION_FLAGS: readonly string[] = ["--config=/dev/null", "--no-env-file"];

/** The start of a shell command that runs bun. */
export const ISOLATED_BUN = ["bun", ...BUN_ISOLATION_FLAGS].join(" ");
