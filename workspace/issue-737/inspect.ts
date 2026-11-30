import { atomaRunner } from "/home/runner/work/atomaton/atomaton/src/workflows/atomaton-runner.wac.ts";
import { atomaValidatePr } from "/home/runner/work/atomaton/atomaton/src/workflows/atomaton-validate-pr.wac.ts";

type Step = { name?: string; if?: string; run?: string; id?: string };
function stepsOf(wf: any): Step[] {
  const jobs = wf.workflow.jobs ?? {};
  return Object.values(jobs).flatMap((job: any) => job.steps ?? []);
}
const steps = stepsOf(atomaRunner);
console.log("step count", steps.length);
for (const s of steps) {
  const n = s.name ?? "";
  if (/label|summarize|Decide how this turn ended|Report a cancelled run|Write the turn's ending|Comment on loop limit/.test(n)) {
    console.log("---", JSON.stringify(n));
    console.log("if:", JSON.stringify(s.if));
    console.log("run:", JSON.stringify((s.run ?? "").slice(0, 300)));
  }
}
const vp = stepsOf(atomaValidatePr).filter((s) => (s.run ?? "").includes("dispatch_agent"));
for (const s of vp) {
  console.log("=== validate dispatch step", JSON.stringify(s.name), "run:", JSON.stringify((s.run ?? "").slice(0, 400)));
}
