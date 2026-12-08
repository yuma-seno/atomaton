// Repro driver: one `bash` tools/call to the shell MCP server, printing the
// result JSON and how long the call took. Usage: bun repro.ts <command> <timeout_seconds>
const [command, timeoutArg] = process.argv.slice(2);
const server = "/home/runner/work/atomaton/atomaton/src/entrypoints/tools/mcp/shell.ts";

const child = Bun.spawn(["bun", "run", server], {
  cwd: "/home/runner/work/atomaton/atomaton",
  env: { ...process.env, GITHUB_REPOSITORY: "owner/repo" },
  stdin: "pipe",
  stdout: "pipe",
  stderr: "pipe",
});

const started = Date.now();
child.stdin.write(
  JSON.stringify({
    jsonrpc: "2.0", id: 1, method: "tools/call",
    params: { name: "bash", arguments: { command, timeout_seconds: Number(timeoutArg) } },
  }) + "\n",
);
child.stdin.flush();

const reader = child.stdout.getReader();
const decoder = new TextDecoder();
let buf = "";
let result: any;
while (true) {
  const { done, value } = await reader.read();
  if (done) break;
  buf += decoder.decode(value);
  const first = buf.split("\n").find((l) => l.trim());
  if (first) { result = JSON.parse(first); break; }
}
console.log("elapsed_ms:", Date.now() - started);
console.log("result:", result ? result.result.content[0].text : "(no answer)");
child.kill("SIGKILL");
process.exit(0);
