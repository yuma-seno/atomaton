import { readFileSync, writeFileSync } from "node:fs";
import { handProcedureCommands } from "/home/runner/work/atomaton/atomaton/src/entrypoints/machinery/notify-new-release.ts";

const DOC = "/home/runner/work/atomaton/atomaton/docs/runtime/tasks/move-to-a-newer-release.md";
const text = readFileSync(DOC, "utf8");
if (!text.includes("@@PROCEDURE@@")) throw new Error("placeholder is gone");
const fence = ["```bash", ...handProcedureCommands("v0.1.115"), "```"].join("\n");
writeFileSync(DOC, text.replace("@@PROCEDURE@@", fence));
console.log(fence);
