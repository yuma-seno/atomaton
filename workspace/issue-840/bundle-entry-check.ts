// Checks the delegate bundle holds exactly one main invocation, by spawning the
// bundled wrapper once and checking the verdict, and the agent bundle the same.
import { spawnSync } from "node:child_process";

const run = (script: string, command: string) =>
  spawnSync("bun", ["run", script], {
    input: JSON.stringify({ arguments: { command } }),
    encoding: "utf8",
    timeout: 10_000,
  });

const del = run("dist/.github/atomaton-runtime/tools/hooks/delegate-shell-guard.ts", "gh pr view 3");
const agent = run("dist/.github/atomaton-runtime/tools/hooks/shell-guard.ts", "gh pr view 3");
console.log("delegate stdout lines:", del.stdout.trim().split("\n").length, "->", del.stdout.trim().slice(0, 90));
console.log("agent stdout lines:", agent.stdout.trim().split("\n").length, "->", agent.stdout.trim().slice(0, 90));
console.log("delegate is delegate wording:", del.stdout.includes("A delegated run holds no GitHub tool"));
console.log("agent is agent wording:", agent.stdout.includes("Use the github tools"));
