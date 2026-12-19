/**
 * tool-traversal.ts — which directories the tool users must be able to walk
 * through, and the one ACL that lets them.
 *
 * The set is derived from what the tool users actually touch, not from where a
 * runner happens to be installed: a guess ("climb from the workspace to $HOME")
 * worked on GitHub-hosted runners only because the workspace is under $HOME, and
 * left `bun` unreachable on a self-hosted one.
 *
 * The grant is `x` on a directory for one named user. Never `r` (so a listing of
 * $HOME stays refused), never `chmod` (so nobody else gains anything).
 */
import { dirname, isAbsolute } from "node:path";

/** Where a walk starts. A directory origin is itself traversed; a file's is not. */
export interface TraversalOrigin {
  path: string;
  kind: "dir" | "file";
}

/** The directories to look at for one origin, root-most first, never "/". */
export function ancestorsOf(origin: TraversalOrigin): string[] {
  if (!isAbsolute(origin.path)) return [];
  const chain: string[] = [];
  let dir = origin.kind === "dir" ? origin.path : dirname(origin.path);
  while (dir !== "/" && dir !== dirname(dir)) {
    chain.unshift(dir);
    dir = dirname(dir);
  }
  return chain;
}

/** The only ACL this module grants. */
export function traversalAclArgs(user: string, dir: string): string[] {
  return ["setfacl", "-m", `u:${user}:x`, dir];
}

export interface TraversalEffects {
  canTraverse(user: string, dir: string): boolean;
  grant(user: string, dir: string): void;
}

/**
 * Walk each origin from the root down and grant only where `user` cannot already
 * pass. Top-down because a test below a blocked directory fails for the wrong
 * reason: the ancestor has to be opened before the child's answer means anything.
 * A directory reached from several origins is judged once per user.
 *
 * Returns the (user, dir) pairs granted, in order.
 */
export function grantTraversal(
  origins: readonly TraversalOrigin[],
  users: readonly string[],
  effects: TraversalEffects,
): Array<{ user: string; dir: string }> {
  const granted: Array<{ user: string; dir: string }> = [];
  const seen = new Set<string>();
  for (const origin of origins) {
    for (const dir of ancestorsOf(origin)) {
      for (const user of users) {
        const key = `${user}\0${dir}`;
        if (seen.has(key)) continue;
        seen.add(key);
        if (effects.canTraverse(user, dir)) continue;
        effects.grant(user, dir);
        granted.push({ user, dir });
      }
    }
  }
  return granted;
}

/** A server's real command, as the user that will run it sees it. */
export interface ServerCommand {
  server: string;
  command: string;
  /** Wrapped servers run as the untrusted user; the rest as the tool user. */
  untrusted: boolean;
}

/**
 * The commands of every local server in a tools file, with a wrapped third-party
 * server reduced to the command inside the wrapper (`bash <wrapper> <command> ...`).
 * `hooks` is not a server, and a `url` server has no local process.
 */
export function serverCommands(tools: Record<string, unknown>, wrapperName: string): ServerCommand[] {
  const out: ServerCommand[] = [];
  for (const [server, entry] of Object.entries(tools)) {
    if (server === "hooks" || typeof entry !== "object" || entry === null) continue;
    const { command, args } = entry as { command?: unknown; args?: unknown };
    if (typeof command !== "string") continue;
    const first = Array.isArray(args) ? args[0] : undefined;
    const wrapped = command === "bash" && typeof first === "string" && first.split("/").pop() === wrapperName;
    if (wrapped && typeof (args as unknown[])[1] === "string") {
      out.push({ server, command: (args as string[])[1]!, untrusted: true });
    } else if (!wrapped) {
      out.push({ server, command, untrusted: false });
    }
  }
  return out;
}
