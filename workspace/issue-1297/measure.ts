// Scratch: measure candidate duplicate metrics before choosing one.
function norm(s: string): string {
  return s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
}

function grams(s: string, n: number): Map<string, number> {
  const m = new Map<string, number>();
  for (let i = 0; i + n <= s.length; i++) {
    const g = s.slice(i, i + n);
    m.set(g, (m.get(g) ?? 0) + 1);
  }
  return m;
}

/** How much of `a` is already in `b`, 0..1. */
function coverage(a: string, b: string, n: number): number {
  const na = norm(a);
  const nb = norm(b);
  if (na.length === 0) return 1;
  if (nb.includes(na)) return 1;
  const ga = grams(na, n);
  const gb = grams(nb, n);
  let total = 0;
  let hit = 0;
  for (const [g, c] of ga) {
    total += c;
    hit += Math.min(c, gb.get(g) ?? 0);
  }
  return total === 0 ? 1 : hit / total;
}

const REPORT = "Nothing needs changing, for these grounds.\n\n- the call the sentence announced has no work behind it\n- the tree is as it should be";
const OK = "Done; nothing left to run.";
const POINTER = "The report above is the answer; there is nothing further to add.";

const cases: Array<[string, string, string, string]> = [
  ["existing test: report then closing line", REPORT, OK, "MUST NOT dedup"],
  ["#1111: report then pointer", REPORT, POINTER, "MUST NOT dedup"],
  ["verbatim restatement", REPORT, REPORT, "MUST dedup"],
  [
    "paraphrased restatement (Latin)",
    "The bug was in the stalled branch of ask-again.ts: it concatenated both messages, so the same answer appeared twice. I fixed it by dropping a second message that only repeats the first, and the tests pass.",
    "I fixed the double answer. The cause was that ask-again.ts joined both messages in the stalled branch, so the answer showed up twice. The fix drops the second message when it only repeats the first. Tests pass.",
    "MUST dedup",
  ],
  [
    "superset: second repeats the first and adds a line",
    "Fixed the double answer by dropping a repeated second message in ask-again.ts.",
    "Fixed the double answer by dropping a repeated second message in ask-again.ts. Added a unit test and ran the whole suite; it is green.",
    "MUST dedup (keep second)",
  ],
  [
    "different content: report then a new finding",
    "The tree is clean and the tests pass.",
    "Also: the changelog entry was missing, so I added it under Unreleased.",
    "MUST NOT dedup",
  ],
  [
    "Japanese verbatim restatement",
    "原因はask-again.tsのstalled枝で2通を連結していたことでした。重複判定を追加し、テストは全て通りました。",
    "原因はask-again.tsのstalled枝で2通を連結していたことでした。重複判定を追加し、テストは全て通りました。",
    "MUST dedup",
  ],
  [
    "Japanese restatement, whitespace differs",
    "原因はask-again.tsのstalled枝で2通を連結していたことでした。重複判定を追加し、テストは全て通りました。",
    "原因は ask-again.ts の stalled 枝で 2 通を連結していたことです。重複判定を追加し、テストは全て通りました。",
    "MUST dedup",
  ],
  [
    "Japanese different content",
    "原因はask-again.tsのstalled枝で2通を連結していたことでした。",
    "あわせてCHANGELOGの未リリース欄に追記しました。",
    "MUST NOT dedup",
  ],
];

for (const [label, first, again, want] of cases) {
  const rows = [3, 4].map(
    (n) =>
      `n=${n} again⊆first=${coverage(again, first, n).toFixed(2)} first⊆again=${coverage(first, again, n).toFixed(2)}`,
  );
  console.log(`${want}\n  ${label}\n  ${rows.join("  |  ")}`);
}
