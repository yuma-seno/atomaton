/**
 * The one place a run's display title is made and read.
 *
 * A run's title is how the machinery learns, from outside, which node a run is about and
 * what kind of work it is: a `workflow_run` event and `gh run list` carry no inputs. The
 * `run-name` of each workflow is a GitHub expression and cannot call `formatRunTitle`, so
 * `tests/contract/run-title-sites.test.ts` holds each generated `run-name` to this shape
 * and holds every reader of a title to `parseRunTitle`.
 *
 * Shapes (the kind is a suffix, so a title without one is a `turn`):
 *   `#N`, `agent on #N`           — a run that takes a turn and reports
 *   `#N [manual-comment]`         — the run of a person's comment; it hands the turn to
 *                                   another run and takes none itself
 */

/**
 * What a run is for. `turn`: it takes the node's turn and owes the thread an ending.
 * `manual-comment`: it only routes a person's comment — to the runner on an issue, to
 * validation on a pull request — so a death before a claim is not a handover nobody took.
 */
export type RunKind = "turn" | "manual-comment";

export interface RunTitle {
  /**
   * The agent the run was asked for, from the runner's title. `undefined` when the title
   * carries the node alone; the notice reads that run's agent off the thread.
   */
  readonly agent: string | undefined;
  readonly number: number;
  readonly kind: RunKind;
}

/** The title a run of `kind` on node `number` carries. */
export function formatRunTitle(title: { agent?: string; number: number; kind: RunKind }): string {
  const node = `#${title.number}`;
  if (title.kind === "manual-comment") return `${node} [manual-comment]`;
  return title.agent === undefined ? node : `${title.agent} on ${node}`;
}

/**
 * The node and kind a run's display title carries, or `undefined` when the title is not one
 * this machinery wrote (including `Atomaton Manual Comment`, the name a pull request's
 * comment run carried before it was titled by its node).
 */
export function parseRunTitle(displayTitle: string | undefined): RunTitle | undefined {
  const match = /^(?:(\S+) on )?#(\d+)(?: \[([a-z-]+)\])?$/.exec((displayTitle ?? "").trim());
  if (!match) return undefined;
  const number = Number(match[2]);
  if (!Number.isInteger(number) || number <= 0) return undefined;
  const suffix = match[3];
  if (suffix === undefined) return { agent: match[1], number, kind: "turn" };
  if (suffix === "manual-comment" && match[1] === undefined) {
    return { agent: undefined, number, kind: "manual-comment" };
  }
  return undefined;
}
