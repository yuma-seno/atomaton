/**
 * Scratch observation for issue #776: drive the REAL atoma binary (v0.7.0)
 * against the image server over the mock-LLM harness, script one `generate`
 * call whose gateway answers 401, and print what reached the model.
 *
 * Usage: bun run observe.ts <path-to-image.ts> [label]
 */
import { mkdtempSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { runAtoma } from "/home/runner/work/atomaton/atomaton/tests/e2e/run-atoma.ts";
import { startMockLlmServer } from "/home/runner/work/atomaton/atomaton/tests/e2e/mock-llm-server.ts";

const IMAGE_SCRIPT = process.argv[2];
const LABEL = process.argv[3] ?? "unlabeled";
if (!IMAGE_SCRIPT) {
  console.error("usage: bun run observe.ts <path-to-image.ts> [label]");
  process.exit(2);
}

const mock = startMockLlmServer([
  {
    toolCalls: [{
      id: "call_gen",
      name: "generate",
      arguments: { prompt: "a mascot", name: "mascot-draft" },
    }],
  },
  { content: "Done." },
]);

// The gateway as the field trial saw it: 401, JSON body naming the key's fault.
const gateway = Bun.serve({
  port: 0,
  fetch() {
    return new Response(
      JSON.stringify({
        error: {
          code: "",
          message: "Invalid API key (request id: e2e-observation)",
          type: "orcarouter_api_error",
        },
      }),
      { status: 401 },
    );
  },
});

const dir = mkdtempSync("/tmp/atomaton-workspace/mcpfail-obs-");
writeFileSync(
  join(dir, "agent.md"),
  `---
name: e2e-image-fail
description: observes what a failed generate call returns to the model
model: test-model
provider: openai
mcp_servers: ["image"]
---
You are a test agent.
`,
);
writeFileSync(
  join(dir, "tools.yaml"),
  `image:
  unprefixed: true
  command: bun
  args: ["run", "${IMAGE_SCRIPT}"]
  env:
    ORCAROUTER_API_KEY: "dummy-key-that-the-fake-gateway-refuses"
    ORCAROUTER_BASE_URL: "http://127.0.0.1:${gateway.port}/v1"
    IMAGE_OUTPUT_DIR: "${join(dir, "out")}"
`,
);
writeFileSync(join(dir, "prompt.txt"), "Draw a mascot.");

try {
  const { exitCode, stderr } = await runAtoma({
    agentDefPath: join(dir, "agent.md"),
    toolsFilePath: join(dir, "tools.yaml"),
    promptFilePath: join(dir, "prompt.txt"),
    outSessionPath: join(dir, "session.json"),
    maxIterations: 4,
    env: {
      ATOMA_BIN: "/usr/local/bin/atoma",
      OPENAI_BASE_URL: mock.url,
      OPENAI_API_KEY: "dummy-test-key",
      ATOMA_PROVIDER: "openai",
    },
  });

  const second = mock.requests[1];
  const messages = (second?.messages ?? []) as { role: string; content?: unknown }[];
  console.log(`=== ${LABEL}: exit ${exitCode}, ${mock.requests.length} LLM requests, ${messages.length} messages in the 2nd`);
  for (const m of messages) {
    const content = typeof m.content === "string" ? m.content : JSON.stringify(m.content);
    console.log(`--- [${m.role}] ${(content ?? "").slice(0, 600)}`);
  }
  if (stderr.trim()) console.log(`--- stderr tail:\n${stderr.split("\n").slice(-14).join("\n")}`);
} finally {
  mock.stop();
  gateway.stop(true);
}
