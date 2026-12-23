import { test } from "bun:test";
import { spawnSync } from "node:child_process";
test("node spawnSync hang", () => { const r = spawnSync("sleep", ["8"]); console.log("node", r.status, r.signal); }, 2000);
test("Bun.spawnSync hang", () => { const r = Bun.spawnSync(["sleep", "8"]); console.log("bun", r.exitCode, r.signalCode); }, 2000);
test("sync busy", () => { Bun.sleepSync(3500); }, 2000);
