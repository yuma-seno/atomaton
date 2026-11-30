import { atomaRunner } from "/home/runner/work/atomaton/atomaton/src/workflows/atomaton-runner.wac.ts";
type Step = { name?: string; if?: string; run?: string };
function stepsOf(wf: any): Step[] {
  return Object.values(wf.workflow.jobs ?? {}).flatMap((job: any) => job.steps ?? []);
}
const steps = stepsOf(atomaRunner);
const decide = steps.find((s) => s.name === "Decide how this turn ended");
console.log("DECIDE RUN:\n" + decide?.run);
const notice = steps.find((s) => s.name === "Comment on loop limit reached");
console.log("\nNOTICE RUN:\n" + notice?.run);
const summarize = steps.find((s) => (s.run ?? "").includes("summarize_run.ts"));
console.log("\nSUMMARIZE STEP:", JSON.stringify(summarize?.name), "\n" + (summarize?.run ?? "").slice(0, 500));
