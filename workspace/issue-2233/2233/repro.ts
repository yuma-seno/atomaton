import { spawn } from "node:child_process";
const root = "/home/runner/work/atomaton/atomaton";
for (const how of ["stdin-eof", "sigterm"]) {
  const s = spawn("bun", [root + "/src/entrypoints/tools/mcp/shell.ts"], { detached: true, stdio: ["pipe", "pipe", "ignore"] });
  const send = (m: object) => s.stdin.write(JSON.stringify({ jsonrpc: "2.0", ...m }) + "\n");
  send({ id: 1, method: "initialize", params: { protocolVersion: "2024-11-05", capabilities: {}, clientInfo: { name: "x", version: "1" } } });
  const pidfile = `/tmp/atomaton-workspace/2233/${how}.pid`;
  send({ id: 2, method: "tools/call", params: { name: "bash", arguments: { command: `echo $$ > ${pidfile}; sleep 60` } } });
  await Bun.sleep(2000);
  const pid = Number(await Bun.file(pidfile).text());
  if (how === "stdin-eof") s.stdin.end(); else s.kill("SIGTERM");
  await Bun.sleep(3000);
  const alive = (p: number) => { try { process.kill(p, 0); return true; } catch { return false; } };
  console.log(how, "server alive:", s.exitCode === null && s.signalCode === null, "command alive:", alive(pid));
  try { process.kill(-pid, "SIGKILL"); } catch {}
  s.kill("SIGKILL");
}
process.exit(0);
