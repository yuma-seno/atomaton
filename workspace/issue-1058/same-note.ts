/** Does the over-budget note change when the file holds the whole response? Should not. */
const script = process.argv[2]!;
const body = "0123456789".repeat(2_400); // 24,000 chars: over the 8,000 tool budget, well under the file ceiling
const server = Bun.serve({ port: 0, hostname: "127.0.0.1", fetch: () => new Response(body, { headers: { "content-type": "application/json" } }) });
const child = Bun.spawn(["bun", "run", script], { stdin: "pipe", stdout: "pipe", stderr: "pipe", env: { ...process.env } });
child.stdin.write(JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/call", params: { name: "fetch", arguments: { url: `http://127.0.0.1:${server.port}/x` } } }) + "\n");
await child.stdin.flush();
const reader = child.stdout.getReader();
const decoder = new TextDecoder();
let out = "";
while (!out.includes("\n")) { const { value, done } = await reader.read(); if (done) break; out += decoder.decode(value); }
child.kill(); server.stop(true);
const text = JSON.parse(out.split("\n").find((l) => l.trim())!).result.content[0].text;
// The port differs between runs, so only the note's shape is comparable: mask the path.
console.log(text.slice(8_000).replace(/127\.0\.0\.1-\d+-x-[0-9a-f]+/g, "PATH"));
