/**
 * author-can-write.ts — whether a login may write to a repository, asked of GitHub.
 *
 * The one place the permission API is called. The rule on its answer is
 * `domain/work/author-membership.ts`; this only asks, and remembers the answer for the
 * life of the process, because a patrol or a thread walk meets the same few people on
 * every node it reads.
 *
 * Any failure is "cannot write" (see the direction note in the domain file). A failure is
 * not remembered: a rate limit on one node must not refuse the same person on the next.
 * An answer GitHub did give -- including "no such user" -- is.
 */
import { permissionAllowsWrite } from "../../domain/work/author-membership.ts";
import { ghRead } from "./gh.ts";

/** A GitHub login, or an app's `name[bot]`. Anything else is never put into a URL. */
const LOGIN = /^[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?(?:\[bot\])?$/;

const answered = new Map<string, boolean>();

export function authorCanWrite(repo: string, login: string | undefined): boolean {
  if (!repo || !login || !LOGIN.test(login)) return false;
  const key = `${repo}/${login.toLowerCase()}`;
  const known = answered.get(key);
  if (known !== undefined) return known;

  const { code, stdout, stderr } = ghRead("api", `repos/${repo}/collaborators/${login}/permission`, "--jq", ".permission");
  if (code !== 0) {
    // 404 is GitHub's answer for a user that is not a collaborator at all; anything else
    // is a failed call and is asked again next time.
    if (/HTTP 404/.test(`${stderr}\n${stdout}`)) answered.set(key, false);
    return false;
  }
  const can = permissionAllowsWrite(stdout);
  answered.set(key, can);
  return can;
}
