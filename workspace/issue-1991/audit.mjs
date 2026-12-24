import { readdirSync, readFileSync } from "node:fs";
const dir = process.argv[2];
const fn = /\b(always|cancelled|failure|success)\(\)/;
for (const f of readdirSync(dir).filter((f) => f.endsWith(".yml"))) {
  const jobs = Bun.YAML.parse(readFileSync(`${dir}/${f}`, "utf8")).jobs;
  const needs = (j) => [jobs[j].needs ?? []].flat();
  const anc = (j) => needs(j).flatMap((n) => [n, ...anc(n)]);
  for (const j of Object.keys(jobs)) {
    if (fn.test(String(jobs[j].if ?? ""))) continue;
    const skippable = [...new Set(anc(j))].filter((a) => jobs[a].if !== undefined);
    if (skippable.length) console.log(f, j, "if=", jobs[j].if, "conditional ancestors:", skippable);
  }
}
