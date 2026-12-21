p='src/entrypoints/tools/mcp/shell.ts'
s=open(p).read()

s=s.replace('import { resolve } from "node:path";','import { randomUUID } from "node:crypto";\nimport { readdirSync, readFileSync } from "node:fs";\nimport { resolve } from "node:path";',1)

s=s.replace('''/**
 * The status the shell reports for a process ended by a signal''','''/**
 * How long the output pipes are given to close once the shell itself has exited.
 *
 * A descendant that left the process group (`setsid`) survives the group signal and
 * keeps the pipes open, so waiting for EOF alone never returns: measured, a
 * `setsid sh -c "sleep 100" & sleep 100` with `timeout_seconds: 2` was still waiting
 * after fifteen seconds. When this expires the descendants are killed and the readers
 * are cancelled, and what was read so far is the output. The caller's
 * `request_timeout_secs` for this server is derived from it; see `tools-yaml.test.ts`.
 */
const DRAIN_GRACE_MS = 3_000;

/**
 * The variable that names a call's processes. `signalCommand` reaches the group only,
 * and an escapee's group is not ours to know; its environment is inherited, so every
 * descendant carries the marker. A command that starts a child with `env -i` sheds it,
 * and that child is out of reach here: no cgroup, subreaper or sudo is available to
 * this user, which is why the marker is the mechanism.
 */
const CALL_MARKER = "ATOMATON_SHELL_CALL";

/**
 * Signal every process of this call that carries its marker, wherever its group is.
 * Reads each process's environment block under `/proc`, which is readable for this
 * uid. Skips this server.
 */
function signalMarked(callId: string, signal: "SIGTERM" | "SIGKILL"): void {
  const needle = `${CALL_MARKER}=${callId}\\0`;
  let pids: string[];
  try {
    pids = readdirSync("/proc").filter((name) => /^\\d+$/.test(name));
  } catch {
    return; // No /proc (not Linux): the group signal is all there is.
  }
  for (const name of pids) {
    const pid = Number(name);
    if (pid === process.pid) continue;
    try {
      if (!readFileSync(`/proc/${pid}/environ`, "latin1").includes(needle)) continue;
      process.kill(pid, signal);
    } catch {
      // Gone, a zombie, or another user's: not ours to signal.
    }
  }
}

/**
 * Read a pipe into memory a chunk at a time, so what arrived is still there when the
 * pipe never closes -- `Response.text()` returns nothing until EOF.
 */
function collect(stream: ReadableStream<Uint8Array>): { done: Promise<void>; text: () => string; cancel: () => void } {
  const reader = stream.getReader();
  const decoder = new TextDecoder();
  let text = "";
  const done = (async () => {
    try {
      for (;;) {
        const { value, done: eof } = await reader.read();
        if (eof) break;
        text += decoder.decode(value, { stream: true });
      }
    } catch {
      // Cancelled: what was read is the output.
    }
    text += decoder.decode();
  })();
  return { done, text: () => text, cancel: () => void reader.cancel().catch(() => {}) };
}

/**
 * The status the shell reports for a process ended by a signal''',1)

s=s.replace('''  const child = Bun.spawn(["bash", "-lc", args.command], {
    cwd,
    env: { ...process.env, ...args.environment_variables },''','''  const callId = randomUUID();
  const child = Bun.spawn(["bash", "-lc", args.command], {
    cwd,
    // The marker goes last, so a caller's `environment_variables` cannot replace it.
    env: { ...process.env, ...args.environment_variables, [CALL_MARKER]: callId },''',1)

s=s.replace('''    signalCommand(child, "SIGTERM");
    // Armed''','''    signalCommand(child, "SIGTERM");
    signalMarked(callId, "SIGTERM");
    // Armed''',1)
s=s.replace('''      signalCommand(child, "SIGKILL");
    }, KILL_GRACE_MS);''','''      signalCommand(child, "SIGKILL");
      signalMarked(callId, "SIGKILL");
    }, KILL_GRACE_MS);''',1)

old=s[s.index('  const [exitCode, stdout, stderr] = await Promise.all(['):s.index('  // Redact before truncating')]
new='''  const outPipe = collect(child.stdout);
  const errPipe = collect(child.stderr);
  const pipesClosed = Promise.all([outPipe.done, errPipe.done]).then(() => true);
  let note: string | undefined;
  let exitCode: number;
  try {
    exitCode = await child.exited;
    let drainTimer: ReturnType<typeof setTimeout> | undefined;
    const closed = await Promise.race([
      pipesClosed,
      new Promise<boolean>((done) => {
        drainTimer = setTimeout(() => done(false), DRAIN_GRACE_MS);
      }),
    ]).finally(() => clearTimeout(drainTimer));
    if (!closed) {
      // Something that left the group still holds the pipes. Kill it, and stop waiting.
      signalMarked(callId, "SIGKILL");
      if (timedOut) stoppedBy = "SIGKILL";
      outPipe.cancel();
      errPipe.cancel();
      await pipesClosed;
      note = `the output pipes stayed open ${DRAIN_GRACE_MS / 1000}s after the shell exited, so a process that left its process group was killed and the output may be incomplete`;
    }
  } finally {
    clearTimeout(timer);
    if (killTimer) clearTimeout(killTimer);
  }
  const stdout = outPipe.text();
  const stderr = errPipe.text();

'''
s=s.replace(old,new,1)
s=s.replace('''    output_truncated: out.truncated || err.truncated,
''','''    output_truncated: out.truncated || err.truncated,
    ...(note === undefined ? {} : { note }),
''',1)
open(p,'w').write(s)

f='src/entrypoints/defaults.yaml'
t=open(f).read()
t=t.replace('''        {}
      request_timeout_secs: 3600
      hooks:
        before_tool: ./hooks/shell-guard.ts''','''        {}
      # Above the shell's longest `timeout_seconds` plus its kill and drain graces, so the
      # shell's own timeout always answers first. `tools-yaml.test.ts` holds the sum.
      request_timeout_secs: 3660
      hooks:
        before_tool: ./hooks/shell-guard.ts''',1)
open(f,'w').write(t)
for f in ['src/content/delegates/delegate/tools.yaml','src/content/delegates/delegate_large/tools.yaml','.github/atomaton/delegates/delegate/tools.yaml','.github/atomaton/delegates/delegate_large/tools.yaml']:
    t=open(f).read()
    assert 'request_timeout_secs: 3600' in t
    t=t.replace('request_timeout_secs: 3600','request_timeout_secs: 3660')
    open(f,'w').write(t)
f='docs/reference/tools.md'
t=open(f).read().replace('| none | 3600 |','| none | 3660 |',1); open(f,'w').write(t)
