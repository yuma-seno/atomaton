import { shapedThread } from "/home/runner/work/atomaton/atomaton/src/domain/work/thread.ts";
import { AGENT_TAG, CHANGED_TAG, ENDED_TAG } from "/home/runner/work/atomaton/atomaton/src/adapters/github/tags.ts";
import { turnHeader } from "/home/runner/work/atomaton/atomaton/src/adapters/github/turn-comment.ts";
import { shapeComment, readers } from "/home/runner/work/atomaton/atomaton/src/adapters/github/thread.ts";

const park = {
  id: 23,
  body: [
    AGENT_TAG.write("engineer"),
    CHANGED_TAG.write("yes"),
    ENDED_TAG.write({ verb: "waiting", answers: 21, run: 77 }),
    "held for checks",
  ].join("\n"),
};
const record = [
  ...turnHeader({ ended: "done", audience: "person", answers: 21 }),
  "The required checks on this commit concluded passing.",
  "The turn is a person's: `/<agent>` asks for the next run.",
].join("\n");

const base = [
  { id: 21, body: "<!-- atomaton:dispatch=engineer -->\nAtomaton: `engineer` starting.", user: { type: "Bot" } },
  { id: 22, body: "<!-- atomaton:took=21 run=77 -->", user: { type: "Bot" } },
  { ...park, user: { type: "Bot" } },
];
const recordComment = { id: 24, body: record, user: { type: "Bot" } };
const cmd = { id: 25, body: "/reviewer", user: { type: "User" } };
const remark = { id: 26, body: "Let me think about this one before it merges.", user: { type: "User" } };
const cases: Record<string, unknown[]> = {
  "cmd with record": [...base, recordComment, cmd],
  "cmd without record": [...base, cmd],
  "remark with record": [...base, recordComment, remark],
  "remark without record": [...base, remark],
};
for (const [name, comments] of Object.entries(cases)) {
  const raw = (comments as any[]).map((c) => ({ id: c.id, ...shapeComment(c as any) }));
  const shaped = shapedThread(raw, readers);
  const listed = raw.find((c) => c.id === (name.startsWith("cmd") ? 25 : 26));
  console.log(name, JSON.stringify({ holder: shaped.holder, removed: !shaped.comments.includes(listed!) , events: shaped.events}));
}
