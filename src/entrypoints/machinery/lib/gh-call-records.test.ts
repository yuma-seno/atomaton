import { describe, expect, test } from "bun:test";
import { crc32 } from "node:zlib";
import { listGhCallRecords, type ArtifactSource } from "./gh-call-records.ts";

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
  test("downloads only gh-calls-* artifacts and returns their records", async () => {
    const record = { runId: "1", attempt: "1", workflow: "W", job: "a", at: "t", counts: { "pr view": 2 } };
    const downloaded: number[] = [];
    const source: ArtifactSource = {
      async list() {
        return [{ id: 1, name: "gh-calls-a" }, { id: 2, name: "logs" }, { id: 3, name: "gh-calls-broken" }];
      },
      async download(id) {
        downloaded.push(id);
        return id === 1 ? zipOf("gh-calls-a.json", JSON.stringify(record)) : null;
      },
    };
    expect(await listGhCallRecords(source)).toEqual([record]);
    expect(downloaded).toEqual([1, 3]);
  });
});
