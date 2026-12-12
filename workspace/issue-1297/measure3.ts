function norm(s: string): string { return s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ""); }
function trigrams(s: string): Set<string> {
  const out = new Set<string>();
  for (let i = 0; i + 3 <= s.length; i++) out.add(s.slice(i, i + 3));
  return out;
}
function coverage(part: string, whole: string): number {
  const p = norm(part);
  if (p.length === 0) return 0;
  if (norm(whole).includes(p)) return 1;
  const a = trigrams(p), b = trigrams(norm(whole));
  if (a.size === 0) return 0;
  let hit = 0;
  for (const g of a) if (b.has(g)) hit++;
  return hit / a.size;
}
const REPORT = "Nothing needs changing, for these grounds.\n\n- the call the sentence announced has no work behind it\n- the tree is as it should be";
const cases: Array<[string, string, string]> = [
  ["existing: report then closing line", REPORT, "Done; nothing left to run.", "no"],
  ["#1111 pointer", REPORT, "The report above is the answer; there is nothing further to add.", "no"],
  ["verbatim", REPORT, REPORT, "yes"],
  ["paraphrase latin", "The bug was in the stalled branch of ask-again.ts: it concatenated both messages, so the same answer appeared twice. I fixed it by dropping a second message that only repeats the first, and the tests pass.", "I fixed the double answer. The cause was that ask-again.ts joined both messages in the stalled branch, so the answer showed up twice. The fix drops the second message when it only repeats the first. Tests pass.", "yes"],
  ["superset", "Fixed the double answer by dropping a repeated second message in ask-again.ts.", "Fixed the double answer by dropping a repeated second message in ask-again.ts. Added a unit test and ran the whole suite; it is green.", "yes/keep second"],
  ["distinct", "The tree is clean and the tests pass.", "Also: the changelog entry was missing, so I added it under Unreleased.", "no"],
  ["ja whitespace differs", "原因はask-again.tsのstalled枝で2通を連結していたことでした。重複判定を追加し、テストは全て通りました。", "原因は ask-again.ts の stalled 枝で 2 通を連結していたことです。重複判定を追加し、テストは全て通りました。", "yes"],
  ["adversarial same topic", "Fixed #1297: ask-again.ts dropped a repeated second message, and the tests pass.", "Tests pass; the fix lives in ask-again.ts, and #1297 is what it is for.", "no"],
  ["adversarial short/unrelated", "The check passes from a clean tree.", "The check fails on the same test in a clean tree.", "no"],
  ["restatement plus Done", "Nothing needs changing: the tree already carries the fix, and the tests are green.", "Nothing needs changing: the tree already carries the fix, and the tests are green. Done.", "yes"],
  ["short completion line", "Nothing needs changing: the tree already carries the fix, and the tests are green.", "That report is the deliverable; nothing further is needed.", "no"],
];
for (const [label, first, again, want] of cases) {
  console.log(`${want.padEnd(14)} again⊆first=${coverage(again, first).toFixed(2)}  first⊆again=${coverage(first, again).toFixed(2)}  ${label}`);
}
