import { readFileSync } from "node:fs";
const P = "/home/runner/work/atomaton/atomaton/src/workflows/atomaton-runner.wac.ts";
const lines = readFileSync(P, "utf8").split("\n");

// find top-level statement starts
type St = { name: string; decl: number; start: number; end: number };
const sts: St[] = [];
const declRe = /^(?:export\s+)?(?:const|function|interface|type)\s+([A-Za-z_$][\w$]*)/;
for (let i = 0; i < lines.length; i++) {
  const m = lines[i].match(declRe);
  if (!m) continue;
  // must be column 0
  // compute end: track balance from decl line
  let depth = 0, j = i, ended = false;
  for (; j < lines.length; j++) {
    const t = lines[j];
    for (let k = 0; k < t.length; k++) {
      const c = t[k];
      if (c === "{" || c === "(" || c === "[") depth++;
      else if (c === "}" || c === ")" || c === "]") depth--;
    }
    if (depth <= 0 && (t.trimEnd().endsWith(";") || t.trimEnd().endsWith("}"))) { ended = true; break; }
  }
  // leading comment block
  let s = i;
  while (s - 1 > 0) {
    const prev = lines[s - 1].trim();
    if (prev.startsWith("/**") || prev.startsWith("//") || prev.startsWith("*") || prev === "*/") s--;
    else break;
  }
  sts.push({ name: m[1], decl: i + 1, start: s + 1, end: j + 1 });
  i = j;
}

const names = new Set(sts.map((x) => x.name));
const declByName = new Map(sts.map((x) => [x.name, x]));

for (const st of sts) {
  const body = lines.slice(st.decl - 1, st.end).join("\n");
  const used = new Set<string>();
  for (const n of names) {
    if (n === st.name) continue;
    if (new RegExp(`(^|[^\\w$.])${n}([^\\w$]|$)`).test(body)) used.add(n);
  }
  console.log(`${st.start}-${st.end} ${st.name} <- ${[...used].join(", ")}`);
}
// also print gaps (lines not covered by any statement)
let prev = 0;
const covered = new Set<number>();
for (const st of sts) for (let i = st.start; i <= st.end; i++) covered.add(i);
const gaps: string[] = [];
let gapStart = 0;
for (let i = 1; i <= lines.length; i++) {
  if (!covered.has(i)) { if (!gapStart) gapStart = i; }
  else if (gapStart) { gaps.push(`${gapStart}-${i - 1}`); gapStart = 0; }
}
if (gapStart) gaps.push(`${gapStart}-${lines.length}`);
console.log("\nGAPS:", gaps.join(" "));
