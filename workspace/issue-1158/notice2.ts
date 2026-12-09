import { checksWaitExpiredNotice } from "/home/runner/work/atomaton/atomaton/src/entrypoints/machinery/expire-checks-wait.ts";
import { noConclusionLead } from "/home/runner/work/atomaton/atomaton/src/domain/work/pr-validation.ts";
for (const state of [
  { id: "4242", read: true, status: "completed", conclusion: "success", why: "" },
  { id: "4242", read: true, status: "completed", conclusion: "", why: "" },
  { id: "4242", read: true, status: "queued", conclusion: "", why: "" },
]) {
  const body = checksWaitExpiredNotice({ notify: "p", why: "no-conclusion", number: 7, repo: "o/r", ciRun: state });
  console.log(body.split("\n").filter((l) => l.includes("GitHub now") || l.includes("had the run")).join("\n"));
}
for (const s of ["", "completed", "queued", "in_progress"]) console.log(JSON.stringify(s), "→", noConclusionLead(s).split(" This validation")[0]);
