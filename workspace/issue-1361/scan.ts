import { readdirSync, readFileSync } from "node:fs";
import { workflowExpressionProblems } from "/home/runner/work/atomaton/atomaton/src/domain/delivery/workflow-expressions.ts";
for (const dir of ["dist/.github/workflows", ".github/workflows"]) {
  let n = 0;
  for (const name of readdirSync(dir).filter((f) => f.endsWith(".yml"))) {
    const problems = workflowExpressionProblems(`${dir}/${name}`, readFileSync(`${dir}/${name}`, "utf8"));
    for (const p of problems) { n += 1; console.log(p); }
  }
  console.log(`${dir}: ${n} finding(s)`);
}
