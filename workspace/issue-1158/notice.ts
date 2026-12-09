import { checksWaitExpiredNotice } from "/home/runner/work/atomaton/atomaton/src/entrypoints/machinery/expire-checks-wait.ts";

for (const state of [
  { id: "48347327371", read: true, status: "queued", conclusion: "", why: "" },
  { id: "48347327371", read: true, status: "in_progress", conclusion: "", why: "" },
  { id: "48347327371", read: true, status: "completed", conclusion: "success", why: "" },
  { id: "48347327371", read: false, status: "", conclusion: "", why: "HTTP 403: Resource not accessible by integration" },
  undefined,
]) {
  console.log("=== " + JSON.stringify(state));
  console.log(
    checksWaitExpiredNotice({ notify: "yuma-seno", why: "no-conclusion", number: 116, repo: "o/hisho", head: "091969c", ciRun: state }),
  );
  console.log();
}
console.log("=== not-armed");
console.log(checksWaitExpiredNotice({ notify: "yuma-seno", why: "not-armed", number: 116, repo: "o/hisho", head: "091969c" }));
