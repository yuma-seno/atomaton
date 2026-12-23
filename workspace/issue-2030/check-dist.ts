import { readdirSync, readFileSync } from "node:fs";
const root = process.cwd();
const { workflowLoadProblems } = await import(`${root}/src/domain/delivery/workflow-load.ts`);
for (const dir of ["dist/.github/workflows", ".github/workflows"]) {
  const names = readdirSync(dir).filter((n) => /\.ya?ml$/.test(n));
  console.log(dir, names.length, workflowLoadProblems(names.map((n) => ({ path: `.github/workflows/${n}`, content: readFileSync(`${dir}/${n}`, "utf8") }))));
}
