#!/usr/bin/env bun
/**
 * grant-tool-traversal.ts — let the tool users walk to everything they run or touch.
 *
 * Runs in the Run agent step, once the tools file exists: only then are the servers'
 * commands known, and only there is the PATH the agent receives. The origins are the
 * workspace, the runner temp, each local server's command (as resolved on that PATH,
 * the link and its target both), and every PATH directory, because the shell tool and
 * `#!/usr/bin/env node` scripts look interpreters up there. See
 * `domain/machinery/tool-traversal.ts` for the grant itself.
 *
 * Afterwards each server's command is checked as the user that will run it. A command
 * that still cannot be executed (an install not readable by that user at all) is not
 * something traversal fixes, and `Permission denied (os error 13)` from atoma names
 * neither the server nor the path.
 *
 * Usage:
 *   grant-tool-traversal.ts --workspace DIR --runner-temp DIR --tools-file tools.yaml
 *     --path "$PATH" --tool-user U --untrusted-user V
 */
import { existsSync, readFileSync, realpathSync, statSync } from "node:fs";
import { parseArgs } from "node:util";
import {
  grantTraversal,
  serverCommands,
  traversalAclArgs,
  type TraversalOrigin,
} from "../../domain/machinery/tool-traversal.ts";
import { defineScript } from "./lib/script-ref.ts";

export interface GrantToolTraversalArgs {
  workspace: string;
  "runner-temp": string;
  "tools-file": string;
  path: string;
  "tool-user": string;
  "untrusted-user": string;
}

export const ref = defineScript<GrantToolTraversalArgs>(import.meta.url);

const WRAPPER = "run_as_untrusted.sh";

function sudo(...argv: string[]): boolean {
  return Bun.spawnSync(["sudo", "-n", ...argv], { stdout: "ignore", stderr: "ignore" }).exitCode === 0;
}

function main(): void {
  const { values } = parseArgs({
    args: Bun.argv.slice(2),
    options: {
      workspace: { type: "string" },
      "runner-temp": { type: "string" },
      "tools-file": { type: "string" },
      path: { type: "string" },
      "tool-user": { type: "string" },
      "untrusted-user": { type: "string" },
    },
  });
  const toolUser = values["tool-user"];
  const untrustedUser = values["untrusted-user"];
  if (!values.workspace || !values["runner-temp"] || !values["tools-file"] || !toolUser || !untrustedUser) {
    console.error(
      "usage: grant-tool-traversal.ts --workspace DIR --runner-temp DIR --tools-file F --path PATH --tool-user U --untrusted-user V",
    );
    process.exit(2);
  }
  const searchPath = values.path ?? "";
  const pathDirs = searchPath.split(":").filter((d) => d.startsWith("/") && existsSync(d) && statSync(d).isDirectory());

  const commands = serverCommands(Bun.YAML.parse(readFileSync(values["tools-file"], "utf8")) as Record<string, unknown>, WRAPPER).map(
    (c) => ({ ...c, resolved: Bun.which(c.command, { PATH: searchPath }) }),
  );

  const origins: TraversalOrigin[] = [
    { path: values.workspace, kind: "dir" },
    { path: values["runner-temp"], kind: "dir" },
    ...pathDirs.map((path): TraversalOrigin => ({ path, kind: "dir" })),
  ];
  for (const c of commands) {
    if (!c.resolved) continue;
    origins.push({ path: c.resolved, kind: "file" }, { path: realpathSync(c.resolved), kind: "file" });
  }

  const granted = grantTraversal(origins, [toolUser, untrustedUser], {
    canTraverse: (user, dir) => sudo("-u", user, "test", "-x", dir),
    grant: (user, dir) => {
      if (!sudo(...traversalAclArgs(user, dir))) {
        console.error(`::error::could not grant ${user} traversal of ${dir}`);
        process.exit(1);
      }
    },
  });
  for (const g of granted) console.error(`[tool-traversal] u:${g.user}:x ${g.dir}`);

  let failed = false;
  for (const c of commands) {
    const user = c.untrusted ? untrustedUser : toolUser;
    if (!c.resolved) {
      console.error(`::error::tool server ${c.server}: \`${c.command}\` is not on the PATH the agent receives`);
      failed = true;
    } else if (!sudo("-u", user, "test", "-x", c.resolved)) {
      console.error(
        `::error::tool server ${c.server}: ${user} cannot execute ${c.resolved}; traversal is granted, so the install itself is unreadable to that user`,
      );
      failed = true;
    }
  }
  if (failed) process.exit(1);
}

if (import.meta.main) main();
