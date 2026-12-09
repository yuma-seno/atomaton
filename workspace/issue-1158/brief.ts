import { decideValidationOutcome } from "/home/runner/work/atomaton/atomaton/src/domain/work/pr-validation.ts";
import { addressed } from "/home/runner/work/atomaton/atomaton/src/domain/work/testing/addressee.ts";
const agents = { reviewerAgent: addressed("reviewer"), engineerAgent: addressed("engineer") };
for (const status of ["queued", "in_progress", "", "waiting"]) {
  const out = decideValidationOutcome({ conclusion: "", ...agents, hold: { kind: "parked" }, ciRunStatus: status });
  const label = status === "" ? "Failing run" : `Run still ${status.replace(/_/g, " ")}`;
  console.log("=== " + JSON.stringify(status));
  console.log(`Atomaton: ${out.summary}\n\n${label}: https://github.com/o/r/actions/runs/48347327371\n`);
}
