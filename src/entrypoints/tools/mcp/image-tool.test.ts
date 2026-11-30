import { describe, expect, test } from "bun:test";
import { spawn } from "node:child_process";
import { mkdtempSync, readFileSync, readdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
// An Atomaton run sets ATOMATON_* around this suite; a child spawned with
// ...process.env would read the run's own deployed machinery instead of what
// each test names. See tests/contract/test-hermetic-env.test.ts for the run
// that spent itself proving why.
import { hermeticEnv } from "../../../entrypoints/machinery/testing/harness.ts";

/**
 * The image server, end to end at the protocol level: a definition's reader
 * reaches it the same way a run does — over stdio, with the arguments of a
 * `tools/call` — and the response IS the whole contract. The file under test
 * lives beside the project's own machinery, not in src: it is the one server
 * a project added, and it must be able to run from the machinery clone
 * without a node_modules beside it, which is why it imports nothing.
 *
 * The fixture: Bun.serve stands in for the gateway, and `ORCAROUTER_BASE_URL`
 * points the server at it — the same seam the real endpoint would otherwise
 * need a key to exercise, filled here instead of in a live call.
 */

const SCRIPT = join(process.cwd(), ".github/atomaton/scripts/mcp/image.ts");

/** A 1x1 PNG, the smallest bytes that still sniff as an image. */
const PNG_BYTES = Buffer.from(
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==",
  "base64",
);

interface RpcResponse {
  id: number;
  result?: any;
  error?: { code: number; message: string };
}

/**
 * One line per request sent, in order — unless the server went away early, in
 * which case the reader of a missing line deserves to know how many came back
 * rather than an `undefined.oops` from its own assertions.
 */
function nth(responses: RpcResponse[], index: number): RpcResponse {
  const found = responses[index];
  if (found === undefined) {
    throw new Error(`the server answered ${responses.length} line(s); wanted line ${index + 1}.`);
  }
  return found;
}

function request(requests: object[], env: Record<string, string> = {}, timeoutMs = 8000): Promise<RpcResponse[]> {
  return new Promise((resolve, reject) => {
    const child = spawn("bun", ["run", SCRIPT], {
      env: { ...hermeticEnv(), PATH: process.env.PATH ?? "", ...env },
    });
    const lines: RpcResponse[] = [];
    const timer = setTimeout(() => {
      child.kill();
      reject(new Error(`timed out; answers so far: ${lines.length}`));
    }, timeoutMs);
    let buffer = "";
    child.stdout.on("data", (d) => {
      buffer += d.toString();
      let newlineAt = buffer.indexOf("\n");
      while (newlineAt !== -1) {
        const line = buffer.slice(0, newlineAt).trim();
        buffer = buffer.slice(newlineAt + 1);
        newlineAt = buffer.indexOf("\n");
        if (!line) continue;
        lines.push(JSON.parse(line));
        if (lines.length >= requests.length) {
          clearTimeout(timer);
          child.kill();
          resolve(lines);
        }
      }
    });
    child.stderr.on("data", () => {});
    for (const r of requests) child.stdin.write(JSON.stringify(r) + "\n");
  });
}

const INIT = { jsonrpc: "2.0", id: 1, method: "initialize", params: { protocolVersion: "2024-11-05" } };
const LIST = { jsonrpc: "2.0", id: 2, method: "tools/list" };

describe("the image server over stdio", () => {
  test("answers initialize and lists generate with its schema", async () => {
    const responses = await request([INIT, LIST]);
    const initialized = nth(responses, 0);
    const listed = nth(responses, 1);
    expect(initialized.result.serverInfo.name).toBe("atomaton-image-mcp");
    const tools = listed.result.tools as { name: string; inputSchema: Record<string, unknown> }[];
    expect(tools).toHaveLength(1);
    expect(tools[0]?.name).toBe("generate");
    const properties = tools[0]?.inputSchema.properties as Record<string, unknown>;
    expect(Object.keys(properties)).toContain("prompt");
  });

  test("a tools/call against a fake gateway draws, saves and previews the bytes", async () => {
    const outputDir = mkdtempSync(join(tmpdir(), "atomaton-image-test-"));
    const seen: { auth: string | null; body: string }[] = [];
    const fake = Bun.serve({
      hostname: "127.0.0.1",
      port: 0,
      async fetch(req) {
        seen.push({ auth: req.headers.get("authorization"), body: await req.text() });
        return Response.json({
          created: 0,
          data: [{ b64_json: PNG_BYTES.toString("base64"), revised_prompt: "a slightly better prompt" }],
        });
      },
    });
    try {
      const responses = await request(
        [
          INIT,
          {
            jsonrpc: "2.0",
            id: 3,
            method: "tools/call",
            params: { name: "generate", arguments: { prompt: "a mascot", n: 1, name: "mascot-draft" } },
          },
        ],
        {
          ORCAROUTER_API_KEY: "fake-key-for-the-fake-server",
          ORCAROUTER_BASE_URL: `http://127.0.0.1:${fake.port}`,
          IMAGE_OUTPUT_DIR: outputDir,
        },
      );
      const called = nth(responses, 1);
      expect(called.error).toBeUndefined();
      const seenCall = seen[0];
      expect(seenCall).toBeDefined();
      const sent = JSON.parse(seenCall?.body ?? "{}") as { model: string; prompt: string; n: number; response_format: string };
      expect(sent.model).toBe("openai/gpt-image-1");
      expect(sent.prompt).toBe("a mascot");
      expect(sent.n).toBe(1);
      expect(sent.response_format).toBe("b64_json");
      expect(seenCall?.auth).toBe("Bearer fake-key-for-the-fake-server");

      const content = called.result.content as { type: string; text?: string; data?: string; mimeType?: string }[];
      const saved = content.filter((block) => block.type === "text")[0]?.text ?? "";
      const imageBlocks = content.filter((block) => block.type === "image");
      expect(saved).toContain("mascot-draft.png");
      expect(saved).toContain("revised_prompt: a slightly better prompt");

      const files = readdirSync(outputDir);
      expect(files).toEqual(["mascot-draft.png"]);
      expect(readFileSync(join(outputDir, "mascot-draft.png")).equals(PNG_BYTES)).toBe(true);
      expect(imageBlocks).toHaveLength(1);
      expect(imageBlocks[0]?.mimeType).toBe("image/png");
    } finally {
      fake.stop(true);
      rmSync(outputDir, { recursive: true, force: true });
    }
  });

  test("a refused credential is an error naming what to set, not a success", async () => {
    const absentResponses = await request(
      [
        INIT,
        { jsonrpc: "2.0", id: 4, method: "tools/call", params: { name: "generate", arguments: { prompt: "a mascot" } } },
      ],
      // No ORCAROUTER_API_KEY at all: the absent-credential path.
      { ORCAROUTER_BASE_URL: "http://127.0.0.1:1" },
    );
    const missing = nth(absentResponses, 1);
    expect(missing.error?.message).toContain("ORCAROUTER_API_KEY");

    // And a credential the gateway refuses: 401 comes back as its own words.
    const fake = Bun.serve({
      hostname: "127.0.0.1",
      port: 0,
      async fetch() {
        return new Response("unauthorized", { status: 401 });
      },
    });
    try {
      const deniedResponses = await request(
        [
          INIT,
          { jsonrpc: "2.0", id: 5, method: "tools/call", params: { name: "generate", arguments: { prompt: "a mascot" } } },
        ],
        {
          ORCAROUTER_API_KEY: "this-key-the-fake-refuses",
          ORCAROUTER_BASE_URL: `http://127.0.0.1:${fake.port}`,
        },
      );
      const denied = nth(deniedResponses, 1);
      expect(denied.error?.message).toContain("credential");
    } finally {
      fake.stop(true);
    }
  });

  test("an unknown argument is refused with its name", async () => {
    const responses = await request([
      INIT,
      {
        jsonrpc: "2.0",
        id: 6,
        method: "tools/call",
        params: { name: "generate", arguments: { prompt: "a mascot", colour: "warm" } },
      },
    ]);
    const rejected = nth(responses, 1);
    expect(rejected.error?.message).toContain("colour");
  });

  test("a name whose files are already on disk is refused before anything is drawn", async () => {
    const outputDir = mkdtempSync(join(tmpdir(), "atomaton-image-test-"));
    await Bun.write(`${outputDir}/mascot.png`, PNG_BYTES);
    let drawn = 0;
    const fake = Bun.serve({
      hostname: "127.0.0.1",
      port: 0,
      async fetch() {
        drawn += 1;
        return Response.json({ created: 0, data: [] });
      },
    });
    try {
      const responses = await request(
        [
          INIT,
          {
            jsonrpc: "2.0",
            id: 7,
            method: "tools/call",
            params: { name: "generate", arguments: { prompt: "a mascot", name: "mascot" } },
          },
        ],
        {
          ORCAROUTER_API_KEY: "fake-key-for-the-fake-server",
          ORCAROUTER_BASE_URL: `http://127.0.0.1:${fake.port}`,
          IMAGE_OUTPUT_DIR: outputDir,
        },
      );
      const refused = nth(responses, 1);
      expect(refused.error?.message).toContain("Refusing to draw");
      expect(refused.error?.message).toContain("mascot.png");
      // The point of refusing here: the gateway saw no call at all, so the
      // round costs nothing and the earlier result's paths still point at it.
      expect(drawn).toBe(0);
    } finally {
      fake.stop(true);
      rmSync(outputDir, { recursive: true, force: true });
    }
  });
});
