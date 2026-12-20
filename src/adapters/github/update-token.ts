/**
 * update-token.ts — the update lane's credential, as a type rather than as a habit.
 *
 * Two credentials reach this machinery and they are not interchangeable.
 * `GITHUB_TOKEN` is the workflow's own; GitHub starts no workflow run for an event it
 * triggered, so a push made as it runs none of the checks a merge is meant to gate, and
 * a pull request opened as it gets no `pull_request` run at all. `ATOMATON_UPDATE_TOKEN`
 * is a personal access token that stands in for a person, which is the whole reason the
 * update may push, open and merge: those events are real.
 *
 * Both are strings, both arrive from `process.env`, and mixing them up was silent. A
 * `GITHUB_TOKEN` passed where the update token belongs compiled, ran, and failed at
 * GitHub with a permission somebody had to read a log to find — and on a private
 * repository the refused read is answered with `0`, which reads as "no pull request is
 * open". This is the type that makes the mix-up fail at `bun run typecheck`.
 *
 * ## Why a brand, and why the only constructor takes the environment
 *
 * `UpdateToken` is a string with a property only this module can name, so the
 * intersection makes it a type no other string satisfies: TypeScript's structural
 * typing would otherwise accept any string wherever a string is wanted. The `unique
 * symbol` is what stops the brand being written by hand somewhere else, and the two
 * functions below are what stop it being minted from a string: one reads the environment
 * and the other a person's `gh` login, so a value from anywhere but those two cannot be
 * laundered into one. A cast to `UpdateToken` anywhere else means the value is not this
 * credential.
 *
 * A branded string is still a string at runtime, so nothing here stops it being
 * interpolated somewhere new. Two places may hold it as text, both of them where the
 * credential has to exist as text for `gh` or `git` to use it at all: the child
 * environment `GH_TOKEN` that `ghAs`/`ghReadAs` build, and the URL `pushArgs` builds for
 * a GitHub https remote. Everywhere else it is passed along as the type.
 */

declare const UPDATE_TOKEN: unique symbol;

/**
 * The update lane's personal access token, and not any other credential.
 *
 * Branded for intent, not for secrecy: the string inside is the same secret the
 * environment holds. What the type adds is that a call has to name the identity it acts
 * as, and that the compiler refuses the other one.
 */
export type UpdateToken = string & { readonly [UPDATE_TOKEN]: never };

/**
 * The update lane's credential, or `null` when this repository has not set one.
 *
 * `null` rather than a throw because the two callers answer a missing secret very
 * differently and both are right: the update itself cannot do anything without it, so
 * it says so and exits 1, while the notice loses only the auto-update and must still
 * write its announcement — a missing secret is not a reason for a person to hear
 * nothing about a release.
 *
 * `env` is a parameter so the boundary can be asked what it does without touching this
 * process's environment; a caller passes nothing.
 */
export function updateTokenFromEnv(
  env: Record<string, string | undefined> = process.env,
): UpdateToken | null {
  const secret = (env.ATOMATON_UPDATE_TOKEN ?? "").trim();
  if (secret === "") return null;
  return secret as UpdateToken;
}

/**
 * The token of the `gh` login this machine holds, or `null` when `gh` is not logged in.
 *
 * The second way to make an `UpdateToken`, for a person running the update by hand
 * (`entrypoints/local/update.ts`): a login is a person, so what it pushes and opens is
 * the same kind of event a personal access token's is, and the checks run. The meaning
 * of the type is unchanged -- a credential a person handed the update -- only the hand
 * differs. `gh auth token` is the one source, so a `GH_TOKEN` in the environment is
 * what `gh` itself would use and is what comes back.
 *
 * `gh` is passed in because `gh.ts` imports this module for the type, and importing it
 * back would make the two a cycle (`tests/contract/layering.test.ts`).
 */
export function updateTokenFromGhLogin(
  gh: (...args: string[]) => { code: number; stdout: string },
): UpdateToken | null {
  const result = gh("auth", "token");
  if (result.code !== 0) return null;
  const secret = result.stdout.trim();
  return secret === "" ? null : (secret as UpdateToken);
}
