/**
 * A TrueType font that covers exactly the characters it is given, so a test
 * decides what "no font draws this" means instead of the machine it runs on.
 * Every covered character is a triangle and `.notdef` is a square. Generated
 * rather than committed: a binary fixture cannot be reviewed.
 */
const u16 = (...values: number[]): Buffer => {
  const buffer = Buffer.alloc(values.length * 2);
  values.forEach((v, i) => buffer.writeUInt16BE(v & 0xffff, i * 2));
  return buffer;
};
const u32 = (...values: number[]): Buffer => {
  const buffer = Buffer.alloc(values.length * 4);
  values.forEach((v, i) => buffer.writeUInt32BE(v >>> 0, i * 4));
  return buffer;
};

/** A one-contour glyph of on-curve points, padded to four bytes. */
function glyph(points: [number, number][]): Buffer {
  const xs = points.map(([x]) => x);
  const ys = points.map(([, y]) => y);
  const deltas = (values: number[]) => values.map((v, i) => v - (values[i - 1] ?? 0));
  const body = Buffer.concat([
    u16(1, Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)),
    u16(points.length - 1, 0),
    Buffer.from(points.map(() => 1)),
    u16(...deltas(xs)),
    u16(...deltas(ys)),
  ]);
  return Buffer.concat([body, Buffer.alloc((4 - (body.length % 4)) % 4)]);
}

export function boxFont(covered: string): Buffer {
  const codePoints = [...new Set([...covered].map((c) => c.codePointAt(0)!))].sort((a, b) => a - b);
  const notdef = glyph([
    [100, 0],
    [100, 700],
    [800, 700],
    [800, 0],
  ]);
  const triangle = glyph([
    [100, 0],
    [450, 700],
    [800, 0],
  ]);
  const family = Buffer.from("Box", "utf16le").swap16();
  const os2 = Buffer.alloc(96);
  os2.writeUInt16BE(4, 0);
  os2.writeUInt16BE(400, 4);
  os2.writeUInt16BE(5, 6);
  const post = Buffer.alloc(32);
  post.writeUInt32BE(0x00030000, 0);
  const tables: Record<string, Buffer> = {
    "OS/2": os2,
    cmap: Buffer.concat([
      u16(0, 1, 3, 10),
      u32(12),
      u16(12, 0),
      u32(16 + codePoints.length * 12, 0, codePoints.length),
      ...codePoints.map((cp) => u32(cp, cp, 1)),
    ]),
    glyf: Buffer.concat([notdef, triangle]),
    head: Buffer.concat([
      u32(0x00010000, 0x00010000, 0, 0x5f0f3cf5),
      u16(0, 1000),
      u32(0, 0, 0, 0),
      u16(0, 0, 1000, 1000, 0, 8, 2, 0, 0),
    ]),
    hhea: Buffer.concat([u32(0x00010000), u16(800, -200, 0, 1000, 0, 0, 1000, 1, 0, 0, 0, 0, 0, 0, 0, 2)]),
    hmtx: u16(1000, 100, 1000, 100),
    loca: u16(0, notdef.length / 2, (notdef.length + triangle.length) / 2),
    maxp: Buffer.concat([u32(0x00010000), u16(2, 4, 1, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0)]),
    name: Buffer.concat([u16(0, 1, 18, 3, 1, 0x409, 1, family.length, 0), family]),
    post,
  };
  const names = Object.keys(tables).sort();
  const directory: Buffer[] = [u32(0x00010000), u16(names.length, 0, 0, 0)];
  const data: Buffer[] = [];
  let offset = 12 + names.length * 16;
  for (const name of names) {
    const table = tables[name]!;
    const padded = Buffer.concat([table, Buffer.alloc((4 - (table.length % 4)) % 4)]);
    directory.push(Buffer.from(name.padEnd(4)), u32(0, offset, table.length));
    data.push(padded);
    offset += padded.length;
  }
  return Buffer.concat([...directory, ...data]);
}
