// Reproduce konban PR #119's thread as it stood at the engineer run's
// post-result-comment step, and ask the same handbackStands question.
import { shapeComment, readers } from "/home/runner/work/atomaton/atomaton/src/adapters/github/thread.ts";
import { handbackStands, type HandoverAnchor } from "/home/runner/work/atomaton/atomaton/src/domain/work/handback.ts";
import type { IdentifiedComment } from "/home/runner/work/atomaton/atomaton/src/domain/work/thread.ts";

const bodies: { id: number; body: string }[] = [
  { id: 7629655933, body: "<!-- atomaton:llm-context=exclude -->\n<!-- atomaton:dispatch=reviewer -->\nAtomaton: `reviewer` starting on this pull request.\n<!-- atomaton:took=7629655933 run=48841491624 -->" },
  { id: 7629744292, body: "<!-- atomaton:agent=reviewer -->\n<!-- atomaton:changed=no -->\n<!-- atomaton:ended=handoff answers=7629655933 run=48841491624 -->\n<!-- atomaton:next=engineer -->\n/engineer\n\nfix the doc" },
  { id: 7629764188, body: "<!-- atomaton:llm-context=exclude -->\n<!-- atomaton:dispatch=engineer -->\nAtomaton: `engineer` starting on this pull request." },
  { id: 7629795543, body: "<!-- atomaton:llm-context=exclude -->\n<!-- atomaton:took=7629744292 run=48842232973 -->\nAtomaton: claimed this turn." },
];

const comments: IdentifiedComment[] = bodies.map((b) => {
  const shaped = shapeComment({ id: b.id, body: b.body, user: { type: "Bot" }, author_association: "CONTRIBUTOR" } as never);
  return { id: b.id, ...shaped } as IdentifiedComment;
});

// newest turn event as the canonical fold computes it
import { newestEventEntry } from "/home/runner/work/atomaton/atomaton/src/domain/work/thread.ts";
const newestEntry = newestEventEntry(comments, readers);
console.log("newest turn event:", newestEntry?.id);

const standing = {
  readable: true as const,
  nodeClosed: false,
  checks: undefined,
  comments,
  readers,
  newestTurnEvent: newestEntry === undefined ? undefined : { id: newestEntry.id, event: "asked" as const },
};

const anchor: HandoverAnchor = { newest: 7629744292, ask: 7629744292, run: 48842232973 };
console.log("post-result-comment anchor:", JSON.stringify(anchor));
console.log("verdict:", JSON.stringify(handbackStands({ standing: standing as never, checksScope: "none", anchor })));

// The expiry's waiver anchor with no ask (not-armed, ASK empty): anchor = newest event
const expiryAnchor: HandoverAnchor = { newest: newestEntry?.id };
console.log("expiry waiver anchor:", JSON.stringify(expiryAnchor));
console.log("expiry verdict:", JSON.stringify(handbackStands({ standing: standing as never, checksScope: "none", anchor: expiryAnchor })));
