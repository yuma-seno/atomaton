/**
 * gh-call-records.ts — read back the per-job `GhCallRecord`s that `record-gh-calls.ts`
 * leaves as artifacts.
 *
 * Artifacts, not `atomaton-data` commits: a push per job is dozens of pushes a run
 * with conflicts between them, and an artifact upload spends none of the workflow
 * token's API quota. Reading costs one list call per page plus one download per artifact, and every call
 * here spends the quota being measured, so records are kept between reports in `rows.json`.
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
 * The most one report downloads and lists, whatever the window or the run count. What a cap
 * leaves unread is picked up by later reports, except what lies past the last list page.
 */
export const MAX_DOWNLOADS = 150;
export const MAX_LIST_PAGES = 10;

/** A record as kept between reports: the artifact it came from is what stops a second download. */
export type CachedGhCallRecord = GhCallRecord & { artifactId: number };

/** What one report leaves in `rows.json` for the next. */
export interface GhCallCache {
  records: CachedGhCallRecord[];
  /** Listed or listable artifacts are still unread, so the next report must not stop at a cached one. */
  backlog: boolean;
  /** Records older than this (ISO) were past the last list page. */
  missingBefore?: string;
}

/**
 * The cache in the previous `rows.json`. Anything unreadable is an empty cache, which only
 * costs downloading again. Records without an `artifactId` are dropped: keeping them would
 * count them twice once their artifact is downloaded.
 */
export function ghCallCacheFrom(rows: string): GhCallCache {
  try {
    const parsed = JSON.parse(rows) as { ghCalls?: CachedGhCallRecord[]; ghCallsBacklog?: boolean; ghCallsMissingBefore?: string };
    const records = (parsed.ghCalls ?? []).filter((r) => typeof r?.artifactId === "number");
    return { records, backlog: records.length === 0 || parsed.ghCallsBacklog !== false, missingBefore: parsed.ghCallsMissingBefore };
  } catch {
    return { records: [], backlog: true };
  }
}

/** The cache as the `rows.json` fields `ghCallCacheFrom` reads. */
export function ghCallRows(cache: GhCallCache) {
  return { ghCalls: cache.records, ghCallsBacklog: cache.backlog, ghCallsMissingBefore: cache.missingBefore };
}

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

export interface GhCallsRead extends GhCallCache {
  /** What the report has to say about records it does not hold. */
  notices: string[];
}

/**
 * The records of the window the report shows, ending at `now`: the cached ones plus those of
 * artifacts not read before. An artifact that cannot be downloaded is tried again next time.
 * A failing list call keeps the cache, so that one error does not discard what was read.
 */
export async function listGhCallRecords(
  cache: GhCallCache = { records: [], backlog: true },
  source: ArtifactSource = ghArtifacts,
  now: Date = new Date(),
): Promise<GhCallsRead> {
  const since = now.getTime() - GH_CALLS_HOURS_SHOWN * 3_600_000;
  const records = cache.records.filter((r) => Date.parse(r.at) >= since);
  let missingBefore = cache.missingBefore !== undefined && Date.parse(cache.missingBefore) > since ? cache.missingBefore : undefined;
  const notices: string[] = [];

  let listed: Listed;
  try {
    listed = await unreadArtifacts(source, since, new Set(records.map((r) => r.artifactId)), !cache.backlog);
  } catch (error) {
    notices.push(`The artifacts could not be listed, so the newest records may be missing: ${(error as Error).message}`);
    return { records, backlog: true, missingBefore, notices };
  }
  missingBefore = listed.missingBefore ?? missingBefore;

  let unread = Math.max(0, listed.artifacts.length - MAX_DOWNLOADS);
  const dir = mkdtempSync(join(tmpdir(), "gh-calls-"));
  try {
    for (const artifact of listed.artifacts.slice(0, MAX_DOWNLOADS)) {
      const bytes = await source.download(artifact.id);
      if (bytes === null) {
        unread++;
        continue;
      }
      const zip = join(dir, `${artifact.id}.zip`);
      writeFileSync(zip, bytes);
      const read = zipRawEntries(zip);
      if ("why" in read) continue;
      for (const [name, content] of read.entries) {
        if (!name.endsWith(".json")) continue;
        try {
          records.push({ ...(JSON.parse(new TextDecoder().decode(content)) as GhCallRecord), artifactId: artifact.id });
        } catch {
          // A malformed member loses that record only.
        }
      }
    }
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }

  if (unread > 0) notices.push(`${unread} artifacts in the window are not read yet; later reports read them.`);
  if (missingBefore !== undefined) notices.push(`Records before ${missingBefore} may be missing: there were more artifacts than one report lists.`);
  return { records, backlog: unread > 0, missingBefore, notices };
}

interface Listed {
  /** In-window `gh-calls-*` artifacts not in the cache, newest first. */
  artifacts: ArtifactInfo[];
  /** Set when the last list page was reached with the window still going. */
  missingBefore?: string;
}

/**
 * Pages until the window ends. With `stopAtCached` (the previous report left nothing unread)
 * it also ends after the page holding a cached artifact, so a steady state costs one list call.
 * The rest of that page is still looked at: parallel jobs' uploads can appear out of order.
 */
async function unreadArtifacts(source: ArtifactSource, since: number, cached: Set<number>, stopAtCached: boolean): Promise<Listed> {
  const found = new Map<number, ArtifactInfo>();
  const done = (missingBefore?: string): Listed => ({ artifacts: [...found.values()], missingBefore });
  let oldest: string | undefined;
  for (let page = 1; page <= MAX_LIST_PAGES; page++) {
    const artifacts = await source.list(page);
    let sawCached = false;
    for (const a of artifacts) {
      if (Date.parse(a.created_at) < since) return done();
      oldest = a.created_at;
      if (!a.name.startsWith(GH_CALLS_ARTIFACT_PREFIX)) continue;
      if (cached.has(a.id)) sawCached = true;
      else found.set(a.id, a);
    }
    if (artifacts.length < PER_PAGE || (stopAtCached && sawCached)) return done();
  }
  return done(oldest);
}
