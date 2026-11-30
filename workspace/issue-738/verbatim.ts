import { readFileSync } from "node:fs";

const ROOT = "/home/runner/work/atomaton/atomaton";
const orig = readFileSync("/tmp/atomaton-workspace/orig.ts", "utf8").split("\n");

const MAP: Record<string, [number, number][]> = {
  "src/workflows/runner/inputs.ts": [[94, 125]],
  "src/workflows/runner/paths.ts": [[136, 218], [244, 312], [374, 377], [711, 725]],
  "src/workflows/runner/branch.ts": [[314, 373]],
  "src/workflows/runner/preflight.ts": [[379, 435], [444, 487]],
  "src/workflows/runner/context.ts": [[489, 578]],
  "src/workflows/runner/prepare.ts": [
    [220, 242], [580, 609], [611, 630], [632, 663], [665, 705], [707, 707], [709, 709], [727, 768],
  ],
  "src/workflows/runner/run-agent.ts": [[770, 1023]],
  "src/workflows/runner/report.ts": [[1025, 1441]],
  "src/workflows/runner/loop.ts": [[1443, 1692]],
};

let bad = 0;
for (const [file, ranges] of Object.entries(MAP)) {
  const text = readFileSync(`${ROOT}/${file}`, "utf8");
  const lines = text.split("\n");
  // the header is the leading block comment; imports follow it
  const firstBody = lines.findIndex((l, i) => i > 0 && !l.startsWith("import ") && l === "");
  void firstBody;
  // body = everything after the last import line
  let last = 0;
  lines.forEach((l, i) => {
    if (l.startsWith("import ")) last = i;
  });
  const body = lines.slice(last + 1).filter((l, i, a) => !(i === 0 && l === "") && !(i === a.length - 1 && l === ""));
  const expected = ranges.map(([a, b]) => orig.slice(a - 1, b)).reduce<string[]>((acc, r, i) => (i === 0 ? r : [...acc, "", ...r]), []);
  // the generated body strips the blank separator line the generator only adds between ranges
  const norm = (ls: string[]) => ls.map((l) => l.replace(/^export /, ""));
  const got = norm(body);
  const want = norm(expected);
  // drop empty lines that the generator owns (between ranges) on both sides
  const dense = (ls: string[]) => ls.filter((l) => l.trim() !== "");
  const same = dense(got).length === dense(want).length && dense(got).every((l, i) => l === dense(want)[i]);
  console.log(`${same ? "OK  " : "DIFF"} ${file}: body=${body.length} expected=${expected.length}`);
  if (!same) {
    bad++;
    const a = dense(got);
    const b = dense(want);
    for (let i = 0; i < Math.max(a.length, b.length); i++) {
      if (a[i] !== b[i]) {
        console.log(`  first difference at dense line ${i}:\n   got: ${JSON.stringify(a[i])}\n  want: ${JSON.stringify(b[i])}`);
        break;
      }
    }
  }
}

// the runner file: its kept ranges
{
  const lines = readFileSync(`${ROOT}/src/workflows/atomaton-runner.wac.ts`, "utf8").split("\n");
  let last = 0;
  lines.forEach((l, i) => {
    if (l.startsWith("import ")) last = i;
  });
  const body = lines.slice(last + 1).join("\n");
  const kept = [[74, 92], [126, 134], [437, 442], [1694, orig.length]] as [number, number][];
  const expected = kept.map(([a, b]) => orig.slice(a - 1, b).join("\n")).join("\n\n");
  const same = body.trim() === expected.trim();
  console.log(`${same ? "OK  " : "DIFF"} src/workflows/atomaton-runner.wac.ts body (${body.length} chars)`);
  if (!same) {
    bad++;
    const a = body.trim().split("\n");
    const b = expected.trim().split("\n");
    for (let i = 0; i < Math.max(a.length, b.length); i++) {
      if (a[i] !== b[i]) {
        console.log(`  first difference at line ${i}:\n   got: ${JSON.stringify(a[i])}\n  want: ${JSON.stringify(b[i])}`);
        break;
      }
    }
  }
}
console.log(bad === 0 ? "VERBATIM: all bodies match the original line ranges" : `VERBATIM: ${bad} file(s) differ`);
