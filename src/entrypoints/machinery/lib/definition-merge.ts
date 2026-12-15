/**
 * definition-merge.ts — the three-way merge of a release's definition files, as a
 * pure function.
 *
 * An update brings a new release while this tree holds its own edits to the
 * definitions — the config, the agent definitions, the skills, the prompt template.
 * Taking the release means reconciling the two against the release the tree came
 * from:
 *
 *     base   = the files of the release this tree came from
 *     ours   = the definitions this tree holds now
 *     theirs = the files of the release being taken
 *
 * `lib/update-apply.ts` overwrites rather than merging, which is right for the
 * machinery it writes and wrong for the definitions: an overwrite cannot tell this
 * project's words from the release's. So the definitions are merged instead, and this
 * module is that merge — three content maps in, one answer out, nothing read and
 * nothing written. It is deliberately not part of the apply step (whose own test holds
 * that module to copying): where the answer lands in a tree, and what the caller does
 * with a conflict, is the caller's.
 *
 * ## A conflict is the output, not a refusal
 *
 * Where the two sides disagree about the same lines there is no answer this function
 * can give that is not one of them winning silently, and picking a winner is how a
 * customization disappears without a trace. The file therefore comes out with git's
 * own markers around the disagreement:
 *
 *     <<<<<<< ours
 *     this tree's lines
 *     =======
 *     the release's lines
 *     >>>>>>> theirs
 *
 * `lib/conflict-markers.ts` reads a tree for exactly that pair of ends, so a file this
 * writes is a file its check reports: the conflicted path is committed as it stands,
 * its path goes on the list, and someone resolves it. The labels are not decoration —
 * `ours` says which side of the markers the tree's words are on, and a helper writing
 * its own labels would leave the two readers disagreeing about the same file.
 *
 * ## Determinism
 *
 * The same three maps give the same bytes, whatever order they were built in. Paths
 * are walked in sorted order, and the line alignment is a longest-common-subsequence
 * walk with a fixed tie-break rather than a heuristic that could land two ways on one
 * input. Nothing here reads a clock, a filesystem or a locale.
 *
 * ## What this deliberately does not decide
 *
 * Which paths are definitions at all. That boundary — `isMachineryCodePath`, the
 * release manifest, what a release ships at all — belongs to the caller, and a path
 * outside the boundary is a path this function must never see. It merges the maps it
 * is handed, and every path in them is a path it merges.
 *
 * Text only, for the same reason: a release excludes binary definitions, so a NUL
 * byte here would be merged as though it were a line. A binary or non-text path is the
 * caller's to keep out.
 */

/** One region of `base` that a variant replaces, in line coordinates. */
interface Hunk {
  /** First base line of the region. `start === end` is a pure insertion. */
  readonly start: number;
  /** One past the last base line of the region. */
  readonly end: number;
  /** The variant's lines standing in its place, each keeping its own terminator. */
  readonly lines: readonly string[];
}

/** The three markers, in the shapes `lib/conflict-markers.ts` looks for. */
const CONFLICT_START = "<<<<<<< ours\n";
const CONFLICT_MIDDLE = "=======\n";
const CONFLICT_END = ">>>>>>> theirs\n";

/**
 * How many cells the alignment table may hold before it falls back to one big region.
 *
 * The table is one `number` per pair of lines, and a definition file is hundreds of
 * lines: the products that occur are thousands of cells, not millions. The bound is
 * what keeps a pathological pair from spending a run's memory on a merge it would
 * report as a conflict anyway — past it the whole differing middle becomes one region,
 * which is the conflict the caller sees, not a wrong answer that looks clean.
 */
const MAX_ALIGNMENT_CELLS = 4_000_000;

/** The lines of `text`, each keeping its own terminator. Joined, they are `text`. */
function splitLines(text: string): string[] {
  const lines: string[] = [];
  let at = 0;
  while (at < text.length) {
    const newline = text.indexOf("\n", at);
    if (newline === -1) {
      lines.push(text.slice(at));
      break;
    }
    lines.push(text.slice(at, newline + 1));
    at = newline + 1;
  }
  return lines;
}

/**
 * The longest common subsequence of the two line runs, as matched index pairs.
 *
 * A plain table walked back with a fixed tie-break — on a tie, advance the base — so
 * the same two runs always line up the same way. Returned with a trailing
 * `[base.length, variant.length]` sentinel by the caller, which is what makes the run
 * after the last match fall out of the same loop.
 */
function lcsPairs(base: readonly string[], variant: readonly string[]): Array<[number, number]> {
  const width = variant.length + 1;
  const table = new Int32Array((base.length + 1) * width);
  const cell = (i: number, j: number): number => table[i * width + j] ?? 0;

  for (let i = base.length - 1; i >= 0; i -= 1) {
    for (let j = variant.length - 1; j >= 0; j -= 1) {
      table[i * width + j] =
        base[i] === variant[j] ? cell(i + 1, j + 1) + 1 : Math.max(cell(i + 1, j), cell(i, j + 1));
    }
  }

  const pairs: Array<[number, number]> = [];
  let i = 0;
  let j = 0;
  while (i < base.length && j < variant.length) {
    if (base[i] === variant[j]) {
      pairs.push([i, j]);
      i += 1;
      j += 1;
    } else if (cell(i + 1, j) >= cell(i, j + 1)) {
      i += 1;
    } else {
      j += 1;
    }
  }
  return pairs;
}

/**
 * Every region `variant` changes, in base line coordinates, in order.
 *
 * Matching ends are trimmed first, which is what keeps an edit in the middle of a long
 * file from being diffed against the whole of it.
 */
function diffLines(base: readonly string[], variant: readonly string[]): Hunk[] {
  let prefix = 0;
  while (prefix < base.length && prefix < variant.length && base[prefix] === variant[prefix]) prefix += 1;

  let suffix = 0;
  while (
    suffix < base.length - prefix &&
    suffix < variant.length - prefix &&
    base[base.length - 1 - suffix] === variant[variant.length - 1 - suffix]
  ) {
    suffix += 1;
  }

  const before = base.slice(prefix, base.length - suffix);
  const after = variant.slice(prefix, variant.length - suffix);
  if (before.length === 0 && after.length === 0) return [];
  if (before.length * after.length > MAX_ALIGNMENT_CELLS) {
    return [{ start: prefix, end: base.length - suffix, lines: after }];
  }

  const hunks: Hunk[] = [];
  let baseAt = 0;
  let variantAt = 0;
  for (const [b, v] of [...lcsPairs(before, after), [before.length, after.length] as [number, number]]) {
    if (b > baseAt || v > variantAt) {
      hunks.push({ start: prefix + baseAt, end: prefix + b, lines: after.slice(variantAt, v) });
    }
    baseAt = b + 1;
    variantAt = v + 1;
  }
  return hunks;
}

/** One side's change, as the walk over both sides' changes sees it. */
interface Edit {
  readonly side: "ours" | "theirs";
  readonly hunk: Hunk;
}

/**
 * Whether `hunk` is part of the disagreement the region `[start, end)` stands for.
 *
 * An edit beginning inside the region is: the two sides wrote to the same base lines.
 * An edit covering exactly the region is too, and that clause is the one case a region
 * with no base lines can be shared — two insertions at the same point.
 *
 * An insertion at the region's *first* line is deliberately not: it carries no base
 * line of its own, so an insertion at position `p` and a rewrite beginning at `p` are
 * separate intents, and both survive if the insertion is written first. The order the
 * walk takes is what makes that safe (see [`mergeText`]), and it is the difference from
 * `git merge-file`, which widens the region and marks that pair: keeping both edits
 * costs the resolver nothing, and marking them costs a hand-resolution per file.
 */
function joins(start: number, end: number, hunk: Hunk): boolean {
  return hunk.start < end || (hunk.start === start && hunk.end === end);
}

/**
 * One side's lines over base `[start, end)`, given the hunks of that side inside it.
 *
 * Lines a side did not change are the base's own, which is why this reads `base`
 * rather than the variant: over the region, the two are the same text.
 */
function sideRegion(
  start: number,
  end: number,
  hunks: readonly Hunk[],
  base: readonly string[],
): string[] {
  const lines: string[] = [];
  let cursor = start;
  for (const hunk of hunks) {
    lines.push(...base.slice(cursor, hunk.start), ...hunk.lines);
    cursor = hunk.end;
  }
  lines.push(...base.slice(cursor, end));
  return lines;
}

/** `lines`, with a terminator after the last one if it had none. */
function pushTerminated(into: string[], lines: readonly string[]): void {
  into.push(...lines);
  const last = lines.at(-1);
  // A side whose last line carries no terminator would run into the marker below it.
  if (last !== undefined && !last.endsWith("\n")) into.push("\n");
}

/** One conflict hunk: both sides between the markers, verbatim. */
function pushConflict(into: string[], ours: readonly string[], theirs: readonly string[]): void {
  into.push(CONFLICT_START);
  pushTerminated(into, ours);
  into.push(CONFLICT_MIDDLE);
  pushTerminated(into, theirs);
  into.push(CONFLICT_END);
}

/** A disagreement that is not about lines: one side of a whole file, or neither. */
function conflictText(ours: string | undefined, theirs: string | undefined): string {
  const lines: string[] = [];
  pushConflict(
    lines,
    ours === undefined ? [] : splitLines(ours),
    theirs === undefined ? [] : splitLines(theirs),
  );
  return lines.join("");
}

/** What merging one file's three contents gave. */
interface MergedText {
  readonly text: string;
  /** Whether `text` carries conflict markers: the two sides disagreed about a line. */
  readonly conflicted: boolean;
}

/**
 * Three-way merge of one text, line by line.
 *
 * The two change lists against `base` are walked as ONE list in base order — sorted by
 * where each edit begins, then by where it ends. Two things follow from that order
 * rather than from a special case, and both of them are the point:
 *
 *  - An edit that begins where another begins reads the same whichever side it is on,
 *    so an insertion lands before the change that starts at the same line and the two
 *    are written in that order (the insertion's line, then the changed lines). That is
 *    where this differs from `git merge-file`: see [`joins`].
 *  - The next region can only begin at or after the end of the one before it. Every
 *    edit beginning inside a region joined it, so the walk never steps back over a line
 *    it has already written — the property a hand-stitched cursor has to be trusted to
 *    keep, and did not.
 *
 * A region only one side changed takes that side. A region both sides changed takes
 * theirs, if the two arrived at the same words — not a disagreement, however different
 * the routes were. Anything else is a conflict over the span both touched; splitting it
 * would invent an answer.
 */
function mergeText(base: readonly string[], ours: readonly string[], theirs: readonly string[]): MergedText {
  const edits: Edit[] = [
    ...diffLines(base, ours).map((hunk): Edit => ({ side: "ours", hunk })),
    ...diffLines(base, theirs).map((hunk): Edit => ({ side: "theirs", hunk })),
  ];
  // Equal starts and equal ends are two insertions at one point: the side is the last
  // tie-break, so the order is total and the walk cannot depend on the input order.
  edits.sort(
    (a, b) => a.hunk.start - b.hunk.start || a.hunk.end - b.hunk.end || (a.side === "ours" ? -1 : 1),
  );

  const out: string[] = [];
  let cursor = 0;
  let conflicted = false;
  let at = 0;

  while (at < edits.length) {
    const first = edits[at];
    if (first === undefined) break;
    const fromOurs: Hunk[] = [];
    const fromTheirs: Hunk[] = [];
    let start = first.hunk.start;
    let end = first.hunk.end;

    const take = (edit: Edit): void => {
      (edit.side === "ours" ? fromOurs : fromTheirs).push(edit.hunk);
      start = Math.min(start, edit.hunk.start);
      end = Math.max(end, edit.hunk.end);
      at += 1;
    };

    take(first);
    while (at < edits.length) {
      const next = edits[at];
      if (next === undefined || !joins(start, end, next.hunk)) break;
      take(next);
    }

    out.push(...base.slice(cursor, start));
    const oursSide = fromOurs.length === 0 ? [] : sideRegion(start, end, fromOurs, base);
    const theirsSide = fromTheirs.length === 0 ? [] : sideRegion(start, end, fromTheirs, base);
    if (fromTheirs.length === 0) {
      out.push(...oursSide);
    } else if (fromOurs.length === 0) {
      out.push(...theirsSide);
    } else if (oursSide.join("") === theirsSide.join("")) {
      out.push(...oursSide);
    } else {
      conflicted = true;
      pushConflict(out, oursSide, theirsSide);
    }
    cursor = end;
  }

  out.push(...base.slice(cursor));
  return { text: out.join(""), conflicted };
}

/** The answer a three-way merge of the definition maps gives. */
export interface MergedDefinitions {
  /**
   * The paths to write, with the bytes to write there.
   *
   * An unchanged path is absent: the tree this answers about already holds `ours`, so a
   * path with nothing new is not something a caller has to act on. The one exception is
   * a conflicted path, which is always here — the caller must write the markers out
   * even in the corner where the tree's own copy happened to hold the same bytes.
   */
  readonly files: ReadonlyMap<string, string>;
  /** Paths `ours` holds and the merged tree does not: to remove, sorted. */
  readonly removed: readonly string[];
  /** Every path carrying conflict markers, sorted. */
  readonly conflicts: readonly string[];
}

/**
 * Merge the definitions of a release into this tree's own.
 *
 * `base` is the release this tree came from, `ours` the definitions it holds now,
 * `theirs` the release being taken. A path absent from a map is a path that side does
 * not have — which is how a deletion and an addition are told apart from an empty file.
 *
 * Every path in the union of the three is decided, in sorted order, so a caller's map
 * order never reaches the result. A path only `ours` has — this project's own file,
 * which no release ships — is not touched.
 */
export function mergeDefinitions(
  base: ReadonlyMap<string, string>,
  ours: ReadonlyMap<string, string>,
  theirs: ReadonlyMap<string, string>,
): MergedDefinitions {
  const files = new Map<string, string>();
  const removed: string[] = [];
  const conflicts: string[] = [];

  const paths = [...new Set([...base.keys(), ...ours.keys(), ...theirs.keys()])].sort();

  for (const path of paths) {
    const baseText = base.get(path);
    const oursText = ours.get(path);
    const theirsText = theirs.get(path);

    const conflict = (oursSide: string | undefined, theirsSide: string | undefined): void => {
      conflicts.push(path);
      files.set(path, conflictText(oursSide, theirsSide));
    };

    // New on one side or on both. Nothing is in the way on the side that lacks it.
    if (baseText === undefined) {
      if (theirsText === undefined) continue;
      if (oursText === undefined) {
        files.set(path, theirsText);
      } else if (oursText !== theirsText) {
        conflict(oursText, theirsText);
      }
      continue;
    }

    // The release this tree came from had it, so a side that lacks it deleted it.
    if (oursText === undefined) {
      if (theirsText === undefined || theirsText === baseText) continue;
      // Deleted here, changed there: the deletion and the change cannot both stand,
      // and choosing is what would lose one of them.
      conflict(undefined, theirsText);
      continue;
    }
    if (theirsText === undefined) {
      if (oursText === baseText) removed.push(path);
      else conflict(oursText, undefined);
      continue;
    }

    // Both sides have it, and the change is on one side only — or on both, with the
    // same words at the end. Either way the tree's copy is already right, or the
    // release's is the one change to take.
    if (oursText === theirsText || theirsText === baseText) continue;
    if (oursText === baseText) {
      files.set(path, theirsText);
      continue;
    }

    const merged = mergeText(splitLines(baseText), splitLines(oursText), splitLines(theirsText));
    if (merged.conflicted) conflicts.push(path);
    if (merged.conflicted || merged.text !== oursText) files.set(path, merged.text);
  }

  return { files, removed, conflicts };
}
