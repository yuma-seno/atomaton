import { describe, expect, test } from "bun:test";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";
import { hermeticEnv } from "../../entrypoints/machinery/testing/harness.ts";
import { buildGhCallRecord, GH_CALLS_FILE_ENV, untrustedCallsFile } from "../../domain/record/gh-calls.ts";

const url = (from: string) => pathToFileURL(join(process.cwd(), from)).href;

/** `slow` makes its `gh` call after `fast` has been called and has returned. */
const SERVER = `
import { buildMcpTools, defineMcpTool, serveMcpServer, z } from ${JSON.stringify(url("src/adapters/mcp/mcp-tool.ts"))};
import { gh } from ${JSON.stringify(url("src/adapters/github/gh.ts"))};

let release;
const fastDone = new Promise((resolve) => (release = resolve));
const tool = (name, handler) => defineMcpTool({ name, description: name, schema: z.object({}), handler });
const { tools, dispatch } = buildMcpTools([
  tool("slow", async () => { await fastDone; gh("pr", "view"); return "ok"; }),
  tool("fast", () => { gh("issue", "view"); release(); return "ok"; }),
  tool("none", () => "ok"),
]);
await serveMcpServer({ name: "fixture", version: "1.0.0", tools, dispatch, log: () => {}, hardening: "exempt" });
`;

async function callTools(file: string, dir: string): Promise<void> {
  writeFileSync(join(dir, "server.ts"), SERVER);
  writeFileSync(join(dir, "gh.ts"), "");
  const client = new Client({ name: "test", version: "1.0.0" });
  const env = { ...hermeticEnv(), ATOMATON_FAKE_GH: join(dir, "gh.ts"), [GH_CALLS_FILE_ENV]: file };
  await client.connect(new StdioClientTransport({ command: process.execPath, args: ["run", join(dir, "server.ts")], env: env as Record<string, string> }));
  const call = (name: string) => client.callTool({ name, arguments: {} });
  await Promise.all([call("slow"), call("fast")]);
  await call("none");
  await call("no-such-tool");
  await client.close();
}

describe("serveMcpServer's record of tool calls", () => {
  test("overlapping calls keep their own gh calls, and a call that made none is counted", async () => {
    const dir = mkdtempSync(join(tmpdir(), "atomaton-tool-calls-"));
    const file = join(dir, "calls.jsonl");
    await callTools(file, dir);
    expect(buildGhCallRecord(readFileSync(file, "utf8").split("\n"), {}, "t").tools).toEqual({
      "fixture/slow": { calls: 1, counts: { "pr view": 1 } },
      "fixture/fast": { calls: 1, counts: { "issue view": 1 } },
      "fixture/none": { calls: 1, counts: {} },
    });
    rmSync(dir, { recursive: true, force: true });
  });

  test("a server that cannot write the job's file records its tool calls in the untrusted one", async () => {
    const dir = mkdtempSync(join(tmpdir(), "atomaton-tool-calls-"));
    const file = join(dir, "calls.jsonl");
    // A directory: every append to it fails, as one to another user's file does.
    mkdirSync(file);
    await callTools(file, dir);
    const untrusted = readFileSync(untrustedCallsFile(file), "utf8").split("\n");
    expect(Object.keys(buildGhCallRecord([], {}, "t", untrusted).tools!).sort()).toEqual(["fixture/fast@untrusted", "fixture/none@untrusted", "fixture/slow@untrusted"]);
    rmSync(dir, { recursive: true, force: true });
  });
});
