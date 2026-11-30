import { readFileSync } from "node:fs";
const src = readFileSync("/tmp/atomaton-workspace/orig.ts", "utf8").split("\n");
const body = src.slice(1693, 2542).join("\n");
const strip = (t: string) =>
  t.replace(/\/\*[\s\S]*?\*\//g, " ").split("\n").map((l) => l.replace(/\/\/.*$/, " ")).join("\n");
const s = strip(body);
const used = (b: string, name: string) =>
  new RegExp(`(^|[^\\w$.'"])${name.replace(/\$/g, "\\$")}([^\\w$]|$)`).test(b);
for (const n of ["Workflow", "NormalJob", "TypedOutputsStep", "deadlineStep", "hasTurn", "MACHINERY"]) {
  console.log(n, used(s, n));
}
console.log("body chars", body.length, "stripped", s.length);
