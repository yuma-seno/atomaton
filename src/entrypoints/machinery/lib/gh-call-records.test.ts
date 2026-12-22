import { describe, expect, test } from "bun:test";
import { crc32 } from "node:zlib";
import { listGhCallRecords, MAX_DOWNLOADS, MAX_LIST_PAGES, type ArtifactSource } from "./gh-call-records.ts";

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
  const record = { runId: "1", attempt: "1", workflow: "W", job: "a", at: "t", counts: { "pr view": 2 } };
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
    expect(await listGhCallRecords(source, now)).toEqual([record]);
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
    await listGhCallRecords(source, now);
    expect(downloads).toBe(MAX_DOWNLOADS);
    expect(lists).toBeLessThanOrEqual(MAX_LIST_PAGES);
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
    expect(await listGhCallRecords(source, now)).toEqual([]);
    expect(pages).toEqual([1, 2]);
  });
});
