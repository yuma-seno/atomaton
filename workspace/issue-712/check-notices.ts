import { stopRequestedNotice } from "/home/runner/work/atomaton/atomaton/src/entrypoints/machinery/request_stop.ts";
console.log("=== stop receipt, alsoReached [12,13] ===");
console.log(stopRequestedNotice("octocat", true, [12, 13]));
console.log("=== stop receipt, nothing else reached ===");
console.log(stopRequestedNotice("octocat", true, []));
