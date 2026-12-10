import { shapedThread } from "/home/runner/work/atomaton/atomaton/src/domain/work/thread.ts";
import { readers } from "/home/runner/work/atomaton/atomaton/src/adapters/github/thread.ts";

// A dispatch marker that a run claimed, then a stop receipt posted by the machinery.
const marker = (ask: number, run: number) =>
  `<!-- atomaton:llm-context=exclude -->\n<!-- atomaton:dispatch=engineer -->\n<!-- atomaton:took=${ask} run=${run} -->\nAtomaton: claimed this turn.`;
const stopReceipt = (extra = false) =>
  `<!-- atomaton:llm-context=exclude -->\n<!-- atomaton:stop=requested -->\nAtomaton: stop requested.${extra ? "\n\n<details><summary>the removed comment</summary>\n\n<!-- atomaton:quotes -->\n/stop\n\n</details>" : ""}`;

const entries = (bodies: string[]) => bodies.map((body, i) => ({ body, isHuman: false, quoted: body.includes("atomaton:quotes"), id: i + 1 }));
for (const [label, bodies] of [
  ["claim only", [marker(10, 5)]],
  ["claim + stop receipt", [marker(10, 5), stopReceipt()]],
  ["claim + stop receipt quoting", [marker(10, 5), stopReceipt(true)]],
] as const) {
  const shaped = shapedThread(entries([...bodies]), readers);
  console.log(label, "holder=", shaped.holder, "openClaim=", JSON.stringify(shaped.openClaim), "comments=", shaped.comments.length);
}
