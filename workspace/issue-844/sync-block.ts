/**
 * sync-block.ts — rewrite the docs page's appendix fence from the one function that
 * defines it. An editor's convenience, not the contract: the contract is
 * tests/contract/manual-update-route.test.ts, which compares the two.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { handProcedureCommands } from "/home/runner/work/atomaton/atomaton/src/entrypoints/machinery/notify-new-release.ts";

const DOC = "/home/runner/work/atomaton/atomaton/docs/runtime/tasks/move-to-a-newer-release.md";
const text = readFileSync(DOC, "utf8");
const at = text.indexOf("## Appendix: by hand");
const before = text.slice(0, at);
const after = text.slice(at);
const match = /```bash\n([\s\S]*?)```/.exec(after);
if (match === null) throw new Error("no bash block in the appendix");
const tag = /^gh release download (v\S+) -R /m.exec(match[1]!)?.[1];
if (tag === undefined) throw new Error("no tag in the block");
const fence = ["```bash", ...handProcedureCommands(tag), "```"].join("\n");
writeFileSync(DOC, before + after.replace(match[0], fence));
console.log(`rewrote the appendix fence for ${tag}`);
