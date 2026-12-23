const s=Date.now();
const p = Bun.spawnSync({ cmd: ["sh","-c","echo partial; exec sleep 5"], stdout:"pipe", stderr:"pipe", timeout: 200 });
console.log({exitCode:p.exitCode, sig:p.signalCode, to:(p as any).exitedDueToTimeout, out:p.stdout?.toString(), ms:Date.now()-s});
const t=Date.now();
const q = Bun.spawnSync({ cmd: ["sh","-c","sleep 3; true"], stdout:"pipe", stderr:"pipe", timeout: 200 });
console.log({exitCode:q.exitCode, sig:q.signalCode, to:(q as any).exitedDueToTimeout, ms:Date.now()-t});
