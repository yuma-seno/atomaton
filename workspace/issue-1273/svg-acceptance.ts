// Acceptance check for issue #1273, run against the MERGED web tool (main @ e216824).
// Nothing here is committed: it drives the real server over stdio the way the repo's
// own mcp.test.ts does, with a local HTTP server answering each case.
const SCRIPT = "/home/runner/work/atomaton/atomaton/src/entrypoints/tools/mcp/web.ts";

const png = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 1]);
const jpeg = Buffer.from([0xff, 0xd8, 0xff, 0xe0, 0x00, 0x10, 0x4a, 0x46, 0x49, 0x46]);
const gif = Buffer.from("GIF89a\x01\x00\x01\x00\x00\x00\x00;", "latin1");
const webp = Buffer.concat([Buffer.from("RIFF"), Buffer.from([0x10, 0, 0, 0]), Buffer.from("WEBPVP8 ", "latin1")]);
const svgXml =
  '<?xml version="1.0" encoding="UTF-8"?>\n<!-- exported -->\n<svg xmlns="http://www.w3.org/2000/svg" width="8" height="8"><rect width="8" height="8"/></svg>';
const svgDoctype =
  '<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN" "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">\n' +
  '<svg xmlns="http://www.w3.org/2000/svg" width="8" height="8"><rect width="8" height="8"/></svg>';

const cases: { name: string; type: string; body: Buffer | string }[] = [
  { name: "svg+xml, xml declaration", type: "image/svg+xml", body: svgXml },
  { name: "svg+xml, doctype only", type: "image/svg+xml", body: svgDoctype },
  { name: "png", type: "image/png", body: png },
  { name: "jpeg", type: "image/jpeg", body: jpeg },
  { name: "gif", type: "image/gif", body: gif },
  { name: "webp", type: "image/webp", body: webp },
  { name: "fake jpeg", type: "image/jpeg", body: "this is not a JPEG" },
];

const server = Bun.serve({
  port: 0,
  hostname: "127.0.0.1",
  fetch: (req) => {
    const url = new URL(req.url);
    const c = cases.find((x) => `/${encodeURIComponent(x.name)}` === url.pathname);
    if (!c) return new Response("nope", { status: 404 });
    return new Response(c.body, { headers: { "content-type": c.type } });
  },
});
const base = `http://127.0.0.1:${server.port}`;

function call(body: unknown): Promise<any> {
  return new Promise((resolve, reject) => {
    const child = Bun.spawn(["bun", "run", SCRIPT], { stdin: "pipe", stdout: "pipe", stderr: "pipe", env: process.env });
    let out = "";
    const timer = setTimeout(() => {
      child.kill();
      reject(new Error("timeout"));
    }, 15_000);
    (async () => {
      for await (const chunk of child.stdout) {
        out += new TextDecoder().decode(chunk);
        const line = out.split("\n").find((l) => l.trim());
        if (line) {
          clearTimeout(timer);
          child.kill();
          resolve(JSON.parse(line));
          return;
        }
      }
    })().catch(reject);
    child.stdin.write(JSON.stringify(body) + "\n");
    child.stdin.flush();
  });
}

let failures = 0;
const check = (name: string, ok: boolean, detail: string) => {
  if (!ok) failures += 1;
  console.log(`${ok ? "ok  " : "FAIL"} ${name} — ${detail}`);
};

for (const c of cases) {
  const url = `${base}/${encodeURIComponent(c.name)}`;
  for (const raw of c.type.startsWith("image/svg") ? [false, true] : [false]) {
    const r = await call({
      jsonrpc: "2.0",
      id: 1,
      method: "tools/call",
      params: { name: "fetch", arguments: { url, raw } },
    });
    const result = r.result;
    const label = `${c.name}${raw ? " (raw)" : ""}`;
    if (c.type.startsWith("image/svg")) {
      const expected = typeof c.body === "string" ? c.body : c.body.toString("utf8");
      check(
        label,
        !result.isError && result.content.length === 1 && result.content[0].text === expected,
        result.isError ? `isError: ${result.content[0].text}` : `text ${result.content[0].text.length} chars, ${result.content.length} block(s)`,
      );
    } else if (c.name === "fake jpeg") {
      check(label, result.isError === true && /not an image format that can be shown/.test(result.content[0].text), result.content[0].text);
    } else {
      const block = result.content[1];
      check(
        label,
        !result.isError && block?.type === "image" && block.mimeType === c.type && block.data === c.body.toString("base64"),
        `block ${JSON.stringify({ type: block?.type, mimeType: block?.mimeType, bytes: block?.data?.length })}`,
      );
    }
  }
}

server.stop(true);
console.log(failures === 0 ? "\nall acceptance cases ok" : `\n${failures} FAILED`);
process.exit(failures === 0 ? 0 : 1);
