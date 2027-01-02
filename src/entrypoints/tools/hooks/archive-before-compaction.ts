#!/usr/bin/env -S bun --config=/dev/null --no-env-file
/**
 * archive-before-compaction.ts — the machinery's `before_compaction` hook: copy the
 * session that is about to be replaced onto the `atomaton-data` branch, before atoma
 * overwrites it with its compacted form.
 *
 * Declared file-wide in `tools.watch` (see `defaults.yaml`), so every server's tools
 * file carries it and the hook fires once per compaction, whoever's tool grew the
 * session. See `domain/machinery/tools-file.ts` for how the file-wide block reaches
 * the core's reserved `hooks` key.
 *
 * ## What it receives (stdin JSON, from atoma)
 *
 * `{"agent", "session_path", "prompt_tokens", "context_limit"}`. The session path is
 * the one atoma is about to overwrite, and the runner has ALREADY saved this run's
 * state to atomaton-data through `save-agent-session` — but that save happened at the
 * last turn boundary, not now: the messages this hook sees on disk are the ones that
 * would otherwise be lost, which is exactly the point of archiving them.
 *
 * ## What it answers
 *
 * `{"archived": true}` on stdout when the copy was made; `{"archived": false}`
 * otherwise. Every failure path answers `false` and exits 0 — the hook is
 * fail-open by contract (see `infra/hooks.rs`), because refusing to proceed cannot
 * un-fill the model's window, and the only thing a failure costs is the archive,
 * which the log already records.
 *
 * ## Why it only copies to disk
 *
 * atoma starts a hook with its own environment, which holds no token (credentials
 * arrive in a file it deletes), and the checkout persisted none. So the copy is left
 * beside the session (`compactionArchiveDir`), and `save-agent-session`, the step
 * after the agent that does hold a token, puts it on `atomaton-data`. A job that dies
 * before that step loses the copy, as it loses the session itself.
 */
import { copyFileSync, existsSync, mkdirSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { compactionArchiveDir } from "../../machinery/lib/atomaton-data.ts";

interface CompactionPayload {
  agent?: string;
  session_path?: string;
  prompt_tokens?: number;
  context_limit?: number;
}

async function readStdin(): Promise<string> {
  const chunks: Buffer[] = [];
  for await (const chunk of Bun.stdin.stream()) chunks.push(chunk as Buffer);
  return Buffer.concat(chunks).toString("utf8");
}

async function main(): Promise<void> {
  let payload: CompactionPayload;
  try {
    payload = JSON.parse(await readStdin()) as CompactionPayload;
  } catch {
    console.error("archive-before-compaction: stdin was not JSON; nothing archived");
    console.log(JSON.stringify({ archived: false }));
    return;
  }

  const path = payload.session_path ?? "";
  if (!path || !existsSync(path)) {
    console.error(`archive-before-compaction: no session at ${path || "(no path given)"}; nothing archived`);
    console.log(JSON.stringify({ archived: false }));
    return;
  }

  try {
    const dir = compactionArchiveDir(path);
    mkdirSync(dir, { recursive: true });
    const target = join(dir, `${String(readdirSync(dir).length + 1).padStart(4, "0")}.json`);
    copyFileSync(path, target);
    console.error(`archive-before-compaction: session kept for archiving at ${target}`);
    console.log(JSON.stringify({ archived: true }));
  } catch (error) {
    console.error(`archive-before-compaction: could not keep a copy: ${(error as Error).message}`);
    console.log(JSON.stringify({ archived: false }));
  }
}

await main();
