/** `grantTraversal`'s effects, asked and granted with `sudo`. */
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
