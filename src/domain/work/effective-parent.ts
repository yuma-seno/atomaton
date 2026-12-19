/**
 * effective-parent.ts — who a node is really under, once a person's edits to a tree
 * that has already started are ignored.
 *
 * GitHub's current parent link is not trusted: anyone can re-parent an issue at any
 * time. The link's history is replayed oldest first instead, and only the events the
 * rule below admits are applied. The rule lives here and nowhere else.
 *
 * An event (child C, parent P, time t, actor a) is applied when either
 *   - `a` is the machinery's bot, or
 *   - at `t`, neither C nor any parent the event involves has started (an add involves
 *     the new parent; a remove involves the one being removed).
 * A node has started at the time of the first machinery-written dispatch/agent comment
 * on its thread. `t == started` counts as started, so a person's edit made at the very
 * moment work begins is not trusted.
 *
 * Only the child's own events (`ParentIssueAdded` / `ParentIssueRemoved`) are inputs.
 * The parent-side `SubIssueAdded` is for finding candidate children and says nothing
 * here. Run state is not consulted.
 *
 * Pure: no I/O and no GitHub types; an adapter maps the wire into these shapes.
 */

export interface ParentLinkEvent {
  /** `added`: C was put under `parent`. `removed`: C was taken out from under `parent`. */
  kind: "added" | "removed";
  child: number;
  /** The other end of the link: the new parent for `added`, the former one for `removed`. */
  parent: number;
  /** ISO-8601 time the event happened. */
  at: string;
  /** Login of whoever did it. */
  actor: string;
  /** The wire's id for the event, when the reader has one; the replay itself never uses it. */
  id?: string;
}

/** Node number -> ISO-8601 time its work started. A node absent from the map has not started. */
export type StartedAt = ReadonlyMap<number, string>;

/** Whether `node` had started by `at`; equal times count as started. */
function startedBy(startedAt: StartedAt, node: number, at: number): boolean {
  const started = startedAt.get(node);
  return started !== undefined && Date.parse(started) <= at;
}

function admitted(event: ParentLinkEvent, startedAt: StartedAt, machineryActor: string): boolean {
  if (event.actor === machineryActor) return true;
  const at = Date.parse(event.at);
  return !startedBy(startedAt, event.child, at) && !startedBy(startedAt, event.parent, at);
}

/**
 * The parent of the child the events are about, after replaying the admitted ones
 * oldest first; `undefined` when it ends up under nobody. Events for other children
 * are ignored.
 */
export function effectiveParent(
  linkEvents: readonly ParentLinkEvent[],
  child: number,
  startedAt: StartedAt,
  machineryActor: string,
): number | undefined {
  const ordered = linkEvents
    .filter((event) => event.child === child)
    .map((event, index) => ({ event, index, at: Date.parse(event.at) }))
    .sort((a, b) => a.at - b.at || a.index - b.index);

  let parent: number | undefined;
  for (const { event } of ordered) {
    if (!admitted(event, startedAt, machineryActor)) continue;
    if (event.kind === "added") parent = event.parent;
    else if (parent === event.parent) parent = undefined;
  }
  return parent;
}
