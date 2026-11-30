import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ROOT = "/home/runner/work/atomaton/atomaton";
const ORIG = "/tmp/atomaton-workspace/orig.ts";
const src = readFileSync(ORIG, "utf8").split("\n");

const RUNNER = "atomaton-runner.wac.ts";
type Mod = { file: string; ranges: [number, number][]; header: string[] };

const MODS: Mod[] = [
  {
    file: "runner/inputs.ts",
    ranges: [[94, 125]],
    header: ["The runner's inputs, as the descriptions its two triggers declare."],
  },
  {
    file: "runner/paths.ts",
    ranges: [[136, 218], [244, 312], [374, 377], [711, 725]],
    header: [
      "Every path the runner reads or writes.",
      "",
      "Two origins, kept apart. The deployed tree's own paths come from",
      "`domain/machinery/machinery-layout.ts`, the one place that spells them. The rest",
      "-- the machinery copy, the run directory, the tool cache, the credentials file --",
      "are places this job invents for itself, and nobody else reads.",
    ],
  },
  {
    file: "runner/branch.ts",
    ranges: [[314, 373]],
    header: ["The branch this run works on: the workspace restored and the branch resolved."],
  },
  {
    file: "runner/preflight.ts",
    ranges: [[379, 435], [444, 487]],
    header: [
      "What has to hold before the job does anything expensive: the inputs are safe to",
      "splice into shell text, there is a login to mention at the end, and the events",
      "this run works from are on disk.",
    ],
  },
  {
    file: "runner/context.ts",
    ranges: [[489, 578]],
    header: [
      "The session the agent starts from: restored from `atomaton-data`, then rebuilt",
      "from GitHub and annotated with who the run may call and who started it.",
    ],
  },
  {
    file: "runner/prepare.ts",
    ranges: [[220, 242], [580, 609], [611, 630], [632, 663], [665, 705], [707, 707], [709, 709], [727, 768]],
    header: [
      "Everything between a resolved context and the agent starting: the clock, the turn",
      "this run claims, and the one step that is allowed to hold a credential.",
    ],
  },
  {
    file: "runner/run-agent.ts",
    ranges: [[770, 1023]],
    header: [
      "The agent itself: the stop watcher started before it, and the step that runs it",
      "under a budget.",
      "",
      "That step is the one in this job with no token, which is why the steps around it",
      "are shaped the way they are.",
    ],
  },
  {
    file: "runner/report.ts",
    ranges: [[1025, 1441]],
    header: [
      "How the run ends and what it leaves behind: the second turn, the result comment,",
      "the cancelled report, the run's metadata, and the session it saves.",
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

const KEEP: [number, number][] = [[74, 92], [126, 134], [437, 442], [1694, src.length]];

type Target = { file: string; kind: "module" | "runner"; ranges: [number, number][] };
const TARGETS: Target[] = [
  ...MODS.map((m) => ({ file: m.file, kind: "module" as const, ranges: m.ranges })),
  { file: RUNNER, kind: "runner" as const, ranges: KEEP },
];

const declRe = /^(?:export\s+)?(?:const|function|interface|type)\s+([A-Za-z_$][\w$]*)/;
const decls: { name: string; line: number }[] = [];
for (let i = 0; i < src.length; i++) {
  const m = src[i].match(declRe);
  if (m) decls.push({ name: m[1], line: i + 1 });
}
const inRanges = (n: number, rs: [number, number][]) => rs.some(([a, b]) => n >= a && n <= b);
const ownerOf = (name: string) => {
  const d = decls.find((x) => x.name === name);
  return d ? TARGETS.find((t) => inRanges(d.line, t.ranges))?.file : undefined;
};

// Whole-line comments only: a block-comment regex eats the shell globs (`/*`) that
// live inside these files' template literals.
const strip = (t: string) =>
  t
    .split("\n")
    .map((l) => (/^\s*(\/\/|\*|\/\*|\*\/)/.test(l) ? "" : l))
    .join("\n");
const used = (body: string, name: string) =>
  new RegExp(`(?<![\\w$])${name.replace(/\$/g, "\\$")}(?![\\w$])`).test(body);

const bodies = new Map(
  TARGETS.map((t) => [t.file, strip(t.ranges.map(([a, b]) => src.slice(a - 1, b).join("\n")).join("\n"))]),
);

const needs = new Map<string, Map<string, Set<string>>>();
for (const t of TARGETS) {
  const fromModules = new Map<string, Set<string>>();
  for (const d of decls) {
    const own = ownerOf(d.name);
    if (!own || own === t.file) continue;
    if (!used(bodies.get(t.file)!, d.name)) continue;
    const set = fromModules.get(own) ?? new Set<string>();
    set.add(d.name);
    fromModules.set(own, set);
  }
  needs.set(t.file, fromModules);
}

const exported = new Set<string>();
for (const map of needs.values()) for (const names of map.values()) for (const n of names) exported.add(n);

type Entry = { name: string; typeOnly: boolean; text: string };
const imports: { spec: string; entries: Entry[]; typeStmt: boolean }[] = [];
{
  const text = src.join("\n");
  const re = /^import (type )?\{([\s\S]*?)\} from "([^"]+)";$/gm;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    const stmtTypeOnly = !!m[1];
    const entries: Entry[] = m[2]
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean)
      .map((t) => {
        const body = t.replace(/^type\s+/, "");
        return { name: body.split(/\s+as\s+/).pop()!, typeOnly: stmtTypeOnly || /^type\s/.test(t), text: body };
      });
    imports.push({ spec: m[3], entries, typeStmt: /^import type /.test(m[0]) });
  }
}
const bump = (spec: string, module: boolean) =>
  !module ? spec : spec.startsWith("./") ? `../${spec.slice(2)}` : spec.startsWith("../") ? `../${spec}` : spec;

const wrapImport = (kind: string, names: string[], spec: string): string[] => {
  const one = `import ${kind}{ ${names.join(", ")} } from "${spec}";`;
  if (one.length <= 120) return [one];
  return [`import ${kind}{`, ...names.map((n) => `  ${n},`), `} from "${spec}";`];
};

const emitImports = (t: Target): string[] => {
  const body = bodies.get(t.file)!;
  const out: string[] = [];
  for (const imp of imports) {
    const kept = imp.entries.filter((e) => used(body, e.name));
    if (!kept.length) continue;
    const parts = kept.map((e) => (e.typeOnly && !imp.typeStmt ? `type ${e.text}` : e.text));
    out.push(...wrapImport(imp.typeStmt ? "type " : "", parts, bump(imp.spec, t.kind === "module")));
  }
  const local = [...needs.get(t.file)!].sort((a, b) => a[0].localeCompare(b[0]));
  for (const [file, names] of local) {
    if (file === RUNNER) continue;
    const spec = t.kind === "runner" ? `./${file}` : `./${file.replace(/^runner\//, "")}`;
    out.push(...wrapImport("", [...names].sort(), spec));
  }
  return out;
};

mkdirSync(`${ROOT}/src/workflows/runner`, { recursive: true });
const FIXUPS: Record<string, [string, string][]> = {
  "runner/paths.ts": [
    [
      "// Referenced from three separate steps below (prepare/run/dispatch-next);",
      "// Referenced from three separate steps (prepare/run/dispatch-next);",
    ],
  ],
};

for (const mod of MODS) {
  const sections: string[] = [
    ["/**", ...mod.header.map((h) => (h === "" ? " *" : ` * ${h}`)), " */"].join("\n"),
    emitImports({ file: mod.file, kind: "module", ranges: mod.ranges }).join("\n"),
  ];
  for (const [a, b] of mod.ranges) {
    const block: string[] = [];
    for (let i = a; i <= b; i++) {
      const m = src[i - 1].match(/^(const|function|interface|type) ([A-Za-z_$][\w$]*)/);
      block.push(m && exported.has(m[2]) ? `export ${src[i - 1]}` : src[i - 1]);
    }
    sections.push(block.join("\n"));
  }
  let text = sections.filter((x) => x !== "").join("\n\n");
  for (const [from, to] of FIXUPS[mod.file] ?? []) {
    if (!text.includes(from)) throw new Error(`fixup missed in ${mod.file}: ${from}`);
    text = text.replace(from, to);
  }
  writeFileSync(`${ROOT}/src/workflows/${mod.file}`, text + "\n");
  console.log(`wrote ${mod.file}`);
}

{
  const out = emitImports({ file: RUNNER, kind: "runner", ranges: KEEP });
  const sections = [out.join("\n"), ...KEEP.map(([a, b]) => src.slice(a - 1, b).join("\n"))];
  const last = "//      still in flight), dispatch the next agent in the chain (if any)";
  if (!sections[1].includes(last)) throw new Error("runner header fixup missed");
  sections[1] = sections[1].replace(
    last,
    [
      last,
      "//",
      "// The steps themselves live in `runner/`, one module per stage above; this file",
      "// holds the order they run in, and the steps nothing downstream reads.",
    ].join("\n"),
  );
  writeFileSync(`${ROOT}/src/workflows/atomaton-runner.wac.ts`, sections.join("\n\n") + "\n");
  console.log("wrote atomaton-runner.wac.ts");
}

console.log("exported:", [...exported].sort().join(", "));
