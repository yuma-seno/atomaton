/**
 * gh-call-records.ts — read back the per-job `GhCallRecord`s that `record-gh-calls.ts`
 * leaves as artifacts.
 *
 * Artifacts, not `atomaton-data` commits: a push per job is dozens of pushes a run
 * with conflicts between them, and an artifact upload spends none of the workflow
 * token's API quota. Reading costs one list call per page plus one download per artifact, so it stops at
 * the oldest window the report shows: every call here spends the quota being measured.
 */
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { ghBytes, ghJson } from "../../../adapters/github/gh.ts";
import type { GhCallRecord } from "../../../domain/delivery/api-usage.ts";
import { GH_CALLS_HOURS_SHOWN } from "../../../domain/record/gh-calls.ts";
import { zipRawEntries } from "./zip-read.ts";

export const GH_CALLS_ARTIFACT_PREFIX = "gh-calls-";

export interface ArtifactInfo {
  id: number;
  name: string;
  created_at: string;
}

const PER_PAGE = 100;

/**
 * One report downloads at most this many artifacts and lists at most this many pages, so
 * it spends at most `MAX_DOWNLOADS + MAX_LIST_PAGES` calls whatever the window or the run
 * count. Past the cap the oldest records of the window are missing, which the newest-first
 * tables (last hour, latest runs) do not show.
 */
export const MAX_DOWNLOADS = 40;
export const MAX_LIST_PAGES = 2;

export interface ArtifactSource {
  /** One page, newest first (GitHub's order); an empty or short page is the last. */
  list(page: number): Promise<ArtifactInfo[]>;
  download(id: number): Promise<Uint8Array | null>;
}

const ghArtifacts: ArtifactSource = {
  async list(page) {
    return (
      ghJson<ArtifactInfo[]>(
        "api",
        `repos/{owner}/{repo}/actions/artifacts?per_page=${PER_PAGE}&page=${page}`,
        "--jq",
        "[.artifacts[] | select(.expired | not) | {id, name, created_at}]",
      ) ?? []
    );
  },
  async download(id) {
    const { code, bytes } = ghBytes("api", `repos/{owner}/{repo}/actions/artifacts/${id}/zip`);
    return code === 0 ? bytes : null;
  },
};

/**
 * The `gh-calls-*` artifacts' records from the window the report shows, ending at `now`.
 * An artifact that cannot be read is skipped. Older artifacts are never downloaded, and
 * paging stops at the first one, because the list is newest first.
 */
export async function listGhCallRecords(source: ArtifactSource = ghArtifacts, now: Date = new Date()): Promise<GhCallRecord[]> {
  const since = now.getTime() - GH_CALLS_HOURS_SHOWN * 3_600_000;
  const records: GhCallRecord[] = [];
  const dir = mkdtempSync(join(tmpdir(), "gh-calls-"));
  try {
    for (const artifact of await recentArtifacts(source, since)) {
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

/**
 * The newest in-window `gh-calls-*` artifacts, at most `MAX_DOWNLOADS`, paging at most
 * `MAX_LIST_PAGES` times. The caps are what bound one report's calls: without them the
 * count grows with the window and with how many runs there were in it.
 */
async function recentArtifacts(source: ArtifactSource, since: number): Promise<ArtifactInfo[]> {
  const found: ArtifactInfo[] = [];
  for (let page = 1; page <= MAX_LIST_PAGES; page++) {
    const artifacts = await source.list(page);
    for (const a of artifacts) {
      if (Date.parse(a.created_at) < since) return found;
      if (!a.name.startsWith(GH_CALLS_ARTIFACT_PREFIX)) continue;
      found.push(a);
      if (found.length >= MAX_DOWNLOADS) return found;
    }
    if (artifacts.length < PER_PAGE) return found;
  }
  return found;
}
