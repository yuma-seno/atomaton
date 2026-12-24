import { test } from "bun:test";
import { execFileSync, spawnSync } from "node:child_process";
test("x", () => {
  const sh = 'echo "[${ATOMATON_GH_CALLS_FILE-unset}]"';
  console.log("in", process.env.ATOMATON_GH_CALLS_FILE);
  console.log("bunSpawn", Bun.spawnSync(["sh","-c",sh]).stdout.toString());
  console.log("execFile", execFileSync("sh",["-c",sh]).toString());
  console.log("spawnSync", spawnSync("sh",["-c",sh]).stdout.toString());
  console.log("$spread", Bun.spawnSync(["sh","-c",sh],{env:{...process.env}}).stdout.toString());
  console.log("bun.env", Bun.env.ATOMATON_GH_CALLS_FILE);
});
