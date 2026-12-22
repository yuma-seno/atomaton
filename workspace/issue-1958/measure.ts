// usage: bun measure.ts <repo root>  -- counts gh calls per judgment on a fake #5 -> #4 -> #3 tree
import { writeFileSync } from "node:fs";
const root = process.argv[2]!;
const { parentChain, runWithFakeGh } = await import(`${root}/src/entrypoints/machinery/testing/harness.ts`);
const A = `${root}/src/adapters/github`;
const obj = (n: number) => JSON.stringify({ number: n, state: "open", body: "", labels: [], user: { login: "a[bot]", type: "Bot" } });
const rules = [
  ...[5, 4, 3].map((n) => ({ match: [`repos/o/r/issues/${n}/comments`], stdout: "[]" })),
  ...parentChain(5, 4, 3),
  ...[5, 4, 3].flatMap((n) => [
    { match: [`repos/o/r/issues/${n}`, "--jq", "{body"], stdout: JSON.stringify({ body: "", login: "a[bot]", type: "Bot", is_pr: false }) },
    { match: [`repos/o/r/issues/${n}`, "--jq", ".body"], stdout: "" },
    { match: [`repos/o/r/issues/${n}`], stdout: obj(n) },
  ]),
  { match: ["repos/o/r"], stdout: JSON.stringify({ owner: { login: "o", type: "User" } }) },
];
for (const [name, file, fn, call] of [
  ["readStartChain", "start-chain", "readStartChain", `readStartChain("o/r", 5)`],
  ["resolveNotify", "notify", "resolveNotify", `resolveNotify("o/r", 5)`],
  ["resolveWorkspaceScope", "workspace-scope", "resolveWorkspaceScope", `resolveWorkspaceScope("o/r", "issue", 5)`],
] as const) {
  const script = `/tmp/atomaton-workspace/r2/m_${name}.ts`;
  writeFileSync(script, `import { ${fn} } from "${A}/${file}.ts";\n${call};\n`);
  const r = runWithFakeGh(script, [], { rules });
  console.log(name, r.status, r.stderr.split("\n").filter((l: string) => l.includes("[gh-calls]")).join(" "));
}
