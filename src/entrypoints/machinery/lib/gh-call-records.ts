/**
 * gh-call-records.ts — read back the per-job `GhCallRecord`s that `record-gh-calls.ts`
 * leaves as artifacts.
 *
 * Artifacts, not `atomaton-data` commits: a push per job is dozens of pushes a run
 * with conflicts between them, and an artifact upload spends none of the workflow
 * token's API quota. Reading costs one list call plus one download per artifact.
 */
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { ghBytes, ghPaginated } from "../../../adapters/github/gh.ts";
import type { GhCallRecord } from "../../../domain/delivery/api-usage.ts";
import { zipRawEntries } from "./zip-read.ts";

export const GH_CALLS_ARTIFACT_PREFIX = "gh-calls-";

export interface ArtifactSource {
  list(): Promise<{ id: number; name: string }[]>;
  download(id: number): Promise<Uint8Array | null>;
}

const ghArtifacts: ArtifactSource = {
  async list() {
    return ghPaginated<{ id: number; name: string }>(
      "api",
      "repos/{owner}/{repo}/actions/artifacts?per_page=100",
      "--jq",
      "[.artifacts[] | select(.expired | not) | {id, name}]",
    );
  },
  async download(id) {
    const { code, bytes } = ghBytes("api", `repos/{owner}/{repo}/actions/artifacts/${id}/zip`);
    return code === 0 ? bytes : null;
  },
};

/** Every `gh-calls-*` artifact's records. An artifact that cannot be read is skipped. */
export async function listGhCallRecords(source: ArtifactSource = ghArtifacts): Promise<GhCallRecord[]> {
  const records: GhCallRecord[] = [];
  const dir = mkdtempSync(join(tmpdir(), "gh-calls-"));
  try {
    for (const artifact of await source.list()) {
      if (!artifact.name.startsWith(GH_CALLS_ARTIFACT_PREFIX)) continue;
      const bytes = await source.download(artifact.id);
      if (bytes === null) continue;
      const zip = join(dir, `${artifact.id}.zip`);
      writeFileSync(zip, bytes);
      const read = zipRawEntries(zip);
      if ("why" in read) continue;
      for (const [name, content] of read.entries) {
        if (!name.endsWith(".json")) continue;
        try {
          records.push(JSON.parse(new TextDecoder().decode(content)) as GhCallRecord);
        } catch {
          // A malformed member loses that record only.
        }
      }
    }
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
  return records;
}
