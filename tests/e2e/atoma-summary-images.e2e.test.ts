/**
 * The pinned atoma must not send picture bytes in its summarizing request.
 *
 * A conversation of screenshots once made the summary request itself longer than the
 * model's window ("Prompt is too long"), so the run died at the one step that exists to
 * shrink it. atoma v0.12.1 puts `[N image(s)]` there instead. This runs the real binary
 * against a fake ACP agent and reads what it was sent. It needs no credential.
 *
 * An e2e test, not a unit test: only the `atomaton-tools` job installs the CLI
 * (`ATOMA_BIN`), and the `verify` check job does not, so there it would only skip.
 * Skipped when that binary is not the pinned release: the check is about the pin, and
 * an older binary would fail it for a reason this repository cannot change.
 */
import { describe, expect, test } from "bun:test";
import { chmodSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";
import { ATOMA_DEFAULT_VERSION } from "../../src/domain/machinery/atoma-pin.ts";
import { ATOMA_BIN, atomaAvailable } from "./run-atoma.ts";

const version = atomaAvailable ? spawnSync(ATOMA_BIN, ["--version"], { encoding: "utf8" }) : undefined;
const pinned = version?.status === 0 && version.stdout.trim().endsWith(ATOMA_DEFAULT_VERSION.replace(/^v/, ""));

// Replies "Now the tests:" -- ending on a colon makes atoma ask the turn again, and a
// reply reporting more tokens than `context_limit` makes it summarize first.
const FAKE_ACP = `#!/usr/bin/env bun
import { appendFileSync } from "node:fs";
import { createInterface } from "node:readline";
const log = process.env.FAKE_LOG;
const send = (o) => process.stdout.write(JSON.stringify(o) + "\\n");
let n = 0;
createInterface({ input: process.stdin }).on("line", (l) => {
  let m; try { m = JSON.parse(l); } catch { return; }
  appendFileSync(log, JSON.stringify({ method: m.method, params: m.params }) + "\\n");
  if (m.id === undefined || !m.method) return;
  if (m.method === "initialize") return send({ jsonrpc: "2.0", id: m.id, result: { protocolVersion: 1, agentCapabilities: { promptCapabilities: { image: true, embeddedContext: true } }, authMethods: [] } });
  if (m.method === "session/new") return send({ jsonrpc: "2.0", id: m.id, result: { sessionId: "s" + ++n } });
  if (m.method === "session/prompt") {
    send({ jsonrpc: "2.0", method: "session/update", params: { sessionId: m.params.sessionId, update: { sessionUpdate: "agent_message_chunk", content: { type: "text", text: "Now the tests:" } } } });
    return send({ jsonrpc: "2.0", id: m.id, result: { stopReason: "end_turn", usage: { inputTokens: 190000, outputTokens: 5, totalTokens: 190005 } } });
  }
  send({ jsonrpc: "2.0", id: m.id, result: {} });
});
`;

describe("atoma's summarizing request", () => {
  test.skipIf(!pinned)("carries no long run of base64 from the conversation's pictures", () => {
    const dir = mkdtempSync(join(tmpdir(), "atomaton-atoma-summary-"));
    try {
      const fake = join(dir, "fake-acp.ts");
      writeFileSync(fake, FAKE_ACP);
      chmodSync(fake, 0o755);
      const log = join(dir, "log.jsonl");
      writeFileSync(log, "");
      writeFileSync(join(dir, "agent.md"), "---\nname: probe\ndescription: probe\nprovider: claude-code\nmodel: sonnet\ncontext_limit: 1000\nvision: true\n---\nYou are a probe.\n");
      writeFileSync(join(dir, "prompt.txt"), "hello\n");

      const base64 = "A".repeat(20000);
      const messages: unknown[] = [{ role: "user", content: "Issue #1: look at the screenshots" }];
      for (let i = 0; i < 4; i++) {
        messages.push({
          role: "assistant",
          content: null,
          tool_calls: [{ id: `c${i}`, type: "function", function: { name: "read", arguments: JSON.stringify({ path: `${i}.png` }) } }],
        });
        messages.push({
          role: "tool",
          tool_call_id: `c${i}`,
          content: [
            { type: "text", text: `result ${i}` },
            { type: "image", data: base64, mimeType: "image/png" },
          ],
        });
      }
      writeFileSync(join(dir, "in.json"), JSON.stringify({ messages }));

      spawnSync(
        ATOMA_BIN,
        [
          "--no-process-protection", "run", "--agent-def", join(dir, "agent.md"), "--in-session", join(dir, "in.json"),
          "--prompt-file", join(dir, "prompt.txt"), "--out-session", join(dir, "out.json"), "--max-runtime-secs", "60",
        ],
        {
          encoding: "utf8",
          timeout: 90_000,
          env: { PATH: process.env.PATH ?? "", HOME: process.env.HOME ?? dir, ATOMA_CLAUDE_ACP_BIN: fake, FAKE_LOG: log, CLAUDE_CODE_OAUTH_TOKEN: "x" },
        },
      );

      const requests = readFileSync(log, "utf8").split("\n").filter(Boolean).map((l) => JSON.parse(l) as { method: string });
      const prompts = requests.filter((r) => r.method === "session/prompt");
      // Without a summary having been asked for, the check below would pass vacuously.
      expect(requests.filter((r) => r.method === "session/new").length).toBeGreaterThan(1);
      for (const p of prompts) expect(JSON.stringify(p)).not.toMatch(/[A-Za-z0-9+/=]{10000,}/);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
});
