import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
const files = [];
(function walk(dir) {
  for (const e of readdirSync(dir)) {
    const p = join(dir, e);
    let s; try { s = statSync(p); } catch { continue; }
    if (s.isDirectory()) { if (!p.includes("node_modules")) walk(p); }
    else if (p.endsWith(".ts") && !p.endsWith(".test.ts")) files.push(p);
  }
})("src");
const hits = [];
for (const f of files) {
  const lines = readFileSync(f, "utf8").split("\n");
  for (let i = 0; i < lines.length; i++) {
    const idx = lines[i].indexOf("throw new Error(");
    if (idx === -1) continue;
    const open = idx + "throw new Error(".length - 1;
    let depth = 1, k = i;
    while (k < lines.length) {
      const text = lines[k].slice(k === i ? open + 1 : 0);
      for (const ch of text) {
        if (ch === "(") depth++;
        else if (ch === ")") { depth--; if (depth === 0) break; }
      }
      if (depth <= 0) break; k++;
    }
    const cap = lines.slice(i, Math.min(k + 2, lines.length)).join(" ").replace(/\s+/g, " ");
    if (cap.includes("stderr") || cap.includes("stdout")) {
      hits.push(`${f}:${i + 1} :: ${cap.slice(0, 170)}`);
    }
    i = k;
  }
}
console.log(hits.join("\n"));
console.log("TOTAL(streams):", hits.length);
const couldNot = hits.filter(h => /could not /i.test(h) && /\.code\b|h\.code|stderr \|\|/.test(h) && /stderr/.test(h));
console.log("TOTAL(throw shape 'could not' + both-streams):");
console.log(couldNot.join("\n"));
