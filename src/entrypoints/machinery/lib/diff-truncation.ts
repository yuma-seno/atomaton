/** Splitting a unified diff at a character limit, and saying what the cut left out. */

export interface DiffFileSpan {
  readonly name: string;
  /** Offset of the file's `diff --git` line. */
  readonly start: number;
}

export interface DiffCut {
  readonly totalFiles: number;
  readonly totalChars: number;
  /** The file the cut fell inside; its beginning was passed on. */
  readonly cutFile: string | null;
  /** Files that start at or after the cut; none of them was passed on. */
  readonly omittedFiles: readonly string[];
}

/** Each file of the diff, in order, found by its `diff --git` header at the start of a line. */
export function diffFiles(diff: string): DiffFileSpan[] {
  const files: DiffFileSpan[] = [];
  for (const match of diff.matchAll(/^diff --git a\/.* b\/(.*)$/gm)) {
    files.push({ name: match[1]!, start: match.index });
  }
  return files;
}

export function cutDiff(diff: string, maxChars: number): DiffCut {
  const files = diffFiles(diff);
  const cutIndex = files.findIndex((file) => file.start >= maxChars);
  const omitted = cutIndex === -1 ? [] : files.slice(cutIndex);
  const lastKept = cutIndex === -1 ? files[files.length - 1] : files[cutIndex - 1];
  // A cut exactly where the next file begins leaves the previous one whole.
  const onBoundary = cutIndex !== -1 && files[cutIndex]!.start === maxChars;
  return {
    totalFiles: files.length,
    totalChars: diff.length,
    cutFile: lastKept && !onBoundary ? lastKept.name : null,
    omittedFiles: omitted.map((file) => file.name),
  };
}

/** The marker appended after a truncated diff. */
export function truncationMarker(diff: string, maxChars: number): string {
  const cut = cutDiff(diff, maxChars);
  const lines = [
    `*[Diff truncated at ${maxChars} characters due to size]*`,
    `*Whole diff: ${cut.totalFiles} files, ${cut.totalChars} characters.*`,
  ];
  if (cut.cutFile) lines.push(`*Cut in the middle of: ${cut.cutFile}*`);
  if (cut.omittedFiles.length > 0) {
    lines.push(`*Not included at all (${cut.omittedFiles.length}): ${cut.omittedFiles.join(", ")}*`);
  }
  return lines.join("\n");
}
