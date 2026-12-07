// What happens when the child is SIGKILLed while a grandchild holds the pipes?
const cmd = process.argv[2] ?? "trap '' TERM; sleep 10; echo survived";
const child = Bun.spawn(["bash", "-lc", cmd], { cwd: "/tmp", stdout: "pipe", stderr: "pipe" });
const t0 = Date.now();
const pgid = Bun.spawnSync(["ps", "-o", "pgid=", "-p", String(child.pid)]).stdout.toString().trim();
console.log("child pid", child.pid, "pgid", pgid, "parent pgid", Bun.spawnSync(["ps","-o","pgid=","-p",String(process.pid)]).stdout.toString().trim());
setTimeout(() => child.kill("SIGKILL"), 1000);
child.exited.then((c) => console.log("exited:", c, Date.now() - t0, "ms"));
new Response(child.stdout).text().then((t) => console.log("stdout done:", JSON.stringify(t), Date.now() - t0, "ms"));
new Response(child.stderr).text().then((t) => console.log("stderr done:", JSON.stringify(t), Date.now() - t0, "ms"));
