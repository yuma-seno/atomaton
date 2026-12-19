/**
 * author-membership.ts — whether the person behind an issue or a comment has write access here.
 *
 * ## The rule, and the one boundary that needs it in code
 *
 * Somebody may start a run when the repository's collaborator permission API says they
 * can write: `permission` is `admin` or `write` (`maintain` is reported as `write`).
 * Anybody else is an outside contributor, and a rope they can pull that starts a run is a
 * rope that spends the repository's model budget and hands an agent instructions from
 * somebody who cannot write to the repository.
 *
 * ## Why not `author_association`
 *
 * The event's `author_association` is a label GitHub computes for display, and it is not
 * the same answer as the permission: a private member of an organisation can arrive as
 * `CONTRIBUTOR` or `NONE` in an event payload while the API reports `MEMBER` and `admin`.
 * Trusting the label turned a real maintainer away. The permission is asked, once, by
 * `adapters/github/author-can-write.ts`, and every entry point -- the issue entry, the
 * comment entry, `/resume`, the aggregation and the scheduled patrol -- uses that one
 * answer. The pull-request entries do not ask about a person at all: they test the head
 * repository (`workflows/actions/github-context.ts`).
 *
 * ## Which direction an unreadable value falls
 *
 * "Cannot write". A failed call, a value that is not one of the words above and a user the
 * API does not know all start nothing: the cost of that mistake is one turn a person may
 * ask for again, where the cost of the opposite mistake is a run anybody could start.
 * (`domain/work/actor.ts` goes the other way for `user.type` on purpose: a person read as
 * machinery hides a runaway chain.)
 */

/** The permissions that mean write access. */
const WRITE_PERMISSIONS = ["admin", "write"] as const;

/**
 * Whether the `permission` the collaborator permission API returned is write access.
 *
 * Absent, empty and unrecognised are all `false`. Case and whitespace are normalised, so a
 * stub or a `--jq` that prints the word with a trailing newline reads the same.
 */
export function permissionAllowsWrite(permission: unknown): boolean {
  if (typeof permission !== "string") return false;
  return (WRITE_PERMISSIONS as readonly string[]).includes(permission.trim().toLowerCase());
}
