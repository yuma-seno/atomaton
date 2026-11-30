import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
const ROOT = "/home/runner/work/atomaton/atomaton";
const P = `${ROOT}/src/workflows/atomaton-runner.wac.ts`;
const SRC = "/tmp/atomaton-workspace/orig.ts";
const src = readFileSync(SRC, "utf8").split("\n");
const line = (n: number) => src[n - 1];

// ---- module line ranges (1-based, inclusive), in source order within each file
type Mod = { file: string; ranges: [number, number][]; header: string[] };
const MODS: Mod[] = [
  {
    file: "runner/inputs.ts",
    ranges: [[94, 125]],
    header: [
      "The runner's workflow inputs, as the descriptions its two triggers declare.",
      "",
      "Here rather than beside the `Workflow` that uses them because the workflow",
      "object itself stays in `atomaton-runner.wac.ts` and this is the only thing the",
      "declaration there is long enough to bury.",
    ],
  },
  {
    file: "runner/paths.ts",
    ranges: [
      [136, 218],
      [244, 312],
      [374, 377],
      [711, 725],
    ],
    header: [
      "Every path the runner writes to, spelled once.",
      "",
      "Runner-local, so they are not in `domain/machinery/machinery-layout.ts`: the",
      "machinery, the run directory, the tool cache and the credentials file are",
      "places this job invents for itself. The paths the deployed tree owns come from",
      "that module and are imported here.",
    ],
  },
  {
    file: "runner/branch.ts",
    ranges: [[314, 373]],
    header: [
      "The branch this run works on: the workspace it restores and the branch it resolves.",
    ],
  },
  {
    file: "runner/preflight.ts",
    ranges: [
      [379, 435],
      [444, 487],
    ],
    header: [
      "What has to be true before the job does anything expensive: the inputs are",
      "safe to splice into shell text, there is a login to mention at the end, and",
      "the events this run works from are on disk.",
    ],
  },
  {
    file: "runner/context.ts",
    ranges: [[489, 578]],
    header: [
      "The session the agent starts from: restored from `atomaton-data`, then rebuilt",
      "from GitHub and annotated with what the run may do and who started it.",
    ],
  },
  {
    file: "runner/prepare.ts",
    ranges: [
      [220, 242],
      [580, 609],
      [611, 630],
      [632, 663],
      [665, 705],
      [707, 707],
      [709, 709],
      [727, 768],
    ],
    header: [
      "Everything between a resolved context and the agent starting: the clock, the",
      "turn this run claims, and the one step that is allowed to hold a credential.",
    ],
  },
  {
    file: "runner/run-agent.ts",
    ranges: [[770, 1023]],
    header: [
      "The agent itself: the stop watcher started before it, and the step that runs",
      "it under a budget.",
      "",
      "The one step in this job with no token, and the reason the steps around it are",
      "shaped the way they are.",
    ],
  },
  {
    file: "runner/report.ts",
    ranges: [[1025, 1441]],
    header: [
      "How the run ends and what it leaves behind: the second turn, the result",
      "comment, the cancelled report, the run's metadata and the session it saves.",
    ],
  },
  {
    file: "runner/loop.ts",
    ranges: [[1443, 1692]],
    header: [
      "What happens after the agent stops: whether the work continues, the label that",
      "says so, and the step that dispatches whoever is next.",
    ],
  },
];

// ---- names declared at top level of the original file, with the module they move to
const declRe = /^(?:export\s+)?(?:const|function|interface|type)\s+([A-Za-z_$][\w$]*)/;
const declLine: { name: string; line: number }[] = [];
for (let i = 0; i < src.length; i++) {
  const m = src[i].match(declRe);
  if (m) declLine.push({ name: m[1], line: i + 1 });
}
const inRange = (n: number, rs: [number, number][]) => rs.some(([a, b]) => n >= a && n <= b);
const owner = new Map<string, string>(); // name -> module file ("" = runner itself)
for (const d of declLine) {
  const mod = MODS.find((m) => inRange(d.line, m.ranges));
  owner.set(d.name, mod ? mod.file : "runner/atomaton-runner.wac.ts");
}

// ---- original import statements: name -> specifier
type Spec = { name: string; typeOnly: boolean; text: string };
type Imp = { text: string; spec: string; entries: Spec[] };
const imports: Imp[] = [];
{
  const text = src.join("\n");
  const re = /^import (type )?\{([\s\S]*?)\} from "([^"]+)";$/gm;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    const stmtTypeOnly = !!m[1];
    const entries = m[2]
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean)
      .map((t) => {
        const typeOnly = stmtTypeOnly || /^type\s/.test(t);
        const body = t.replace(/^type\s+/, "");
        return { name: body.split(/\s+as\s+/).pop()!, typeOnly, text: body };
      });
    imports.push({ text: m[0], spec: m[3], entries });
  }
}

// ---- strip comments so a name mentioned in prose is not read as a use
// Only whole-line comments are dropped. A block-comment regex would eat shell globs
// like `/*` inside the template literals these files are made of.
const strip = (t: string) =>
  t
    .split("\n")
    .map((l) => (/^\s*(\/\/|\*|\/\*|\*\/)/.test(l) ? "" : l))
    .join("\n");

const used = (body: string, name: string) =>
  new RegExp(`(^|[^\\w$.'"])${name.replace(/\$/g, "\\$")}([^\\w$]|$)`).test(body);

const bodyOf = (mod: Mod) =>
  strip(mod.ranges.map(([a, b]) => src.slice(a - 1, b).join("\n")).join("\n"));

const bumps = (spec: string) => (spec.startsWith("./") ? `../${spec.slice(2)}` : spec.startsWith("../") ? `../${spec}` : spec);

for (const mod of MODS) {
  const body = bodyOf(mod);
  const localNames = new Set(
    declLine.filter((d) => inRange(d.line, mod.ranges)).map((d) => d.name),
  );
  // imports from other modules of this split
  const fromModules = new Map<string, Set<string>>();
  for (const [name, own] of owner) {
    if (own === "runner/atomaton-runner.wac.ts" || own === mod.file) continue;
    if (!used(body, name)) continue;
    const f = own.replace(/^runner\//, "");
    const set = fromModules.get(f) ?? new Set<string>();
    set.add(name);
    fromModules.set(f, set);
  }
  // imports from the rest of the tree, one statement per original statement
  const external: { spec: string; text: string }[] = [];
  for (const imp of imports) {
    const kept = imp.entries.filter((e) => used(body, e.name));
    if (kept.length === 0) continue;
    const spec = bumps(imp.spec);
    const single = imp.entries.length === 1;
    const parts = kept.map((e) => (e.typeOnly && !/^import type /.test(imp.text) ? `type ${e.text}` : e.text));
    external.push({ spec, text: `import ${/^import (type )/.test(imp.text) ? "type " : ""}{ ${parts.join(", ")} } from "${spec}";` });
    void single;
  }
  const lines: string[] = [];
  lines.push("/**");
  for (const h of mod.header) lines.push(h === "" ? " *" : ` * ${h}`);
  lines.push(" */");
  for (const [f, names] of [...fromModules].sort((a, b) => a[0].localeCompare(b[0]))) {
    lines.push(`import { ${[...names].sort().join(", ")} } from "./${f}";`);
  }
  for (const e of external.sort((a, b) => a.spec.localeCompare(b.spec))) lines.push(e.text);
  lines.push("");
  for (const [a, b] of mod.ranges) {
    lines.push("");
    lines.push(...src.slice(a - 1, b));
  }
  lines.push("");
  mkdirSync(`${ROOT}/src/workflows/runner`, { recursive: true });
  writeFileSync(`${ROOT}/src/workflows/${mod.file}`, lines.join("\n"));
  console.log(`== ${mod.file}  (${lines.length} lines)`);
  for (const l of lines) if (l.startsWith("import ")) console.log("   " + l);
}

// ---------------------------------------------------------------- runner file
{
  const KEEP: [number, number][] = [
    [74, 93],
    [126, 134],
    [436, 442],
    [1694, src.length],
  ];
  const body = strip(KEEP.map(([a, b]) => src.slice(a - 1, b).join("\n")).join("\n"));
  const localNames = new Set(declLine.filter((d) => inRange(d.line, KEEP)).map((d) => d.name));

  const out: string[] = [];
  for (const imp of imports) {
    const kept = imp.entries.filter((e) => localNames.has(e.name) || used(body, e.name));
    if (kept.length === 0) continue;
    const parts = kept.map((e) => (e.typeOnly && !/^import type /.test(imp.text) ? `type ${e.text}` : e.text));
    out.push(`import ${/^import (type )/.test(imp.text) ? "type " : ""}{ ${parts.join(", ")} } from "${imp.spec}";`);
  }
  const fromModules = new Map<string, Set<string>>();
  for (const [name, own] of owner) {
    if (own === "runner/atomaton-runner.wac.ts" || localNames.has(name)) continue;
    if (!used(body, name)) continue;
    const set = fromModules.get(own) ?? new Set<string>();
    set.add(name);
    fromModules.set(own, set);
  }
  out.push("");
  for (const [f, names] of [...fromModules].sort((a, b) => a[0].localeCompare(b[0]))) {
    out.push(`import { ${[...names].sort().join(", ")} } from "./${f}";`);
  }
  const blocks = KEEP.map(([a, b]) => src.slice(a - 1, b).join("\n"));
  const text = out.join("\n") + "\n" + blocks.join("\n\n") + "\n";
  writeFileSync(P, text);
  console.log(`== runner/atomaton-runner.wac.ts (${text.split("\n").length} lines)`);
  for (const l of out) if (l.startsWith("import ")) console.log("   " + l);
}

// ---------------------------------------------------------------- coverage check
{
  const covered = new Set<number>();
  for (const m of MODS) for (const [a, b] of m.ranges) for (let i = a; i <= b; i++) covered.add(i);
  for (const [a, b] of [[74, 93], [126, 134], [436, 442], [1694, src.length]] as [number, number][])
    for (let i = a; i <= b; i++) covered.add(i);
  const missed = declLine.filter((d) => d.line >= 94 && !covered.has(d.line)).map((d) => `${d.line}:${d.name}`);
  console.log("MISSED DECLS:", missed.length ? missed.join(" ") : "none");
  const uncoveredLines: string[] = [];
  for (let i = 94; i <= src.length; i++) if (!covered.has(i) && src[i - 1].trim() !== "" && i < 1694) uncoveredLines.push(`${i}: ${src[i-1]}`);
  console.log("UNASSIGNED NON-BLANK LINES:", uncoveredLines.length ? "\n" + uncoveredLines.join("\n") : "none");
}
