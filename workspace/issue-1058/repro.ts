// Repro driver: send one `bash` tools/call to the shell MCP server and print
// the result JSON plus how long the call took.
//
// Usage: bun repro.ts <command> <timeout_seconds> [serverPath]
const [command, timeoutArg, serverPath] = process.argv.slice(2);
const server = serverPath ?? "/home/runner/work/atomaton/atomaton/src/entrypoints/tools/mcp/shell.ts";
const timeout_seconds = Number(timeoutArg);

const child = Bun.spawn(["bun", "run", server], {
  cwd: "/home/runner/work/atomaton/atomaton",
  env: { ...process.env, GITHUB_REPOSITORY: "owner/repo" },
  stdin: "pipe",
  stdout: "pipe",
  stderr: "pipe",
});

const started = Date.now();
const line = JSON.stringify({
  jsonrpc: "2.0", id: 1, method: "tools/call",
  params: { name: "bash", arguments: { command, timeout_seconds } },
}) + "\n";
child.stdin.write(line);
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
const elapsed = Date.now() - started;
console.log("elapsed_ms:", elapsed);
const parsed = result ? JSON.parse(result.result.content[0].text) : null;
console.log("result:", JSON.stringify(parsed));
child.kill("SIGKILL");
process.exit(0);
