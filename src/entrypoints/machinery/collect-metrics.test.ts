import { describe, expect, test } from "bun:test";
import { crc32 } from "node:zlib";
import { type ListedArtifact, MAX_LIST_PAGES, type RepoComment } from "../../domain/record/collect.ts";
import { COLLECT_STATE_PATH, ROWS_PATH, callRecordPath, ledgerPath, parseLedger } from "../../domain/record/metric-records.ts";
import { renderTokenLine } from "../../domain/record/token-line.ts";
import { type CollectIo, collect } from "./collect-metrics.ts";
import type { DataChanges } from "./lib/atomaton-data.ts";

/** A STORED zip of one member, as `actions/upload-artifact` leaves one file. */
function zipOf(name: string, content: string): Uint8Array {
  const raw = Buffer.from(content);
  const nameBytes = Buffer.from(name);
  const crc = crc32(raw);
  const local = Buffer.alloc(30);
  local.writeUInt32LE(0x04034b50, 0);
  local.writeUInt16LE(20, 4);
  local.writeUInt32LE(crc, 14);
  local.writeUInt32LE(raw.length, 18);
  local.writeUInt32LE(raw.length, 22);
  local.writeUInt16LE(nameBytes.length, 26);
  const header = Buffer.alloc(46);
  header.writeUInt32LE(0x02014b50, 0);
  header.writeUInt16LE(20, 4);
  header.writeUInt16LE(20, 6);
  header.writeUInt32LE(crc, 16);
  header.writeUInt32LE(raw.length, 20);
  header.writeUInt32LE(raw.length, 24);
  header.writeUInt16LE(nameBytes.length, 28);
  const offset = local.length + nameBytes.length + raw.length;
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);
  eocd.writeUInt16LE(1, 8);
  eocd.writeUInt16LE(1, 10);
  eocd.writeUInt32LE(header.length + nameBytes.length, 12);
  eocd.writeUInt32LE(offset, 16);
  return Buffer.concat([local, nameBytes, raw, header, nameBytes, eocd]);
}

const HOUR = 3_600_000;
const t0 = Date.parse("2026-01-02T12:00:00Z");
const iso = (ms: number) => new Date(ms).toISOString();
const call = { workflow: "Patrol", job: "scan", at: iso(t0 - HOUR), counts: { "pr view": 2 } };
const comment = (id: number): RepoComment => ({
  id,
  body: renderTokenLine({ total: "3", prompt: "2", completion: "1" }),
  issue: 5,
  createdAt: iso(t0 - HOUR),
});
const listed = (runId: number, id: number, at = t0 - HOUR): ListedArtifact => ({ id, name: `gh-calls-${runId}-1-scan`, createdAt: iso(at), runId });

/** The branch as a map of files, and every call the collection made. */
function world(files: Record<string, string>, over: Partial<CollectIo> = {}) {
  const seen = { comments: [] as (string | undefined)[], pages: [] as number[], downloads: [] as number[], commits: [] as DataChanges[], logs: [] as string[], reads: [] as string[][] };
  const io: CollectIo = {
    now: () => t0,
    fetchTip: () => ({ kind: "fetched" }),
    readFiles: (specs) => {
      seen.reads.push([...specs]);
      return { files: Object.entries(files).filter(([path]) => specs.some((s) => path === s || path.startsWith(`${s}/`))).map(([path, content]) => ({ path, content })) };
    },
    comments: (since) => {
      seen.comments.push(since);
      return [];
    },
    listPage: (page) => {
      seen.pages.push(page);
      return { artifacts: [], last: true };
    },
    download: (id) => {
      seen.downloads.push(id);
      return zipOf("gh-calls-scan.json", JSON.stringify(call));
    },
    commit: (changes) => {
      seen.commits.push(changes);
      return undefined;
    },
    log: (m) => seen.logs.push(m),
    ...over,
  };
  return { io, seen };
}

const written = (c: DataChanges | undefined, path: string) => c?.writes?.find((w) => w.path === path)?.content;
const state = (since: string) => ({ [COLLECT_STATE_PATH]: JSON.stringify({ since }) });

describe("a collection", () => {
  test("the first takes the report's cache, reads every comment, and lists back to the cache's six hours", () => {
    const { io, seen } = world(
      {
        [ROWS_PATH]: JSON.stringify({ ghCalls: [{ ...call, runId: "1", attempt: "1", artifactId: 70 }] }),
        [callRecordPath("2-1-scan")]: JSON.stringify(call),
      },
      {
        comments: (since) => {
          seen.comments.push(since);
          return [comment(11)];
        },
        listPage: () => ({ artifacts: [listed(3, 80), listed(4, 90, t0 - 8 * HOUR)], last: true }),
      },
    );
    expect(collect(io)).toBe(0);
    expect(seen.comments).toEqual([undefined]);
    expect(seen.downloads).toEqual([80]);
    const ledger = parseLedger(written(seen.commits[0], ledgerPath("2026-01-02"))!)!;
    expect(Object.keys(ledger.calls).sort()).toEqual(["1-1-scan-a70", "2-1-scan", "3-1-scan"]);
    expect(Object.keys(ledger.tokens)).toEqual(["11"]);
    expect(seen.commits[0]?.deletes).toEqual([callRecordPath("2-1-scan")]);
    expect(JSON.parse(written(seen.commits[0], COLLECT_STATE_PATH)!)).toEqual({ since: iso(t0 - 5 * 60_000) });
  });

  test("a later one reads from since, takes no cache, and does not download what an earlier day holds", () => {
    const yesterday = { tokens: {}, calls: { "3-1-scan": { ...call, runId: "3", attempt: "1" } } };
    const { io, seen } = world(
      { ...state(iso(t0 - HOUR)), [ledgerPath("2026-01-01")]: JSON.stringify(yesterday), [ROWS_PATH]: "{}" },
      { listPage: () => ({ artifacts: [listed(3, 80), listed(5, 95)], last: true }) },
    );
    expect(collect(io)).toBe(0);
    expect(seen.comments).toEqual([iso(t0 - HOUR)]);
    expect(seen.reads.some((specs) => specs.includes(ROWS_PATH))).toBe(false);
    expect(seen.downloads).toEqual([95]);
    expect(written(seen.commits[0], ledgerPath("2026-01-01"))).toBeUndefined();
  });

  test("a first one that does not finish still marks the cache as taken", () => {
    const { io, seen } = world(
      { [ROWS_PATH]: JSON.stringify({ ghCalls: [{ ...call, runId: "1", attempt: "1", artifactId: 70 }] }) },
      {
        comments: () => {
          throw new Error("HTTP 502");
        },
      },
    );
    expect(collect(io)).toBe(0);
    expect(Object.keys(parseLedger(written(seen.commits[0], ledgerPath("2026-01-02"))!)!.calls)).toEqual(["1-1-scan-a70"]);
    expect(JSON.parse(written(seen.commits[0], COLLECT_STATE_PATH)!)).toEqual({});
  });

  test("today's ledger that cannot be read is not written over", () => {
    const { io, seen } = world({ ...state(iso(t0 - HOUR)), [ledgerPath("2026-01-02")]: "{ broken" });
    expect(collect(io)).toBe(1);
    expect(seen.commits).toEqual([]);
  });

  test("an earlier day that cannot be read is passed over", () => {
    const { io, seen } = world({ ...state(iso(t0 - HOUR)), [ledgerPath("2026-01-01")]: "{ broken", [callRecordPath("2-1-scan")]: JSON.stringify(call) });
    expect(collect(io)).toBe(0);
    expect(Object.keys(parseLedger(written(seen.commits[0], ledgerPath("2026-01-02"))!)!.calls)).toEqual(["2-1-scan"]);
  });

  test("comments that could not be read keep since where it was, and what was read is kept", () => {
    const since = iso(t0 - HOUR);
    const { io, seen } = world(
      { ...state(since), [callRecordPath("2-1-scan")]: JSON.stringify(call) },
      {
        comments: () => {
          throw new Error("HTTP 502");
        },
      },
    );
    expect(collect(io)).toBe(0);
    expect(written(seen.commits[0], COLLECT_STATE_PATH)).toBeUndefined();
    expect(written(seen.commits[0], ledgerPath("2026-01-02"))).toContain("2-1-scan");
  });

  test("a listing that does not reach the start keeps since where it was", () => {
    const since = iso(t0 - HOUR);
    const { io, seen } = world(state(since), { listPage: (page) => (seen.pages.push(page), { artifacts: [listed(page, page)], last: false }) });
    expect(collect(io)).toBe(0);
    expect(seen.pages.length).toBe(MAX_LIST_PAGES);
    expect(written(seen.commits[0], COLLECT_STATE_PATH)).toBeUndefined();
  });

  test("an artifact that would not download holds since back to it", () => {
    const { io, seen } = world(state(iso(t0 - HOUR)), {
      listPage: () => ({ artifacts: [listed(3, 80, t0 - 30 * 60_000)], last: true }),
      download: () => null,
    });
    expect(collect(io)).toBe(0);
    expect(JSON.parse(written(seen.commits[0], COLLECT_STATE_PATH)!)).toEqual({ since: iso(t0 - 30 * 60_000) });
  });

  test("an artifact that is not one record is dropped, not kept", () => {
    const { io, seen } = world(state(iso(t0 - HOUR)), {
      listPage: () => ({ artifacts: [listed(3, 80)], last: true }),
      download: () => zipOf("gh-calls-scan.json", "{}"),
    });
    expect(collect(io)).toBe(0);
    expect(written(seen.commits[0], ledgerPath("2026-01-02"))).toBeUndefined();
  });

  test("nothing new still moves since, alone", () => {
    const { io, seen } = world(state(iso(t0 - HOUR)));
    expect(collect(io)).toBe(0);
    expect(seen.commits[0]?.writes?.map((w) => w.path)).toEqual([COLLECT_STATE_PATH]);
    expect(JSON.parse(written(seen.commits[0], COLLECT_STATE_PATH)!)).toEqual({ since: iso(t0 - 5 * 60_000) });
  });

  test("a read that neither finished nor found anything is no commit", () => {
    const { io, seen } = world(state(iso(t0 - HOUR)), {
      comments: () => {
        throw new Error("HTTP 502");
      },
    });
    expect(collect(io)).toBe(0);
    expect(seen.commits).toEqual([]);
  });

  test("today's ledger keeps what it held, and gains what is new", () => {
    const held = { tokens: { "9": { issue: 1, total: "1", prompt: "1", completion: "0", at: iso(t0 - 2 * HOUR) } }, calls: { "1-1-scan": { ...call, runId: "1", attempt: "1" } } };
    const { io, seen } = world({ ...state(iso(t0 - HOUR)), [ledgerPath("2026-01-02")]: JSON.stringify(held), [callRecordPath("2-1-scan")]: JSON.stringify(call) });
    expect(collect(io)).toBe(0);
    const ledger = parseLedger(written(seen.commits[0], ledgerPath("2026-01-02"))!)!;
    expect(Object.keys(ledger.calls).sort()).toEqual(["1-1-scan", "2-1-scan"]);
    expect(Object.keys(ledger.tokens)).toEqual(["9"]);
  });

  test("a first one whose cache cannot be read writes nothing, so the next is the first again", () => {
    const { io, seen } = world(
      { [callRecordPath("2-1-scan")]: JSON.stringify(call) },
      { readFiles: (specs) => (specs.includes(ROWS_PATH) ? { why: "missing blob" } : { files: [] }) },
    );
    expect(collect(io)).toBe(1);
    expect(seen.commits).toEqual([]);
  });

  test("a commit that fails is exit 1", () => {
    const { io } = world({ [callRecordPath("2-1-scan")]: JSON.stringify(call) }, { commit: () => "rejected" });
    expect(collect(io)).toBe(1);
  });

  test("a branch that does not exist yet is an empty one", () => {
    const { io, seen } = world({}, { fetchTip: () => ({ kind: "absent" }), comments: () => [comment(11)] });
    expect(collect(io)).toBe(0);
    expect(seen.reads).toEqual([]);
    expect(written(seen.commits[0], ledgerPath("2026-01-02"))).toContain('"11"');
  });
});
