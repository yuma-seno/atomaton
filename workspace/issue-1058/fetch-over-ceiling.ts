/**
 * fetch-over-ceiling.ts — what `fetch` says about a response bigger than one workspace file.
 *
 * Serves a body past `FETCH_BODY_FILE_BUDGET`, sends one `tools/call` to whichever `web.ts` the
 * argument names, and prints the note at the end of the result. Run it against the checkout's copy
 * before a change and after it: the two notes are the before/after evidence.
 */
const script = process.argv[2];
if (!script) throw new Error("usage: bun run fetch-over-ceiling.ts <path-to-web.ts>");

const body = "0123456789".repeat(38_000); // 380,000 characters: the tool budget is 8,000, the file ceiling ~349,525
const server = Bun.serve({
  port: 0,
  hostname: "127.0.0.1",
  fetch: () => new Response(body, { headers: { "content-type": "application/json" } }),
});

const child = Bun.spawn(["bun", "run", script], {
  stdin: "pipe",
  stdout: "pipe",
  stderr: "pipe",
  env: { ...process.env, GITHUB_REPOSITORY: "owner/repo" },
});

const request = {
  jsonrpc: "2.0",
  id: 1,
  method: "tools/call",
  params: { name: "fetch", arguments: { url: `http://127.0.0.1:${server.port}/api/files` } },
};
child.stdin.write(JSON.stringify(request) + "\n");
await child.stdin.flush();

const reader = child.stdout.getReader();
const decoder = new TextDecoder();
let out = "";
while (!out.includes("\n")) {
  const { value, done } = await reader.read();
  if (done) break;
  out += decoder.decode(value);
}
child.kill();
server.stop(true);

const result = JSON.parse(out.split("\n").find((line) => line.trim())!);
const text: string = result.result.content[0].text;
console.log(`--- response ${body.length} chars, result ${text.length} chars ---`);
console.log(text.slice(8_000)); // the note, past the head the result shows
