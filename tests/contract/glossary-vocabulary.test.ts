/**
 * glossary-vocabulary.test.ts — the three layers that say where a turn went and why
 * are held against each other in one table, and that table lists every word of each.
 *
 * ## The failure this exists for
 *
 * The same fact is spelled three times: `Ending` in the domain, the `atomaton:ended`
 * verb on the comment, and the `TurnEvent` a walk over the thread folds it into. Each
 * layer had its own list and nothing compared them, so they drifted — and the counts
 * written beside them drifted further, a comment reading "eight endings" over a union
 * of ten for as long as nobody counted. A word added to one layer and left out of the
 * table is the same defect arriving the next time.
 *
 * ## What it pins, and what it leaves free
 *
 * The table's ROWS and the count words, not the sentences around them: the
 * explanation of why `spent` and `looped` share a tag may be rewritten by whoever
 * measures something new, and the release that teaches it differently will not fail
 * here. Adding a variant of `Ending` or `TurnEvent` fails to compile until the list
 * below carries it, and then fails to run until `docs/reference/glossary.md` has a row for it.
 */
import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import type { TurnEvent } from "../../src/domain/work/thread.ts";
import type { Ending } from "../../src/domain/work/turn.ts";
import { endedTag } from "../../src/entrypoints/machinery/lib/post-result/ending.ts";

/** Every `Ending`, in the order the type declares them. */
const ENDINGS = [
  "failed",
  "looped",
  "stopped",
  "spent",
  "chain-over",
  "handed-off",
  "parked",
  "awaiting-checks",
  "no-report",
  "finished",
] as const satisfies readonly Ending[];

/** Every `TurnEvent`, in the order the type declares them. */
const EVENTS = ["asked", "handed-off", "waiting", "wrapped-up", "returned"] as const satisfies readonly TurnEvent[];

/**
 * The tag verbs, derived rather than listed: `endedTag` is the one projection from the
 * endings to the words the thread carries, so asking it is asking the layer itself.
 */
const TAGS = [...new Set(ENDINGS.map((ended) => endedTag({ ended })))];

/**
 * The `satisfies` above catches a variant that was RENAMED. These catch one that was
 * ADDED, which is the direction that leaves a word without a row: an unlisted variant
 * makes `Exclude` non-empty, and `true` stops type-checking.
 */
const everyEndingListed: Exclude<Ending, (typeof ENDINGS)[number]> extends never
  ? true
  : ["unlisted Ending — add it here and to the table", Exclude<Ending, (typeof ENDINGS)[number]>] = true;
const everyEventListed: Exclude<TurnEvent, (typeof EVENTS)[number]> extends never
  ? true
  : ["unlisted TurnEvent — add it here and to the table", Exclude<TurnEvent, (typeof EVENTS)[number]>] = true;

const GLOSSARY = readFileSync("docs/reference/glossary.md", "utf8");

/** The table's own rows: the lines of `|` cells inside the correspondence section. */
const ROWS = (
  GLOSSARY.split(/^## /m).find((section) => section.startsWith("Where a turn goes, and why")) ?? ""
)
  .split("\n")
  .filter((line) => line.startsWith("|"));

/**
 * One table column, as the rows wrote it.
 *
 * `| destination | why | Ending | atomaton:ended | TurnEvent |` splits with an empty
 * cell at each edge, so the five columns are 1 to 5.
 */
function column(index: number): string {
  return ROWS.map((line) => line.split("|")[index] ?? "").join("\n");
}

const COUNT_WORDS = [
  "zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve",
];

function countWord(count: number): string {
  return COUNT_WORDS[count] ?? String(count);
}

describe("the correspondence table in docs/reference/glossary.md", () => {
  test("an Ending is on it", () => {
    expect(ROWS.length).toBeGreaterThan(0);
    for (const ending of ENDINGS) expect(column(3)).toContain(`\`${ending}\``);
  });

  test("an atomaton:ended verb is on it", () => {
    for (const tag of TAGS) expect(column(4)).toContain(`\`${tag}\``);
  });

  test("a TurnEvent is on it", () => {
    for (const event of EVENTS) expect(column(5)).toContain(`\`${event}\``);
  });

  test("the counts it states are the layers' own", () => {
    const page = GLOSSARY.toLowerCase();
    expect(page).toContain(`${countWord(ENDINGS.length)} endings`);
    expect(page).toContain(`${countWord(TAGS.length)} \`atomaton:ended\` verbs`);
    expect(page).toContain(`${countWord(EVENTS.length)} \`turnevent\`s`);
  });
});

describe("the four hand- words", () => {
  /**
   * Each is defined by the destination it moves the turn to. That is what tells the
   * four apart: in ordinary language they are one word.
   */
  const DESTINATIONS = ["agent", "machinery", "machine", "person"];

  for (const word of ["handoff", "handed-off", "handover", "handback"]) {
    test(`${word} is defined by a destination`, () => {
      const line = GLOSSARY.split("\n").find((each) => each.startsWith(`- **${word}**`));
      expect(line).toBeDefined();
      expect(DESTINATIONS.some((destination) => line?.includes(destination))).toBe(true);
    });
  }
});
