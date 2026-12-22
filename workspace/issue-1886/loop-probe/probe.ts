import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { makeConfigDir, runWithFakeGh, scriptPath } from "/home/runner/work/atomaton/atomaton/src/entrypoints/machinery/testing/harness.ts";
import { markerBody, claimOnMarkerBody } from "/home/runner/work/atomaton/atomaton/src/entrypoints/machinery/claim-turn.ts";
const result = (run) => ({ id: run*10, user:{type:"Bot"}, body: "<!-- atomaton:agent=reviewer -->\n<!-- atomaton:changed=no -->\n<!-- atomaton:ended=handed-off answers=1 run="+run+" -->\n<!-- atomaton:next=reviewer -->\n/reviewer" });
const marker = (run) => ({ id: run*10-5, user:{type:"Bot"}, body: claimOnMarkerBody(markerBody("reviewer","pr"), {ask: run*10-5, run}) });
for (const [name, thread] of [["results only", [result(1), result(2), result(3)]], ["with dispatch markers", [result(1), marker(2), result(2), marker(3), result(3)]]]) {
  const dir = makeConfigDir({}); const out = join(dir,"out"); writeFileSync(out,"");
  const r = runWithFakeGh(scriptPath("manage-dispatch-loop.ts"), ["--number","5","--repo","o/r"], { cwd: dir, env: { GITHUB_OUTPUT: out }, rules: [{ match: ["api","issues/5/comments","--paginate"], stdout: JSON.stringify(thread) }] });
  console.log(name, "|", readFileSync(out,"utf8").replace(/\n/g," "), "|", r.stderr.trim());
}
