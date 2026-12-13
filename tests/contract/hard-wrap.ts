/**
 * hard-wrap.ts — the damage #1328 shipped, as a fixture two checks are held against.
 *
 * v0.42.0's release asset carried generated workflows and bundled scripts whose long
 * lines had been broken every 500 characters. `atomaton-deploy.yml`'s `if:` came back
 * as two lines with the continuation at column 0, which is invalid YAML to go-yaml and
 * to PyYAML alike — so GitHub created the run with no jobs and failed it. The break
 * falls on a column rather than on a token boundary, and that is the whole of the
 * damage: a fold YAML performs itself keeps the indentation and stays readable.
 *
 * Not a test file, and not production code either: two different checks have to be
 * shown to catch this, and a second copy of the damage would be a second idea of what
 * the incident was.
 */

/** The column the incident's breaks fell on. */
export const WRAP_COLUMN = 500;

/**
 * `text` with a newline every `column` characters, each continuation starting at
 * column 0 — the shape the damaged files had. A text with no line that long comes back
 * unchanged, which is what makes "the wrap changed something" a checkable precondition.
 */
export function hardWrap(text: string, column = WRAP_COLUMN): string {
  return text
    .split("\n")
    .flatMap((line) => {
      const pieces: string[] = [];
      for (let at = 0; at < line.length; at += column) pieces.push(line.slice(at, at + column));
      return pieces;
    })
    .join("\n");
}
