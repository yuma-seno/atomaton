// Does `setsid` give the child its own process group, and does a group SIGKILL end the wait?
const cmd = process.argv[2] ?? "trap '' TERM; sleep 10; echo survived";
const child = Bun.spawn(["setsid", "bash", "-lc", cmd], { cwd: "/tmp", stdout: "pipe", stderr: "pipe" });
const t0 = Date.now();
const pgid = Bun.spawnSync(["ps", "-o", "pgid=", "-p", String(child.pid)]).stdout.toString().trim();
console.log("child pid", child.pid, "pgid", pgid);
setTimeout(() => {
  console.log("TERM to -" + child.pid);
  process.kill(-child.pid, "SIGTERM");
}, 1000);
setTimeout(() => {
  console.log("KILL to -" + child.pid);
  try { process.kill(-child.pid, "SIGKILL"); } catch (e) { console.log("kill err", (e as Error).message); }
}, 3000);
child.exited.then((c) => console.log("exited:", c, Date.now() - t0, "ms"));
new Response(child.stdout).text().then((t) => console.log("stdout done:", JSON.stringify(t), Date.now() - t0, "ms"));
new Response(child.stderr).text().then((t) => console.log("stderr done:", JSON.stringify(t), Date.now() - t0, "ms"));
