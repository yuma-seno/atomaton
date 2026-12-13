// Scratch: run a shell-guard script with commands read from a JSON file, print verdicts.
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";

const [script, file] = [process.argv[2]!, process.argv[3]!];
const commands: string[] = JSON.parse(readFileSync(file, "utf8"));
for (const command of commands) {
  const out = spawnSync("bun", ["run", script], {
    input: JSON.stringify({ arguments: { command } }),
    encoding: "utf8",
    env: { ...process.env, ATOMATON_OPS_LOG: "" },
  }).stdout;
  console.log(JSON.stringify(command), "=>", out.trim());
}
