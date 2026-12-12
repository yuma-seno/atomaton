import { askStanding, type IdentifiedComment } from "/home/runner/work/atomaton/atomaton/src/domain/work/thread.ts";
import { readers } from "/home/runner/work/atomaton/atomaton/src/adapters/github/thread.ts";
import { SUPERSEDE_TAG } from "/home/runner/work/atomaton/atomaton/src/adapters/github/tags.ts";

const human = (id: number, body: string): IdentifiedComment => ({ id, body, isHuman: true, quoted: false });
const machine = (id: number, body: string): IdentifiedComment => ({ id, body, isHuman: false, quoted: false });

const thread = [human(9, "/reviewer"), human(11, "/engineer")];
console.log("without the record:", askStanding(thread, readers, 9));
const notice = machine(12, ["<!-- atomaton:llm-context=exclude -->", "<!-- " + SUPERSEDE_TAG.write({ supersede: 9 }).slice(5)] + [] .length ? "" : "");
console.log("bare tag text:", SUPERSEDE_TAG.write({ supersede: 9 }));
const withRecord = [...thread, machine(12, ["<!-- atomaton:llm-context=exclude -->", SUPERSEDE_TAG.write({ supersede: 9 }), "@mocha Your `/reviewer` command will never be run; the comment carrying it stays on the thread."].join("\n"))];
console.log("with the bare record (comment still on the page):", askStanding(withRecord, readers, 9));
console.log("record parsed:", JSON.stringify(SUPERSEDE_TAG.readProse(withRecord[2]!.body)));
