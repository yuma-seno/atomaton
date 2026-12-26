import { appendFileSync } from "node:fs";
const log = (ms: number) => appendFileSync("/tmp/atomaton-workspace/2383/sleeps.log", JSON.stringify({ ms, cap: process.env.ATOMATON_PAUSE_CAP_MS ?? null, argv: process.argv.slice(1, 3), fake: !!process.env.ATOMATON_FAKE_GH, at: (new Error().stack ?? "").split("\n").slice(2, 7).join(" | ").replace(/\s+/g, " ") }) + "\n");
const s = Bun.sleepSync.bind(Bun), a = Bun.sleep.bind(Bun);
(Bun as any).sleepSync = (ms: number) => { log(ms); s(ms); };
(Bun as any).sleep = (ms: number) => { log(ms); return a(ms); };
