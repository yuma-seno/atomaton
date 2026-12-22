import { describe, expect, test } from "bun:test";
import { crc32 } from "node:zlib";
import { ghCallCacheFrom, ghCallRows, listGhCallRecords, MAX_DOWNLOADS, MAX_LIST_PAGES, type ArtifactSource } from "./gh-call-records.ts";

/** A STORED zip of one member. */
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

describe("listGhCallRecords", () => {
  const now = new Date("2026-01-01T12:00:00Z");
  const record = { runId: "1", attempt: "1", workflow: "W", job: "a", at: "2026-01-01T11:00:00Z", counts: { "pr view": 2 } };
  test("downloads only recent gh-calls-* artifacts and never the old ones", async () => {
    const downloaded: number[] = [];
    const source: ArtifactSource = {
      async list(page) {
        return page === 1
          ? [
              { id: 1, name: "gh-calls-a", created_at: "2026-01-01T11:00:00Z" },
              { id: 2, name: "logs", created_at: "2026-01-01T11:00:00Z" },
              { id: 3, name: "gh-calls-broken", created_at: "2026-01-01T10:00:00Z" },
              { id: 4, name: "gh-calls-old", created_at: "2025-12-01T00:00:00Z" },
              { id: 5, name: "gh-calls-older", created_at: "2025-11-01T00:00:00Z" },
            ]
          : [];
      },
      async download(id) {
        downloaded.push(id);
        return id === 1 ? zipOf("gh-calls-a.json", JSON.stringify(record)) : null;
      },
    };
    expect((await listGhCallRecords(undefined, source, now)).records).toEqual([{ ...record, artifactId: 1 }]);
    expect(downloaded).toEqual([1, 3]);
  });
  test("calls per report stay under a constant however many artifacts the window holds", async () => {
    let lists = 0;
    let downloads = 0;
    const source: ArtifactSource = {
      async list(page) {
        lists++;
        return Array.from({ length: 100 }, (_, i) => ({
          id: page * 1000 + i,
          name: "gh-calls-x",
          created_at: "2026-01-01T11:00:00Z",
        }));
      },
      async download() {
        downloads++;
        return null;
      },
    };
    await listGhCallRecords(undefined, source, now);
    expect(downloads).toBe(MAX_DOWNLOADS);
    expect(lists).toBe(MAX_LIST_PAGES);
  });
  test("stops paging at the first page that reaches past the window", async () => {
    const pages: number[] = [];
    const source: ArtifactSource = {
      async list(page) {
        pages.push(page);
        return Array.from({ length: 100 }, (_, i) => ({
          id: page * 1000 + i,
          name: "logs",
          created_at: page === 1 ? "2026-01-01T11:00:00Z" : "2025-12-01T00:00:00Z",
        }));
      },
      async download() {
        throw new Error("no download expected");
      },
    };
    expect((await listGhCallRecords(undefined, source, now)).records).toEqual([]);
    expect(pages).toEqual([1, 2]);
  });

  /** `count` artifacts, newest (highest id) first, one record each. */
  function fakeArtifacts(count: number) {
    const downloaded: number[] = [];
    const pages: number[] = [];
    const state = { count };
    const source: ArtifactSource = {
      async list(page) {
        pages.push(page);
        const ids = Array.from({ length: state.count }, (_, i) => state.count - i).slice((page - 1) * 100, page * 100);
        return ids.map((id) => ({ id, name: "gh-calls-x", created_at: "2026-01-01T11:00:00Z" }));
      },
      async download(id) {
        downloaded.push(id);
        return zipOf("gh-calls-x.json", JSON.stringify(record));
      },
    };
    return { source, state, downloaded, pages };
  }
  /** The next report's cache, through the `rows.json` text. */
  const kept = (read: Parameters<typeof ghCallRows>[0]) => ghCallCacheFrom(JSON.stringify(ghCallRows(read)));

  test("every record of a window over the cap arrives across reports, and none is downloaded twice", async () => {
    const total = MAX_DOWNLOADS + 90;
    const { source, state, downloaded, pages } = fakeArtifacts(total);
    let read = await listGhCallRecords(undefined, source, now);
    expect(read.records).toHaveLength(MAX_DOWNLOADS);
    expect(read.notices).toEqual(["90 artifacts in the window are not read yet; later reports read them."]);
    read = await listGhCallRecords(kept(read), source, now);
    expect(read.records).toHaveLength(total);
    expect(read.backlog).toBe(false);
    expect(read.notices).toEqual([]);

    state.count = total + 7;
    pages.length = 0;
    read = await listGhCallRecords(kept(read), source, now);
    expect(read.records).toHaveLength(total + 7);
    expect(pages).toEqual([1]);
    expect(downloaded).toHaveLength(total + 7);
    expect(new Set(downloaded).size).toBe(total + 7);
  });
  test("says so when the window holds more artifacts than one report lists", async () => {
    const { source } = fakeArtifacts(MAX_LIST_PAGES * 100 + 1);
    const read = await listGhCallRecords(undefined, source, now);
    expect(read.missingBefore).toBe("2026-01-01T11:00:00Z");
    expect(read.notices.join()).toContain("may be missing");
  });
  test("drops cached records that left the window, and keeps the rest when listing fails", async () => {
    const source: ArtifactSource = {
      async list() {
        throw new Error("rate limited");
      },
      async download() {
        return null;
      },
    };
    const fresh = { ...record, artifactId: 2 };
    const old = { ...record, at: "2026-01-01T01:00:00Z", artifactId: 1 };
    const read = await listGhCallRecords({ records: [old, fresh], backlog: false }, source, now);
    expect(read.records).toEqual([fresh]);
    expect(read.backlog).toBe(true);
  });
  test("an unreadable rows.json or records without an artifact id are an empty cache", () => {
    for (const rows of ["", "not json", JSON.stringify({ ghCalls: [record] })]) {
      expect(ghCallCacheFrom(rows)).toMatchObject({ records: [], backlog: true });
    }
  });
});
