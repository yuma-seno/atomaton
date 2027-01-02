/**
 * Keep every individual MCP tool definition small, including the readonly delegate roster.
 *
 * Antigravity drops the largest tools first when combined definitions exceed its budget,
 * so one bloated tool (`create_root_issue`, `delegate`, `bash`, `publish_draft`) is the
 * first casualty. `tool-definition-size.test.ts` guards the total across all servers;
 * this guards per-tool size and the `delegate_readonly` roster.
 */
import { describe, expect, test } from "bun:test";
import { spawn } from "node:child_process";
import { readdirSync } from "node:fs";
import { join } from "node:path";
import { FAKE_GH_IMPL } from "../../src/entrypoints/machinery/testing/fake-gh-env.ts";
import { hermeticEnv } from "../../src/entrypoints/machinery/testing/harness.ts";

const SERVERS_DIR = "src/entrypoints/tools/mcp";
const SERVERS = readdirSync(SERVERS_DIR)
  .filter((f) => f.endsWith(".ts") && !f.endsWith(".test.ts"))
  .sort();

const SERVER_ARGS: Record<string, string[]> = {
  "delegate.ts": ["--roster", "delegate", "--delegates-dir", "src/content/delegates"],
  "files.ts": ["--mode", "readwrite"],
};

/** Max serialized JSON bytes for any single advertised tool (~800 tokens at 3 bytes/token). */
const MAX_TOOL_JSON_BYTES = 2_400;

interface AdvertisedTool {
  name: string;
  description?: string;
  inputSchema?: unknown;
}

function listTools(server: string, args: string[]): Promise<AdvertisedTool[]> {
  return new Promise((resolve, reject) => {
    const child = spawn("bun", ["run", join(SERVERS_DIR, server), ...args], {
      env: {
        ...hermeticEnv(),
        GITHUB_REPOSITORY: "owner/repo",
        ATOMATON_FAKE_GH: FAKE_GH_IMPL,
        GH_TOKEN: "fake-gh-must-be-used",
        GITHUB_TOKEN: "fake-gh-must-be-used",
      },
    });
    let out = "";
    let err = "";
    const fail = (why: string) => {
      clearTimeout(timer);
      child.kill();
      reject(new Error(`${server}: ${why}\n${err}`));
    };
    const timer = setTimeout(() => fail("no answer to tools/list"), 20_000);
    child.on("exit", (code) => fail(`exited with ${code}`));
    child.stderr.on("data", (d) => (err += d.toString()));
    child.stdout.on("data", (d) => {
      out += d.toString();
      if (!out.includes("\n")) return;
      clearTimeout(timer);
      child.kill();
      resolve(JSON.parse(out.split("\n")[0]!).result.tools);
    });
    child.stdin.write(JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/list", params: {} }) + "\n");
  });
}

describe("individual MCP tool definition size", () => {
  test(
    "no single tool exceeds the per-tool ceiling (including delegate_readonly)",
    async () => {
      const targets: { label: string; server: string; args: string[] }[] = [
        ...SERVERS.map((server) => ({ label: server, server, args: SERVER_ARGS[server] ?? [] })),
        {
          label: "delegate.ts (readonly)",
          server: "delegate.ts",
          args: ["--roster", "delegate_readonly", "--delegates-dir", "src/content/delegates"],
        },
      ];

      const oversized: string[] = [];
      let largest = { label: "", bytes: 0 };

      const results = await Promise.all(
        targets.map(async ({ label, server, args }) => ({ label, tools: await listTools(server, args) })),
      );

      for (const { label, tools } of results) {
        for (const tool of tools) {
          const bytes = Buffer.byteLength(JSON.stringify(tool), "utf8");
          if (bytes > largest.bytes) largest = { label: `${label}:${tool.name}`, bytes };
          if (bytes > MAX_TOOL_JSON_BYTES) oversized.push(`${label}:${tool.name} = ${bytes}B`);
        }
      }

      console.log(`Largest MCP tool: ${largest.label} (${largest.bytes}B, max ${MAX_TOOL_JSON_BYTES}B)`);
      expect(
        oversized,
        `tools exceeded ${MAX_TOOL_JSON_BYTES}B:\n${oversized.join("\n")}`,
      ).toEqual([]);
    },
    30_000,
  );
});
