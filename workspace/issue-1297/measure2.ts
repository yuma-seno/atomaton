function norm(s: string): string { return s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ""); }
function grams(s: string, n: number): Map<string, number> {
  const m = new Map<string, number>();
  for (let i = 0; i + n <= s.length; i++) { const g = s.slice(i, i + n); m.set(g, (m.get(g) ?? 0) + 1); }
  return m;
}
function coverage(a: string, b: string, n: number): number {
  const na = norm(a), nb = norm(b);
  if (na.length === 0) return 1;
  if (nb.includes(na)) return 1;
  const ga = grams(na, n), gb = grams(nb, n);
  let total = 0, hit = 0;
  for (const [g, c] of ga) { total += c; hit += Math.min(c, gb.get(g) ?? 0); }
  return total === 0 ? 1 : hit / total;
}
const pairs: Array<[string, string, string]> = [
  ["ADVERSARIAL same-topic, different content (english)",
   "Fixed #1297: ask-again.ts dropped a repeated second message, and the tests pass.",
   "Tests pass; the fix lives in ask-again.ts, and #1297 is what it is for."],
  ["ADVERSARIAL short first, unrelated second",
   "The check passes from a clean tree.",
   "The check fails on the same test in a clean tree."],
  ["echo with a markdown wrapper",
   "## What I found\n\n- the stalled branch joined both messages\n- the second was a repeat of the first",
   "## What I found\n\n- the stalled branch joined both messages\n- the second was a repeat of the first\n"],
  ["restatement plus a trailing Done line",
   "Nothing needs changing: the tree already carries the fix, and the tests are green.",
   "Nothing needs changing: the tree already carries the fix, and the tests are green. Done."],
  ["report then a short completion line (the note's new instruction)",
   "Nothing needs changing: the tree already carries the fix, and the tests are green.",
   "That report is the deliverable; nothing further is needed."],
];
for (const [label, first, again] of pairs) {
  console.log(`${label}\n  again⊆first=${coverage(again, first, 3).toFixed(2)} first⊆again=${coverage(first, again, 3).toFixed(2)}`);
}
